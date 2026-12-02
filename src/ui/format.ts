/** Redondea un porcentaje 0..100 a entero para mostrar. */
export function formatPercent(value: number): string {
  const safe = Number.isFinite(value) ? Math.min(Math.max(value, 0), 100) : 0;
  return `${Math.round(safe)}%`;
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat('es-AR').format(Number.isFinite(value) ? value : 0);
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'] as const;

export function optionLetter(position: number): string {
  return OPTION_LETTERS[position] ?? String(position + 1);
}

/** Minúsculas sin tildes, para búsquedas tolerantes. */
export function normalizeForSearch(text: string): string {
  return text.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
}

/** Quita el marcador tipográfico ★ de los textos del banco al usarlos como rótulo (la UI usa íconos SVG). */
export function stripDecorations(text: string): string {
  return text.replace(/\s*★\s*/g, ' ').trim();
}

/** Une clases CSS ignorando valores falsy. */
export function cx(...parts: ReadonlyArray<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ');
}
