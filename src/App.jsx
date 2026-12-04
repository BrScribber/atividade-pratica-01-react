import "./css/bootstrap.min.css";

import Cabecalho from "./components/Cabecalho.jsx";
import CartaoPerfil from "./components/CartaoPerfil.jsx";
import Rodape from "./components/Rodape.jsx";

function App() {
  return (
    <div id="top">
      <Cabecalho />
      <CartaoPerfil />
      <Rodape />
    </div>
  );
}

export default App;