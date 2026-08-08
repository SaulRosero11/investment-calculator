export class ClienteEmail {
  readonly value: string;

  constructor(value: string) {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      throw new Error("El email no es válido.");
    }
    this.value = value;
  }
}
