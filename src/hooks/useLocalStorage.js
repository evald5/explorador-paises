import { useState, useEffect } from 'react';

// Funciona como o useState, mas guarda o valor no localStorage e restaura-o ao abrir.
// "validate" (opcional) limpa o valor lido, para o caso de estar estragado.
export function useLocalStorage(key, initialValue, validate = (v) => v) {
  const [value, setValue] = useState(() => {
    try {
      const guardado = window.localStorage.getItem(key);
      if (guardado === null) return initialValue;
      return validate(JSON.parse(guardado));
    } catch {
      return initialValue; // JSON estragado ou localStorage indisponível
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // sem espaço ou bloqueado: a app continua a funcionar, só não guarda
    }
  }, [key, value]);

  return [value, setValue];
}