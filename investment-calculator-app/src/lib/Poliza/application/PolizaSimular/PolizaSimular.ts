import { Poliza } from "../../domain/Poliza";
import { PolizaRepository } from "../../domain/PolizaRepository";
import { ClienteCreate } from "../../../Cliente/application/ClienteCreate/ClienteCreate";
import { ClienteCategoria } from "../../../Cliente/domain/ClienteCategoria";

export class PolizaSimular {
  constructor(
    private readonly polizaRepository: PolizaRepository,
    private readonly clienteCreate: ClienteCreate
  ) {}

  async run(datos: {
    nombres: string;
    cedula: string;
    email: string;
    celular: string;
    capitalInicial: number;
    periodos: number;
    tiempo: number;
  }): Promise<Poliza> {
    const categoria = ClienteCategoria.calcular(
      Number(datos.capitalInicial),
      Number(datos.periodos)
    ).value;

    await this.clienteCreate.run(
      datos.nombres,
      datos.cedula,
      datos.email,
      datos.celular,
      categoria
    );

    const poliza = Poliza.simular({
      cedula: datos.cedula,
      nombres: datos.nombres,
      capitalInicial: datos.capitalInicial,
      periodos: datos.periodos,
      tiempo: datos.tiempo,
      categoria,
    });

    await this.polizaRepository.save(poliza);
    return poliza;
  }
}
