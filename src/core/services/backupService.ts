import { Filesystem, Directory, Encoding } from '@capacitor/filesystem';
import { BackupPaths } from '../../config/storagePaths';
import { getDb } from '../db/sqliteClient';

function toCsvRow(fields: (string | number | null | undefined)[]): string {
  return fields
    .map((f) => {
      if (f == null) return '';
      const s = String(f);
      if (s.includes(',') || s.includes('"') || s.includes('\n')) {
        return `"${s.replace(/"/g, '""')}"`;
      }
      return s;
    })
    .join(',');
}

export async function exportDataToJson(): Promise<string> {
  const db = await getDb();

  const resClientes = await db.query('SELECT * FROM clientes;');
  const resCreditos = await db.query('SELECT * FROM creditos;');
  const resPagos = await db.query('SELECT * FROM pagos;');

  const payload = {
    version: 1,
    exported_at: new Date().toISOString(),
    clientes: resClientes.values ?? [],
    creditos: resCreditos.values ?? [],
    pagos: resPagos.values ?? [],
  };

  return JSON.stringify(payload, null, 2);
}

export async function saveInternalBackupJson(): Promise<string> {
  const json = await exportDataToJson();
  const timestamp = new Date().toISOString().replace(/[-:T]/g, '').slice(0, 14);
  const fileName = `backup_${timestamp}.json`;

  const result = await Filesystem.writeFile({
    path: `${BackupPaths.internalBackupsDir}/${fileName}`,
    data: json,
    directory: Directory.Data,
    encoding: Encoding.UTF8,
    recursive: true,
  });

  return result.uri;
}

export async function saveSharedBackupJson(): Promise<string> {
  const json = await exportDataToJson();
  const timestamp = new Date().toISOString().replace(/[-:T]/g, '').slice(0, 14);
  const fileName = `backup_${timestamp}.json`;

  const result = await Filesystem.writeFile({
    path: `${BackupPaths.sharedBackupsDir}/${fileName}`,
    data: json,
    directory: Directory.Documents,
    encoding: Encoding.UTF8,
    recursive: true,
  });

  return result.uri;
}

export async function exportPagosCsvToShared(): Promise<string> {
  const db = await getDb();
  const res = await db.query(
    `SELECT
        pagos.pago_code,
        pagos.fecha_pago,
        pagos.numero_cuota,
        pagos.monto,
        pagos.saldo_anterior,
        pagos.saldo_nuevo,
        pagos.medio_pago,
        pagos.observaciones,
        creditos.credito_code,
        clientes.cliente_code,
        clientes.nombre
     FROM pagos
     JOIN creditos ON pagos.credito_id = creditos.id
     JOIN clientes ON creditos.cliente_id = clientes.id
     ORDER BY pagos.fecha_pago DESC, pagos.id DESC;`
  );

  const rows = res.values ?? [];
  const header = [
    'pago_code',
    'fecha_pago',
    'numero_cuota',
    'monto',
    'saldo_anterior',
    'saldo_nuevo',
    'medio_pago',
    'observaciones',
    'credito_code',
    'cliente_code',
    'cliente_nombre',
  ];

  const lines = [toCsvRow(header)];
  for (const r of rows) {
    lines.push(
      toCsvRow([
        r.pago_code,
        r.fecha_pago,
        r.numero_cuota,
        r.monto,
        r.saldo_anterior,
        r.saldo_nuevo,
        r.medio_pago,
        r.observaciones,
        r.credito_code,
        r.cliente_code,
        r.nombre,
      ])
    );
  }

  const csv = lines.join('\n');
  const timestamp = new Date().toISOString().replace(/[-:T]/g, '').slice(0, 14);
  const fileName = `pagos_${timestamp}.csv`;

  const result = await Filesystem.writeFile({
    path: `${BackupPaths.sharedExportsDir}/${fileName}`,
    data: csv,
    directory: Directory.Documents,
    encoding: Encoding.UTF8,
    recursive: true,
  });

  return result.uri;
}
