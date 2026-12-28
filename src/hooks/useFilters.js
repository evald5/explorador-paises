import { useLocalStorage } from './useLocalStorage.js';
import { DEFAULT_FILTERS, sanitizeFilters } from '../utils/filters.js';

const CHAVE = 'countries:filters';

// Os filtros (pesquisa, região, ordenação e tamanho da página), guardados no localStorage.
export function useFilters() {
  const [filters, setFilters] = useLocalStorage(CHAVE, DEFAULT_FILTERS, sanitizeFilters);

  // muda um ou mais filtros, por exemplo updateFilters({ region: 'Europe' })
  function updateFilters(changes) {
    setFilters((atuais) => sanitizeFilters({ ...atuais, ...changes }));
  }

  function resetFilters() {
    setFilters(DEFAULT_FILTERS);
  }

  return { filters, updateFilters, resetFilters };
}