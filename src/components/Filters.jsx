import { SORT_OPTIONS, ORDER_OPTIONS, PAGE_SIZES } from '../utils/filters.js';

const NOMES_SORT = {
  name: 'Nome',
  population: 'População',
  area: 'Área',
};

export function Filters({ regions, filters, onChange, onReset }) {
  return (
    <section className="filters" aria-label="Filtros e ordenação">
      <div className="field">
        <label htmlFor="f-region">Região</label>
        <select
          id="f-region"
          value={filters.region}
          onChange={(e) => onChange({ region: e.target.value })}
        >
          <option value="all">Todas</option>
          {regions.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
      </div>

      <div className="field">
        <label htmlFor="f-sort">Ordenar por</label>
        <select
          id="f-sort"
          value={filters.sort}
          onChange={(e) => onChange({ sort: e.target.value })}
        >
          {SORT_OPTIONS.map((s) => (
            <option key={s} value={s}>
              {NOMES_SORT[s] || s}
            </option>
          ))}
        </select>
      </div>

      <div className="field">
        <label htmlFor="f-order">Direção</label>
        <select
          id="f-order"
          value={filters.order}
          onChange={(e) => onChange({ order: e.target.value })}
        >
          {ORDER_OPTIONS.map((o) => (
            <option key={o} value={o}>
              {o === 'asc' ? 'Ascendente ↑' : 'Descendente ↓'}
            </option>
          ))}
        </select>
      </div>

      <div className="field">
        <label htmlFor="f-size">Por página</label>
        <select
          id="f-size"
          value={filters.pageSize}
          onChange={(e) => onChange({ pageSize: Number(e.target.value) })}
        >
          {PAGE_SIZES.map((n) => (
            <option key={n} value={n}>
              {n}
            </option>
          ))}
        </select>
      </div>

      <button type="button" className="btn-reset" onClick={onReset}>
        Limpar filtros
      </button>
    </section>
  );
}