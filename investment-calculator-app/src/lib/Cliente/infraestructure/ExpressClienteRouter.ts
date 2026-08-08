import { Router } from "express";
import { ExpressClienteController } from "./ExpressClienteController";

export function ExpressClienteRouter(
  controller: ExpressClienteController
): Router {
  const router = Router();
  router.get("/clientes", controller.all);
  router.get("/clientes/categoria", controller.byCategoria);
  return router;
}
