# Explorador de Países — M7 Tarefa Final

SPA em React (Vite) que pesquisa países através da API pública [countries.dev](https://countries.dev), com pesquisa com debounce (400 ms), filtros, ordenação, paginação no cliente, estados de UI (loading, empty, error, success), fetch robusto (AbortController, timeout, validação de `response.ok`) e persistência em `localStorage`.

## API escolhida

- **API**: countries.dev
- **Documentação**: https://countries.dev
- **Endpoints usados**:
  - `GET https://countries.dev/countries` — lista completa de países
  - `GET https://countries.dev/name/{query}` — pesquisa por nome (404 é tratado como lista vazia)

### Campos extraídos do JSON

- `name` (string) — nome do país
- `alpha2Code` (string) — código do país, usado como `id` nos favoritos
- `capital` (string) — capital
- `region` (string) — região
- `population` (number) — população
- `area` (number) — área em km²
- `flags.png` / `flags.svg` (URL) — bandeira

### Contrato API ↔ UI

- Query params (cliente): `q` (pesquisa), `region`, `sort` (`name` | `population` | `area`), `order` (`asc` | `desc`), `pageSize` (`10` | `20` | `50`)
- Headers enviados: `Accept: application/json`
- Formato de resposta aceite: `[]` ou `{ data: [] }` (normalizado em `normalizeList.js`)
- Erros tratados: `ApiError` com `tipo` (`TIMEOUT`, `CANCELADO`, `REDE`, `HTTP`, `JSON_INVALIDO`)
- `404` na pesquisa por nome é tratado como lista vazia (`empty`)

## Como correr em dev

```bash
npm install
npm run dev