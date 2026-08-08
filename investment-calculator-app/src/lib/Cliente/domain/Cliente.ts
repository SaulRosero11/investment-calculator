import { ClienteId } from "./ClienteId";
import { ClienteNombre } from "./ClienteNombre";
import { ClienteCedula } from "./ClienteCedula";
import { ClienteEmail } from "./ClienteEmail";
import { ClienteCelular } from "./ClienteCelular";
import { ClienteCategoria } from "./ClienteCategoria";

export class Cliente {
  constructor(
    public readonly id: ClienteId,
    public readonly nombre: ClienteNombre,
    public readonly cedula: ClienteCedula,
    public readonly email: ClienteEmail,
    public readonly celular: ClienteCelular,
    public readonly categoria: ClienteCategoria
  ) {}

  static create(
    nombre: string,
    cedula: string,
    email: string,
    celular: string,
    categoria: string
  ): Cliente {
    return new Cliente(
      ClienteId.random(),
      new ClienteNombre(nombre),
      new ClienteCedula(cedula),
      new ClienteEmail(email),
      new ClienteCelular(celular),
      new ClienteCategoria(categoria)
    );
  }

  toPrimitives() {
    return {
      id: this.id.value,
      nombre: this.nombre.value,
      cedula: this.cedula.value,
      email: this.email.value,
      celular: this.celular.value,
      categoria: this.categoria.value,
    };
  }
}
