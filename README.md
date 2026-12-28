# Explorador de Países — M7 Tarefa Final

SPA em React (Vite) que pesquisa países através da API pública [countries.dev](https://countries.dev), com pesquisa com debounce, filtros, ordenação, paginação no cliente, estados de UI, fetch robusto e persistência em `localStorage`.

## API escolhida

- **API**: countries.dev
- **Documentação**: https://countries.dev
- **Endpoints usados**:
  - `GET https://countries.dev/countries` — lista completa de países
  - `GET https://countries.dev/name/{query}` — pesquisa por nome (404 = sem resultados)

### Campos extraídos do JSON

- `name.common` (string) — nome comum
- `name.official` (string) — nome oficial
- `capital[0]` (string) — capital
- `region` (string) — região
- `population` (number) — população
- `area` (number) — área em km²
- `flags.png` / `flags.svg` (URL) — bandeira
- `cca3` / `cca2` (string) — identificador único (usado nos favoritos)

### Contrato API ↔ UI

- Query: `q` (pesquisa), `region`, `sort`, `order`, `pageSize`
- Headers: `Accept: application/json`
- Formato aceite: `[]` ou `{ data: [] }` (normalizado em `normalizeList.js`)
- Erros: `ApiError` com `tipo` (`TIMEOUT`, `CANCELADO`, `REDE`, `HTTP`, `JSON_INVALIDO`)
- `404` na pesquisa é tratado como lista vazia (`empty`)

## Como correr em dev

```bash
npm install
npm run dev