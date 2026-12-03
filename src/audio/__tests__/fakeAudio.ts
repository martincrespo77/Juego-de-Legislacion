/**
 * `AudioContext` mínimo para tests: registra nodos, conexiones y automatizaciones
 * de parámetros sin producir sonido.
 */

export type ParamEvent =
  | { readonly kind: 'set'; readonly value: number; readonly time: number }
  | { readonly kind: 'linear'; readonly value: number; readonly time: number }
  | { readonly kind: 'exp'; readonly value: number; readonly time: number }
  | { readonly kind: 'cancel'; readonly time: number };

export class FakeParam {
  value: number;
  readonly events: ParamEvent[] = [];
  constructor(initial = 0) {
    this.value = initial;
  }
  setValueAtTime(value: number, time: number) {
    this.events.push({ kind: 'set', value, time });
    this.value = value;
    return this;
  }
  linearRampToValueAtTime(value: number, time: number) {
    this.events.push({ kind: 'linear', value, time });
    this.value = value;
    return this;
  }
  exponentialRampToValueAtTime(value: number, time: number) {
    if (value <= 0) throw new RangeError('exponentialRamp requiere valor > 0');
    this.events.push({ kind: 'exp', value, time });
    this.value = value;
    return this;
  }
  cancelScheduledValues(time: number) {
    this.events.push({ kind: 'cancel', time });
    return this;
  }
  /** Último valor objetivo programado. */
  get target(): number {
    for (let i = this.events.length - 1; i >= 0; i -= 1) {
      const e = this.events[i];
      if (e && e.kind !== 'cancel') return e.value;
    }
    return this.value;
  }
}

export class FakeNode {
  readonly connections: FakeNode[] = [];
  disconnected = false;
  constructor(readonly kind: string) {}
  connect(target: FakeNode) {
    this.connections.push(target);
    return target;
  }
  disconnect() {
    this.disconnected = true;
  }
}

export class FakeGain extends FakeNode {
  readonly gain = new FakeParam(1);
  constructor() {
    super('gain');
  }
}

export class FakeFilter extends FakeNode {
  type = 'lowpass';
  readonly frequency = new FakeParam(350);
  readonly Q = new FakeParam(1);
  constructor() {
    super('filter');
  }
}

export class FakeOscillator extends FakeNode {
  type = 'sine';
  readonly frequency = new FakeParam(440);
  readonly detune = new FakeParam(0);
  startTime: number | null = null;
  stopTime: number | null = null;
  onended: (() => void) | null = null;
  constructor() {
    super('oscillator');
  }
  start(time = 0) {
    this.startTime = time;
  }
  stop(time = 0) {
    this.stopTime = time;
  }
  /** Simula el fin de la reproducción. */
  end() {
    this.onended?.();
  }
}

export class FakeAudioContext {
  static instances: FakeAudioContext[] = [];
  currentTime = 0;
  state: 'suspended' | 'running' | 'closed' = 'suspended';
  readonly destination = new FakeNode('destination');
  readonly gains: FakeGain[] = [];
  readonly filters: FakeFilter[] = [];
  readonly oscillators: FakeOscillator[] = [];
  resumeCalls = 0;

  constructor() {
    FakeAudioContext.instances.push(this);
  }
  createGain() {
    const node = new FakeGain();
    this.gains.push(node);
    return node;
  }
  createBiquadFilter() {
    const node = new FakeFilter();
    this.filters.push(node);
    return node;
  }
  createOscillator() {
    const node = new FakeOscillator();
    this.oscillators.push(node);
    return node;
  }
  resume() {
    this.resumeCalls += 1;
    this.state = 'running';
    return Promise.resolve();
  }
  suspend() {
    this.state = 'suspended';
    return Promise.resolve();
  }
  close() {
    this.state = 'closed';
    return Promise.resolve();
  }
}

export const asAudioContext = (fake: FakeAudioContext) => fake as unknown as AudioContext;
