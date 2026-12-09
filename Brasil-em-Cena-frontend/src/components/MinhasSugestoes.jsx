import { useEffect, useState } from "react";
import { editarSugestao, excluirSugestao, listarSugestoes } from "../services/api.js";
import Mensagem from "./Mensagem.jsx";

const ROTULOS = { pendente: "Pendente", aprovada: "Aprovada", recusada: "Recusada" };
const FORM_VAZIO = { titulo_filme: "", eixo: "", justificativa: "" };

// Lista as sugestões do usuário logado, com os botões de editar e excluir.
// "versao" muda quando a página envia uma sugestão nova, para recarregar a lista.
export default function MinhasSugestoes({ eixos, usuario, sair, versao }) {
  const [lista, setLista] = useState(null); // null = ainda carregando
  const [aviso, setAviso] = useState(null);
  const [editandoId, setEditandoId] = useState(null);
  const [form, setForm] = useState(FORM_VAZIO);
  const [salvando, setSalvando] = useState(false);

  function tratarErro(err) {
    if (err.status === 401) {
      // token expirado ou inválido: encerra a sessão e pede novo login
      sair();
      return;
    }
    setAviso({ tipo: "erro", texto: err.message });
  }

  async function carregar() {
    try {
      const todas = await listarSugestoes();
      // o admin recebe as sugestões de todo mundo; aqui mostramos só as dele
      setLista(todas.filter((s) => s.usuario_id === usuario.id));
    } catch (err) {
      tratarErro(err);
      setLista((atual) => atual ?? []);
    }
  }

  useEffect(() => {
    carregar();
  }, [versao]);

  function nomeDoEixo(slug) {
    return eixos.find((e) => e.slug === slug)?.nome || slug;
  }

  function mudar(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function comecarEdicao(sugestao) {
    setAviso(null);
    setEditandoId(sugestao.id);
    setForm({
      titulo_filme: sugestao.titulo_filme,
      eixo: sugestao.eixo || "",
      justificativa: sugestao.justificativa || "",
    });
  }

  function cancelarEdicao() {
    setEditandoId(null);
    setForm(FORM_VAZIO);
  }

  async function salvar(e) {
    e.preventDefault();
    setSalvando(true);
    setAviso(null);
    try {
      const resposta = await editarSugestao(editandoId, form);
      setLista((atual) =>
        atual.map((s) => (s.id === editandoId ? { ...s, ...resposta.sugestao } : s))
      );
      cancelarEdicao();
      setAviso({ tipo: "sucesso", texto: "Sugestão atualizada." });
    } catch (err) {
      tratarErro(err);
      if (err.status === 404) carregar(); // já tinha sido apagada em outro lugar
    } finally {
      setSalvando(false);
    }
  }

  async function excluir(sugestao) {
    if (!window.confirm(`Excluir a sugestão "${sugestao.titulo_filme}"?`)) return;
    setAviso(null);
    try {
      await excluirSugestao(sugestao.id);
      setLista((atual) => atual.filter((s) => s.id !== sugestao.id));
      if (editandoId === sugestao.id) cancelarEdicao();
      setAviso({ tipo: "sucesso", texto: "Sugestão excluída." });
    } catch (err) {
      tratarErro(err);
      if (err.status === 404) carregar();
    }
  }

  return (
    <section className="minhas-sugestoes">
      <h2>Minhas sugestões</h2>

      {aviso && <Mensagem tipo={aviso.tipo}>{aviso.texto}</Mensagem>}

      {lista === null && <p>Carregando...</p>}

      {lista && lista.length === 0 && (
        <p>Você ainda não enviou nenhuma sugestão.</p>
      )}

      {lista && lista.map((s) => (
        <article key={s.id} className="sugestao-item">
          {editandoId === s.id ? (
            <form onSubmit={salvar} className="formulario">
              <label>Título do filme
                <input className="campo" name="titulo_filme" value={form.titulo_filme} onChange={mudar} required maxLength={200} />
              </label>
              <label>Eixo temático
                <select className="campo" name="eixo" value={form.eixo} onChange={mudar}>
                  <option value="">Não sei / outro</option>
                  {eixos.map((e) => <option key={e.id} value={e.slug}>{e.nome}</option>)}
                </select>
              </label>
              <label>Por que ele combina com o tema?
                <textarea className="campo" name="justificativa" rows="3" maxLength={1000} value={form.justificativa} onChange={mudar} />
              </label>
              <div className="sugestao-acoes">
                <button className="botao botao-pequeno" type="submit" disabled={salvando}>
                  {salvando ? "Salvando..." : "Salvar"}
                </button>
                <button className="botao botao-pequeno botao-secundario" type="button" onClick={cancelarEdicao} disabled={salvando}>
                  Cancelar
                </button>
              </div>
            </form>
          ) : (
            <>
              <div className="sugestao-topo">
                <h3>{s.titulo_filme}</h3>
                <span className={`status status-${s.status}`}>{ROTULOS[s.status] || s.status}</span>
              </div>
              <p className="meta">{s.eixo ? nomeDoEixo(s.eixo) : "Sem eixo"}</p>
              {s.justificativa && <p>{s.justificativa}</p>}
              <div className="sugestao-acoes">
                <button className="botao botao-pequeno botao-secundario" type="button" onClick={() => comecarEdicao(s)}>
                  Editar
                </button>
                <button className="botao botao-pequeno botao-perigo" type="button" onClick={() => excluir(s)}>
                  Excluir
                </button>
              </div>
            </>
          )}
        </article>
      ))}
    </section>
  );
}