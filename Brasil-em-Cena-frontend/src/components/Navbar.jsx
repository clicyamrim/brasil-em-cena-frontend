import { NavLink, Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Navbar() {
  const { usuario, sair } = useAuth();
  const navigate = useNavigate();

  function fazerLogout() {
    sair();
    navigate("/");
  }

  return (
    <header className="navbar">
      <div className="container navbar-interno">
        <Link to="/" className="logo">
          <img src="/logo-amarela.png" alt="Brasil em Cena" />
        </Link>
        <nav className="menu">
          <NavLink to="/" end>Início</NavLink>
          <NavLink to="/filmes">Filmes</NavLink>
          <NavLink to="/eixos">Eixos</NavLink>
          <NavLink to="/sugerir">Sugerir</NavLink>
          {usuario ? (
            <>
              <span className="menu-usuario">Olá, {usuario.nome.split(" ")[0]}</span>
              <button type="button" className="botao-menu botao-sair" onClick={fazerLogout}>Sair</button>
            </>
          ) : (
            <NavLink to="/login" className="botao-menu">Entrar</NavLink>
          )}
        </nav>
      </div>
    </header>
  );
}