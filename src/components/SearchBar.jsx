import { useEffect, useRef } from 'react';
import { validateQuery } from '../utils/filters.js';

export function SearchBar({ value, onChange, onSearchNow }) {
  const inputRef = useRef(null);

  useEffect(() => {
    const el = inputRef.current;
    if (!el) return;
    const msg = validateQuery(value);
    el.setCustomValidity(msg || '');
  }, [value]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const el = inputRef.current;
    if (el && !el.reportValidity()) return;
    onSearchNow();
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit} role="search">
      <label htmlFor="search-input" className="sr-only">
        Pesquisar países
      </label>
      <input
        id="search-input"
        ref={inputRef}
        type="search"
        placeholder="Pesquisar país… (Enter para pesquisar já)"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        maxLength={60}
        aria-describedby="search-hint"
      />
      <button type="submit">Pesquisar</button>
      <small id="search-hint" className="hint">
        A pesquisa faz-se automaticamente 400 ms depois de parares de escrever.
      </small>
    </form>
  );
}