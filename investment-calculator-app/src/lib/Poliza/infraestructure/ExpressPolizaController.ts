import { Request, Response } from "express";
import { PolizaSimular } from "../application/PolizaSimular/PolizaSimular";
import { PolizaGetAll } from "../application/PolizaGetAll/PolizaGetAll";
import { PolizaGetByRango } from "../application/PolizaGetByRango/PolizaGetByRango";
import { PolizaGetByCedula } from "../application/PolizaGetByCedula/PolizaGetByCedula";

export class ExpressPolizaController {
  constructor(
    private readonly simular: PolizaSimular,
    private readonly getAll: PolizaGetAll,
    private readonly getByRango: PolizaGetByRango,
    private readonly getByCedula: PolizaGetByCedula
  ) {}

  crear = async (req: Request, res: Response): Promise<void> => {
    try {
      const poliza = await this.simular.run(req.body);
      res.status(201).json(poliza.toPrimitives());
    } catch (error) {
      res.status(400).json({ mensaje: (error as Error).message });
    }
  };

  all = async (_req: Request, res: Response): Promise<void> => {
    const polizas = await this.getAll.run();
    res.json(polizas.map((p) => p.toPrimitives()));
  };

  rango = async (req: Request, res: Response): Promise<void> => {
    const min = Number(req.query.min);
    const max = Number(req.query.max);
    const polizas = await this.getByRango.run(min, max);
    res.json(polizas.map((p) => p.toPrimitives()));
  };

  cedula = async (req: Request, res: Response): Promise<void> => {
    const polizas = await this.getByCedula.run(String(req.params.cedula));
    res.json(polizas.map((p) => p.toPrimitives()));
  };
}
