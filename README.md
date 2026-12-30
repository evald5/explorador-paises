# Explorador de Países

SPA em React (Vite) que pesquisa, filtra e mostra países através da API pública countries.dev, com favoritos e filtros guardados no `localStorage`. M7 — Tarefa Final (Redes de Comunicação).

Autores: Evaldo Merik e Warley Carrijo


## 1. API escolhida

- **API:** countries.dev (pública, gratuita, sem chave)
- **Documentação:** https://countries.dev/docs
- **Endpoints usados:**
  - `GET https://countries.dev/countries` — lista completa de países
  - `GET https://countries.dev/name/{texto}` — pesquisa por nome (404 = sem resultados)
- **Headers enviados:** `Accept: application/json`

### Campos extraídos do JSON

- `name` (texto) — nome do país
- `alpha2Code` (texto) — código do país, usado como `id` nos favoritos
- `capital` (texto) — capital
- `region` (texto) — região
- `population` (número) — população, formatada com `toLocaleString('pt-PT')`
- `area` (número) — área em km²
- `flags.svg` / `flags.png` (imagem) — bandeira (com imagem de reserva se falhar)

Quando um valor não existe, mostra-se «—».

### Contrato API ↔ UI

- Estado da pesquisa: `q` (texto, máx. 60 caracteres), `region`, `sort` (`name`, `population` ou `area`), `order` (`asc` ou `desc`) e `pageSize` (10, 20 ou 50; é o `limit` do enunciado).
- Resposta aceite: `[]`, `{ data: [] }`, `{ results: [] }` ou um só país (normalizado em `normalizeList.js`).
- Erros: `ApiError` com `tipo` (`TIMEOUT`, `CANCELADO`, `REDE`, `HTTP` ou `JSON_INVALIDO`). O 404 da pesquisa é lista vazia.

## 2. Como correr em dev

```bash
npm install
npm run dev
```

Abrir http://localhost:5173. 

## 3. Funcionalidades

- Pesquisa com debounce de 400 ms e tecla Enter para pesquisar logo. Não aceita texto só com espaços.
- Filtro por região, ordenação por nome, população ou área (crescente e decrescente), e paginação no cliente com 10, 20 ou 50 por página.
- Estados de interface: a carregar, vazio, erro (com «Tentar de novo») e sucesso.
- Fetch robusto: `AbortController`, timeout de 8 s, verificação de `response.ok` antes de ler o JSON e normalização das respostas.
- Favoritos e últimos filtros guardados no `localStorage`.
- Acessibilidade (`label`, `aria-live`, `role="alert"`) e interface responsiva.

## 4. Persistência (localStorage)

| Chave | Conteúdo | Restaurado ao abrir |
|---|---|---|
| `countries:favorites` | lista com os códigos dos países favoritos | sim |
| `countries:filters` | pesquisa, região, ordenação e tamanho da página | sim |

**Como testar:**
1. Abrir a app, marcar 2 ou 3 países com a estrela, escolher uma região e mudar a ordenação.
2. Carregar em F5: os favoritos e os filtros continuam iguais.
3. F12 → Application → Local Storage: ver as duas chaves.
4. Apagar as chaves e carregar em F5: a app volta ao estado inicial.

## 5. Estrutura do projeto

```
src/
  components/  SearchBar, Filters, CountryCard, Pagination, StatusMessage, FavoriteButton
  hooks/       useCountries, useCountryList, useDebounce, useFavorites, useFilters, useLocalStorage
  services/    countriesApi.js
  utils/       fetchJson, normalizeList, errorMessages, countryList, filters, format
  App.jsx, main.jsx, index.css
```

## 6. Divisão de trabalho

- **Evaldo:** o acesso à API e a lógica (`fetchJson`, `normalizeList`, `countriesApi`, os hooks, os filtros, a paginação e o `localStorage`).
- **Warley:** a interface (componentes, CSS, acessibilidade e formatação) e o `App.jsx`.
