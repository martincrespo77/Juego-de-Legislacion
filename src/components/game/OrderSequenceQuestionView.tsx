import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUp, Check, CheckCircle2, ListOrdered, X } from 'lucide-react';
import type { OrderSequenceQuestion } from '../../types/game';
import { useAudio } from '../../hooks/useAudio';
import { cx } from '../../ui/format';
import { Button } from '../ui/primitives';
import { PromptText, type QuestionViewProps } from './shared';

type Direction = 'up' | 'down';

/**
 * Ordenar secuencia. La lista editable arranca en `displayOrder` (nunca igual
 * al orden canónico) y el alumno la reordena con botones Subir/Bajar,
 * accesibles con mouse, toque y teclado.
 */
export function OrderSequenceQuestionView({ question, displayOrder, record, onSubmit }: QuestionViewProps<OrderSequenceQuestion>) {
  /** Índices canónicos en el orden actual propuesto por el alumno. */
  const [order, setOrder] = useState<readonly number[]>(() => [...displayOrder]);
  const [pendingFocus, setPendingFocus] = useState<{ readonly canonical: number; readonly direction: Direction } | null>(null);
  const buttonRefs = useRef(new Map<string, HTMLButtonElement>());
  const { playSelect } = useAudio();
  const answered = record !== undefined;
  const matched = record?.evaluation.matchedPositions;
  const answeredItems = record?.answer.type === 'order-sequence' ? record.answer.orderedItems : undefined;
  const rows: readonly string[] = answeredItems ?? order.map((idx) => question.items[idx] ?? '');

  // Mantiene el foco sobre el ítem movido; si llegó al extremo, pasa al botón opuesto.
  useEffect(() => {
    if (!pendingFocus) return;
    const { canonical, direction } = pendingFocus;
    const preferred = buttonRefs.current.get(`${canonical}-${direction}`);
    const fallback = buttonRefs.current.get(`${canonical}-${direction === 'up' ? 'down' : 'up'}`);
    (preferred && !preferred.disabled ? preferred : fallback)?.focus();
    setPendingFocus(null);
  }, [pendingFocus]);

  const move = (position: number, direction: Direction) => {
    const target = direction === 'up' ? position - 1 : position + 1;
    if (answered || target < 0 || target >= order.length) return;
    const next = [...order];
    const a = next[position] as number;
    next[position] = next[target] as number;
    next[target] = a;
    playSelect();
    setOrder(next);
    setPendingFocus({ canonical: a, direction });
  };

  const confirm = () => {
    if (answered) return;
    onSubmit({ type: 'order-sequence', orderedItems: order.map((idx) => question.items[idx] ?? '') });
  };

  const registerRef = (key: string) => (el: HTMLButtonElement | null) => {
    if (el) buttonRefs.current.set(key, el);
    else buttonRefs.current.delete(key);
  };

  return (
    <div className="space-y-4">
      <PromptText>{question.prompt}</PromptText>
      <p className="flex items-center gap-2 rounded-lg bg-surface px-3 py-2 text-sm font-semibold text-ink">
        <ListOrdered aria-hidden="true" className="h-5 w-5 text-inst" />
        {question.sequenceLabel}
      </p>

      <ol aria-label="Tu orden" className="space-y-2">
        {rows.map((text, position) => {
          const canonical = answered ? position : (order[position] as number);
          const ok = matched?.[position];
          return (
            <li
              key={answered ? `r-${position}` : canonical}
              data-testid="order-row"
              className={cx(
                'flex items-center gap-3 rounded-xl border-2 bg-card p-2.5 sm:p-3',
                !answered && 'border-line',
                answered && ok && 'border-ok bg-ok-soft',
                answered && !ok && 'border-bad bg-bad-soft',
              )}
            >
              <span
                aria-hidden="true"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-surface font-mono text-sm font-medium text-ink"
              >
                {position + 1}
              </span>
              <span className="flex-1 text-[0.95rem] leading-snug text-ink">
                <span className="sr-only">{`Posición ${position + 1}: `}</span>
                {text}
              </span>
              {answered ? (
                <span className={cx('flex items-center gap-1 text-sm font-semibold', ok ? 'text-ok' : 'text-bad')}>
                  {ok ? <Check aria-hidden="true" className="h-5 w-5" /> : <X aria-hidden="true" className="h-5 w-5" />}
                  <span>{ok ? 'Posición correcta' : 'Posición incorrecta'}</span>
                </span>
              ) : (
                <span className="flex shrink-0 gap-1.5">
                  <button
                    type="button"
                    ref={registerRef(`${canonical}-up`)}
                    aria-label={`Subir ${text}`}
                    disabled={position === 0}
                    onClick={() => move(position, 'up')}
                    className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-line bg-card text-inst hover:bg-surface disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ArrowUp aria-hidden="true" className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    ref={registerRef(`${canonical}-down`)}
                    aria-label={`Bajar ${text}`}
                    disabled={position === rows.length - 1}
                    onClick={() => move(position, 'down')}
                    className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-line bg-card text-inst hover:bg-surface disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ArrowDown aria-hidden="true" className="h-5 w-5" />
                  </button>
                </span>
              )}
            </li>
          );
        })}
      </ol>

      {answered && record && !record.evaluation.isCorrect && (
        <section aria-labelledby="canonical-order-title" className="rounded-xl border border-ok bg-ok-soft p-4">
          <h3 id="canonical-order-title" className="mb-2 font-bold text-ok">
            Orden correcto
          </h3>
          <ol className="list-inside list-decimal space-y-1 text-ink" data-testid="canonical-order">
            {question.items.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ol>
        </section>
      )}

      {!answered && (
        <div className="flex justify-end">
          <Button size="lg" onClick={confirm} icon={<CheckCircle2 aria-hidden="true" className="h-5 w-5" />}>
            Confirmar orden
          </Button>
        </div>
      )}
    </div>
  );
}
