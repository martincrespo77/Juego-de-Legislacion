import { useCallback, useMemo, useRef, useState } from 'react';
import { AlertTriangle, Info, RefreshCw, X } from 'lucide-react';
import {
  buildSessionQuestions,
  finalizeSession,
  getPlayerRank,
  recordQuestionOutcome,
  type OutcomeResult,
  type SessionOptions,
  type SessionSummary,
} from './engine';
import { ALL_QUESTIONS } from './data';
import type { Question, UnitId } from './types/game';
import type { ActiveSession, AnswerRecord, SessionResult, TabId } from './app/session';
import { pendingMistakes } from './app/deck';
import { useProfileStore } from './hooks/useProfileStore';
import { useAudio } from './hooks/useAudio';
import { useUpdateReady } from './hooks/useUpdateReady';
import { reloadForUpdate } from './app/pwaUpdate';
import { AudioProvider } from './audio/AudioProvider';
import { HeaderHud } from './components/HeaderHud';
import { CampaignDashboard } from './components/CampaignDashboard';
import { GameArena } from './components/game/GameArena';
import { SessionSummaryView } from './components/SessionSummaryView';
import { MistakeDeckView } from './components/MistakeDeckView';
import { StudyGuideView } from './components/StudyGuideView';
import { GlossaryView } from './components/GlossaryView';
import { ProfileView } from './components/ProfileView';
import { Button } from './components/ui/primitives';

type Screen =
  | { readonly kind: 'tab'; readonly tab: TabId }
  | { readonly kind: 'game'; readonly session: ActiveSession }
  | { readonly kind: 'summary'; readonly result: SessionResult };

export default function App() {
  return (
    <AudioProvider>
      <AppShell />
    </AudioProvider>
  );
}

function AppShell() {
  const { profile, read, commit } = useProfileStore();
  const { playFanfare } = useAudio();
  const [screen, setScreen] = useState<Screen>({ kind: 'tab', tab: 'campaign' });
  const [studyUnit, setStudyUnit] = useState<UnitId>('U1');
  const [notice, setNotice] = useState<string | null>(null);
  const updateReady = useUpdateReady();
  const [updateDismissed, setUpdateDismissed] = useState(false);
  /** Pestaña a la que se quiere ir mientras hay una partida en curso (pide confirmación). */
  const [pendingTab, setPendingTab] = useState<TabId | null>(null);
  const sessionCounter = useRef(0);
  /** Sesiones ya cerradas: `finalizeSession` corre una única vez por id. */
  const finalizedSessions = useRef(new Set<number>());

  const pending = useMemo(() => pendingMistakes(profile), [profile]);

  const goToTab = useCallback((tab: TabId) => {
    setPendingTab(null);
    setScreen({ kind: 'tab', tab });
    window.scrollTo?.({ top: 0 });
  }, []);

  const startSession = useCallback(
    (options: SessionOptions) => {
      const questions = buildSessionQuestions(ALL_QUESTIONS, read(), options);
      if (questions.length === 0) {
        setNotice(
          options.mode === 'mistake-review'
            ? 'No hay errores pendientes para repasar con los filtros actuales (revisá el Modo Primer Parcial).'
            : 'No hay preguntas disponibles para esta selección.',
        );
        return;
      }
      setNotice(null);
      setPendingTab(null);
      sessionCounter.current += 1;
      setScreen({ kind: 'game', session: { id: sessionCounter.current, options, questions } });
      window.scrollTo?.({ top: 0 });
    },
    [read],
  );

  const handleAnswer = useCallback(
    (question: Question, isCorrect: boolean, session: ActiveSession): OutcomeResult => {
      const outcome = recordQuestionOutcome(read(), question, isCorrect, session.options.mode, Date.now());
      commit(outcome.profile);
      return outcome;
    },
    [read, commit],
  );

  const handleComplete = useCallback(
    (session: ActiveSession, records: readonly AnswerRecord[], summary: SessionSummary) => {
      if (finalizedSessions.current.has(session.id)) return;
      finalizedSessions.current.add(session.id);
      const before = read();
      const finalize = finalizeSession(before, summary);
      commit(finalize.profile);
      const rankBefore = getPlayerRank(before.xp);
      const rankAfter = getPlayerRank(finalize.profile.xp);
      // Cierre con estrellas o ascenso de rango: fanfarria breve.
      if (finalize.stars >= 1 || rankAfter.current.title !== rankBefore.current.title) playFanfare();
      setScreen({
        kind: 'summary',
        result: {
          session,
          records,
          summary,
          finalize,
          rankBefore,
          rankAfter,
        },
      });
      window.scrollTo?.({ top: 0 });
    },
    [read, commit, playFanfare],
  );

  const toggleFirstMidterm = useCallback((next: boolean) => commit({ ...read(), onlyFirstMidtermFilter: next }), [read, commit]);

  const navigate = (tab: TabId) => {
    if (screen.kind === 'game') setPendingTab(tab);
    else goToTab(tab);
  };

  const openStudy = (unitId: UnitId) => {
    setStudyUnit(unitId);
    goToTab('study');
  };

  const activeTab = screen.kind === 'tab' ? screen.tab : null;

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-inst focus:px-4 focus:py-2 focus:text-white"
      >
        Saltar al contenido
      </a>
      <HeaderHud
        profile={profile}
        pendingMistakes={pending.length}
        activeTab={activeTab}
        gameInProgress={screen.kind === 'game'}
        onNavigate={navigate}
      />

      <main id="contenido" className="mx-auto max-w-6xl space-y-4 px-4 py-5 sm:px-6 sm:py-6">
        {updateReady && !updateDismissed && (
          <div
            role="status"
            className="flex flex-wrap items-center gap-3 rounded-xl border border-inst bg-inst-soft px-4 py-3 text-sm font-semibold text-inst"
          >
            <RefreshCw aria-hidden="true" className="h-4 w-4 shrink-0" />
            <span className="flex-1">Hay una nueva versión del juego lista. Recargá para ver el contenido actualizado.</span>
            <Button size="sm" onClick={() => reloadForUpdate()} icon={<RefreshCw aria-hidden="true" className="h-4 w-4" />}>
              Recargar ahora
            </Button>
            <button
              type="button"
              aria-label="Más tarde"
              onClick={() => setUpdateDismissed(true)}
              className="cursor-pointer rounded p-0.5 hover:bg-card"
            >
              <X aria-hidden="true" className="h-4 w-4" />
            </button>
          </div>
        )}
        {pendingTab && screen.kind === 'game' && (
          <div
            role="alertdialog"
            aria-labelledby="leave-title"
            aria-describedby="leave-desc"
            className="space-y-3 rounded-2xl border-2 border-laboral bg-laboral-soft p-4"
          >
            <p id="leave-title" className="flex items-center gap-2 font-bold text-laboral">
              <AlertTriangle aria-hidden="true" className="h-5 w-5" />
              ¿Abandonar la partida en curso?
            </p>
            <p id="leave-desc" className="text-sm text-ink">
              Las respuestas ya confirmadas quedan registradas (incluido el Mazo de Errores), pero la XP y las estrellas de
              la partida sólo se suman al terminarla.
            </p>
            <div className="flex flex-wrap gap-2">
              <Button variant="danger" onClick={() => goToTab(pendingTab)}>
                Abandonar partida
              </Button>
              <Button variant="secondary" onClick={() => setPendingTab(null)}>
                Seguir jugando
              </Button>
            </div>
          </div>
        )}

        {notice && (
          <p role="status" className="flex items-start gap-2 rounded-xl border border-publico bg-publico-soft px-4 py-3 text-sm font-semibold text-publico">
            <Info aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
            <span className="flex-1">{notice}</span>
            <button type="button" aria-label="Cerrar aviso" onClick={() => setNotice(null)} className="cursor-pointer rounded p-0.5 hover:bg-card">
              <X aria-hidden="true" className="h-4 w-4" />
            </button>
          </p>
        )}

        {screen.kind === 'game' && (
          <GameArena
            key={screen.session.id}
            session={screen.session}
            onAnswer={(question, isCorrect) => handleAnswer(question, isCorrect, screen.session)}
            onComplete={(records, summary) => handleComplete(screen.session, records, summary)}
            onExit={() => setPendingTab('campaign')}
          />
        )}

        {screen.kind === 'summary' && (
          <SessionSummaryView
            result={screen.result}
            pending={pending}
            onReplay={() => startSession(screen.result.session.options)}
            onReviewMistakes={startSession}
            onBackToMap={() => goToTab('campaign')}
          />
        )}

        {activeTab === 'campaign' && (
          <CampaignDashboard
            profile={profile}
            pending={pending}
            onToggleFirstMidterm={toggleFirstMidterm}
            onStart={startSession}
            onOpenStudy={openStudy}
          />
        )}
        {activeTab === 'mistakes' && (
          <MistakeDeckView profile={profile} pending={pending} onToggleFirstMidterm={toggleFirstMidterm} onStart={startSession} />
        )}
        {activeTab === 'study' && (
          <StudyGuideView
            unitId={studyUnit}
            onSelectUnit={setStudyUnit}
            onPractice={(unitId) => startSession({ mode: 'unit-campaign', unitId })}
            onPracticeConcepts={(unitId) => startSession({ mode: 'conceptual-oral', unitId })}
          />
        )}
        {activeTab === 'glossary' && <GlossaryView />}
        {activeTab === 'profile' && <ProfileView profile={profile} pendingCount={pending.length} onReplaceProfile={commit} />}
      </main>

      <footer className="mx-auto max-w-6xl px-4 pb-8 text-center text-xs text-muted sm:px-6">
        Material de estudio de la cátedra de Legislación · FIE. El progreso se guarda sólo en este navegador.
      </footer>
    </div>
  );
}
