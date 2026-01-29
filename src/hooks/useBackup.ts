import { useState } from 'react';
import {
  saveInternalBackupJson,
  saveSharedBackupJson,
  exportPagosCsvToShared,
} from '../core/services/backupService';

export function useBackup() {
  const [loading, setLoading] = useState(false);
  const [lastMessage, setLastMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function backupInterno() {
    setLoading(true);
    setError(null);
    try {
      const uri = await saveInternalBackupJson();
      setLastMessage(`Backup interno creado: ${uri}`);
    } catch (err: any) {
      setError(err.message ?? 'Error creando backup interno');
    } finally {
      setLoading(false);
    }
  }

  async function backupCompartido() {
    setLoading(true);
    setError(null);
    try {
      const uri = await saveSharedBackupJson();
      setLastMessage(`Backup compartido creado: ${uri}`);
    } catch (err: any) {
      setError(err.message ?? 'Error creando backup compartido');
    } finally {
      setLoading(false);
    }
  }

  async function exportPagosCsv() {
    setLoading(true);
    setError(null);
    try {
      const uri = await exportPagosCsvToShared();
      setLastMessage(`CSV de pagos creado: ${uri}`);
    } catch (err: any) {
      setError(err.message ?? 'Error exportando CSV de pagos');
    } finally {
      setLoading(false);
    }
  }

  return {
    loading,
    lastMessage,
    error,
    backupInterno,
    backupCompartido,
    exportPagosCsv,
  };
}
