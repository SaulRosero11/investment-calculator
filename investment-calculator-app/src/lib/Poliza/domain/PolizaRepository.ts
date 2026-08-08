import { Poliza } from "./Poliza";

export interface PolizaRepository {
  save(poliza: Poliza): Promise<void>;
  getAll(): Promise<Poliza[]>;
  getByRangoCapital(min: number, max: number): Promise<Poliza[]>;
  getByCedula(cedula: string): Promise<Poliza[]>;
}
