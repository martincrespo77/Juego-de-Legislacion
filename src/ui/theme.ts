import type { LawBranch } from '../types/game';

export interface BranchTheme {
  readonly label: string;
  /** Texto en el color semántico de la rama. */
  readonly text: string;
  /** Fondo suave de la rama. */
  readonly soft: string;
  /** Fondo sólido (barras y acentos). */
  readonly solid: string;
  /** Borde en el color de la rama. */
  readonly border: string;
}

/**
 * Colores semánticos por rama del Derecho. Las clases son literales completos
 * para que Tailwind las detecte en el escaneo estático.
 */
export const BRANCH_THEME: Readonly<Record<LawBranch, BranchTheme>> = {
  base: {
    label: 'Base institucional',
    text: 'text-inst',
    soft: 'bg-inst-soft',
    solid: 'bg-inst',
    border: 'border-inst',
  },
  privado: {
    label: 'Derecho privado',
    text: 'text-privado',
    soft: 'bg-privado-soft',
    solid: 'bg-privado',
    border: 'border-privado',
  },
  publico: {
    label: 'Derecho público',
    text: 'text-publico',
    soft: 'bg-publico-soft',
    solid: 'bg-publico',
    border: 'border-publico',
  },
  laboral: {
    label: 'Derecho laboral',
    text: 'text-laboral',
    soft: 'bg-laboral-soft',
    solid: 'bg-laboral',
    border: 'border-laboral',
  },
};
