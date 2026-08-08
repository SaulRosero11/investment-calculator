export class ClienteNombre {
  readonly value: string;

  constructor(value: string) {
    if (!value || value.trim().length < 3) {
      throw new Error("El nombre es obligatorio (mínimo 3 caracteres).");
    }
    this.value = value.trim();
  }
}
