export class ClienteNotFoundError extends Error {
  constructor(cedula: string) {
    super(`No se encontró el cliente con cédula ${cedula}.`);
    this.name = "ClienteNotFoundError";
  }
}
