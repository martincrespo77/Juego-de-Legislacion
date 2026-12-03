import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  PWA_UPDATE_CHECK_MS,
  PWA_UPDATE_EVENT,
  isUpdateReady,
  notifyUpdateReady,
  reloadForUpdate,
  resetPwaUpdateStateForTests,
  scheduleUpdateChecks,
} from '../pwaUpdate';

beforeEach(() => resetPwaUpdateStateForTests());
afterEach(() => {
  vi.useRealTimers();
  resetPwaUpdateStateForTests();
});

describe('aviso de versión nueva de la PWA', () => {
  it('notifyUpdateReady marca el estado y dispara el evento una sola vez', () => {
    const target = new EventTarget();
    const listener = vi.fn();
    target.addEventListener(PWA_UPDATE_EVENT, listener);
    expect(isUpdateReady()).toBe(false);
    notifyUpdateReady(target);
    notifyUpdateReady(target);
    expect(isUpdateReady()).toBe(true);
    expect(listener).toHaveBeenCalledTimes(1);
  });

  it('reloadForUpdate recarga una única vez aunque se pida varias (sin bucles)', () => {
    const reload = vi.fn();
    expect(reloadForUpdate(reload)).toBe(true);
    expect(reloadForUpdate(reload)).toBe(false);
    expect(reload).toHaveBeenCalledTimes(1);
  });
});

describe('scheduleUpdateChecks', () => {
  it('consulta por intervalo y al volver a la pestaña; se detiene al limpiar', () => {
    vi.useFakeTimers();
    const update = vi.fn(() => Promise.resolve());
    const doc = Object.assign(new EventTarget(), { visibilityState: 'hidden' as DocumentVisibilityState });
    const stop = scheduleUpdateChecks({ update }, doc as unknown as Document);

    vi.advanceTimersByTime(PWA_UPDATE_CHECK_MS);
    expect(update).toHaveBeenCalledTimes(1);

    doc.dispatchEvent(new Event('visibilitychange'));
    expect(update).toHaveBeenCalledTimes(1);
    doc.visibilityState = 'visible';
    doc.dispatchEvent(new Event('visibilitychange'));
    expect(update).toHaveBeenCalledTimes(2);

    stop();
    vi.advanceTimersByTime(PWA_UPDATE_CHECK_MS * 3);
    doc.dispatchEvent(new Event('visibilitychange'));
    expect(update).toHaveBeenCalledTimes(2);
  });

  it('una consulta fallida (sin red) no rompe', async () => {
    vi.useFakeTimers();
    const update = vi.fn(() => Promise.reject(new Error('offline')));
    const stop = scheduleUpdateChecks({ update }, new EventTarget() as unknown as Document, 1000);
    vi.advanceTimersByTime(1000);
    await Promise.resolve();
    expect(update).toHaveBeenCalledTimes(1);
    stop();
  });
});
