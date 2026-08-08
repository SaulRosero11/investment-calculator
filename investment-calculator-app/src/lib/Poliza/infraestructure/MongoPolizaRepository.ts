import { Collection } from "mongodb";
import { PolizaRepository } from "../domain/PolizaRepository";
import { Poliza } from "../domain/Poliza";
import { PolizaId } from "../domain/PolizaId";
import { MongoConnection } from "../../shared/infraestructure/MongoConnection";

interface PolizaDoc {
  id: string;
  cedula: string;
  nombres: string;
  capitalInicial: number;
  periodos: number;
  tiempo: number;
  tasa: number;
  montoFinal: number;
  interesGanado: number;
  categoria: string;
  fecha: Date;
}

export class MongoPolizaRepository implements PolizaRepository {
  private collection(): Collection<PolizaDoc> {
    return MongoConnection.db().collection<PolizaDoc>("polizas");
  }

  private toDomain(doc: PolizaDoc): Poliza {
    return new Poliza(
      new PolizaId(doc.id),
      doc.cedula,
      doc.nombres,
      doc.capitalInicial,
      doc.periodos,
      doc.tiempo,
      doc.tasa,
      doc.montoFinal,
      doc.interesGanado,
      doc.categoria,
      new Date(doc.fecha)
    );
  }

  async save(poliza: Poliza): Promise<void> {
    await this.collection().insertOne(poliza.toPrimitives() as PolizaDoc);
  }

  async getAll(): Promise<Poliza[]> {
    const docs = await this.collection().find().sort({ fecha: -1 }).toArray();
    return docs.map((d) => this.toDomain(d));
  }

  async getByRangoCapital(min: number, max: number): Promise<Poliza[]> {
    const docs = await this.collection()
      .find({ capitalInicial: { $gte: min, $lte: max } })
      .sort({ fecha: -1 })
      .toArray();
    return docs.map((d) => this.toDomain(d));
  }

  async getByCedula(cedula: string): Promise<Poliza[]> {
    const docs = await this.collection()
      .find({ cedula })
      .sort({ fecha: -1 })
      .toArray();
    return docs.map((d) => this.toDomain(d));
  }
}
