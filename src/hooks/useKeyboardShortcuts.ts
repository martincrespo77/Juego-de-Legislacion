import { useEffect, useRef } from 'react';

/** Devuelve true si la tecla fue atendida (se cancela la acción por defecto). */
export type ShortcutHandler = (key: string) => boolean;

const EDITABLE_SELECTOR = 'input, textarea, select, [contenteditable="true"], [contenteditable=""]';
const INTERACTIVE_SELECTOR = 'button, a[href], summary, [role="button"], [role="switch"]';

function closest(target: EventTarget | null, selector: string): boolean {
  return target instanceof Element && target.closest(selector) !== null;
}

/**
 * Atajos de teclado no intrusivos:
 * - se ignoran mientras el foco está en un campo editable;
 * - se ignoran con modificadores (Ctrl/Alt/Meta) para no pisar atajos del navegador;
 * - `Enter` sobre un control interactivo se deja al comportamiento nativo
 *   (evita activar dos veces el mismo botón).
 */
export function useKeyboardShortcuts(handler: ShortcutHandler, enabled = true): void {
  const handlerRef = useRef(handler);
  useEffect(() => {
    handlerRef.current = handler;
  });

  useEffect(() => {
    if (!enabled) return undefined;
    const listener = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.repeat || event.ctrlKey || event.metaKey || event.altKey) return;
      if (closest(event.target, EDITABLE_SELECTOR)) return;
      if (event.key === 'Enter' && closest(event.target, INTERACTIVE_SELECTOR)) return;
      if (handlerRef.current(event.key.toLowerCase())) event.preventDefault();
    };
    window.addEventListener('keydown', listener);
    return () => window.removeEventListener('keydown', listener);
  }, [enabled]);
}
