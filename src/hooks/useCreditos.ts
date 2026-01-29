import { useEffect, useState } from 'react';
import { getDb } from '../core/db/sqliteClient';
import type { Credito } from '../core/models/Credito';

export function useCreditos(clienteId?: number) {
  const [creditos, setCreditos] = useState<Credito[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const db = await getDb();
      let res;
      if (clienteId) {
        res = await db.query(
          'SELECT * FROM creditos WHERE cliente_id = ? ORDER BY created_at DESC;',
          [clienteId]
        );
      } else {
        res = await db.query('SELECT * FROM creditos ORDER BY created_at DESC;');
      }
      setCreditos((res.values ?? []) as Credito[]);
      setLoading(false);
    })();
  }, [clienteId]);

  return { creditos, loading };
}
