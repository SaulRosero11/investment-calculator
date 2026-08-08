import { PolizaId } from "./PolizaId";
import { CalculadoraInteres } from "./CalculadoraInteres";

export class Poliza {
  constructor(
    public readonly id: PolizaId,
    public readonly cedula: string,
    public readonly nombres: string,
    public readonly capitalInicial: number,
    public readonly periodos: number,
    public readonly tiempo: number,
    public readonly tasa: number,
    public readonly montoFinal: number,
    public readonly interesGanado: number,
    public readonly categoria: string,
    public readonly fecha: Date
  ) {}

  static simular(datos: {
    cedula: string;
    nombres: string;
    capitalInicial: number;
    periodos: number;
    tiempo: number;
    categoria: string;
  }): Poliza {
    const P = Number(datos.capitalInicial);
    const n = Number(datos.periodos);
    const t = Number(datos.tiempo);

    if (!(P > 100))
      throw new Error("El capital inicial debe ser superior a 100 USD.");
    if (![2, 4, 12].includes(n))
      throw new Error("Los periodos deben ser 2, 4 o 12.");
    if (!(t > 0)) throw new Error("El tiempo debe ser mayor a 0.");

    const r = CalculadoraInteres.obtenerTasa(n);
    const A = CalculadoraInteres.montoFinal(P, r, n, t);
    const interes = A - P;

    return new Poliza(
      PolizaId.random(),
      datos.cedula,
      datos.nombres,
      P,
      n,
      t,
      r,
      Number(A.toFixed(2)),
      Number(interes.toFixed(2)),
      datos.categoria,
      new Date()
    );
  }

  toPrimitives() {
    return {
      id: this.id.value,
      cedula: this.cedula,
      nombres: this.nombres,
      capitalInicial: this.capitalInicial,
      periodos: this.periodos,
      tiempo: this.tiempo,
      tasa: this.tasa,
      montoFinal: this.montoFinal,
      interesGanado: this.interesGanado,
      categoria: this.categoria,
      fecha: this.fecha,
    };
  }
}
