import { get, set, keys } from 'idb-keyval';

export interface Cliente {
  id: number;
  cliente_code: string;
  nombre: string;
  documento: string;
  telefono?: string;
  direccion?: string;
}

export interface Credito {
  id: number;
  credito_code: string
}