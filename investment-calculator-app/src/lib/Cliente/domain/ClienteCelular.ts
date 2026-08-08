export class ClienteCelular {
  readonly value: string;

  constructor(value: string) {
    if (!/^\d{10}$/.test(value)) {
      throw new Error("El celular debe tener 10 dígitos.");
    }
    this.value = value;
  }
}
