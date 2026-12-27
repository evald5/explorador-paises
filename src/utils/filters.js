// Opções permitidas e valores por defeito dos filtros
export const SORT_OPTIONS = ['name', 'population', 'area'];
export const ORDER_OPTIONS = ['asc', 'desc'];
export const PAGE_SIZES = [10, 20, 50];
export const MAX_QUERY_LENGTH = 60;

export const DEFAULT_FILTERS = {
  q: '',
  region: 'all',
  sort: 'name',
  order: 'asc',
  pageSize: 10,
};

// Garante que o que veio do localStorage é válido.
// O que estiver mal volta ao valor por defeito (para a app nunca partir).
export function sanitizeFilters(raw) {
  const f = raw && typeof raw === 'object' ? raw : {};
  return {
    q: typeof f.q === 'string' ? f.q.slice(0, MAX_QUERY_LENGTH) : DEFAULT_FILTERS.q,
    region: typeof f.region === 'string' && f.region !== '' ? f.region : DEFAULT_FILTERS.region,
    sort: SORT_OPTIONS.includes(f.sort) ? f.sort : DEFAULT_FILTERS.sort,
    order: ORDER_OPTIONS.includes(f.order) ? f.order : DEFAULT_FILTERS.order,
    pageSize: PAGE_SIZES.includes(f.pageSize) ? f.pageSize : DEFAULT_FILTERS.pageSize,
  };
}

// Valida o texto da pesquisa. Devolve uma mensagem de erro, ou '' se estiver bem.
export function validateQuery(texto) {
  if (texto.length > 0 && texto.trim() === '') {
    return 'Escreve pelo menos uma letra (só espaços não conta).';
  }
  if (texto.length > MAX_QUERY_LENGTH) {
    return `A pesquisa pode ter no máximo ${MAX_QUERY_LENGTH} caracteres.`;
  }
  return '';
}