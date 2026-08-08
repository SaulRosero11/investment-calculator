import { Collection } from "mongodb";
import { ClienteRepository } from "../domain/ClienteRepository";
import { Cliente } from "../domain/Cliente";
import { ClienteId } from "../domain/ClienteId";
import { ClienteNombre } from "../domain/ClienteNombre";
import { ClienteCedula } from "../domain/ClienteCedula";
import { ClienteEmail } from "../domain/ClienteEmail";
import { ClienteCelular } from "../domain/ClienteCelular";
import { ClienteCategoria } from "../domain/ClienteCategoria";
import { MongoConnection } from "../../shared/infraestructure/MongoConnection";

interface ClienteDoc {
  id: string;
  nombre: string;
  cedula: string;
  email: string;
  celular: string;
  categoria: string;
}

export class MongoClienteRepository implements ClienteRepository {
  private collection(): Collection<ClienteDoc> {
    return MongoConnection.db().collection<ClienteDoc>("clientes");
  }

  private toDomain(doc: ClienteDoc): Cliente {
    return new Cliente(
      new ClienteId(doc.id),
      new ClienteNombre(doc.nombre),
      new ClienteCedula(doc.cedula),
      new ClienteEmail(doc.email),
      new ClienteCelular(doc.celular),
      new ClienteCategoria(doc.categoria)
    );
  }

  async save(cliente: Cliente): Promise<void> {
    const doc = cliente.toPrimitives();
    await this.collection().updateOne(
      { cedula: doc.cedula },
      { $set: doc },
      { upsert: true }
    );
  }

  async getAll(): Promise<Cliente[]> {
    const docs = await this.collection().find().toArray();
    return docs.map((d) => this.toDomain(d));
  }

  async getByCedula(cedula: string): Promise<Cliente | null> {
    const doc = await this.collection().findOne({ cedula });
    return doc ? this.toDomain(doc) : null;
  }

  async getByCategoria(categoria: string): Promise<Cliente[]> {
    const docs = await this.collection().find({ categoria }).toArray();
    return docs.map((d) => this.toDomain(d));
  }
}
