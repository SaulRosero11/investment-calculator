import { Cliente } from "../../domain/Cliente";
import { ClienteRepository } from "../../domain/ClienteRepository";

export class ClienteCreate {
  constructor(private readonly repository: ClienteRepository) {}

  async run(
    nombre: string,
    cedula: string,
    email: string,
    celular: string,
    categoria: string
  ): Promise<Cliente> {
    const cliente = Cliente.create(nombre, cedula, email, celular, categoria);
    await this.repository.save(cliente);
    return cliente;
  }
}
