import { useEffect, useState } from 'react';
import { getDb } from '../core/db/sqliteClient';
import type { Cliente } from '../core/models/Cliente';

export function useClientes() {
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const db = await getDb();
      const res = await db.query('SELECT * FROM clientes ORDER BY created_at DESC;');
      setClientes((res.values ?? []) as Cliente[]);
      setLoading(false);
    })();
  }, []);

  return { clientes, loading };
}
