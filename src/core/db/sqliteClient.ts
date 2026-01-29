import { Capacitor } from '@capacitor/core';
import {
  CapacitorSQLite,
  SQLiteConnection,
  SQLiteDBConnection,
} from '@capacitor-community/sqlite';

const DB_NAME = 'creditos.db';

let sqlite: SQLiteConnection | null = null;
let db: SQLiteDBConnection | null = null;

export async function getDbConnection(): Promise<SQLiteDBConnection> {
  if (db) return db;

  sqlite = new SQLiteConnection(CapacitorSQLite);

  const isSupported = await sqlite.isSupported();
  if (!isSupported) {
    throw new Error('SQLite no soportado en este Dispositivo');
  }

  const platform = Capacitor.getPlatform();
  if (platform === 'web') {
    await sqlite.initWebStore();
  }

  db = await sqlite.createConnection(DB_NAME, false, 'no-encryption', 1);
  await db.open();

  return db;
}

export async function closeDbConnection(): Promise<void> {
  if (!sqlite || !db) return;
  await sqlite.closeConnection(DB_NAME);
  db = null;
}

export async function getDb(): Promise<SQLiteDBConnection> {
  if (!db) {
    db = await initSQLite();
  }
  return db;
}

// ✅ FUNCIÓN EXPORTADA QUE FALTABA
export async function initSQLite(): Promise<SQLiteDBConnection> {
  return getDbConnection();
}
