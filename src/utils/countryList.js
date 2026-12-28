// Funções para filtrar, ordenar e paginar a lista de países.
// Nenhuma altera a lista original: devolvem sempre uma nova.

// As regiões que existem na lista, sem repetir e por ordem alfabética.
// "extra" garante que a região escolhida continua nas opções.
export function getRegions(countries, extra = '') {
  const regioes = countries.map((c) => c.region).filter(Boolean);
  if (extra && extra !== 'all') regioes.push(extra);
  return [...new Set(regioes)].sort((a, b) => a.localeCompare(b, 'pt'));
}

export function filterByRegion(countries, region) {
  if (!region || region === 'all') return countries;
  return countries.filter((c) => c.region === region);
}

// sort: 'name' | 'population' | 'area'     order: 'asc' | 'desc'
export function sortCountries(countries, sort = 'name', order = 'asc') {
  const campo = ['name', 'population', 'area'].includes(sort) ? sort : 'name';
  const direcao = order === 'desc' ? -1 : 1;

  return [...countries].sort((a, b) => {
    if (campo === 'name') {
      return a.name.localeCompare(b.name, 'pt') * direcao; // 'pt' respeita os acentos
    }

    const x = a[campo];
    const y = b[campo];
    // os países sem valor ficam sempre no fim, nos dois sentidos
    if (x === null && y === null) return 0;
    if (x === null) return 1;
    if (y === null) return -1;
    return (x - y) * direcao;
  });
}

// Devolve só os países da página pedida (e corrige a página se estiver fora dos limites)
export function paginate(items, page, pageSize) {
  const total = items.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const current = Math.min(Math.max(1, page), totalPages);
  const start = (current - 1) * pageSize;

  return {
    items: items.slice(start, start + pageSize),
    page: current,
    totalPages,
    total,
  };
}