export interface Cliente {
  id: number;
  cliente_code: string;
  nombre: string;
  documento: string;
  telefono?: string;
  direccion?: string;
  lat?: number;
  lon?: number;
}

export interface Credito {
  id: number;
  credito_code: string;
  cliente_id: number;
  monto_original: number;
  saldo_actual: number;
  estado: 'ACTIVO' | 'PAGADO' | 'MORA';
  numero_cuotas: number;
  fecha_apertura: string;
  fecha_vencimiento?: string;
  tasa_interes?: number;
}

export interface Pago {
  id: number;
  pago_code: string;
  credito_id: number;
  monto: number;
  fecha_pago: string; // YYYY-MM-DD
  medio_pago?: string;
  numero_cuota?: number;
  saldo_anterior: number;
  saldo_nuevo: number;
}