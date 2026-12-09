import { useEffect, useState } from "react";
import { listarEixos } from "../services/api.js";
import EixoCard from "../components/EixoCard.jsx";
import Mensagem from "../components/Mensagem.jsx";

export default function Eixos() {
  const [eixos, setEixos] = useState([]);
  const [erro, setErro] = useState("");

  useEffect(() => {
    listarEixos().then(setEixos).catch(() => setErro("Não foi possível carregar os eixos."));
  }, []);

  return (
    <div className="container secao">
      <h1>Eixos temáticos</h1>
      <p>Os filmes estão organizados em cinco eixos ligados aos conteúdos de Geografia.</p>
      {erro && <Mensagem>{erro}</Mensagem>}
      <div className="grade grade-eixos">
        {eixos.map((e, i) => <EixoCard key={e.id} eixo={e} numero={i + 1} />)}
      </div>
    </div>
  );
}
