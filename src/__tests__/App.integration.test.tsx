import { StrictMode } from 'react';
import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import userEvent, { type UserEvent } from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import App from '../App';
import { CHALKBOARD_TECHNIQUE, COURSE_THREAD, GENERAL_MAP_NODES, QUESTIONS_BY_ID, UNITS_BY_ID } from '../data';
import { STORAGE_KEY, createInitialProfile, saveProfile } from '../engine';
import { UNIT_IDS, type Difficulty, type Question } from '../types/game';
import { AUDIO_STORAGE_KEY, DEFAULT_AUDIO_PREFERENCES } from '../audio/preferences';
import { notifyUpdateReady, resetPwaUpdateStateForTests } from '../app/pwaUpdate';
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

describe('Esquemas conceptuales y práctica oral (Etapa 5A)', () => {
  const diagramQuestion = () => {
    const q = QUESTIONS_BY_ID.get('u1-dc-01');
    if (q?.type !== 'diagram-complete') throw new Error('falta el esquema u1-dc-01');
    return q;
  };

  /** Avanza la partida respondiendo bien con el driver hasta que aparece el esquema de U1. */
  async function playUntilDiagram(user: UserEvent): Promise<void> {
    for (let i = 0; i < sessionTotal(); i++) {
      if (currentQuestion().id === 'u1-dc-01') return;
      await answerCurrent(user, 'correct');
      await goNext(user);
    }
    throw new Error('El esquema u1-dc-01 no apareció en la partida');
  }

  const optionButton = (text: string): HTMLElement => {
    const button = within(screen.getByRole('group', { name: 'Opciones de respuesta' })).getByText(text, { exact: true }).closest('button');
    if (!button) throw new Error(`No se encontró la opción "${text}"`);
    return button;
  };

  it(
    'desde el Pizarrón de U1: muestra el esquema, previsualiza la opción elegida y, si falla, completa el nodo con la correcta',
    async () => {
      const { user } = renderApp();
      await goToTab(user, /Pizarrón y Guía Oral/);
      await user.click(screen.getByRole('button', { name: 'Practicar esquemas y conceptos' }));
      expect(screen.getByRole('heading', { name: 'Práctica Conceptual y Esquemas (Oral)' })).toBeInTheDocument();
      expect(sessionTotal()).toBe(14);
      await playUntilDiagram(user);

      const q = diagramQuestion();
      const article = screen.getByRole('article', { name: /^Pregunta \d+ de 14$/ });
      expect(article).toHaveAttribute('data-question-type', 'diagram-complete');
      expect(within(article).getByText('Esquema conceptual')).toBeInTheDocument();

      const diagram = screen.getByRole('figure', { name: q.diagramTitle });
      expect(within(diagram).getByText(q.rootLabel)).toBeInTheDocument();
      expect(within(diagram).getByText('se compone de')).toBeInTheDocument();
      for (const label of ['Población', 'Territorio', 'Poder']) expect(within(diagram).getByText(label)).toBeInTheDocument();
      // El nodo faltante no delata la respuesta antes de contestar.
      expect(within(diagram).queryByText('Gobierno')).not.toBeInTheDocument();
      const missing = screen.getByTestId('diagram-missing-node');
      expect(missing).toHaveAttribute('data-state', 'pending');
      expect(within(missing).getByTestId('diagram-missing-slot')).toHaveTextContent('Elemento faltante (?)');

      // Vista previa en vivo de la opción elegida.
      await user.click(optionButton('Nación'));
      expect(missing).toHaveAttribute('data-state', 'preview');
      expect(within(missing).getByTestId('diagram-missing-slot')).toHaveTextContent('Nación');

      await user.click(screen.getByRole('button', { name: /Confirmar respuesta/ }));
      expect(within(screen.getByTestId('feedback-panel')).getByRole('heading', { name: 'Respuesta incorrecta' })).toBeInTheDocument();
      const revealed = screen.getByTestId('diagram-missing-node');
      expect(revealed).toHaveAttribute('data-state', 'revealed');
      expect(within(revealed).getByTestId('diagram-missing-slot')).toHaveTextContent('Gobierno');
      expect(revealed).toHaveTextContent('Tu respuesta: Nación');
      expect(storedProfile().mistakeDeck['u1-dc-01']).toMatchObject({ failCount: 1 });
    },
    SLOW,
  );

  it(
    'responde el esquema con el teclado (1–4 + Enter) y el nodo se completa en verde',
    async () => {
      const { user } = renderApp();
      await user.click(screen.getByRole('button', { name: 'Conceptos y esquemas — U1' }));
      await playUntilDiagram(user);

      const position = Number(optionButton('Gobierno').getAttribute('data-option-position'));
      await user.keyboard(String(position + 1));
      expect(screen.getByTestId('diagram-missing-node')).toHaveAttribute('data-state', 'preview');
      await user.keyboard('{Enter}');

      expect(within(screen.getByTestId('feedback-panel')).getByRole('heading', { name: 'Respuesta correcta' })).toBeInTheDocument();
      const node = screen.getByTestId('diagram-missing-node');
      expect(node).toHaveAttribute('data-state', 'correct');
      expect(within(node).getByTestId('diagram-missing-slot')).toHaveTextContent('Gobierno');
      expect(optionButton('Gobierno')).toHaveTextContent('Respuesta correcta');
    },
    SLOW,
  );

  it(
    'la práctica conceptual global del panel recorre 14 preguntas de todas las unidades sin imputar estrellas',
    async () => {
      const { user } = renderApp();
      await user.click(screen.getByRole('button', { name: /Práctica Conceptual y Esquemas \(Oral\)/ }));
      expect(sessionTotal()).toBe(14);
      const units = new Set<string>();
      for (let i = 0; i < 14; i++) {
        const { question } = await answerCurrent(user, 'correct');
        expect(question.type).not.toBe('case-study');
        units.add(question.unitId);
        await goNext(user);
      }
      expect(units.size).toBe(UNIT_IDS.length);
      expect(screen.getByTestId('summary-correct')).toHaveTextContent('14/14');
      const profile = storedProfile();
      expect(profile.totalCorrect).toBe(14);
      for (const id of UNIT_IDS) expect(profile.units[id].attempts).toBe(0);
    },
    SLOW,
  );

  it('el Resumen de Cátedra de U1 muestra guión oral, palabras que suman, cuadros con llaves, tablas y notas', async () => {
    const { user } = renderApp();
    await goToTab(user, /Pizarrón y Guía Oral/);
    expect(screen.getByRole('heading', { name: 'Resumen de Cátedra y Pizarrón Oral' })).toBeInTheDocument();

    const nav = screen.getByRole('navigation', { name: 'Secciones del resumen' });
    for (const name of ['Pizarrón', 'Guión oral', 'Cuadros sinópticos', 'Tablas comparativas', 'Notas de clase', 'Preguntas de examen oral']) {
      expect(within(nav).getByRole('button', { name })).toBeInTheDocument();
    }
    await user.click(within(nav).getByRole('button', { name: 'Cuadros sinópticos' }));

    const u1 = UNITS_BY_ID.U1;
    expect(screen.getByRole('heading', { name: 'Qué decir, columna por columna' })).toBeInTheDocument();
    expect(screen.getByText(u1.oralScript[0]?.column ?? '')).toBeInTheDocument();
    const phrases = screen.getByRole('list', { name: 'Palabras que suman' });
    expect(within(phrases).getAllByRole('listitem')).toHaveLength(u1.keyPhrases.length);

    const stateChart = screen.getByRole('figure', { name: 'Cuadro sinóptico: El Estado' });
    expect(within(stateChart).getByText('Elementos')).toBeInTheDocument();
    expect(within(stateChart).getByText('Gobierno')).toBeInTheDocument();
    expect(within(screen.getByRole('figure', { name: 'Cuadro sinóptico: Fuentes del Derecho' })).getByText(/Rivademar/)).toBeInTheDocument();

    const table = screen.getByRole('table', { name: 'Estado, Nación y gobierno' });
    expect(within(table).getAllByRole('columnheader').map((h) => h.textContent)).toEqual(['Aspecto', 'Estado', 'Nación']);
    expect(within(table).getByRole('rowheader', { name: 'Territorio' })).toBeInTheDocument();

    expect(screen.getByRole('heading', { name: 'Notas de clase del profesor' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Preguntas de Examen Oral del Profesor' })).toBeInTheDocument();
  });

  it.each(['U2', 'U6'] as const)('el Resumen de Cátedra de %s también muestra todas las secciones, cuadros y tablas', async (unitId) => {
    const { user } = renderApp();
    await goToTab(user, /Pizarrón y Guía Oral/);
    await user.click(within(screen.getByRole('group', { name: 'Elegir unidad' })).getByRole('button', { name: unitId }));
    const nav = screen.getByRole('navigation', { name: 'Secciones del resumen' });
    expect(within(nav).getAllByRole('button').map((b) => b.textContent)).toEqual([
      'Pizarrón',
      'Mapa conceptual',
      'Guión oral',
      'Cuadros sinópticos',
      'Tablas comparativas',
      'Ejemplos resueltos',
      'Notas de clase',
      'Preguntas de examen oral',
    ]);
    const unit = UNITS_BY_ID[unitId];
    for (const chart of unit.synopticCharts) {
      expect(screen.getByRole('figure', { name: `Cuadro sinóptico: ${chart.title}` })).toBeInTheDocument();
    }
    for (const table of unit.comparisonTables) expect(screen.getByRole('table', { name: table.title })).toBeInTheDocument();
    expect(screen.getByText(unit.oralScript[0]?.column ?? '')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: `Pizarrón de examen oral · ${unitId}` })).toBeInTheDocument();

    if (unitId === 'U2') {
      const actChart = screen.getByRole('figure', { name: 'Cuadro sinóptico: Acto jurídico: elementos, clasificación y efectos' });
      for (const element of ['Sujeto', 'Objeto', 'Forma', 'Causa']) expect(within(actChart).getByText(element)).toBeInTheDocument();
      expect(screen.getByText('ACTO JURÍDICO: sujeto · objeto · forma · causa')).toBeInTheDocument();
    } else {
      const realChart = screen.getByRole('figure', { name: /Cuadro sinóptico: Derechos reales: elementos/ });
      expect(within(realChart).getByText('Sujeto')).toBeInTheDocument();
      expect(within(realChart).getByText('Objeto')).toBeInTheDocument();
      expect(screen.getByRole('table', { name: 'Posesión y tenencia' })).toBeInTheDocument();
    }
  });
});

describe('Pizarra integral del Plan de Estudio (Etapa 6)', () => {
  const sectionNav = () => screen.getByRole('navigation', { name: 'Secciones del resumen' });
  const selectStudyUnit = async (user: UserEvent, unitId: string) => {
    await user.click(within(screen.getByRole('group', { name: 'Elegir unidad' })).getByRole('button', { name: unitId }));
  };

  it('el Mapa general muestra las 10 tarjetas, la leyenda y el hilo conductor, y una tarjeta salta a su unidad', async () => {
    const { user } = renderApp();
    await goToTab(user, /Pizarrón y Guía Oral/);
    const toggle = screen.getByRole('button', { name: 'Mapa general de las 8 unidades' });
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await user.click(toggle);
    expect(toggle).toHaveAttribute('aria-expanded', 'true');

    const panel = screen.getByRole('region', { name: 'Mapa general de las 8 unidades' });
    const cards = within(panel).getAllByRole('button', { name: /^Ir a U\d/ });
    expect(cards).toHaveLength(GENERAL_MAP_NODES.length);
    expect(GENERAL_MAP_NODES).toHaveLength(10);
    for (const level of ['1. Marco común', '2. Sujetos, actos y bienes', '3. Relaciones patrimoniales', '4. Contratos especiales']) {
      expect(within(panel).getByRole('heading', { name: level })).toBeInTheDocument();
    }
    expect(within(panel).getByRole('list', { name: 'Relaciones de U4 · Contratos' })).toHaveTextContent('es fuente de U3 · Obligaciones');
    expect(within(within(panel).getByRole('list', { name: 'Leyenda de colores por rama del Derecho' })).getAllByRole('listitem')).toHaveLength(4);
    expect(within(panel).getByText(COURSE_THREAD)).toBeInTheDocument();

    await user.click(within(panel).getByRole('button', { name: 'Ir a U5 · Contrataciones públicas en la Pizarra' }));
    expect(screen.queryByRole('region', { name: 'Mapa general de las 8 unidades' })).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Pizarrón de examen oral · U5' })).toBeInTheDocument();
    expect(within(screen.getByRole('group', { name: 'Elegir unidad' })).getByRole('button', { name: 'U5' })).toHaveAttribute('aria-pressed', 'true');
    await waitFor(() => expect(document.activeElement).toHaveAttribute('id', 'unit-study-title'));
  });

  it('la técnica «Cómo pasar al pizarrón» muestra 6 reglas, la plantilla de 3 columnas y las preguntas generales', async () => {
    const { user } = renderApp();
    await goToTab(user, /Pizarrón y Guía Oral/);
    await user.click(screen.getByRole('button', { name: 'Cómo pasar al pizarrón (técnica oral)' }));
    const panel = screen.getByRole('region', { name: 'Cómo pasar al pizarrón (técnica oral)' });
    const rules = within(within(panel).getByRole('list', { name: 'Reglas para pasar al pizarrón' })).getAllByRole('listitem');
    expect(rules.map((rule) => within(rule).getByRole('heading').textContent)).toEqual([
      'Antes de hablar',
      'Orden fijo',
      'Poco texto',
      'Hablá mientras escribís',
      'Siempre un ejemplo',
      'Si te trabás',
    ]);
    const template = within(panel).getByRole('region', { name: 'La plantilla de siempre' });
    for (const column of ['1. Definición', '2. Clasificación', '3. Ejemplo y relación']) expect(within(template).getByText(column)).toBeInTheDocument();
    for (const q of CHALKBOARD_TECHNIQUE.questions) expect(within(panel).getByText(q.question)).toBeInTheDocument();

    // Abrir el mapa general reemplaza al panel de técnica; cerrar lo oculta.
    await user.click(screen.getByRole('button', { name: 'Mapa general de las 8 unidades' }));
    expect(screen.queryByRole('region', { name: 'Cómo pasar al pizarrón (técnica oral)' })).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Cerrar Mapa general de las 8 unidades' }));
    expect(screen.queryByRole('region', { name: 'Mapa general de las 8 unidades' })).not.toBeInTheDocument();
  });

  it('U1 muestra mapa conceptual de 3 niveles, pirámide, flujo de ley y ejemplos resueltos, en el orden del menú', async () => {
    const { user } = renderApp();
    await goToTab(user, /Pizarrón y Guía Oral/);
    expect(within(sectionNav()).getAllByRole('button').map((b) => b.textContent)).toEqual([
      'Pizarrón',
      'Mapa conceptual',
      'Pirámide y ley',
      'Guión oral',
      'Cuadros sinópticos',
      'Tablas comparativas',
      'Ejemplos resueltos',
      'Notas de clase',
      'Preguntas de examen oral',
    ]);
    const u1 = UNITS_BY_ID.U1;
    const map = screen.getByRole('figure', { name: 'Mapa conceptual de la Unidad 1' });
    expect(within(map).getByText('Derecho')).toBeInTheDocument();
    for (const relation of ['se apoya en', 'no es igual a', 'se divide en']) expect(within(map).getByText(relation)).toBeInTheDocument();
    for (const node of ['Pilares', 'Estado', 'Orden jurídico', 'Fuentes', 'Ramas', 'Nación', 'Jurisprudencia', 'Privado']) {
      expect(within(map).getByText(node)).toBeInTheDocument();
    }

    await user.click(within(sectionNav()).getByRole('button', { name: 'Pirámide y ley' }));
    expect(document.activeElement).toHaveAttribute('id', 'study-law');
    const pyramid = within(screen.getByRole('list', { name: 'Pirámide normativa, de mayor a menor jerarquía' })).getAllByRole('listitem');
    expect(pyramid).toHaveLength(5);
    expect(pyramid[0]).toHaveTextContent(/^Constitución Nacional/);
    expect(pyramid[0]).toHaveClass('w-[60%]');
    expect(pyramid[4]).toHaveClass('w-full');
    const steps = within(screen.getByRole('list', { name: 'Pasos de la sanción de una ley' })).getAllByRole('listitem');
    expect(steps.map((step) => step.querySelector('p')?.textContent)).toEqual([
      '1 · Iniciativa',
      '2 · Cámara de origen',
      '3 · Cámara revisora',
      '4 · Poder Ejecutivo',
      '5 · Publicación',
    ]);
    expect(screen.getByText(u1.lawProcess?.note ?? '')).toBeInTheDocument();

    const examples = screen.getByRole('region', { name: 'Ejemplos resueltos' });
    expect(within(examples).getAllByRole('article')).toHaveLength(u1.solvedExamples.length);
    expect(within(examples).getAllByText('Cómo se resuelve')).toHaveLength(u1.solvedExamples.length);
    expect(within(examples).getByRole('heading', { name: 'Jerarquía normativa' })).toBeInTheDocument();
  });

  it('U5 muestra la línea de tiempo en 4 fases con numeración corrida y plazos', async () => {
    const { user } = renderApp();
    await goToTab(user, /Pizarrón y Guía Oral/);
    await selectStudyUnit(user, 'U5');
    const labels = within(sectionNav()).getAllByRole('button').map((b) => b.textContent);
    expect(labels.slice(0, 3)).toEqual(['Pizarrón', 'Mapa conceptual', 'Etapas y plazos']);
    expect(labels).not.toContain('Pirámide y ley');

    const timeline = screen.getByRole('region', { name: 'Ubicación temporal: etapas del procedimiento' });
    const phases = ['Preparatoria', 'Selección', 'Adjudicación', 'Ejecución'].map((name) => within(timeline).getByRole('region', { name: `Fase ${name}` }));
    expect(phases.map((phase) => within(phase).getAllByRole('listitem').length)).toEqual([6, 5, 3, 4]);
    expect(within(phases[1]!).getByRole('list')).toHaveAttribute('start', '7');
    expect(within(phases[3]!).getByText('10% en 5 días')).toBeInTheDocument();
    expect(within(phases[3]!).getByText('18')).toBeInTheDocument();
    expect(within(phases[1]!).getByText('5%')).toBeInTheDocument();
    expect(within(timeline).getAllByText('obligatorio')).toHaveLength(2);
    expect(screen.getByRole('figure', { name: 'Mapa conceptual de la Unidad 5' })).toHaveTextContent('Contrato administrativo');
    expect(within(screen.getByRole('region', { name: 'Ejemplos resueltos' })).getAllByRole('article')).toHaveLength(UNITS_BY_ID.U5.solvedExamples.length);
  });

  it.each(UNIT_IDS)('%s tiene mapa conceptual con todos sus nodos y ejemplos resueltos', async (unitId) => {
    const { user } = renderApp();
    await goToTab(user, /Pizarrón y Guía Oral/);
    await selectStudyUnit(user, unitId);
    const unit = UNITS_BY_ID[unitId];
    const map = screen.getByRole('figure', { name: `Mapa conceptual de la Unidad ${unit.number}` });
    for (const branch of unit.conceptMap.branches) {
      expect(within(map).getAllByText(branch.label).length).toBeGreaterThan(0);
      for (const child of branch.children) expect(within(map).getAllByText(child.label).length).toBeGreaterThan(0);
    }
    const examples = screen.getByRole('region', { name: 'Ejemplos resueltos' });
    for (const example of unit.solvedExamples) expect(within(examples).getByText(example.solution)).toBeInTheDocument();
  });
});

describe('Aviso de versión nueva (PWA)', () => {
  afterEach(() => resetPwaUpdateStateForTests());

  it('cuando un Service Worker nuevo toma control muestra el banner de recarga, que se puede posponer', async () => {
    const { user } = renderApp();
    expect(screen.queryByText(/Hay una nueva versión del juego lista/)).not.toBeInTheDocument();
    act(() => notifyUpdateReady());
    const banner = screen.getByText(/Hay una nueva versión del juego lista/).closest('[role="status"]');
    expect(banner).not.toBeNull();
    expect(within(banner as HTMLElement).getByRole('button', { name: 'Recargar ahora' })).toBeInTheDocument();
    await user.click(within(banner as HTMLElement).getByRole('button', { name: 'Más tarde' }));
    expect(screen.queryByText(/Hay una nueva versión del juego lista/)).not.toBeInTheDocument();
  });

  it('si el aviso llegó antes de montar la app, el banner aparece igual', () => {
    notifyUpdateReady();
    renderApp();
    expect(screen.getByText(/Hay una nueva versión del juego lista/)).toBeInTheDocument();
  });
});
