import { useState } from "react";
import { crearPoliza, type Poliza } from "../services/api";

export default function FormularioSimulacion({
  onCreado,
}: {
  onCreado: () => void;
}) {
  const [form, setForm] = useState({
    nombres: "",
    cedula: "",
    email: "",
    celular: "",
    capitalInicial: "",
    periodos: "12",
    tiempo: "",
  });
  const [error, setError] = useState<string>("");
  const [resultado, setResultado] = useState<Poliza | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    setError("");
    setResultado(null);
    try {
      const res = await crearPoliza({
        nombres: form.nombres,
        cedula: form.cedula,
        email: form.email,
        celular: form.celular,
        capitalInicial: Number(form.capitalInicial),
        periodos: Number(form.periodos),
        tiempo: Number(form.tiempo),
      });
      setResultado(res.data);
      onCreado();
    } catch (err: any) {
      setError(err.response?.data?.mensaje || "Error al crear la simulación");
    }
  };

  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: 20,
        borderRadius: 8,
        marginBottom: 24,
      }}
    >
      <h2>Calculadora de Inversiones</h2>

      <div style={{ display: "grid", gap: 8, maxWidth: 400 }}>
        <input
          name="nombres"
          placeholder="Nombres"
          value={form.nombres}
          onChange={handleChange}
        />
        <input
          name="cedula"
          placeholder="Cédula (10 dígitos)"
          value={form.cedula}
          onChange={handleChange}
        />
        <input
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />
        <input
          name="celular"
          placeholder="Celular (10 dígitos)"
          value={form.celular}
          onChange={handleChange}
        />
        <input
          name="capitalInicial"
          type="number"
          placeholder="Capital inicial (>100)"
          value={form.capitalInicial}
          onChange={handleChange}
        />

        <select name="periodos" value={form.periodos} onChange={handleChange}>
          <option value="2">Semestral (n=2 · 5%)</option>
          <option value="4">Trimestral (n=4 · 7%)</option>
          <option value="12">Mensual (n=12 · 11%)</option>
        </select>

        <input
          name="tiempo"
          type="number"
          placeholder="Tiempo (años)"
          value={form.tiempo}
          onChange={handleChange}
        />

        <button onClick={handleSubmit}>Calcular y Guardar</button>
      </div>

      {error && <p style={{ color: "red", marginTop: 10 }}>{error}</p>}

      {resultado && (
        <div
          style={{
            background: "#e8f5e9",
            padding: 12,
            marginTop: 12,
            borderRadius: 6,
          }}
        >
          <p>
            <b>Cliente:</b> {resultado.nombres} ({resultado.cedula})
          </p>
          <p>
            <b>Tasa aplicada:</b> {(resultado.tasa * 100).toFixed(0)}%
          </p>
          <p>
            <b>Monto final (A):</b> ${resultado.montoFinal}
          </p>
          <p>
            <b>Interés ganado:</b> ${resultado.interesGanado}
          </p>
          <p>
            <b>Categoría:</b> {resultado.categoria}
          </p>
        </div>
      )}
    </div>
  );
}
