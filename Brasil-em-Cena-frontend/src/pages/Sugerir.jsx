import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { enviarSugestao, listarEixos } from "../services/api.js";
import Mensagem from "../components/Mensagem.jsx";
import MinhasSugestoes from "../components/MinhasSugestoes.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export default function Sugerir() {
  const { usuario, sair } = useAuth();
  const [eixos, setEixos] = useState([]);
  const [form, setForm] = useState({ titulo_filme: "", eixo: "", justificativa: "" });
  const [resultado, setResultado] = useState(null);
  const [enviando, setEnviando] = useState(false);
  const [versao, setVersao] = useState(0); // muda a cada envio, para recarregar "Minhas sugestões"

  useEffect(() => {
    listarEixos().then(setEixos).catch(() => {});
  }, []);

  function mudar(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function enviar(e) {
    e.preventDefault();
    setEnviando(true);
    setResultado(null);
    setVersao((v) => v + 1);

    try {
      await enviarSugestao(form);
      setResultado({ tipo: "sucesso", texto: "Sugestão enviada! Obrigado por contribuir." });
      setForm({ titulo_filme: "", eixo: "", justificativa: "" });
    } catch (err) {
      if (err.status === 401) {
        // token expirado ou inválido: encerra a sessão e pede novo login
        sair();
        return;
      }
      setResultado({ tipo: "erro", texto: err.message });
    } finally {
      setEnviando(false);
    }
  }

  // Visitante (sem login): não vê o formulário
  if (!usuario) {
    return (
      <div className="container secao estreito">
        <h1>Sugerir um filme</h1>
        <Mensagem tipo="aviso">
          Para sugerir um filme você precisa ter uma conta e estar logado.
        </Mensagem>
        <p>
          <Link to="/login" state={{ from: "/sugerir" }}>Entrar</Link>
          {" "}ou{" "}
          <Link to="/cadastro">criar uma conta</Link>.
        </p>
      </div>
    );
  }

return (
    <div className="container secao estreito">
      <h1>Sugerir um filme</h1>
      <p>Conhece um filme brasileiro que ajuda a entender a Geografia? Conte para a gente.</p>

      {resultado && <Mensagem tipo={resultado.tipo}>{resultado.texto}</Mensagem>}

      <form onSubmit={enviar} className="formulario">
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
          <textarea className="campo" name="justificativa" rows="4" maxLength={1000} value={form.justificativa} onChange={mudar} />
        </label>
        <button className="botao" type="submit" disabled={enviando}>
          {enviando ? "Enviando..." : "Enviar sugestão"}
        </button>
      </form>

      <MinhasSugestoes eixos={eixos} usuario={usuario} sair={sair} versao={versao} />
    </div>
  );
}