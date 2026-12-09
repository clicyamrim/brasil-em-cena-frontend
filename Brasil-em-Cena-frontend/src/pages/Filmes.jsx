import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { listarEixos, listarFilmes } from "../services/api.js";
import FilmeCard from "../components/FilmeCard.jsx";
import Mensagem from "../components/Mensagem.jsx";

export default function Filmes() {
  const [params, setParams] = useSearchParams();
  const eixo = params.get("eixo") || "";
  const [busca, setBusca] = useState("");
  const [eixos, setEixos] = useState([]);
  const [filmes, setFilmes] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  useEffect(() => {
    listarEixos().then(setEixos).catch(() => {});
  }, []);

  useEffect(() => {
    setCarregando(true);
    listarFilmes({ eixo, q: busca })
      .then((dados) => { setFilmes(dados); setErro(""); })
      .catch(() => setErro("Não foi possível carregar os filmes. Verifique se a API está rodando."))
      .finally(() => setCarregando(false));
  }, [eixo, busca]);

  function escolherEixo(slug) {
    if (slug) setParams({ eixo: slug });
    else setParams({});
  }

  return (
    <div className="container secao">
      <h1>Catálogo de filmes</h1>

      <input
        className="campo"
        type="search"
        placeholder="Buscar por título..."
        value={busca}
        onChange={(e) => setBusca(e.target.value)}
      />

      <div className="filtros">
        <button className={!eixo ? "filtro ativo" : "filtro"} onClick={() => escolherEixo("")}>
          Todos
        </button>
        {eixos.map((e) => (
          <button
            key={e.id}
            className={eixo === e.slug ? "filtro ativo" : "filtro"}
            onClick={() => escolherEixo(e.slug)}
          >
            {e.nome}
          </button>
        ))}
      </div>

      {erro && <Mensagem>{erro}</Mensagem>}
      {carregando && !erro && <p>Carregando...</p>}
      {!carregando && !erro && filmes.length === 0 && <p>Nenhum filme encontrado.</p>}

      <div className="grade grade-filmes">
        {filmes.map((f) => <FilmeCard key={f.id} filme={f} />)}
      </div>
    </div>
  );
}
