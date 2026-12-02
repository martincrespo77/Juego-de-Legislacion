import { StrictMode } from 'react';
import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import userEvent, { type UserEvent } from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import App from '../App';
import { UNITS_BY_ID } from '../data';
import { STORAGE_KEY, createInitialProfile, saveProfile } from '../engine';
import { UNIT_IDS, type Difficulty, type Question } from '../types/game';
import { AUDIO_STORAGE_KEY, DEFAULT_AUDIO_PREFERENCES } from '../audio/preferences';
import { answerCurrent, currentQuestion, goNext, sessionTotal, storedProfile } from './gameDriver';

/** Reglas de XP escritas a mano: el test no debe reutilizar la fórmula del motor que verifica. */
const BASE_XP: Readonly<Record<Difficulty, number>> = { 1: 100, 2: 150, 3: 200 };
const streakXp = (previousHits: number) => Math.min(previousHits * 20, 100);
const REVIEW_XP = 50;

const SLOW = 60_000;

/** Se monta en StrictMode, igual que en producción: cualquier doble efecto duplicaría XP. */
function renderApp() {
  const user = userEvent.setup();
  const view = render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
  return { user, ...view };
}

async function goToTab(user: UserEvent, name: RegExp): Promise<void> {
  const nav = screen.getByRole('navigation', { name: 'Secciones principales' });
  await user.click(within(nav).getByRole('button', { name }));
}

const mistakeBadge = () => screen.getByTestId('mistake-count');

beforeEach(() => {
  // jsdom no implementa scrollTo.
  vi.spyOn(window, 'scrollTo').mockImplementation(() => undefined);
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe('Dashboard de campaña', () => {
  it('muestra las 8 unidades y el rango inicial', () => {
    renderApp();
    expect(screen.getByRole('heading', { level: 1, name: /Ingeniero Legal/ })).toBeInTheDocument();
    for (const id of UNIT_IDS) expect(screen.getByTestId(`unit-card-${id}`)).toBeInTheDocument();
    expect(screen.getAllByTestId(/^unit-card-/)).toHaveLength(8);
    expect(screen.getByTestId('hud-rank')).toHaveTextContent('Cadete de Ingeniería');
    expect(screen.getByTestId('hud-xp')).toHaveTextContent(/^0$/);
    expect(mistakeBadge()).toHaveTextContent('0 pendientes');
  });

  it('persiste el switch Modo Primer Parcial en localStorage y lo restaura al recargar', async () => {
    const { user, unmount } = renderApp();
    const name = 'Modo Primer Parcial (U1–U5)';
    expect(screen.getByRole('switch', { name })).toHaveAttribute('aria-checked', 'false');

    await user.click(screen.getByRole('switch', { name }));
    expect(screen.getByRole('switch', { name })).toHaveAttribute('aria-checked', 'true');
    expect(storedProfile().onlyFirstMidtermFilter).toBe(true);

    unmount();
    const second = renderApp();
    expect(screen.getByRole('switch', { name })).toHaveAttribute('aria-checked', 'true');
    await second.user.click(screen.getByRole('switch', { name }));
    expect(storedProfile().onlyFirstMidtermFilter).toBe(false);
  });

  it('carga el perfil persistido', () => {
    saveProfile({ ...createInitialProfile(), xp: 3200 });
    renderApp();
    expect(screen.getByTestId('hud-xp')).toHaveTextContent('3200');
    expect(screen.getByTestId('hud-rank')).toHaveTextContent('Director de Licitaciones');
  });

  it('se recupera de un perfil corrupto sin romper el render', () => {
    localStorage.setItem(STORAGE_KEY, '{corrupto');
    renderApp();
    expect(screen.getByTestId('hud-xp')).toHaveTextContent(/^0$/);
    expect(screen.getByTestId('hud-rank')).toHaveTextContent('Cadete de Ingeniería');
  });
});

describe('Partida completa de unidad', () => {
  it(
    'recorre las 10 preguntas con feedback jurídico y suma la XP y las estrellas una sola vez',
    async () => {
      const { user, unmount } = renderApp();
      await user.click(screen.getByRole('button', { name: 'Partida (10) — U1' }));
      expect(sessionTotal()).toBe(10);

      let expectedXp = 0;
      const seen = new Set<string>();
      for (let i = 0; i < 10; i++) {
        const { question } = await answerCurrent(user, 'correct');
        expect(question.unitId).toBe('U1');
        seen.add(question.id);
        const gained = BASE_XP[question.difficulty] + streakXp(i);
        expectedXp += gained;

        const feedback = screen.getByTestId('feedback-panel');
        expect(within(feedback).getByRole('heading', { name: 'Respuesta correcta' })).toBeInTheDocument();
        expect(feedback).toHaveTextContent(question.explanation);
        expect(feedback).toHaveTextContent(question.legalRef);
        expect(screen.getByTestId('answer-xp')).toHaveTextContent(`+${gained} XP`);
        expect(screen.getByTestId('session-xp')).toHaveTextContent(String(expectedXp));
        // La XP del perfil recién se acredita al cerrar la partida.
        expect(storedProfile().xp).toBe(0);
        await goNext(user);
      }

      expect(seen.size).toBe(10);
      expect(screen.getByTestId('session-summary')).toBeInTheDocument();
      expect(screen.getByTestId('summary-correct')).toHaveTextContent('10/10');
      expect(screen.getByTestId('summary-accuracy')).toHaveTextContent('100%');
      expect(screen.getByTestId('summary-xp')).toHaveTextContent(`+${expectedXp}`);
      expect(screen.getByTestId('summary-streak')).toHaveTextContent('10');
      expect(within(screen.getByTestId('session-summary')).getByRole('img', { name: '3 de 3 estrellas' })).toBeInTheDocument();
      expect(screen.getByTestId('hud-xp')).toHaveTextContent(new RegExp(`^${expectedXp}$`));

      const profile = storedProfile();
      expect(profile.xp).toBe(expectedXp);
      expect(profile.bestStreak).toBe(10);
      expect(profile.totalAnswered).toBe(10);
      expect(profile.totalCorrect).toBe(10);
      expect(profile.units.U1).toMatchObject({ attempts: 1, bestStars: 3, bestAccuracy: 100 });

      await user.click(screen.getByRole('button', { name: 'Volver al Mapa' }));
      expect(within(screen.getByTestId('unit-card-U1')).getByRole('img', { name: '3 de 3 estrellas' })).toBeInTheDocument();

      unmount();
      renderApp();
      expect(screen.getByTestId('hud-xp')).toHaveTextContent(new RegExp(`^${expectedXp}$`));
      expect(storedProfile().units.U1.attempts).toBe(1);
    },
    SLOW,
  );
});

describe('Ciclo del Mazo de Errores', () => {
  it(
    'una pregunta fallada entra al mazo y se gradúa tras dos aciertos en sesiones de repaso',
    async () => {
      const { user } = renderApp();
      await user.click(screen.getByRole('button', { name: 'Partida (10) — U1' }));

      const failed: Question = (await answerCurrent(user, 'wrong')).question;
      expect(within(screen.getByTestId('feedback-panel')).getByRole('heading', { name: 'Respuesta incorrecta' })).toBeInTheDocument();
      expect(screen.getByTestId('feedback-panel')).toHaveTextContent('ingresó al Mazo de Repaso de Errores');
      expect(mistakeBadge()).toHaveTextContent('1 pendiente');
      await goNext(user);
      for (let i = 1; i < 10; i++) {
        await answerCurrent(user, 'correct');
        await goNext(user);
      }
      expect(screen.getByTestId('summary-correct')).toHaveTextContent('9/10');
      expect(within(screen.getByTestId('session-summary')).getByRole('img', { name: '2 de 3 estrellas' })).toBeInTheDocument();
      // Los aciertos de campaña no tocan la entrada del mazo.
      expect(mistakeBadge()).toHaveTextContent('1 pendiente');

      await goToTab(user, /Mazo de Errores/);
      expect(screen.getByTestId('deck-pending')).toHaveTextContent('1');
      expect(screen.getByTestId('deck-mastered')).toHaveTextContent('0');

      for (const round of [1, 2]) {
        const xpBefore = storedProfile().xp;
        await user.click(screen.getByRole('button', { name: 'Iniciar Sesión de Repaso' }));
        expect(sessionTotal()).toBe(1);
        expect(currentQuestion().id).toBe(failed.id);
        await answerCurrent(user, 'correct');
        expect(screen.getByTestId('feedback-panel')).toHaveTextContent(
          round === 1 ? '1/2 aciertos en repaso' : '¡Concepto dominado!',
        );
        expect(mistakeBadge()).toHaveTextContent(round === 1 ? '1 pendiente' : '0 pendientes');
        await goNext(user);
        expect(storedProfile().xp).toBe(xpBefore + BASE_XP[failed.difficulty] + REVIEW_XP);
        await goToTab(user, /Mazo de Errores/);
      }

      expect(mistakeBadge()).toHaveTextContent('0 pendientes');
      expect(screen.getByTestId('deck-pending')).toHaveTextContent('0');
      expect(screen.getByTestId('deck-mastered')).toHaveTextContent('1');
      expect(screen.getByRole('button', { name: 'Iniciar Sesión de Repaso' })).toBeDisabled();
      expect(storedProfile().mistakeDeck).toEqual({});
      expect(storedProfile().totalMistakesMastered).toBe(1);
    },
    SLOW,
  );
});

describe('Estudio, glosario y perfil', () => {
  it('cambia el pizarrón a U5 y revela la respuesta a una pregunta del profesor', async () => {
    const { user } = renderApp();
    await goToTab(user, /Pizarrón y Guía Oral/);
    await user.click(within(screen.getByRole('group', { name: 'Elegir unidad' })).getByRole('button', { name: 'U5' }));
    expect(screen.getByRole('heading', { name: 'Pizarrón de examen oral · U5' })).toBeInTheDocument();

    const first = UNITS_BY_ID.U5.professorQuestions[0];
    if (!first) throw new Error('U5 sin preguntas del profesor');
    const toggle = screen.getByRole('button', { name: first.question });
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    expect(screen.getByText(first.answer)).not.toBeVisible();
    await user.click(toggle);
    expect(toggle).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText(first.answer)).toBeVisible();
  });

  it('filtra el glosario al buscar "ius variandi"', async () => {
    const { user } = renderApp();
    await goToTab(user, /Glosario/);
    const total = screen.getAllByTestId('glossary-item').length;

    await user.type(screen.getByRole('searchbox', { name: 'Buscar término' }), 'ius variandi');
    await waitFor(() => expect(screen.getAllByTestId('glossary-item').length).toBeLessThan(total));
    expect(screen.getByRole('heading', { name: 'Ius variandi' })).toBeInTheDocument();
    expect(screen.getByTestId('glossary-count')).toHaveTextContent(`${screen.getAllByTestId('glossary-item').length} de ${total} términos`);
  });

  it('exporta el progreso, lo reinicia con confirmación y lo recupera al importar', async () => {
    saveProfile({ ...createInitialProfile(), xp: 1600, bestStreak: 7 });
    const blobs: Blob[] = [];
    const createUrl = vi.fn((blob: Blob) => {
      blobs.push(blob);
      return 'blob:respaldo';
    });
    const originalCreate = URL.createObjectURL;
    const originalRevoke = URL.revokeObjectURL;
    URL.createObjectURL = createUrl as typeof URL.createObjectURL;
    URL.revokeObjectURL = vi.fn();
    const click = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => undefined);

    try {
      const { user } = renderApp();
      await goToTab(user, /Perfil/);
      expect(screen.getByTestId('profile-xp')).toHaveTextContent('1.600');

      await user.click(screen.getByRole('button', { name: 'Exportar progreso (.json)' }));
      expect(click).toHaveBeenCalledTimes(1);
      expect(blobs).toHaveLength(1);
      const backup = await (blobs[0] as Blob).text();
      expect(JSON.parse(backup)).toMatchObject({ version: 1, xp: 1600, bestStreak: 7 });

      // Cancelar no borra nada.
      await user.click(screen.getByRole('button', { name: 'Reiniciar progreso' }));
      await user.click(screen.getByRole('button', { name: 'Cancelar' }));
      expect(storedProfile().xp).toBe(1600);

      await user.click(screen.getByRole('button', { name: 'Reiniciar progreso' }));
      await user.click(screen.getByRole('button', { name: 'Sí, borrar todo mi progreso' }));
      expect(storedProfile()).toEqual(createInitialProfile());
      expect(screen.getByTestId('profile-rank')).toHaveTextContent('Cadete de Ingeniería');

      const textarea = screen.getByRole('textbox', { name: 'O pegá el contenido del respaldo JSON' });
      const importButton = screen.getByRole('button', { name: 'Importar progreso (.json)' });

      // Un respaldo inválido se rechaza sin tocar el perfil.
      await user.click(textarea);
      await user.paste('{roto');
      await user.click(importButton);
      expect(screen.getByRole('alert')).toHaveTextContent('No se pudo importar el progreso');
      expect(storedProfile().xp).toBe(0);

      await user.clear(textarea);
      await user.paste(backup);
      await user.click(importButton);
      expect(screen.getByTestId('profile-feedback')).toHaveTextContent('Progreso importado correctamente');
      expect(screen.getByTestId('profile-xp')).toHaveTextContent('1.600');
      expect(screen.getByTestId('hud-rank')).toHaveTextContent('Sobrestante de Obra');
      expect(storedProfile()).toMatchObject({ xp: 1600, bestStreak: 7 });
    } finally {
      URL.createObjectURL = originalCreate;
      URL.revokeObjectURL = originalRevoke;
    }
  });
});

describe('Sonido y ambiente de estudio', () => {
  const storedAudio = () => JSON.parse(localStorage.getItem(AUDIO_STORAGE_KEY) ?? 'null') as unknown;

  it('el header muestra los botones de Efectos y Música con aria-pressed y los persiste', async () => {
    const { user, unmount } = renderApp();
    const sound = screen.getByRole('group', { name: 'Sonido' });
    const sfx = within(sound).getByRole('button', { name: 'Efectos de sonido' });
    const music = within(sound).getByRole('button', { name: 'Música de fondo' });
    expect(sfx).toHaveAttribute('aria-pressed', 'true');
    expect(music).toHaveAttribute('aria-pressed', 'true');
    // Sin beforeinstallprompt no se ofrece instalar.
    expect(screen.queryByRole('button', { name: /Instalar app/ })).not.toBeInTheDocument();

    await user.click(sfx);
    await user.click(music);
    expect(sfx).toHaveAttribute('aria-pressed', 'false');
    expect(music).toHaveAttribute('aria-pressed', 'false');
    // El foco se conserva en el botón (no se remonta).
    expect(music).toHaveFocus();
    expect(storedAudio()).toEqual({ ...DEFAULT_AUDIO_PREFERENCES, sfxEnabled: false, musicEnabled: false });

    unmount();
    renderApp();
    expect(screen.getByRole('button', { name: 'Efectos de sonido' })).toHaveAttribute('aria-pressed', 'false');
    expect(screen.getByRole('button', { name: 'Música de fondo' })).toHaveAttribute('aria-pressed', 'false');
  });

  it('Perfil ofrece switches y volúmenes sincronizados con el header', async () => {
    const { user } = renderApp();
    await goToTab(user, /Perfil/);
    const card = screen.getByRole('region', { name: 'Sonido y ambiente de estudio' });
    const sfxSwitch = within(card).getByRole('switch', { name: 'Efectos de sonido' });
    const musicSwitch = within(card).getByRole('switch', { name: 'Música de fondo' });
    const sfxVolume = within(card).getByRole('slider', { name: 'Volumen de efectos' });
    const musicVolume = within(card).getByRole('slider', { name: 'Volumen ambiental' });
    expect(sfxSwitch).toHaveAttribute('aria-checked', 'true');
    expect(sfxVolume).toHaveValue('60');
    expect(musicVolume).toHaveValue('35');
    expect(musicVolume).toHaveAttribute('aria-valuetext', '35%');

    await user.click(musicSwitch);
    expect(musicSwitch).toHaveAttribute('aria-checked', 'false');
    expect(screen.getByRole('button', { name: 'Música de fondo' })).toHaveAttribute('aria-pressed', 'false');

    fireEvent.change(musicVolume, { target: { value: '80' } });
    fireEvent.change(sfxVolume, { target: { value: '25' } });
    expect(musicVolume).toHaveValue('80');
    expect(storedAudio()).toEqual({ sfxEnabled: true, musicEnabled: false, sfxVolume: 0.25, musicVolume: 0.8 });
  });

  it('preferencias de audio corruptas no rompen el render', () => {
    localStorage.setItem(AUDIO_STORAGE_KEY, '{"sfxVolume": "alto"');
    renderApp();
    expect(screen.getByRole('button', { name: 'Efectos de sonido' })).toHaveAttribute('aria-pressed', 'true');
  });

  it('ofrece "Instalar app" cuando el navegador dispara beforeinstallprompt', async () => {
    const { user } = renderApp();
    const prompt = vi.fn(() => Promise.resolve());
    const event = Object.assign(new Event('beforeinstallprompt', { cancelable: true }), {
      prompt,
      userChoice: Promise.resolve({ outcome: 'accepted' as const }),
    });
    act(() => {
      window.dispatchEvent(event);
    });
    expect(event.defaultPrevented).toBe(true);
    const install = await screen.findByRole('button', { name: /Instalar app/ });
    await user.click(install);
    expect(prompt).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(screen.queryByRole('button', { name: /Instalar app/ })).not.toBeInTheDocument());
  });
});
