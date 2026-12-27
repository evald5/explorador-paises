import { useMemo, useState } from 'react';
import { useCountries } from './useCountries.js';
import { useDebounce } from './useDebounce.js';
import { useFilters } from './useFilters.js';
import { getRegions, filterByRegion, sortCountries, paginate } from '../utils/countryList.js';

// Junta tudo o que a página precisa: pesquisa (com debounce), região, ordenação e paginação.
export function useCountryList() {
  const { filters, updateFilters, resetFilters } = useFilters();

  // a pesquisa só chega à API 400 ms depois de o utilizador parar de escrever
  const [query, setQueryNow] = useDebounce(filters.q.trim(), 400);
  const { status, countries, error, retry } = useCountries(query);

  // lista de países: região -> ordenação
  const regions = useMemo(() => getRegions(countries, filters.region), [countries, filters.region]);
  const filtered = useMemo(() => filterByRegion(countries, filters.region), [countries, filters.region]);
  const sorted = useMemo(
    () => sortCountries(filtered, filters.sort, filters.order),
    [filtered, filters.sort, filters.order],
  );

  // a página volta à 1 sempre que mudar a pesquisa, a região, a ordenação ou o tamanho da página
  const chaveFiltros = [filters.q, filters.region, filters.sort, filters.order, filters.pageSize].join('|');
  const [paginaGuardada, setPaginaGuardada] = useState({ chave: chaveFiltros, page: 1 });
  const pedida = paginaGuardada.chave === chaveFiltros ? paginaGuardada.page : 1;
  const pagina = useMemo(() => paginate(sorted, pedida, filters.pageSize), [sorted, pedida, filters.pageSize]);

  // se a região escolhida não tem nenhum país, também é "sem resultados"
  const viewStatus = status === 'success' && sorted.length === 0 ? 'empty' : status;

  return {
    filters,
    updateFilters,
    resetFilters,
    status: viewStatus, // 'loading' | 'error' | 'empty' | 'success'
    error,
    retry,
    regions,
    pageItems: pagina.items, // os países da página atual
    page: pagina.page,
    totalPages: pagina.totalPages,
    total: pagina.total, // quantos países cumprem os filtros
    setPage: (p) => setPaginaGuardada({ chave: chaveFiltros, page: p }),
    searchNow: () => setQueryNow(filters.q.trim()), // para a tecla Enter
  };
}