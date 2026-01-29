export interface Credito {
    id?: number;
    credito_code: string;
    cliente_id: number;
    monto_origunal: number;
    saldo_actual: number;
    taqsa_interes?: number;
    numero_cuotas?: number;
    fecha_apertura: string;
    fecha_vencimiento?: string;
    estado: 'activo' | 'pagado' | 'vencido' | 'cancelado';
    device_id?: string;
    created_at?: string;
    updated_at?: string;
    sync_status?: 'pending' | 'synced' | 'conflict';
    last_sync_at?: string | null;
}