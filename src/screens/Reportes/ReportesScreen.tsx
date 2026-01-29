import React from 'react';
import Button from '../../components/ui/Button';
import { useBackup } from '../../hooks/useBackup';

const ReportesScreen: React.FC = () => {
  const {
    loading,
    lastMessage,
    error,
    backupInterno,
    backupCompartido,
    exportPagosCsv,
  } = useBackup();

  return (
    <div className="animate-fade-in">
      <h2>Backups y Reportes</h2>

      {loading && (
        <div className="alert-info">
          Procesando solicitud...
        </div>
      )}
      {error && <div className="alert-error">{error}</div>}
      {lastMessage && <div className="alert-success">{lastMessage}</div>}

      <section>
        <h3>Copias de Seguridad</h3>
        <p>Genera un respaldo completo (JSON) de clientes, créditos y pagos.</p>
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <Button onClick={backupInterno}>Backup Interno</Button>
          <Button variant="secondary" onClick={backupCompartido}>Backup Compartido</Button>
        </div>
      </section>

      <section>
        <h3>Exportar Datos</h3>
        <p>Genera un archivo CSV con el historial de pagos para auditoría.</p>
        <Button onClick={exportPagosCsv}>Exportar CSV de Pagos</Button>
      </section>
    </div>
  );
};

export default ReportesScreen;
