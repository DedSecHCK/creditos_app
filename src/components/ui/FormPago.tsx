import React, { useState, useEffect } from 'react';
import { Credito, Pago } from '../../types';
import { creditoService } from '../../dbService';
import Button from '../ui/Button';

interface FormPagoProps {
  onSave: (pago: Omit<Pago, 'id' | 'pago_code' | 'saldo_anterior' | 'saldo_nuevo'>) => void;
  onCancel: () => void;
}

const FormPago: React.FC<FormPagoProps> = ({ onSave, onCancel }) => {
  const [creditos, setCreditos] = useState<Credito[]>([]);
  const [creditoId, setCreditoId] = useState<number | ''>('');
  const [monto, setMonto] = useState('');
  const [fecha, setFecha] = useState(new Date().toISOString().split('T')[0]);
  const [medioPago, setMedioPago] = useState<string>('EFECTIVO');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCreditos = async () => {
      const data = await creditoService.getAll();
      // Filter for active credits only
      const activeCreditos = data.filter(c => c.estado === 'ACTIVO' || c.estado === 'MORA');
      setCreditos(activeCreditos);
      if (activeCreditos.length > 0) {
        setCreditoId(activeCreditos[0].id);
      }
    };
    fetchCreditos();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!creditoId || !monto) {
      setError('Crédito y monto son obligatorios.');
      return;
    }
    const montoNum = parseFloat(monto);
    if (isNaN(montoNum) || montoNum <= 0) {
        setError('El monto debe ser un número positivo.');
        return;
    }

    onSave({
      credito_id: Number(creditoId),
      monto: montoNum,
      fecha_pago: fecha,
      medio_pago: medioPago,
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      {error && <div className="alert-error">{error}</div>}
      <div className="field">
        <label className="field-label">Crédito a Pagar</label>
        <select className="field-input" value={creditoId} onChange={e => setCreditoId(Number(e.target.value))}>
          <option value="" disabled>Seleccione un crédito</option>
          {creditos.map(c => <option key={c.id} value={c.id}>{c.credito_code} (Saldo: ${c.saldo_actual.toFixed(2)})</option>)}
        </select>
      </div>
      <div className="field">
        <label className="field-label">Monto del Pago</label>
        <input type="number" className="field-input" value={monto} onChange={e => setMonto(e.target.value)} placeholder="Ej: 50.00" />
      </div>
      <div className="field">
        <label className="field-label">Fecha del Pago</label>
        <input type="date" className="field-input" value={fecha} onChange={e => setFecha(e.target.value)} />
      </div>
      <div className="field">
        <label className="field-label">Medio de Pago</label>
        <select className="field-input" value={medioPago} onChange={e => setMedioPago(e.target.value)}>
          <option value="EFECTIVO">Efectivo</option>
          <option value="TRANSFERENCIA">Transferencia</option>
          <option value="DEPOSITO">Depósito</option>
        </select>
      </div>
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '20px' }}>
        <Button type="button" variant="secondary" onClick={onCancel}>Cancelar</Button>
        <Button type="submit">Registrar Pago</Button>
      </div>
    </form>
  );
};

export default FormPago;