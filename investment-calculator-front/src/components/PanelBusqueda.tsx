import { useEffect, useState } from "react";
import {
  buscarPorCategoria,
  buscarPorCedula,
  buscarPorRango,
  listarPolizas,
  type Poliza,
} from "../services/api";

export const PanelBusqueda = ({ recargar }: { recargar: number }) => {
  const [datos, setDatos] = useState<Poliza[]>([]);
  const [cedula, setCedula] = useState("");

  const cargarTodas = async () => {
    const res = await listarPolizas();
    setDatos(res.data);
  };

  useEffect(() => {
    cargarTodas();
  }, [recargar]);

  const filtrarRango = async (min: number, max: number) => {
    const res = await buscarPorRango(min, max);
    setDatos(res.data);
  };

  const filtrarCedula = async () => {
    if (!cedula) return cargarTodas();
    const res = await buscarPorCedula(cedula);
    setDatos(res.data);
  };

  const filtrarCategoria = async (categoria: string) => {
    const resClientes = await buscarPorCategoria(categoria);
    const cedulas = resClientes.data.map((c: any) => c.cedula);
    const todas = await listarPolizas();
    setDatos(todas.data.filter((p) => cedulas.includes(p.cedula)));
  };

  return (
    <div style={{ border: "1px solid #ccc", padding: 20, borderRadius: 8 }}>
      <h2>Panel de Búsqueda</h2>

      <div style={{ marginBottom: 10 }}>
        <b>Por rango de capital: </b>
        <button onClick={() => filtrarRango(100, 1000)}>100 – 1000</button>{" "}
        <button onClick={() => filtrarRango(1001, 2000)}>1001 – 2000</button>{" "}
        <button onClick={() => filtrarRango(2001, 5001)}>2001 – 5001</button>
      </div>

      <div style={{ marginBottom: 10 }}>
        <b>Por categoría: </b>
        <button onClick={() => filtrarCategoria("Categoría 1")}>
          Cat 1
        </button>{" "}
        <button onClick={() => filtrarCategoria("Categoría 2")}>Cat 2</button>{" "}
        <button onClick={() => filtrarCategoria("Categoría 3")}>Cat 3</button>
      </div>

      <div style={{ marginBottom: 14 }}>
        <b>Por cédula: </b>
        <input
          value={cedula}
          onChange={(e) => setCedula(e.target.value)}
          placeholder="Cédula"
        />{" "}
        <button onClick={filtrarCedula}>Buscar</button>{" "}
        <button onClick={cargarTodas}>Ver todas</button>
      </div>

      <table
        border={1}
        cellPadding={6}
        style={{ width: "100%", borderCollapse: "collapse" }}
      >
        <thead>
          <tr>
            <th>Nombres</th>
            <th>Cédula</th>
            <th>Capital</th>
            <th>n</th>
            <th>t</th>
            <th>Tasa</th>
            <th>Monto Final</th>
            <th>Interés</th>
            <th>Categoría</th>
          </tr>
        </thead>
        <tbody>
          {datos.length === 0 ? (
            <tr>
              <td colSpan={9} style={{ textAlign: "center" }}>
                Sin resultados
              </td>
            </tr>
          ) : (
            datos.map((p) => (
              <tr key={p.id}>
                <td>{p.nombres}</td>
                <td>{p.cedula}</td>
                <td>${p.capitalInicial}</td>
                <td>{p.periodos}</td>
                <td>{p.tiempo}</td>
                <td>{(p.tasa * 100).toFixed(0)}%</td>
                <td>${p.montoFinal}</td>
                <td>${p.interesGanado}</td>
                <td>{p.categoria}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};
