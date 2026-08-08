import { useState } from "react";
import FormularioSimulacion from "./components/FormulariosSimulacion";
import { PanelBusqueda } from "./components/PanelBusqueda";

function App() {
  const [recargar, setRecargar] = useState(0);

  return (
    <div
      style={{
        maxWidth: 1000,
        margin: "0 auto",
        padding: 24,
        fontFamily: "sans-serif",
      }}
    >
      <h1>Calculadora de Inversiones — Interés Compuesto</h1>
      <FormularioSimulacion onCreado={() => setRecargar((r) => r + 1)} />
      <PanelBusqueda recargar={recargar} />
    </div>
  );
}

export default App;
