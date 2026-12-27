import { useState, useEffect } from 'react';

// Devolve o valor só depois de ele ficar parado durante "delay" milissegundos.
// Devolve também uma função para atualizar logo (por exemplo, ao carregar Enter).
export function useDebounce(value, delay = 400) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const temporizador = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(temporizador); // se o valor mudar antes, recomeça a contagem
  }, [value, delay]);

  return [debounced, setDebounced];
}