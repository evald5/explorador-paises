import { useCountryList } from './hooks/useCountryList.js';
import { useFavorites } from './hooks/useFavorites.js';
import { SearchBar } from './components/SearchBar.jsx';
import { Filters } from './components/Filters.jsx';
import { CountryCard } from './components/CountryCard.jsx';
import { Pagination } from './components/Pagination.jsx';
import { StatusMessage } from './components/StatusMessage.jsx';
import './index.css';

function App() {
  const {
    filters,
    updateFilters,
    resetFilters,
    status,
    error,
    retry,
    regions,
    pageItems,
    page,
    totalPages,
    total,
    setPage,
    searchNow,
  } = useCountryList();

  const { isFavorite, toggleFavorite } = useFavorites();

  return (
    <div className="app">
      <header className="app-header">
        <h1>🌍 Explorador de Países</h1>
        <p className="subtitle">Pesquisa, filtra e guarda os teus países favoritos.</p>
      </header>

      <SearchBar
        value={filters.q}
        onChange={(q) => updateFilters({ q })}
        onSearchNow={searchNow}
      />

      <Filters
        regions={regions}
        filters={filters}
        onChange={updateFilters}
        onReset={resetFilters}
      />

      <main>
        <StatusMessage status={status} error={error} onRetry={retry} />

        {status === 'success' && (
          <>
            <section className="results" aria-label="Resultados">
              {pageItems.map((c) => {
                const code = c.cca3 || c.cca2 || c.name?.common;
                return (
                  <CountryCard
                    key={code}
                    country={c}
                    isFavorite={isFavorite(code)}
                    onToggleFavorite={() => toggleFavorite(code)}
                  />
                );
              })}
            </section>

            <Pagination
              page={page}
              totalPages={totalPages}
              total={total}
              onChange={setPage}
            />
          </>
        )}
      </main>

      <footer className="app-footer">
        <p>
          Dados de{' '}
          <a href="https://countries.dev" target="_blank" rel="noreferrer">
            countries.dev
          </a>{' '}
          · M7 Tarefa Final
        </p>
      </footer>
    </div>
  );
}

export default App;