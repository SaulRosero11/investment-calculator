import { Cliente } from "../../domain/Cliente";
import { ClienteRepository } from "../../domain/ClienteRepository";

export class ClienteGetAll {
  constructor(private readonly repository: ClienteRepository) {}

  async run(): Promise<Cliente[]> {
    return this.repository.getAll();
  }

  async byCategoria(categoria: string): Promise<Cliente[]> {
    return this.repository.getByCategoria(categoria);
  }
}
