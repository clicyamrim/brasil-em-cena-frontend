import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import Filmes from "./pages/Filmes.jsx";
import FilmeDetalhe from "./pages/FilmeDetalhe.jsx";
import Eixos from "./pages/Eixos.jsx";
import Sugerir from "./pages/Sugerir.jsx";
import Login from "./pages/Login.jsx";
import Cadastro from "./pages/Cadastro.jsx";
import NaoEncontrada from "./pages/NaoEncontrada.jsx";

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <main className="conteudo">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/filmes" element={<Filmes />} />
          <Route path="/filmes/:slug" element={<FilmeDetalhe />} />
          <Route path="/eixos" element={<Eixos />} />
          <Route path="/sugerir" element={<Sugerir />} />
          <Route path="/login" element={<Login />} />
          <Route path="/cadastro" element={<Cadastro />} />
          <Route path="*" element={<NaoEncontrada />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
