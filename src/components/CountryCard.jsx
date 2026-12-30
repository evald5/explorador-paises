import { formatText, formatNumber } from '../utils/format.js';
import { FavoriteButton } from './FavoriteButton.jsx';

const FALLBACK_FLAG =
  'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="80" height="56"><rect width="80" height="56" fill="%23e2e8f0"/><text x="50%" y="50%" text-anchor="middle" dy=".3em" font-size="12" fill="%2394a3b8">—</text></svg>';

export function CountryCard({ country, isFavorite, onToggleFavorite }) {
  const nome = formatText(country.name);
  const capital = formatText(country.capital);
  const regiao = formatText(country.region);
  const populacao = formatNumber(country.population);
  const area = formatNumber(country.area);
  const bandeira = country.flagUrl || FALLBACK_FLAG;

  return (
    <article className="country-card">
      <img
        src={bandeira}
        alt={`Bandeira de ${nome}`}
        className="flag"
        loading="lazy"
        onError={(e) => {
          e.currentTarget.onerror = null;
          e.currentTarget.src = FALLBACK_FLAG;
        }}
      />

      <div className="card-body">
        <header className="card-head">
          <h3>{nome}</h3>
          <FavoriteButton
            isFavorite={isFavorite}
            onToggle={onToggleFavorite}
            countryName={nome}
          />
        </header>

        <dl className="meta">
          <div>
            <dt>Capital</dt>
            <dd>{capital}</dd>
          </div>
          <div>
            <dt>Região</dt>
            <dd>{regiao}</dd>
          </div>
          <div>
            <dt>População</dt>
            <dd>{populacao}</dd>
          </div>
          <div>
            <dt>Área (km²)</dt>
            <dd>{area}</dd>
          </div>
        </dl>
      </div>
    </article>
  );
}