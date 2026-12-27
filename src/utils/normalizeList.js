// A API pode devolver a lista de várias maneiras. Aqui ficam todas iguais.
// Aceita: []  |  { data: [] }  |  { results: [] }  |  um só país (objeto)

// Põe um país no formato que a interface usa (com valores por defeito)
function normalizeCountry(raw) {
  const flags = raw.flags || {};
  // a bandeira pode vir em flags.svg, flags.png ou (nalguns casos) em flag
  let flagUrl = flags.svg || flags.png || '';
  if (!flagUrl && typeof raw.flag === 'string' && raw.flag.startsWith('http')) {
    flagUrl = raw.flag;
  }

  return {
    id: raw.alpha2Code || raw.alpha3Code || raw.name,
    name: raw.name,
    capital: (Array.isArray(raw.capital) ? raw.capital.join(', ') : raw.capital) || '—',
    region: raw.region || '',
    subregion: raw.subregion || '',
    population: typeof raw.population === 'number' ? raw.population : null,
    area: typeof raw.area === 'number' ? raw.area : null,
    currencies: Array.isArray(raw.currencies) ? raw.currencies : [],
    languages: Array.isArray(raw.languages) ? raw.languages : [],
    flagUrl,
  };
}

export function normalizeList(payload) {
  let lista = [];

  if (Array.isArray(payload)) {
    lista = payload;
  } else if (payload && Array.isArray(payload.data)) {
    lista = payload.data;
  } else if (payload && Array.isArray(payload.results)) {
    lista = payload.results;
  } else if (payload && typeof payload === 'object' && payload.name) {
    lista = [payload]; // um só país
  }

  // ignora o que não for um objeto, e os objetos sem nome (não são países)
  return lista
    .filter((item) => item && typeof item === 'object' && typeof item.name === 'string' && item.name !== '')
    .map(normalizeCountry);
}