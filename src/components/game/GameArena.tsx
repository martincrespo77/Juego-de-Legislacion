import { useEffect, useRef, useState } from 'react';
import { Briefcase, Flame, LogOut, Sparkles } from 'lucide-react';
import {
  MISTAKE_REVIEW_BONUS,
  XP_BY_DIFFICULTY,
  calculateAnswerXp,
  evaluateAnswer,
  getMistakeEntry,
  streakBonus,
  type OutcomeResult,
  type PreparedQuestion,
  type SessionSummary,
  type UserAnswer,
} from '../../engine';
import { UNITS_BY_ID } from '../../data';
import type { Question } from '../../types/game';
import { describeSession, sessionUnit, type ActiveSession, type AnswerRecord } from '../../app/session';
import { useAudio } from '../../hooks/useAudio';
import { useKeyboardShortcuts } from '../../hooks/useKeyboardShortcuts';
import { cx } from '../../ui/format';
import { BRANCH_THEME } from '../../ui/theme';
import { BranchBadge, Button, Card, FirstMidtermBadge } from '../ui/primitives';
import { ChoiceQuestionView } from './ChoiceQuestionView';
import { DiagramQuestionView } from './DiagramQuestionView';
import { FeedbackPanel } from './FeedbackPanel';
import { OrderSequenceQuestionView } from './OrderSequenceQuestionView';
import { TrueFalseQuestionView } from './TrueFalseQuestionView';

const TYPE_LABELS: Readonly<Record<Question['type'], string>> = {
  'multiple-choice': 'Opción múltiple',
  'true-false': 'Verdadero / Falso Justificado',
  'case-study': 'Caso de Ingeniería',
  'order-sequence': 'Ordenar secuencia',
  'diagram-complete': 'Esquema conceptual',
};

const DIFFICULTY_LABELS = { 1: 'Básica', 2: 'Intermedia', 3: 'Avanzada' } as const;

interface QuestionBodyProps {
  readonly prepared: PreparedQuestion;
  readonly record: AnswerRecord | undefined;
  readonly onSubmit: (answer: UserAnswer) => void;
}

/** Despacha cada variante de pregunta a su renderizador (unión discriminada exhaustiva). */
function QuestionBody({ prepared, record, onSubmit }: QuestionBodyProps) {
  const { question, displayOrder } = prepared;
  switch (question.type) {
    case 'multiple-choice':
      return <ChoiceQuestionView question={question} displayOrder={displayOrder} record={record} onSubmit={onSubmit} />;
    case 'case-study':
      return (
        <div className="space-y-4">
          <article aria-label="Expediente del caso" className="rounded-xl border border-line bg-surface p-4">
            <header className="mb-2 flex flex-wrap items-center gap-2">
              <Briefcase aria-hidden="true" className="h-5 w-5 text-inst" />
              <span className="text-sm font-bold uppercase tracking-wide text-inst">Expediente · Caso de Ingeniería</span>
              <span className="rounded-full border border-inst bg-card px-2.5 py-0.5 text-xs font-semibold text-inst">
                Rol: {question.role}
              </span>
            </header>
            <p className="font-serif leading-relaxed text-ink">{question.scenario}</p>
          </article>
          <ChoiceQuestionView question={question} displayOrder={displayOrder} record={record} onSubmit={onSubmit} />
        </div>
      );
    case 'true-false':
      return <TrueFalseQuestionView question={question} displayOrder={displayOrder} record={record} onSubmit={onSubmit} />;
    case 'order-sequence':
      return <OrderSequenceQuestionView question={question} displayOrder={displayOrder} record={record} onSubmit={onSubmit} />;
    case 'diagram-complete':
      return <DiagramQuestionView question={question} displayOrder={displayOrder} record={record} onSubmit={onSubmit} />;
    default: {
      const unreachable: never = question;
      return unreachable;
    }
  }
}

interface GameArenaProps {
  readonly session: ActiveSession;
  /** Registra el resultado en el perfil (una sola vez por pregunta) y lo persiste. */
  readonly onAnswer: (question: Question, isCorrect: boolean) => OutcomeResult;
  /** Cierra la partida (una sola vez por sesión). */
  readonly onComplete: (records: readonly AnswerRecord[], summary: SessionSummary) => void;
  readonly onExit: () => void;
}

export function GameArena({ session, onAnswer, onComplete, onExit }: GameArenaProps) {
  const [index, setIndex] = useState(0);
  const [records, setRecords] = useState<readonly AnswerRecord[]>([]);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [sessionXp, setSessionXp] = useState(0);
  // Guardas contra dobles clics / dobles disparos antes del re-render.
  const answeredRef = useRef(new Set<number>());
  const completedRef = useRef(false);
  const questionRef = useRef<HTMLElement>(null);
  const { playClick, playCorrect, playWrong, playFanfare } = useAudio();

  // Al avanzar, el foco pasa a la nueva pregunta (el panel anterior desaparece).
  useEffect(() => {
    if (index > 0) questionRef.current?.focus();
  }, [index]);

  const { mode } = session.options;
  const total = session.questions.length;
  const prepared = session.questions[index];
  const record = records[index];
  const isLast = index === total - 1;
  const { title, subtitle } = describeSession(session.options);

  const submit = (answer: UserAnswer) => {
    if (!prepared || answeredRef.current.has(index)) return;
    answeredRef.current.add(index);
    const { question } = prepared;
    const evaluation = evaluateAnswer(question, answer);
    const isCorrect = evaluation.isCorrect;
    const xpTotal = calculateAnswerXp({ difficulty: question.difficulty, isCorrect, currentStreak: streak, mode });
    const xp = isCorrect
      ? {
          base: XP_BY_DIFFICULTY[question.difficulty],
          streak: streakBonus(streak),
          review: mode === 'mistake-review' ? MISTAKE_REVIEW_BONUS : 0,
          total: xpTotal,
        }
      : { base: 0, streak: 0, review: 0, total: 0 };
    const outcome = onAnswer(question, isCorrect);
    // Graduar una pregunta del Mazo de Errores merece la fanfarria (reemplaza al acorde de acierto).
    if (outcome.masteredNow) playFanfare();
    else if (isCorrect) playCorrect();
    else playWrong();
    const entry = getMistakeEntry(outcome.profile.mistakeDeck, question.id);
    const nextStreak = isCorrect ? streak + 1 : 0;
    setRecords((prev) => [
      ...prev,
      {
        prepared,
        answer,
        evaluation,
        xp,
        masteredNow: outcome.masteredNow,
        deckAfter: entry ? { failCount: entry.failCount, consecutiveReviewSuccesses: entry.consecutiveReviewSuccesses } : null,
      },
    ]);
    setStreak(nextStreak);
    setMaxStreak((m) => Math.max(m, nextStreak));
    setSessionXp((x) => x + xpTotal);
  };

  const next = () => {
    if (!record) return;
    if (!isLast) {
      playClick();
      setIndex((i) => i + 1);
      return;
    }
    if (completedRef.current) return;
    completedRef.current = true;
    const unitId = sessionUnit(session.options);
    onComplete(records, {
      ...(unitId ? { unitId } : {}),
      correctCount: records.filter((r) => r.evaluation.isCorrect).length,
      totalCount: records.length,
      xpEarned: records.reduce((sum, r) => sum + r.xp.total, 0),
      maxStreak,
    });
  };

  useKeyboardShortcuts((key) => {
    if (key === 'enter' && record) {
      next();
      return true;
    }
    return false;
  });

  if (!prepared) return null;
  const { question } = prepared;
  const unit = UNITS_BY_ID[question.unitId];
  const theme = BRANCH_THEME[unit.branch];
  const progress = ((index + (record ? 1 : 0)) / total) * 100;

  return (
    <div className="space-y-4" data-testid="game-arena">
      <Card className="space-y-3">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-extrabold text-ink sm:text-xl">{title}</h2>
            <p className="text-sm text-muted">{subtitle}</p>
          </div>
          <Button variant="secondary" size="sm" onClick={onExit} icon={<LogOut aria-hidden="true" className="h-4 w-4" />}>
            Abandonar partida
          </Button>
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm font-semibold text-ink">
          <span data-testid="question-counter">
            Pregunta {index + 1} de {total}
          </span>
          <span className="flex items-center gap-1">
            <Flame aria-hidden="true" className="h-4 w-4 text-laboral" />
            Racha: <span data-testid="session-streak">{streak}</span>
          </span>
          <span className="flex items-center gap-1">
            <Sparkles aria-hidden="true" className="h-4 w-4 text-publico" />
            XP de la partida: <span data-testid="session-xp">{sessionXp}</span>
          </span>
        </div>
        <div
          role="progressbar"
          aria-label="Avance de la partida"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress)}
          className="h-2 overflow-hidden rounded-full bg-surface"
        >
          <div className={cx('h-full rounded-full motion-safe:transition-all', theme.solid)} style={{ width: `${progress}%` }} />
        </div>
      </Card>

      <Card className={cx('space-y-4 border-t-4', theme.border)}>
        <article
          ref={questionRef}
          tabIndex={-1}
          data-question-id={question.id}
          data-question-type={question.type}
          aria-label={`Pregunta ${index + 1} de ${total}`}
          className="space-y-4"
        >
          <header className="flex flex-wrap items-center gap-2 text-xs">
            <span className={cx('rounded-md px-2 py-0.5 font-mono font-medium', theme.soft, theme.text)}>{question.unitId}</span>
            <BranchBadge branch={unit.branch} />
            {question.isFirstMidterm && unit.isFirstMidtermUnit && <FirstMidtermBadge />}
            <span className="rounded-full bg-surface px-2.5 py-0.5 font-semibold text-ink">{TYPE_LABELS[question.type]}</span>
            <span className="text-muted">
              {question.topic} · Dificultad {DIFFICULTY_LABELS[question.difficulty]}
            </span>
          </header>
          <QuestionBody key={`${session.id}-${index}`} prepared={prepared} record={record} onSubmit={submit} />
        </article>
      </Card>

      {record && <FeedbackPanel key={`fb-${session.id}-${index}`} record={record} mode={mode} isLast={isLast} onNext={next} />}
    </div>
  );
}
