import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { listarEixos, listarFilmes } from "../services/api.js";
import EixoCard from "../components/EixoCard.jsx";
import FilmeCard from "../components/FilmeCard.jsx";
import Mensagem from "../components/Mensagem.jsx";

export default function Home() {
  const [eixos, setEixos] = useState([]);
  const [filmes, setFilmes] = useState([]);
  const [erro, setErro] = useState("");

  useEffect(() => {
    Promise.all([listarEixos(), listarFilmes()])
      .then(([e, f]) => {
        setEixos(e);
        setFilmes(f.slice(0, 3));
      })
      .catch(() => setErro("Não foi possível conectar à API. Ela está rodando em localhost:3000?"));
  }, []);

  return (
    <>
      <section className="hero">
        <div className="container">
          <h1>Use o cinema brasileiro como repertório no ENEM.</h1>
          <p>
            Entenda os temas de Geografia por trás de grandes filmes nacionais e
            saiba como citar cada história na sua redação.
          </p>
          <div className="hero-botoes">
            <Link to="/filmes" className="botao">Ver filmes</Link>
            <Link to="/eixos" className="botao botao-claro">Explorar por tema</Link>
          </div>
        </div>
      </section>

      <section className="container secao">
        {erro && <Mensagem>{erro}</Mensagem>}
        <h2>Eixos temáticos</h2>
        <div className="grade grade-eixos">
          {eixos.map((e, i) => <EixoCard key={e.id} eixo={e} numero={i + 1} />)}
        </div>
      </section>

      <section className="container secao">
        <h2>Filmes em destaque</h2>
        <div className="grade grade-filmes">
          {filmes.map((f) => <FilmeCard key={f.id} filme={f} />)}
        </div>
      </section>

      <section className="container secao passos">
        <h2>Como usar a plataforma</h2>
        <div className="grade grade-passos">
          <div>
            <b>01</b>
            <h3>Assista</h3>
            <p>Escolha um filme pelo tema ou eixo geográfico.</p>
          </div>
          <div>
            <b>02</b>
            <h3>Compreenda</h3>
            <p>Veja a análise geográfica por trás da narrativa.</p>
          </div>
          <div>
            <b>03</b>
            <h3>Argumente</h3>
            <p>Leve o filme como repertório para a redação.</p>
          </div>
        </div>
      </section>
    </>
  );
}
