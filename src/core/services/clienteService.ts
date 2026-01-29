import { getDb } from '../db/sqliteClient';
import type { Cliente } from '../models/Cliente';
import { generateClienteCode } from '../utils/idGenerator';

export async function crearCliente(
  data: Omit<Cliente, 'id' | 'cliente_code'>
): Promise<Cliente> {
  const db = await getDb();

  
  const resCount = await db.query('SELECT COUNT(*) as total FROM clientes;');
  const seq = ((resCount.values ?? [])[0]?.total as number) + 1;
  const code = generateClienteCode(seq);

  const sql = `
    INSERT INTO clientes (
      cliente_code, nombre, documento, telefono, direccion, device_id
    ) VALUES (?, ?, ?, ?, ?, ?);
  `;

  const values = [
    code,
    data.nombre,
    data.documento,
    data.telefono ?? null,
    data.direccion ?? null,
    data.device_id ?? null,
  ];

  
  const resInsert = await db.run(sql, values);
  
  const id = resInsert.lastId as number;

  return { ...data, id, cliente_code: code };
}

export async function listarClientes(): Promise<Cliente[]> {
  const db = await getDb();
  const res = await db.query('SELECT * FROM clientes ORDER BY created_at DESC;');
  return (res.values ?? []) as Cliente[];
}

export async function obtenerCliente(id: number): Promise<Cliente | null> {
  const db = await getDb();
  const res = await db.query('SELECT * FROM clientes WHERE id = ?;', [id]);
  return (res.values?.[0] as Cliente) ?? null;
}
