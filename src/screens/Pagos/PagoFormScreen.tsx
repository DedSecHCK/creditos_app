import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import NumberInput from '../../components/ui/NumberInput';
import TextInput from '../../components/ui/TextInput';
import Button from '../../components/ui/Button';
import { pagoService, creditoService } from '../../dbService';
import { Credito } from '../../types';

const PagoFormScreen: React.FC = () => {
  const { creditoId } = useParams();
  const [credito, setCredito] = useState<Credito | null>(null);
  const [fechaPago, setFechaPago] = useState(
    new Date().toISOString().slice(0, 10)
  );
  const [numeroCuota, setNumeroCuota] = useState('');
  const [monto, setMonto] = useState('');
  const [medioPago, setMedioPago] = useState('');
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    (async () => {
      if (!creditoId) return;
      const data = await creditoService.getById(Number(creditoId));
      setCredito(data ?? null);
    })();
  }, [creditoId]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!credito || !creditoId) {
      setError('Crédito no válido');
      return;
    }

    const montoNum = Number(monto);
    if (!montoNum || montoNum <= 0) {
      setError('Monto inválido');
      return;
    }

    try {
      await pagoService.save({
        credito_id: Number(creditoId),
        monto: montoNum,
        fecha_pago: fechaPago,
        medio_pago: medioPago || 'EFECTIVO',
        numero_cuota: numeroCuota ? Number(numeroCuota) : undefined,
      });

      navigate(`/pagos/credito/${creditoId}`);
    } catch (err: any) {
      setError(err.message ?? 'Error registrando pago');
    }
  }

  const headerInfoStyle: React.CSSProperties = {
    marginBottom: '24px',
    paddingBottom: '16px',
    borderBottom: '1px solid #334155',
  };

  if (!credito) {
    return <div style={{ padding: 40, textAlign: 'center' }}>Cargando información del crédito...</div>;
  }

  return (
    <div className="animate-fade-in" style={{ maxWidth: '600px', margin: '0 auto', padding: '32px 16px' }}>
      <div className="card">
        <h2>Registrar Pago</h2>
        
        <div style={headerInfoStyle}>
          <div style={{ fontSize: '14px', opacity: 0.7, marginBottom: '4px' }}>Crédito</div>
          <div style={{ fontSize: '18px', fontWeight: 'bold', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span>{credito.credito_code}</span>
            <span style={{ 
              backgroundColor: 'rgba(22, 163, 74, 0.2)', 
              color: '#4ade80', 
              padding: '4px 12px', 
              borderRadius: '20px', 
              fontSize: '14px' 
            }}>
              Saldo: {credito.saldo_actual.toFixed(2)}
            </span>
          </div>
        </div>

        {error && <div className="alert-error" style={{ marginBottom: '20px' }}>{error}</div>}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <TextInput
            label="Fecha de pago"
            type="date"
            value={fechaPago}
            onChange={(e) => setFechaPago(e.target.value)}
          />
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <NumberInput
              label="Monto"
              value={monto}
              onChange={(e) => setMonto(e.target.value)}
            />
            <NumberInput
              label="Nº Cuota (Opcional)"
              value={numeroCuota}
              onChange={(e) => setNumeroCuota(e.target.value)}
            />
          </div>

          <TextInput
            label="Medio de pago"
            value={medioPago}
            onChange={(e) => setMedioPago(e.target.value)}
          />

          <div style={{ marginTop: '12px' }}>
            <Button type="submit">Guardar Pago</Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PagoFormScreen;
