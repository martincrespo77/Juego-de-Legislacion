import { useEffect, useRef, type ReactNode } from 'react';
import { AlertTriangle, ArrowRight, Award, BookOpenCheck, CheckCircle2, Layers, Trophy, XCircle } from 'lucide-react';
import { MASTERY_REQUIRED_STREAK, type TrueFalsePartialFeedback } from '../../engine';
import type { GameMode } from '../../types/game';
import type { AnswerRecord } from '../../app/session';
import { cx } from '../../ui/format';
import { Button, LegalRefPill } from '../ui/primitives';

const PARTIAL_FEEDBACK_TEXT: Readonly<Record<TrueFalsePartialFeedback, string>> = {
  'vf-right-justification-wrong': 'Acertaste el valor de verdad, pero el fundamento elegido es incorrecto.',
  'vf-wrong-justification-right': 'El fundamento es una regla cierta, pero calificaste al revés la afirmación.',
};

function Notice({ tone, icon, children }: { readonly tone: 'info' | 'warn' | 'ok'; readonly icon: ReactNode; readonly children: ReactNode }) {
  return (
    <p
      className={cx(
        'flex items-start gap-2 rounded-lg border px-3 py-2 text-sm font-medium',
        tone === 'info' && 'border-publico bg-publico-soft text-publico',
        tone === 'warn' && 'border-laboral bg-laboral-soft text-laboral',
        tone === 'ok' && 'border-ok bg-ok-soft text-ok',
      )}
    >
      {icon}
      <span>{children}</span>
    </p>
  );
}

function XpLine({ record }: { readonly record: AnswerRecord }) {
  const { base, streak, review, total } = record.xp;
  return (
    <p className="text-sm text-ink" data-testid="answer-xp">
      <span className="font-mono text-base font-semibold text-ok">+{total} XP</span>
      <span className="text-muted">
        {' '}
        (base {base}
        {streak > 0 && ` · bonus por racha +${streak}`}
        {review > 0 && ` · bonus de repaso +${review}`})
      </span>
    </p>
  );
}

interface FeedbackPanelProps {
  readonly record: AnswerRecord;
  readonly mode: GameMode;
  readonly isLast: boolean;
  readonly onNext: () => void;
}

/** Retroalimentación jurídica inmediata tras corregir una respuesta. */
export function FeedbackPanel({ record, mode, isLast, onNext }: FeedbackPanelProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const { question } = record.prepared;
  const correct = record.evaluation.isCorrect;
  const partial = record.evaluation.partialFeedback;

  // Lleva el foco al resultado para lectores de pantalla y para que Enter avance.
  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  return (
    <section
      aria-labelledby="feedback-title"
      data-testid="feedback-panel"
      className={cx('space-y-3 rounded-2xl border-2 p-4 sm:p-5', correct ? 'border-ok bg-card' : 'border-bad bg-card')}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3
          id="feedback-title"
          ref={headingRef}
          tabIndex={-1}
          className={cx('flex items-center gap-2 text-xl font-extrabold', correct ? 'text-ok' : 'text-bad')}
        >
          {correct ? <CheckCircle2 aria-hidden="true" className="h-6 w-6" /> : <XCircle aria-hidden="true" className="h-6 w-6" />}
          {correct ? 'Respuesta correcta' : 'Respuesta incorrecta'}
        </h3>
        {correct && <XpLine record={record} />}
      </div>

      {partial && (
        <Notice tone="warn" icon={<AlertTriangle aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />}>
          {PARTIAL_FEEDBACK_TEXT[partial]}
        </Notice>
      )}

      {!correct && (
        <Notice tone="info" icon={<Layers aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />}>
          {record.deckAfter && record.deckAfter.failCount > 1
            ? `Esta pregunta sigue en el Mazo de Repaso de Errores (fallos acumulados: ${record.deckAfter.failCount}) y su racha de repaso vuelve a 0.`
            : 'Esta pregunta ingresó al Mazo de Repaso de Errores.'}{' '}
          Para retirarla necesitás {MASTERY_REQUIRED_STREAK} aciertos seguidos en modo repaso.
        </Notice>
      )}

      {correct && mode === 'mistake-review' && record.masteredNow && (
        <Notice tone="ok" icon={<Trophy aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />}>
          ¡Concepto dominado! Retirado del Mazo de Errores.
        </Notice>
      )}
      {correct && mode === 'mistake-review' && !record.masteredNow && record.deckAfter && (
        <Notice tone="info" icon={<Award aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />}>
          {record.deckAfter.consecutiveReviewSuccesses}/{MASTERY_REQUIRED_STREAK} aciertos en repaso. Acertala otra vez en
          una sesión de repaso para retirarla del mazo.
        </Notice>
      )}

      <div className="space-y-2 rounded-xl bg-surface p-3 sm:p-4">
        <h4 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-muted">
          <BookOpenCheck aria-hidden="true" className="h-4 w-4" />
          Explicación
        </h4>
        <p className="font-serif leading-relaxed text-ink">{question.explanation}</p>
        <p className="flex flex-wrap items-center gap-2 text-sm text-muted">
          Fuente legal: <LegalRefPill>{question.legalRef}</LegalRefPill>
        </p>
      </div>

      <div className="flex justify-end">
        <Button size="lg" onClick={onNext} icon={<ArrowRight aria-hidden="true" className="h-5 w-5" />}>
          {isLast ? 'Ver resumen de la partida' : 'Siguiente pregunta'}
        </Button>
      </div>
    </section>
  );
}
