import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import { MongoConnection } from "./lib/shared/infraestructure/MongoConnection";
import { ServiceContainer } from "./lib/shared/infraestructure/ServiceContainer";

import { ExpressClienteController } from "./lib/Cliente/infraestructure/ExpressClienteController";
import { ExpressClienteRouter } from "./lib/Cliente/infraestructure/ExpressClienteRouter";
import { ExpressPolizaController } from "./lib/Poliza/infraestructure/ExpressPolizaController";
import { ExpressPolizaRouter } from "./lib/Poliza/infraestructure/ExpressPolizaRouter";

dotenv.config();

async function main() {
  const PORT = process.env.PORT || 4000;

  await MongoConnection.connect();

  const app = express();
  app.use(cors());
  app.use(express.json());

  const clienteController = new ExpressClienteController(
    ServiceContainer.cliente.getAll
  );
  const polizaController = new ExpressPolizaController(
    ServiceContainer.poliza.simular,
    ServiceContainer.poliza.getAll,
    ServiceContainer.poliza.getByRango,
    ServiceContainer.poliza.getByCedula
  );

  app.use("/api", ExpressClienteRouter(clienteController));
  app.use("/api", ExpressPolizaRouter(polizaController));

  app.listen(PORT, () => {
    console.log(`Servidor en http://localhost:${PORT}`);
  });
}

main();
