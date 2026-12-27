import { useLocalStorage } from './useLocalStorage.js';

const CHAVE = 'countries:favorites';

// só aceita uma lista de textos (os ids dos países)
function limpar(valor) {
  return Array.isArray(valor) ? valor.filter((x) => typeof x === 'string') : [];
}

// Os países favoritos, guardados no localStorage.
export function useFavorites() {
  const [favorites, setFavorites] = useLocalStorage(CHAVE, [], limpar);

  function isFavorite(id) {
    return favorites.includes(id);
  }

  // se já é favorito tira, senão acrescenta
  function toggleFavorite(id) {
    setFavorites((atuais) =>
      atuais.includes(id) ? atuais.filter((x) => x !== id) : [...atuais, id],
    );
  }

  return { favorites, isFavorite, toggleFavorite };
}