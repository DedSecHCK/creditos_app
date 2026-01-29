import { useEffect, useState } from 'react';
import { getDb } from '../core/db/sqliteClient';
import type { Pago } from '../core/models/Pago';

export function usePagos(creditoId?: number) {
  const [pagos, setPagos] = useState<Pago[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const db = await getDb();
      let res;
      if (creditoId) {
        res = await db.query(
          'SELECT * FROM pagos WHERE credito_id = ? ORDER BY fecha_pago DESC, id DESC;',
          [creditoId]
        );
      } else {
        res = await db.query('SELECT * FROM pagos ORDER BY fecha_pago DESC, id DESC;');
      }
      setPagos((res.values ?? []) as Pago[]);
      setLoading(false);
    })();
  }, [creditoId]);

  return { pagos, loading };
}
