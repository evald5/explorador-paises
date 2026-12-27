import { fetchJson } from '../utils/fetchJson.js';
import { normalizeList } from '../utils/normalizeList.js';

const BASE_URL = 'https://countries.dev';

// Todos os países. "options" pode levar { signal } para cancelar o pedido.
export async function getAllCountries(options) {
  const json = await fetchJson(`${BASE_URL}/countries`, options);
  return normalizeList(json);
}

// Países cujo nome contém o texto. Se a API disser 404, é porque não há resultados.
export async function searchCountries(name, options) {
  try {
    const json = await fetchJson(`${BASE_URL}/name/${encodeURIComponent(name)}`, options);
    return normalizeList(json);
  } catch (erro) {
    if (erro.tipo === 'HTTP' && erro.status === 404) return [];
    throw erro;
  }
}