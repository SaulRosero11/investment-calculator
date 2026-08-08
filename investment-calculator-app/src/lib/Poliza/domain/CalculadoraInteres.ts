export class CalculadoraInteres {
  static obtenerTasa(periodos: number): number {
    if (periodos === 2) return 0.05;
    if (periodos === 4) return 0.07;
    if (periodos === 12) return 0.11;
    throw new Error("Los periodos deben ser 2, 4 o 12.");
  }

  static montoFinal(P: number, r: number, n: number, t: number): number {
    return P * Math.pow(1 + r / n, n * t);
  }
}
