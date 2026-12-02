import { useState } from 'react';
import { Cpu, Scale } from 'lucide-react';
import { getPlayerRank, loadProfile } from './engine';
import { UNIT_IDS } from './types/game';

/**
 * Placeholder arquitectónico de la Etapa 1: confirma que el motor de dominio
 * está inicializado. La UI completa llega en la Etapa 3.
 */
export default function App() {
  const [profile] = useState(() => loadProfile());
  const rank = getPlayerRank(profile.xp);

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 p-6 text-slate-100">
      <section className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900 p-8 shadow-xl">
        <header className="mb-6 flex items-center gap-3">
          <Scale aria-hidden="true" className="h-8 w-8 text-amber-400" />
          <h1 className="text-2xl font-semibold">Ingeniero Legal — Legislación FIE</h1>
        </header>
        <p className="mb-4 flex items-center gap-2 text-sm text-emerald-400" role="status">
          <Cpu aria-hidden="true" className="h-4 w-4" />
          Motor de juego inicializado
        </p>
        <dl className="grid grid-cols-2 gap-y-2 text-sm">
          <dt className="text-slate-400">Rango</dt>
          <dd data-testid="rank-title">{rank.current.title}</dd>
          <dt className="text-slate-400">XP</dt>
          <dd data-testid="xp">{profile.xp}</dd>
          <dt className="text-slate-400">Unidades</dt>
          <dd data-testid="unit-count">{UNIT_IDS.length}</dd>
        </dl>
      </section>
    </main>
  );
}
