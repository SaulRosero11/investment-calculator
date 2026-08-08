import { ClienteCreate } from "../../Cliente/application/ClienteCreate/ClienteCreate";
import { ClienteGetAll } from "../../Cliente/application/ClienteGetAll/ClienteGetAll";
import { MongoClienteRepository } from "../../Cliente/infraestructure/MongoClienteRepository";
import { PolizaSimular } from "../../Poliza/application/PolizaSimular/PolizaSimular";
import { PolizaGetAll } from "../../Poliza/application/PolizaGetAll/PolizaGetAll";
import { PolizaGetByRango } from "../../Poliza/application/PolizaGetByRango/PolizaGetByRango";
import { PolizaGetByCedula } from "../../Poliza/application/PolizaGetByCedula/PolizaGetByCedula";
import { MongoPolizaRepository } from "../../Poliza/infraestructure/MongoPolizaRepository";

const clienteRepository = new MongoClienteRepository();
const polizaRepository = new MongoPolizaRepository();

const clienteCreate = new ClienteCreate(clienteRepository);

export const ServiceContainer = {
  cliente: {
    create: clienteCreate,
    getAll: new ClienteGetAll(clienteRepository),
  },
  poliza: {
    simular: new PolizaSimular(polizaRepository, clienteCreate),
    getAll: new PolizaGetAll(polizaRepository),
    getByRango: new PolizaGetByRango(polizaRepository),
    getByCedula: new PolizaGetByCedula(polizaRepository),
  },
};
