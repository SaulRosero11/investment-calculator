import { Poliza } from "../../domain/Poliza";
import { PolizaRepository } from "../../domain/PolizaRepository";

export class PolizaGetByCedula {
  constructor(private readonly repository: PolizaRepository) {}

  async run(cedula: string): Promise<Poliza[]> {
    return this.repository.getByCedula(cedula);
  }
}
