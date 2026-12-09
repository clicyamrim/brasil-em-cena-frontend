import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Mensagem from "../components/Mensagem.jsx";
import { cadastrarUsuario } from "../services/api.js";

export default function Cadastro() {
  const [form, setForm] = useState({ nome: "", email: "", senha: "", confirmar: "" });
  const [msg, setMsg] = useState(null);
  const [enviando, setEnviando] = useState(false);
  const navigate = useNavigate();

  function mudar(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function enviar(e) {
    e.preventDefault();

    if (form.senha !== form.confirmar) {
      setMsg({ tipo: "erro", texto: "As senhas não conferem." });
      return;
    }

    setEnviando(true);
    setMsg(null);

    try {
      await cadastrarUsuario({
        nome: form.nome,
        email: form.email,
        senha: form.senha,
      });

      setMsg({ tipo: "sucesso", texto: "Conta criada com sucesso! Redirecionando para o login..." });
      setForm({ nome: "", email: "", senha: "", confirmar: "" });
      setTimeout(() => navigate("/login"), 1500);
    } catch (err) {
      setMsg({ tipo: "erro", texto: err.message });
    } finally {
      setEnviando(false);
    }
  }

  return (
    <div className="container secao estreito">
      <h1>Criar conta</h1>
      {msg && <Mensagem tipo={msg.tipo}>{msg.texto}</Mensagem>}
      <form onSubmit={enviar} className="formulario">
        <label>Nome
          <input className="campo" name="nome" required value={form.nome} onChange={mudar} />
        </label>
        <label>E-mail
          <input className="campo" name="email" type="email" required value={form.email} onChange={mudar} />
        </label>
        <label>Senha (mínimo 8 caracteres)
          <input className="campo" name="senha" type="password" required minLength={8} value={form.senha} onChange={mudar} />
        </label>
        <label>Confirmar senha
          <input className="campo" name="confirmar" type="password" required value={form.confirmar} onChange={mudar} />
        </label>
        <button className="botao" type="submit" disabled={enviando}>
          {enviando ? "Cadastrando..." : "Cadastrar"}
        </button>
      </form>
      <p>Já tem conta? <Link to="/login">Entrar</Link></p>
    </div>
  );
}