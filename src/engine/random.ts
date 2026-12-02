/** Generador aleatorio inyectable: debe devolver valores en [0, 1). */
export type Rng = () => number;

/**
 * Índice entero en [0, n). Defensivo ante RNGs que devuelvan valores fuera
 * de rango (1, negativos, NaN, Infinity): nunca produce un índice inválido.
 */
export function randomIndex(n: number, rng: Rng): number {
  if (n <= 1) return 0;
  const raw = rng();
  const r = Number.isFinite(raw) ? Math.min(Math.max(raw, 0), 1 - Number.EPSILON) : 0;
  return Math.floor(r * n);
}

/** Fisher–Yates sobre una copia; nunca muta la entrada. */
export function shuffle<T>(items: readonly T[], rng: Rng = Math.random): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = randomIndex(i + 1, rng);
    const a = result[i] as T;
    result[i] = result[j] as T;
    result[j] = a;
  }
  return result;
}

/**
 * Mezcla garantizando que el resultado difiera de `items` (según `equals`)
 * siempre que exista al menos un par de elementos distintos.
 * Si la mezcla coincide con el original, se rota una posición: una secuencia
 * es igual a su rotación por 1 sólo si todos sus elementos son iguales.
 */
export function shuffleAvoidingOriginal<T>(
  items: readonly T[],
  rng: Rng = Math.random,
  equals: (a: T, b: T) => boolean = Object.is,
): T[] {
  const shuffled = shuffle(items, rng);
  const sameAsOriginal = shuffled.every((value, i) => equals(value, items[i] as T));
  if (!sameAsOriginal || shuffled.length < 2) return shuffled;
  const [first, ...rest] = shuffled;
  return [...rest, first as T];
}
