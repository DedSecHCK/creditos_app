export interface Pago {
    id?: number;
    pago_code: string;
    credito_id: number;
    fecha_pago: string;
    numero_cuota?: number;
    monto: number;
    saldo_anterior?: number;
    saldo_nuevo: number;
    medio_pago?: string;
    observaciones?: string;
    device_id?: string;
    created_at?: string;
    updated_at?: string;
    sync_status?: 'pending' | 'synced' | 'conflict';
    last_sync_at?: string | null;   

}