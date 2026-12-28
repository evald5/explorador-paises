import { useState, useEffect, useRef } from 'react';
import { getAllCountries, searchCountries } from '../services/countriesApi.js';

// Vai buscar os países (todos, ou os que têm "query" no nome).
// Devolve: { status, countries, error, retry }
//   status: 'loading' | 'error' | 'empty' | 'success'
export function useCountries(query) {
  const [tentativa, setTentativa] = useState(0);
  const [resultado, setResultado] = useState({ chave: null, countries: [], error: null });
  const todos = useRef(null); // a lista completa, guardada para não a pedir outra vez

  // cada pesquisa (e cada "tentar de novo") tem a sua chave
  const chave = `${query}|${tentativa}`;

  useEffect(() => {
    const controller = new AbortController(); // cancela o pedido anterior
    const options = { signal: controller.signal };

    async function carregar() {
      if (query === '') {
        if (!todos.current) todos.current = await getAllCountries(options);
        return todos.current;
      }
      return searchCountries(query, options);
    }

    carregar()
      .then((countries) => setResultado({ chave, countries, error: null }))
      .catch((erro) => {
        if (erro.tipo === 'CANCELADO') return; // pedido substituído: ignorar
        setResultado({ chave, countries: [], error: erro });
      });

    return () => controller.abort();
  }, [chave, query]);

  // enquanto o resultado guardado não for o desta pesquisa, está a carregar
  let status = 'loading';
  if (resultado.chave === chave) {
    if (resultado.error) status = 'error';
    else if (resultado.countries.length === 0) status = 'empty';
    else status = 'success';
  }

  return {
    status,
    countries: status === 'success' ? resultado.countries : [],
    error: status === 'error' ? resultado.error : null,
    retry: () => setTentativa((n) => n + 1),
  };
}