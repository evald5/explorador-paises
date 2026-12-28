export function FavoriteButton({ isFavorite, onToggle, countryName }) {
  return (
    <button
      type="button"
      className={`fav-btn ${isFavorite ? 'is-fav' : ''}`}
      onClick={onToggle}
      aria-pressed={isFavorite}
      aria-label={
        isFavorite
          ? `Remover ${countryName} dos favoritos`
          : `Adicionar ${countryName} aos favoritos`
      }
      title={isFavorite ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
    >
      {isFavorite ? '★' : '☆'}
    </button>
  );
}