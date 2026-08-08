import { Cliente } from "./Cliente";

export interface ClienteRepository {
  save(cliente: Cliente): Promise<void>;
  getAll(): Promise<Cliente[]>;
  getByCedula(cedula: string): Promise<Cliente | null>;
  getByCategoria(categoria: string): Promise<Cliente[]>;
}
