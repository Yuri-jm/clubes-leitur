import { Routes, Route } from "react-router-dom";
import ClubeLista from "./components/ClubeLista";
import NovoClube from "./components/NovoClube";
import DetalhesClube from "./components/DetalhesClube";
import SessoesClube from "./components/SessoesClube";

function App() {
  return (
    <Routes>
      <Route path="/" element={<ClubeLista />} />
      <Route path="/adicionar" element={<NovoClube />} />
      <Route path="/clube/:id" element={<DetalhesClube />}>
        <Route path="sessoes" element={<SessoesClube />} />
      </Route>
    </Routes>
  );
}

export default App;
