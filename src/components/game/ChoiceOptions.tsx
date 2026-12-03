import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import type { OptionIndex } from '../../types/game';
import { useAudio } from '../../hooks/useAudio';
import { useKeyboardShortcuts } from '../../hooks/useKeyboardShortcuts';
import { Button } from '../ui/primitives';
import { OptionButton, resolveOptionState } from './shared';

export interface OptionSelection {
  /** Posición visual elegida antes de confirmar (null si no hay). */
  readonly selectedPosition: number | null;
  /** Índice canónico de la opción elegida antes de confirmar (para vistas previas). */
  readonly selectedCanonical: OptionIndex | undefined;
  readonly choose: (position: number) => void;
  readonly confirm: () => void;
}

/**
 * Selección de una opción entre 4 respetando `displayOrder`: atajos 1–4 y
 * Enter, SFX de selección y traducción de la posición visual al índice
 * canónico antes de enviar. Compartido por MC, caso práctico y esquemas.
 */
export function useOptionSelection(params: {
  readonly displayOrder: readonly number[];
  readonly answered: boolean;
  readonly onConfirm: (canonical: OptionIndex) => void;
}): OptionSelection {
  const { displayOrder, answered, onConfirm } = params;
  const [selectedPosition, setSelectedPosition] = useState<number | null>(null);
  const { playSelect } = useAudio();

  const choose = (position: number) => {
    if (answered || position < 0 || position >= displayOrder.length) return;
    playSelect();
    setSelectedPosition(position);
  };

  const confirm = () => {
    if (answered || selectedPosition === null) return;
    const canonical = displayOrder[selectedPosition];
    if (canonical === undefined) return;
    onConfirm(canonical as OptionIndex);
  };

  useKeyboardShortcuts((key) => {
    if (answered) return false;
    const n = Number(key);
    if (Number.isInteger(n) && n >= 1 && n <= displayOrder.length) {
      choose(n - 1);
      return true;
    }
    if (key === 'enter' && selectedPosition !== null) {
      confirm();
      return true;
    }
    return false;
  });

  const selectedCanonical = selectedPosition === null ? undefined : (displayOrder[selectedPosition] as OptionIndex | undefined);
  return { selectedPosition, selectedCanonical, choose, confirm };
}

interface ChoiceOptionsProps {
  readonly options: readonly string[];
  readonly correctIndex: OptionIndex;
  readonly displayOrder: readonly number[];
  readonly selection: OptionSelection;
  /** Índice canónico respondido (sólo tras corregir). */
  readonly answeredCanonical: number | undefined;
  readonly answered: boolean;
}

/** Grupo "Opciones de respuesta" + botón Confirmar. */
export function ChoiceOptions({ options, correctIndex, displayOrder, selection, answeredCanonical, answered }: ChoiceOptionsProps) {
  return (
    <>
      <div role="group" aria-label="Opciones de respuesta" className="grid gap-2.5">
        {displayOrder.map((canonical, position) => {
          const isChosen = answered ? answeredCanonical === canonical : selection.selectedPosition === position;
          return (
            <OptionButton
              key={canonical}
              position={position}
              text={options[canonical] ?? ''}
              pressed={isChosen}
              disabled={answered}
              onSelect={() => selection.choose(position)}
              state={resolveOptionState({ answered, isChosen, isCorrectOption: canonical === correctIndex })}
            />
          );
        })}
      </div>
      {!answered && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="hidden text-sm text-muted sm:block">Atajos: teclas 1 a 4 para elegir, Enter para confirmar.</p>
          <Button
            size="lg"
            onClick={selection.confirm}
            disabled={selection.selectedPosition === null}
            icon={<CheckCircle2 aria-hidden="true" className="h-5 w-5" />}
          >
            Confirmar respuesta
          </Button>
        </div>
      )}
    </>
  );
}
