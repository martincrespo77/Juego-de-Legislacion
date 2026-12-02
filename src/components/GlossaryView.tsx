import { useDeferredValue, useId, useMemo, useState } from 'react';
import { BookMarked, Search } from 'lucide-react';
import { GLOSSARY_ITEMS, UNITS_BY_ID } from '../data';
import { UNIT_IDS, type UnitId } from '../types/game';
import { BRANCH_THEME } from '../ui/theme';
import { cx, normalizeForSearch } from '../ui/format';
import { Card } from './ui/primitives';
import { useAudio } from '../hooks/useAudio';

type UnitFilter = 'all' | UnitId;

const SEARCH_INDEX = GLOSSARY_ITEMS.map((item) => ({
  item,
  haystack: normalizeForSearch(`${item.term} ${item.meaning} ${item.example}`),
})).sort((a, b) => a.item.term.localeCompare(b.item.term, 'es'));

export function GlossaryView() {
  const [query, setQuery] = useState('');
  const [unitFilter, setUnitFilter] = useState<UnitFilter>('all');
  const { playClick } = useAudio();
  const deferredQuery = useDeferredValue(query);
  const searchId = useId();
  const unitId = useId();

  const results = useMemo(() => {
    const needle = normalizeForSearch(deferredQuery);
    return SEARCH_INDEX.filter(
      ({ item, haystack }) => (unitFilter === 'all' || item.unitId === unitFilter) && (needle === '' || haystack.includes(needle)),
    ).map(({ item }) => item);
  }, [deferredQuery, unitFilter]);

  return (
    <div className="space-y-5">
      <Card className="space-y-4" aria-labelledby="glossary-title">
        <h2 id="glossary-title" className="flex items-center gap-2 text-xl font-extrabold text-ink">
          <BookMarked aria-hidden="true" className="h-6 w-6 text-inst" />
          Glosario técnico y latino
        </h2>
        <div className="grid gap-3 sm:grid-cols-[1fr_12rem]">
          <div>
            <label htmlFor={searchId} className="mb-1 block text-sm font-semibold text-ink">
              Buscar término
            </label>
            <div className="relative">
              <Search aria-hidden="true" className="pointer-events-none absolute top-1/2 left-3 h-5 w-5 -translate-y-1/2 text-muted" />
              <input
                id={searchId}
                type="search"
                value={query}
                maxLength={80}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Ej.: mora, pacta sunt servanda, licitación"
                className="min-h-11 w-full rounded-lg border border-line bg-card py-2 pr-3 pl-10 text-ink placeholder:text-[#5B6676]"
              />
            </div>
          </div>
          <div>
            <label htmlFor={unitId} className="mb-1 block text-sm font-semibold text-ink">
              Unidad
            </label>
            <select
              id={unitId}
              value={unitFilter}
              onChange={(e) => {
                playClick();
                setUnitFilter(e.target.value as UnitFilter);
              }}
              className="min-h-11 w-full rounded-lg border border-line bg-card px-3 py-2 text-ink"
            >
              <option value="all">Todas</option>
              {UNIT_IDS.map((id) => (
                <option key={id} value={id}>
                  {id}
                </option>
              ))}
            </select>
          </div>
        </div>
        <p className="text-sm text-muted" role="status" data-testid="glossary-count">
          {results.length} de {GLOSSARY_ITEMS.length} términos
        </p>
      </Card>

      {results.length === 0 ? (
        <Card>
          <p className="text-ink">No hay términos que coincidan con la búsqueda.</p>
        </Card>
      ) : (
        <ul className="grid gap-3 md:grid-cols-2" aria-label="Términos del glosario">
          {results.map((item) => {
            const theme = BRANCH_THEME[UNITS_BY_ID[item.unitId].branch];
            return (
              <li key={item.id} data-testid="glossary-item" className="space-y-2 rounded-2xl border border-line bg-card p-4 shadow-card">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-lg font-bold text-ink">{item.term}</h3>
                  <span className={cx('rounded-md px-2 py-0.5 font-mono text-xs font-medium', theme.soft, theme.text)}>{item.unitId}</span>
                </div>
                <p className="text-ink">{item.meaning}</p>
                <p className="rounded-lg bg-surface p-2.5 font-serif text-sm leading-relaxed text-ink">
                  <span className="font-sans font-semibold">Ejemplo: </span>
                  {item.example}
                </p>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
