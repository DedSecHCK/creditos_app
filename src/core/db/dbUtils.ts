import {getDb} from './sqliteClient';
import schemaSql from './schema.sql?raw' assert { type: 'text' };

export async function runInitialSchema(): Promise<void> {
    const db = await getDb();
    await db.execute(schemaSql);
}
