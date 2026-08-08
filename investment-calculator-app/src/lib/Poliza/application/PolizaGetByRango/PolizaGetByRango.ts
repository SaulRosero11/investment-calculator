import { Poliza } from "../../domain/Poliza";
import { PolizaRepository } from "../../domain/PolizaRepository";

export class PolizaGetByRango {
  constructor(private readonly repository: PolizaRepository) {}

  async run(min: number, max: number): Promise<Poliza[]> {
    return this.repository.getByRangoCapital(Number(min), Number(max));
  }
}
