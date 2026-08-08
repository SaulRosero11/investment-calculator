import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

export interface Poliza {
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
  fecha: string;
}

export interface NuevaPoliza {
  nombres: string;
  cedula: string;
  email: string;
  celular: string;
  capitalInicial: number;
  periodos: number;
  tiempo: number;
}

export const crearPoliza = (data: NuevaPoliza) =>
  API.post<Poliza>("/polizas", data);

export const listarPolizas = () => API.get<Poliza[]>("/polizas");

export const buscarPorRango = (min: number, max: number) =>
  API.get<Poliza[]>("/polizas/rango", { params: { min, max } });

export const buscarPorCedula = (cedula: string) =>
  API.get<Poliza[]>(`/polizas/cedula/${cedula}`);

export const buscarPorCategoria = (categoria: string) =>
  API.get(`/clientes/categoria`, { params: { categoria } });
