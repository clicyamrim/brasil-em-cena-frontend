
const API = import.meta.env.VITE_API_URL || "https://brasil-em-cena-backend.onrender.com";

async function pedir(url, opcoes) {
  let resposta;

  try {
    resposta = await fetch(url, opcoes);
  } catch {
    throw new Error(
      "Não foi possível conectar à API. Verifique se o backend está rodando."
    );
  }

  const dados = await resposta.json().catch(() => ({}));

  if (!resposta.ok) {
    const erro = new Error(dados.erro || "Erro na requisição");
    erro.status = resposta.status;
    throw erro;
  }

  return dados;
}

function cabecalhoAutenticado() {
  const token = localStorage.getItem("token");
  return token ? { Authorization: `Bearer ${token}` } : {};
}

// Eixos
export function listarEixos() {
  return pedir(`${API}/api/eixos`);
}

// Filmes
export function listarFilmes({ eixo, q } = {}) {
  const params = new URLSearchParams();

  if (eixo) params.append("eixo", eixo);
  if (q) params.append("q", q);

  return pedir(`${API}/api/filmes?${params}`);
}

export function buscarFilme(slug) {
  return pedir(`${API}/api/filmes/${slug}`);
}

// Sugestões
export function enviarSugestao(dados) {
  return pedir(`${API}/api/sugestoes`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...cabecalhoAutenticado(),
    },
    body: JSON.stringify(dados),
  });
}

export function listarSugestoes() {
  return pedir(`${API}/api/sugestoes`, {
    headers: cabecalhoAutenticado(),
  });
}

export function editarSugestao(id, dados) {
  return pedir(`${API}/api/sugestoes/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      ...cabecalhoAutenticado(),
    },
    body: JSON.stringify(dados),
  });
}

export function excluirSugestao(id) {
  return pedir(`${API}/api/sugestoes/${id}`, {
    method: "DELETE",
    headers: cabecalhoAutenticado(),
  });
}

// Cadastro
export function cadastrarUsuario({ nome, email, senha }) {
  return pedir(`${API}/api/auth/cadastro`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ nome, email, senha }),
  });
}

// Login
export function loginUsuario({ email, senha }) {
  return pedir(`${API}/api/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, senha }),
  });
}
