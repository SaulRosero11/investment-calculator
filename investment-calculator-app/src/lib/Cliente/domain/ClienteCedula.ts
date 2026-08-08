export class ClienteCedula {
  readonly value: string;

  constructor(value: string) {
    if (!/^\d{10}$/.test(value)) {
      throw new Error("La cédula debe tener 10 dígitos.");
    }
    this.value = value;
  }
}
