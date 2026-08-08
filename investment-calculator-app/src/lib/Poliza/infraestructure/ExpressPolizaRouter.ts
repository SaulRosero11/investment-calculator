import { Router } from "express";
import { ExpressPolizaController } from "./ExpressPolizaController";

export function ExpressPolizaRouter(
  controller: ExpressPolizaController
): Router {
  const router = Router();
  router.post("/polizas", controller.crear);
  router.get("/polizas", controller.all);
  router.get("/polizas/rango", controller.rango);
  router.get("/polizas/cedula/:cedula", controller.cedula);
  return router;
}
