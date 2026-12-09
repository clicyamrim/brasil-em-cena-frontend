import { useState } from "react";
import { Link } from "react-router-dom";

const CORES = {
  agraria: "#2e7d32",
  urbanizacao: "#1565c0",
  ambiente: "#00897b",
  regional: "#e65100",
  indigenas: "#c62828",
};

export default function FilmeCard({ filme }) {
  const [erroImagem, setErroImagem] = useState(false);
  const cor = CORES[filme.eixos?.[0]] || "#1565c0";

  const temPosterValido =
    filme.poster &&
    filme.poster.startsWith("http") &&
    !erroImagem;

  return (
    <Link to={`/filmes/${filme.slug}`} className="card-filme">
      <div
        className="card-filme-capa"
        style={{
          background: `linear-gradient(135deg, ${cor}, #0d1b2a)`,
          overflow: "hidden",
          padding: temPosterValido ? 0 : undefined,
        }}
      >
        {temPosterValido ? (
          <img
            src={filme.poster}
            alt={`Pôster do filme ${filme.titulo}`}
            onError={() => setErroImagem(true)}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: "block",
            }}
          />
        ) : (
          <span>{filme.titulo}</span>
        )}
      </div>

      <div className="card-filme-info">
        <h3>{filme.titulo}</h3>
        <p>{filme.ano} · {filme.direcao}</p>
      </div>
    </Link>
  );
}
