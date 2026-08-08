export class ClienteCategoria {
  readonly value: string;

  constructor(value: string) {
    this.value = value;
  }

  static calcular(capitalInicial: number, periodos: number): ClienteCategoria {
    if (periodos !== 12) return new ClienteCategoria("Sin categoría");
    if (capitalInicial >= 100 && capitalInicial <= 500)
      return new ClienteCategoria("Categoría 3");
    if (capitalInicial >= 501 && capitalInicial <= 1000)
      return new ClienteCategoria("Categoría 2");
    if (capitalInicial > 1000) return new ClienteCategoria("Categoría 1");
    return new ClienteCategoria("Sin categoría");
  }
}
