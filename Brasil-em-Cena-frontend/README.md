# Brasil em Cena: front-end

Site em React + Vite + React Router. Ele consome a API do repositório do backend (Python, FastAPI e Uvicorn).

## Rodar

```bash
npm install
npm run dev          # http://localhost:5173
```

## Qual API o site usa

O endereço da API vem da variável `VITE_API_URL`.

- **Padrão (sem `.env`):** o site usa a API na sua máquina, em `http://localhost:8000/api`. Suba a API antes (`uvicorn main:app --reload`, no repositório do backend).
- **API em outro endereço:** copie `.env.example` para `.env`, troque o valor de `VITE_API_URL` (terminando em `/api`) e reinicie o `npm run dev`.

Se o site for publicado em algum lugar, coloque a URL dele em `ORIGENS_CORS` no backend, senão o navegador bloqueia as chamadas.

## Estrutura (src)

- `main.jsx`: ponto de entrada (BrowserRouter)
- `App.jsx`: rotas
- `index.css`: estilos globais
- `components/`: Navbar, Footer, FilmeCard, EixoCard, Mensagem
- `pages/`: Home, Filmes, FilmeDetalhe, Eixos, Sugerir, Login, Cadastro
- `context/AuthContext.jsx`: guarda o usuário logado
- `services/api.js`: funções que chamam a API

## Rotas do site

| Rota | O que mostra |
|---|---|
| `/` | início |
| `/filmes` | catálogo (busca + filtro por eixo; aceita `?eixo=regional`) |
| `/filmes/:slug` | detalhes do filme |
| `/eixos` | lista dos cinco eixos |
| `/sugerir` | formulário de sugestão (só logado) |
| `/login` | entrar |
| `/cadastro` | criar conta |
