import { getDb } from '../db/sqliteClient';
import type { Credito } from '../models/Credito';
import type { Pago } from '../models/Pago';
import { generateCreditoCode, generatePagoCode } from '../utils/idGenerator';

async function getNextSequence(db: any, table: string): Promise<number> {
  const res = await db.query(`SELECT COUNT(*) as total FROM ${table};`);
  const total = (res.values?.[0]?.total as number) ?? 0;
  return total + 1;
}

export async function crearCredito(
  data: Omit<Credito, 'id' | 'credito_code' | 'saldo_actual' | 'estado'>
): Promise<Credito> {
  const db = await getDb();

  await db.execute('BEGIN TRANSACTION;');
  try {
    const seq = await getNextSequence(db, 'creditos');
    const credito_code = generateCreditoCode(seq);

    const credito: Credito = {
      ...data,
      credito_code,
      saldo_actual: data.monto_original,
      estado: 'activo',
    };

    const sql = `
      INSERT INTO creditos (
        credito_code, cliente_id, monto_original, saldo_actual,
        tasa_interes, numero_cuotas, fecha_apertura, fecha_vencimiento,
        estado, device_id
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?);
    `;

    const values = [
      credito.credito_code,
      credito.cliente_id,
      credito.monto_original,
      credito.saldo_actual,
      credito.tasa_interes ?? null,
      credito.numero_cuotas,
      credito.fecha_apertura,
      credito.fecha_vencimiento ?? null,
      credito.estado,
      credito.device_id ?? null,
    ];

    const res = await db.run(sql, values);
    const id = res.lastId as number;

    await db.execute('COMMIT;');

    return { ...credito, id };
  } catch (err) {
    await db.execute('ROLLBACK;');
    throw err;
  }
}

export async function registrarPago(
  creditoId: number,
  params: {
    fecha_pago: string;
    numero_cuota?: number;
    monto: number;
    medio_pago?: string;
    observaciones?: string;
    device_id?: string;
  }
): Promise<Pago> {
  const db = await getDb();

  await db.execute('BEGIN TRANSACTION;');
  try {
    const resCredito = await db.query(
      `SELECT id, saldo_actual, estado FROM creditos WHERE id = ?;`,
      [creditoId]
    );

    const row = resCredito.values?.[0];
    if (!row) {
      throw new Error('Crédito no encontrado');
    }

    const saldoAnterior = row.saldo_actual as number;
    const nuevoSaldo = saldoAnterior - params.monto;
    if (nuevoSaldo < -0.01) {
      throw new Error('Monto de pago supera el saldo actual');
    }

    const seq = await getNextSequence(db, 'pagos');
    const pago_code = generatePagoCode(seq);

    const pago: Pago = {
      pago_code,
      credito_id: creditoId,
      fecha_pago: params.fecha_pago,
      numero_cuota: params.numero_cuota,
      monto: params.monto,
      saldo_anterior: saldoAnterior,
      saldo_nuevo: nuevoSaldo,
      medio_pago: params.medio_pago,
      observaciones: params.observaciones,
      device_id: params.device_id,
    };

    const insertSql = `
      INSERT INTO pagos (
        pago_code, credito_id, fecha_pago, numero_cuota,
        monto, saldo_anterior, saldo_nuevo,
        medio_pago, observaciones, device_id
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?);
    `;

    const insertValues = [
      pago.pago_code,
      pago.credito_id,
      pago.fecha_pago,
      pago.numero_cuota ?? null,
      pago.monto,
      pago.saldo_anterior,
      pago.saldo_nuevo,
      pago.medio_pago ?? null,
      pago.observaciones ?? null,
      pago.device_id ?? null,
    ];

    const resPago = await db.run(insertSql, insertValues);
    const pagoId = resPago.lastId as number;

    const nuevoEstado =
      nuevoSaldo <= 0.009 ? 'pagado' : (row.estado as Credito['estado']);

    await db.run(
      `UPDATE creditos
       SET saldo_actual = ?, estado = ?
       WHERE id = ?;`,
      [nuevoSaldo, nuevoEstado, creditoId]
    );

    await db.execute('COMMIT;');

    return { ...pago, id: pagoId };
  } catch (err) {
    await db.execute('ROLLBACK;');
    throw err;
  }
}
