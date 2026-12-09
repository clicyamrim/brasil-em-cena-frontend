// Por padrão usa a API rodando na sua máquina (uvicorn main:app --reload).
// Se a API estiver em outro endereço, crie o arquivo .env com VITE_API_URL=https://.../api
const API = import.meta.env.VITE_API_URL || "http://localhost:8000/api";
async function pedir(url, opcoes) {
  let resposta;
  try {
    resposta = await fetch(url, opcoes);
  } catch {
    throw new Error("Não foi possível conectar à API. Verifique se o backend está rodando (uvicorn main:app --reload na pasta backend).");
  }
  const dados = await resposta.json().catch(() => ({}));
  if (!resposta.ok) {
    const erro = new Error(dados.erro || "Erro na requisição");
    erro.status = resposta.status; // permite tratar 401 (sessão expirada)
    throw erro;
  }
  return dados;
}

function cabecalhoAutenticado() {
  const token = localStorage.getItem("token");
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export function listarEixos() {
  return pedir(`${API}/eixos`);
}

export function listarFilmes({ eixo, q } = {}) {
  const params = new URLSearchParams();
  if (eixo) params.append("eixo", eixo);
  if (q) params.append("q", q);
  return pedir(`${API}/filmes?${params}`);
}

export function buscarFilme(slug) {
  return pedir(`${API}/filmes/${slug}`);
}

export function enviarSugestao(dados) {
  return pedir(`${API}/sugestoes`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...cabecalhoAutenticado() },
    body: JSON.stringify(dados),
  });
}
// Lista as sugestões do usuário logado (o admin recebe todas; a tela filtra as dele)
export function listarSugestoes() {
  return pedir(`${API}/sugestoes`, { headers: cabecalhoAutenticado() });
}

// Só o autor pode editar a própria sugestão (a API responde 403 para os outros)
export function editarSugestao(id, dados) {
  return pedir(`${API}/sugestoes/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json", ...cabecalhoAutenticado() },
    body: JSON.stringify(dados),
  });
}

// O autor (ou o admin) pode excluir; a API responde 204, sem corpo
export function excluirSugestao(id) {
  return pedir(`${API}/sugestoes/${id}`, {
    method: "DELETE",
    headers: cabecalhoAutenticado(),
  });
}

export function cadastrarUsuario({ nome, email, senha }) {
  return pedir(`${API}/auth/cadastro`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ nome, email, senha }),
  });
}

export function loginUsuario({ email, senha }) {
  return pedir(`${API}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, senha }),
  });
}