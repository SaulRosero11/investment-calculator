import { Request, Response } from "express";
import { ClienteGetAll } from "../application/ClienteGetAll/ClienteGetAll";

export class ExpressClienteController {
  constructor(private readonly getAll: ClienteGetAll) {}

  all = async (_req: Request, res: Response): Promise<void> => {
    const clientes = await this.getAll.run();
    res.json(clientes.map((c) => c.toPrimitives()));
  };

  byCategoria = async (req: Request, res: Response): Promise<void> => {
    const categoria = String(req.query.categoria ?? "");
    const clientes = await this.getAll.byCategoria(categoria);
    res.json(clientes.map((c) => c.toPrimitives()));
  };
}
