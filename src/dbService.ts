import { get, set, del, keys } from 'idb-keyval';
import { Cliente, Credito, Pago } from '../types';

// This is a simplified service layer using idb-keyval.
// In a real app, this would interact with your SQLite layer.

// Generic CRUD functions
async function getAll<T>(storeName: string): Promise<T[]> {
  const itemKeys = await keys();
  const storeKeys = itemKeys.filter(key => typeof key === 'string' && key.startsWith(`${storeName}_`));
  const items = await Promise.all(storeKeys.map(key => get<T>(key)));
  return items.filter((item): item is T => item !== undefined);
}

async function getById<T>(storeName: string, id: number): Promise<T | undefined> {
  return get<T>(`${storeName}_${id}`);
}

async function saveItem<T extends { id: number }>(storeName: string, item: T): Promise<T> {
  await set(`${storeName}_${item.id}`, item);
  return item;
}

async function removeItem(storeName: string, id: number): Promise<void> {
  await del(`${storeName}_${id}`);
}

// Helper to generate unique IDs and codes
const generateId = () => Date.now();

// Export specific services for each entity
export const clienteService = {
  getAll: () => getAll<Cliente>('clientes'),
  getById: (id: number) => getById<Cliente>('clientes', id),
  save: (item: Omit<Cliente, 'id' | 'cliente_code'> & { id?: number }) => {
    const id = item.id || generateId();
    const cliente_code = `CLI-${id.toString().slice(-4)}`;
    return saveItem<Cliente>('clientes', { ...item, id, cliente_code });
  },
  remove: (id: number) => removeItem('clientes', id),
};

export const creditoService = {
  getAll: () => getAll<Credito>('creditos'),
  getById: (id: number) => getById<Credito>('creditos', id),
  save: (item: Omit<Credito, 'id' | 'credito_code' | 'saldo_actual'> & { id?: number }) => {
    const id = item.id || generateId();
    const credito_code = `CRE-${id.toString().slice(-4)}`;
    const saldo_actual = item.monto_original;
    return saveItem<Credito>('creditos', { ...item, id, credito_code, saldo_actual });
  },
  update: (item: Credito) => saveItem<Credito>('creditos', item),
  remove: (id: number) => removeItem('creditos', id),
};

export const pagoService = {
  getAll: () => getAll<Pago>('pagos'),
  getById: (id: number) => getById<Pago>('pagos', id),
  save: async (item: Omit<Pago, 'id' | 'pago_code' | 'saldo_anterior' | 'saldo_nuevo'>) => {
    const id = generateId();
    const pago_code = `PAG-${id.toString().slice(-4)}`;
    
    const credito = await creditoService.getById(item.credito_id);
    if (!credito) {
      throw new Error('Crédito no encontrado para registrar el pago.');
    }
    
    const saldo_anterior = credito.saldo_actual;
    credito.saldo_actual -= item.monto;
    if (credito.saldo_actual < 0) credito.saldo_actual = 0;
    if (credito.saldo_actual === 0) {
        credito.estado = 'PAGADO';
    }
    await creditoService.update(credito);

    const saldo_nuevo = credito.saldo_actual;

    return saveItem<Pago>('pagos', { ...item, id, pago_code, saldo_anterior, saldo_nuevo });
  },
  remove: async (id: number) => {
    const pago = await getById<Pago>('pagos', id);
    if (pago) {
      const credito = await getById<Credito>('creditos', pago.credito_id);
      if (credito) {
        credito.saldo_actual += pago.monto;
        // Revertir estado si tiene saldo positivo
        if (credito.saldo_actual > 0) {
          const today = new Date().toISOString().split('T')[0];
          if (credito.fecha_vencimiento && credito.fecha_vencimiento < today) {
            credito.estado = 'MORA';
          } else {
            credito.estado = 'ACTIVO';
          }
        }
        await saveItem('creditos', credito);
      }
    }
    return removeItem('pagos', id);
  },
};