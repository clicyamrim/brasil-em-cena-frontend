import { Link } from "react-router-dom";

export default function NaoEncontrada() {
  return (
    <div className="container secao estreito">
      <h1>Página não encontrada</h1>
      <p>Essa cena não existe no nosso roteiro.</p>
      <Link to="/" className="botao">Voltar ao início</Link>
    </div>
  );
}
