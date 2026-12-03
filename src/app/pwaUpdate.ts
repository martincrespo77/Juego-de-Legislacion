/**
 * Coordinación de actualizaciones de la PWA.
 *
 * Con `registerType: 'autoUpdate'` el Service Worker nuevo toma control solo
 * (skipWaiting + clientsClaim), pero recargar en silencio en medio de una
 * partida perdería la sesión en curso. Por eso `main.tsx` avisa con un evento
 * y la app muestra un banner: el alumno recarga cuando quiere y nunca queda
 * viendo una versión vieja cacheada sin saberlo.
 */

export const PWA_UPDATE_EVENT = 'ingeniero-legal:update-ready';

/** Cada cuánto se consulta al servidor si hay un Service Worker nuevo (además de al volver a la pestaña). */
export const PWA_UPDATE_CHECK_MS = 30 * 60 * 1000;

let updateReady = false;
let reloading = false;

export function isUpdateReady(): boolean {
  return updateReady;
}

/** Marca que hay una versión nueva lista y avisa a la interfaz (idempotente). */
export function notifyUpdateReady(target: EventTarget = window): void {
  if (updateReady) return;
  updateReady = true;
  target.dispatchEvent(new Event(PWA_UPDATE_EVENT));
}

/** Recarga una única vez aunque se pida varias (evita bucles de recarga). Devuelve si recargó. */
export function reloadForUpdate(reload: () => void = () => window.location.reload()): boolean {
  if (reloading) return false;
  reloading = true;
  reload();
  return true;
}

/** Sólo para tests: vuelve al estado inicial del módulo. */
export function resetPwaUpdateStateForTests(): void {
  updateReady = false;
  reloading = false;
}

interface UpdatableRegistration {
  readonly update: () => Promise<unknown>;
}

/**
 * Consulta periódicamente si hay un Service Worker nuevo y también cada vez que
 * la pestaña vuelve a estar visible. Devuelve una función para detener la consulta.
 */
export function scheduleUpdateChecks(
  registration: UpdatableRegistration,
  doc: Pick<Document, 'addEventListener' | 'removeEventListener' | 'visibilityState'> = document,
  intervalMs: number = PWA_UPDATE_CHECK_MS,
): () => void {
  const check = () => {
    // Sin red la consulta falla: se reintenta en el próximo ciclo.
    registration.update().catch(() => undefined);
  };
  const onVisible = () => {
    if (doc.visibilityState === 'visible') check();
  };
  const timer = setInterval(check, intervalMs);
  doc.addEventListener('visibilitychange', onVisible);
  return () => {
    clearInterval(timer);
    doc.removeEventListener('visibilitychange', onVisible);
  };
}
