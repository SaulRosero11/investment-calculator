import { Poliza } from "../../domain/Poliza";
import { PolizaRepository } from "../../domain/PolizaRepository";

export class PolizaGetAll {
  constructor(private readonly repository: PolizaRepository) {}

  async run(): Promise<Poliza[]> {
    return this.repository.getAll();
  }
}
