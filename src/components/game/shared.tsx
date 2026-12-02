import type { ReactNode } from 'react';
import { Check, X } from 'lucide-react';
import type { UserAnswer } from '../../engine';
import type { AnswerRecord } from '../../app/session';
import { cx, optionLetter } from '../../ui/format';

export interface QuestionViewProps<Q> {
  readonly question: Q;
  /** Permutación de presentación: la posición visual `p` muestra el índice canónico `displayOrder[p]`. */
  readonly displayOrder: readonly number[];
  /** Presente cuando la pregunta ya fue corregida. */
  readonly record: AnswerRecord | undefined;
  readonly onSubmit: (answer: UserAnswer) => void;
}

export type OptionState = 'idle' | 'selected' | 'correct' | 'wrong' | 'dimmed';

const OPTION_STATE_CLASSES: Readonly<Record<OptionState, string>> = {
  idle: 'border-line bg-card hover:border-inst hover:bg-surface',
  selected: 'border-inst bg-inst-soft ring-2 ring-inst',
  correct: 'border-ok bg-ok-soft ring-2 ring-ok',
  wrong: 'border-bad bg-bad-soft ring-2 ring-bad',
  dimmed: 'border-line bg-card opacity-80',
};

const OPTION_STATE_NOTES: Partial<Record<OptionState, { readonly text: string; readonly icon: ReactNode; readonly className: string }>> = {
  correct: { text: 'Respuesta correcta', icon: <Check aria-hidden="true" className="h-4 w-4" />, className: 'text-ok' },
  wrong: { text: 'Tu respuesta', icon: <X aria-hidden="true" className="h-4 w-4" />, className: 'text-bad' },
};

interface OptionButtonProps {
  readonly position: number;
  readonly label?: string;
  readonly text: string;
  readonly state: OptionState;
  readonly disabled: boolean;
  readonly pressed: boolean;
  readonly onSelect: () => void;
}

/** Opción seleccionable (MC, caso y fundamento V/F). */
export function OptionButton({ position, label, text, state, disabled, pressed, onSelect }: OptionButtonProps) {
  const note = OPTION_STATE_NOTES[state];
  return (
    <button
      type="button"
      aria-pressed={pressed}
      disabled={disabled}
      onClick={onSelect}
      data-option-position={position}
      className={cx(
        'flex w-full cursor-pointer items-start gap-3 rounded-xl border-2 p-3 text-left motion-safe:transition-colors sm:p-4',
        'disabled:cursor-default disabled:opacity-100',
        OPTION_STATE_CLASSES[state],
      )}
    >
      <span
        aria-hidden="true"
        className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-surface font-mono text-sm font-medium text-ink"
      >
        {label ?? optionLetter(position)}
      </span>
      <span className="flex-1">
        <span className="sr-only">{`Opción ${label ?? optionLetter(position)}: `}</span>
        <span className="text-[0.95rem] leading-relaxed text-ink">{text}</span>
        {note && (
          <span className={cx('mt-1 flex items-center gap-1 text-sm font-semibold', note.className)}>
            {note.icon}
            {note.text}
          </span>
        )}
      </span>
    </button>
  );
}

/** Estado visual de una opción tras corregir. */
export function resolveOptionState(params: {
  readonly answered: boolean;
  readonly isCorrectOption: boolean;
  readonly isChosen: boolean;
}): OptionState {
  if (!params.answered) return params.isChosen ? 'selected' : 'idle';
  if (params.isCorrectOption) return 'correct';
  return params.isChosen ? 'wrong' : 'dimmed';
}

export function PromptText({ children }: { readonly children: ReactNode }) {
  return <p className="font-serif text-lg leading-relaxed text-ink sm:text-xl">{children}</p>;
}
