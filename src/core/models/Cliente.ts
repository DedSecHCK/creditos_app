export interface Cliente {
    id: number;
    cliente_code: string;
    nombre: string;
    documento: string;
    telefono?: string;
    direccion?: string;
    device_id?: string;
    created_at?: string;
    updated_at?: string;
    sync_status?: 'pending' | 'synced' | 'conflict';
    last_sync_at?: string | null;
}