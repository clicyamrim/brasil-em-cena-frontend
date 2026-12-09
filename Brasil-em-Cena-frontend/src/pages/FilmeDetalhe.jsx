import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { buscarFilme, listarEixos } from "../services/api.js";
import Mensagem from "../components/Mensagem.jsx";

export default function FilmeDetalhe() {
  const { slug } = useParams();
  const [filme, setFilme] = useState(null);
  const [eixos, setEixos] = useState([]);
  const [erro, setErro] = useState("");
  const [erroImagem, setErroImagem] = useState(false);

  useEffect(() => {
    setErroImagem(false);
    buscarFilme(slug).then(setFilme).catch((e) => setErro(e.message));
    listarEixos().then(setEixos).catch(() => {});
  }, [slug]);

  if (erro) {
    return (
      <div className="container secao">
        <Mensagem>{erro}</Mensagem>
        <Link to="/filmes">Voltar ao catálogo</Link>
      </div>
    );
  }

  if (!filme) {
    return (
      <div className="container secao">
        <p>Carregando...</p>
      </div>
    );
  }

  const nomesEixos = filme.eixos.map((s) => eixos.find((e) => e.slug === s)?.nome || s);
  const temPosterValido =
    filme.poster &&
    filme.poster.startsWith("http") &&
    !erroImagem;

  return (
    <div className="container secao detalhe">
      <Link to="/filmes" className="voltar"> Voltar ao catálogo</Link>

      <div
        style={{
          display: "flex",
          gap: "24px",
          alignItems: "flex-start",
          flexWrap: "wrap",
          marginBottom: "24px",
        }}
      >
        {temPosterValido && (
          <img
            src={filme.poster}
            alt={`Pôster do filme ${filme.titulo}`}
            onError={() => setErroImagem(true)}
            style={{
              width: "200px",
              maxWidth: "100%",
              borderRadius: "8px",
              boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
              objectFit: "cover",
            }}
          />
        )}

        <div style={{ flex: 1, minWidth: "240px" }}>
          <h1 style={{ marginTop: 0 }}>{filme.titulo}</h1>
          <p className="meta">{filme.ano} · Direção: {filme.direcao}</p>

          <div className="tags">
            {nomesEixos.map((n) => <span key={n} className="tag">{n}</span>)}
          </div>
        </div>
      </div>

      <article className="bloco">
        <h2>Sinopse</h2>
        <p>{filme.sinopse}</p>
      </article>
      <article className="bloco">
        <h2>Contextualização geográfica</h2>
        <p>{filme.contexto_geografico}</p>
      </article>
      <article className="bloco destaque">
        <h2>Como usar como repertório no ENEM</h2>
        <p>{filme.repertorio_enem}</p>
      </article>
    </div>
  );
}