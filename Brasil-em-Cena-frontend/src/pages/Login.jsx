import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import Mensagem from "../components/Mensagem.jsx";
import { loginUsuario } from "../services/api.js";
import { useAuth } from "../context/AuthContext.jsx";

export default function Login() {
  const [form, setForm] = useState({ email: "", senha: "" });
  const [msg, setMsg] = useState(null);
  const [enviando, setEnviando] = useState(false);
  const { entrar } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const destino = location.state?.from || "/";

  async function enviar(e) {
    e.preventDefault();
    setEnviando(true);
    setMsg(null);

    try {
      const dados = await loginUsuario(form);
      entrar(dados.token, dados.usuario);
      navigate(destino);
    } catch (err) {
      setMsg({ tipo: "erro", texto: err.message });
    } finally {
      setEnviando(false);
    }
  }

  return (
    <div className="container secao estreito">
      <h1>Luz, câmera, entrar.</h1>
      {msg && <Mensagem tipo={msg.tipo}>{msg.texto}</Mensagem>}
      <form onSubmit={enviar} className="formulario">
        <label>E-mail
          <input className="campo" type="email" required value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })} />
        </label>
        <label>Senha
          <input className="campo" type="password" required value={form.senha}
            onChange={(e) => setForm({ ...form, senha: e.target.value })} />
        </label>
        <button className="botao" type="submit" disabled={enviando}>
          {enviando ? "Entrando..." : "Entrar"}
        </button>
      </form>
      <p>Ainda não tem conta? <Link to="/cadastro">Cadastre-se</Link></p>
      <p><Link to="/filmes">Continuar como visitante</Link></p>    </div>
  );
}