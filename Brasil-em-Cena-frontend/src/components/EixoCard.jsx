import { Link } from "react-router-dom";

export default function EixoCard({ eixo, numero }) {
  return (
    <Link to={`/filmes?eixo=${eixo.slug}`} className="card-eixo">
      <span className="card-eixo-numero">{numero}</span>
      <h3>{eixo.nome}</h3>
      {eixo.descricao && <p>{eixo.descricao}</p>}
    </Link>
  );
}
