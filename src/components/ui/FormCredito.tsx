import React, { useState, useEffect } from 'react';
import { Cliente, Credito } from '../../types';
import { clienteService } from '../../dbService';
import Button from '../ui/Button';

interface FormCreditoProps {
  onSave: (credito: Omit<Credito, 'id' | 'credito_code' | 'saldo_actual'>) => void;
  onCancel: () => void;
}

const FormCredito: React.FC<FormCreditoProps> = ({ onSave, onCancel }) => {
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [clienteId, setClienteId] = useState<number | ''>('');
  const [monto, setMonto] = useState('');
  const [numeroCuotas, setNumeroCuotas] = useState('1');
  const [fechaApertura, setFechaApertura] = useState(new Date().toISOString().split('T')[0]);
  const [fechaVencimiento, setFechaVencimiento] = useState('');
  const [tasaInteres, setTasaInteres] = useState('');
  const [estado, setEstado] = useState<'ACTIVO' | 'MORA'>('ACTIVO');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchClientes = async () => {
      const data = await clienteService.getAll();
      setClientes(data);
      if (data.length > 0) {
        setClienteId(data[0].id);
      }
    };
    fetchClientes();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!clienteId || !monto) {
      setError('Cliente y monto son obligatorios.');
      return;
    }
    const montoNum = parseFloat(monto);
    const cuotasNum = parseInt(numeroCuotas, 10);
    const tasaNum = parseFloat(tasaInteres);
    if (isNaN(montoNum) || montoNum <= 0) {
        setError('El monto debe ser un número positivo.');
        return;
    }
    if (isNaN(cuotasNum) || cuotasNum <= 0) {
      setError('El número de cuotas debe ser positivo.');
      return;
    }

    onSave({
      cliente_id: Number(clienteId),
      monto_original: montoNum,
      estado,
      numero_cuotas: cuotasNum,
      fecha_apertura: fechaApertura,
      fecha_vencimiento: fechaVencimiento || undefined,
      tasa_interes: isNaN(tasaNum) ? undefined : tasaNum,
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      {error && <div className="alert-error">{error}</div>}
      <div className="field">
        <label className="field-label">Cliente</label>
        <select className="field-input" value={clienteId} onChange={e => setClienteId(Number(e.target.value))}>
          <option value="" disabled>Seleccione un cliente</option>
          {clientes.map(c => <option key={c.id} value={c.id}>{c.nombre}</option>)}
        </select>
      </div>
      <div className="field">
        <label className="field-label">Monto Original</label>
        <input type="number" className="field-input" value={monto} onChange={e => setMonto(e.target.value)} placeholder="Ej: 500.00" />
      </div>
      <div className="field">
        <label className="field-label">Número de Cuotas</label>
        <input type="number" className="field-input" value={numeroCuotas} onChange={e => setNumeroCuotas(e.target.value)} min="1" />
      </div>
      <div className="field">
        <label className="field-label">Tasa de Interés (%)</label>
        <input type="number" className="field-input" value={tasaInteres} onChange={e => setTasaInteres(e.target.value)} placeholder="Ej: 10" />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
        <div className="field">
          <label className="field-label">Fecha de Apertura</label>
          <input type="date" className="field-input" value={fechaApertura} onChange={e => setFechaApertura(e.target.value)} />
        </div>
        <div className="field">
          <label className="field-label">Fecha de Vencimiento</label>
          <input type="date" className="field-input" value={fechaVencimiento} onChange={e => setFechaVencimiento(e.target.value)} />
        </div>
      </div>
      <div className="field">
        <label className="field-label">Estado Inicial</label>
        <select className="field-input" value={estado} onChange={e => setEstado(e.target.value as 'ACTIVO' | 'MORA')}>
          <option value="ACTIVO">Activo</option>
          <option value="MORA">En Mora</option>
        </select>
      </div>
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '20px' }}>
        <Button type="button" variant="secondary" onClick={onCancel}>Cancelar</Button>
        <Button type="submit">Guardar Crédito</Button>
      </div>
    </form>
  );
};

export default FormCredito;