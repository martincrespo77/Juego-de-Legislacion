import { useEffect, useRef, type ReactNode } from 'react';
import { CheckCircle2, Flame, Layers, Map as MapIcon, RotateCcw, Sparkles, Target, TrendingUp, XCircle } from 'lucide-react';
import type { SessionOptions } from '../engine';
import { describeSession, sessionUnit, type SessionResult } from '../app/session';
import type { PendingMistake } from '../app/deck';
import type { Question } from '../types/game';
import { cx, formatPercent } from '../ui/format';
import { Button, Card, LegalRefPill, StarRating } from './ui/primitives';

interface SessionSummaryViewProps {
  readonly result: SessionResult;
  readonly pending: readonly PendingMistake[];
  readonly onReplay: () => void;
  readonly onReviewMistakes: (options: SessionOptions) => void;
  readonly onBackToMap: () => void;
}

function questionHeadline(question: Question): string {
  return question.type === 'true-false' ? question.statement : question.prompt;
}

export function SessionSummaryView({ result, pending, onReplay, onReviewMistakes, onBackToMap }: SessionSummaryViewProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const { summary, finalize, records, rankBefore, rankAfter, session } = result;
  const { title, subtitle } = describeSession(session.options);
  const rankedUp = rankAfter.current.level > rankBefore.current.level;
  const unitId = sessionUnit(session.options);
  const unitPending = unitId ? pending.filter((p) => p.question.unitId === unitId).length : 0;

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  return (
    <div className="space-y-5" data-testid="session-summary">
      <Card className="space-y-5 text-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-muted">{title} · {subtitle}</p>
          <h2 ref={headingRef} tabIndex={-1} className="mt-1 text-2xl font-extrabold text-ink sm:text-3xl">
            Resumen de la partida
          </h2>
        </div>
        <div className="flex justify-center">
          <StarRating stars={finalize.stars} size="lg" />
        </div>

        <dl className="grid grid-cols-2 gap-3 text-left sm:grid-cols-4">
          <Metric icon={<Target aria-hidden="true" className="h-5 w-5 text-inst" />} label="Precisión" value={formatPercent(finalize.accuracy)} testId="summary-accuracy" />
          <Metric
            icon={<CheckCircle2 aria-hidden="true" className="h-5 w-5 text-ok" />}
            label="Aciertos"
            value={`${summary.correctCount}/${summary.totalCount}`}
            testId="summary-correct"
          />
          <Metric icon={<Sparkles aria-hidden="true" className="h-5 w-5 text-publico" />} label="XP ganada" value={`+${summary.xpEarned}`} testId="summary-xp" />
          <Metric icon={<Flame aria-hidden="true" className="h-5 w-5 text-laboral" />} label="Mejor racha" value={String(summary.maxStreak)} testId="summary-streak" />
        </dl>

        {rankedUp && (
          <p role="status" className="mx-auto flex max-w-lg items-center justify-center gap-2 rounded-xl border-2 border-publico bg-publico-soft px-4 py-3 font-bold text-publico">
            <TrendingUp aria-hidden="true" className="h-5 w-5" />
            ¡Subiste de rango! Ahora sos {rankAfter.current.title}.
          </p>
        )}

        <div className="flex flex-wrap justify-center gap-2">
          {unitId && unitPending > 0 && (
            <Button variant="secondary" onClick={() => onReviewMistakes({ mode: 'mistake-review', unitId })} icon={<Layers aria-hidden="true" className="h-4 w-4" />}>
              Repasar errores de {unitId} ({unitPending})
            </Button>
          )}
          {pending.length > 0 && (
            <Button variant="secondary" onClick={() => onReviewMistakes({ mode: 'mistake-review' })} icon={<Layers aria-hidden="true" className="h-4 w-4" />}>
              Repasar errores pendientes ({pending.length})
            </Button>
          )}
          <Button variant="secondary" onClick={onReplay} icon={<RotateCcw aria-hidden="true" className="h-4 w-4" />}>
            Volver a jugar
          </Button>
          <Button onClick={onBackToMap} icon={<MapIcon aria-hidden="true" className="h-4 w-4" />}>
            Volver al Mapa
          </Button>
        </div>
      </Card>

      <Card aria-labelledby="review-title" className="space-y-3">
        <h3 id="review-title" className="text-lg font-bold text-ink">
          Desglose de preguntas
        </h3>
        <ol className="space-y-2">
          {records.map((record, i) => {
            const { question } = record.prepared;
            const ok = record.evaluation.isCorrect;
            return (
              <li key={`${question.id}-${i}`}>
                <details className={cx('group rounded-xl border-l-4 border-y border-r bg-card', ok ? 'border-l-ok border-line' : 'border-l-bad border-line')}>
                  <summary className="flex cursor-pointer items-start gap-2 p-3 text-left">
                    {ok ? (
                      <CheckCircle2 aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-ok" />
                    ) : (
                      <XCircle aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-bad" />
                    )}
                    <span className="flex-1">
                      <span className={cx('mr-2 text-sm font-bold', ok ? 'text-ok' : 'text-bad')}>
                        {i + 1}. {ok ? 'Correcta' : 'Incorrecta'}
                      </span>
                      <span className="font-mono text-xs text-muted">{question.unitId}</span>
                      <span className="block text-sm text-ink">{questionHeadline(question)}</span>
                    </span>
                  </summary>
                  <div className="space-y-2 border-t border-line p-3">
                    <p className="font-serif leading-relaxed text-ink">{question.explanation}</p>
                    <LegalRefPill>{question.legalRef}</LegalRefPill>
                  </div>
                </details>
              </li>
            );
          })}
        </ol>
      </Card>
    </div>
  );
}

function Metric({ icon, label, value, testId }: { readonly icon: ReactNode; readonly label: string; readonly value: string; readonly testId: string }) {
  return (
    <div className="rounded-xl bg-surface p-3">
      <dt className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-muted">
        {icon}
        {label}
      </dt>
      <dd className="mt-1 font-mono text-xl font-semibold text-ink" data-testid={testId}>
        {value}
      </dd>
    </div>
  );
}
