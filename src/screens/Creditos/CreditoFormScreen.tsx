import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import NumberInput from '../../components/ui/NumberInput';
import TextInput from '../../components/ui/TextInput';
import Button from '../../components/ui/Button';
import { crearCredito } from '../../core/services/creditService';
import { getDb } from '../../core/db/sqliteClient';
import type { Cliente } from '../../core/models/Cliente';
import { routes } from '../../routing/routes';

const CreditoFormScreen: React.FC = () => {
  const [searchParams] = useSearchParams();
  const clienteIdFromUrl = searchParams.get('clienteId');
  const [clienteId, setClienteId] = useState<number | null>(
    clienteIdFromUrl ? Number(clienteIdFromUrl) : null
  );

  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [monto, setMonto] = useState('');
  const [tasa, setTasa] = useState('');
  const [cuotas, setCuotas] = useState('1');
  const [fechaApertura, setFechaApertura] = useState(
    new Date().toISOString().slice(0, 10)
  );
  const [fechaVencimiento, setFechaVencimiento] = useState('');
  const [error, setError] = useState<string | null>(null);

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    (async () => {
      const db = await getDb();
      const res = await db.query('SELECT * FROM clientes ORDER BY nombre ASC;');
      const list = (res.values ?? []) as Cliente[];
      setClientes(list);
      if (!clienteId && list.length) {
        setClienteId(list[0].id!);
      }
    })();
  }, [clienteId]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!clienteId) {
      setError('Debes seleccionar un cliente');
      return;
    }

    const montoNum = Number(monto);
    const cuotasNum = Number(cuotas);
    const tasaNum = tasa ? Number(tasa) : undefined;

    if (!montoNum || montoNum <= 0) {
      setError('Monto inválido');
      return;
    }
    if (!cuotasNum || cuotasNum <= 0) {
      setError('Número de cuotas inválido');
      return;
    }

    try {
      await crearCredito({
        cliente_id: clienteId,
        monto_original: montoNum,
        tasa_interes: tasaNum,
        numero_cuotas: cuotasNum,
        fecha_apertura: fechaApertura,
        fecha_vencimiento: fechaVencimiento || undefined,
        device_id: 'device-1',
      } as any);

      const from = location.state && (location.state as any).from;
      if (from === 'clienteDetalle') {
        navigate(`/clientes/${clienteId}`);
      } else {
        navigate(routes.creditos);
      }
    } catch (err: any) {
      setError(err.message ?? 'Error creando crédito');
    }
  }

  return (
    <div className="animate-fade-in" style={{ maxWidth: '700px', margin: '0 auto', padding: '32px 16px' }}>
      <div className="card">
        <h2>Nuevo Crédito</h2>
        {error && <div className="alert-error" style={{ marginBottom: '24px' }}>{error}</div>}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div className="field" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label className="field-label">Cliente</label>
            <select
              value={clienteId ?? ''}
              onChange={(e) => setClienteId(Number(e.target.value))}
            >
              {clientes.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.nombre} ({c.cliente_code})
                </option>
              ))}
            </select>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <NumberInput
              label="Monto"
              value={monto}
              onChange={(e) => setMonto(e.target.value)}
            />
            <NumberInput
              label="Tasa de interés (%)"
              value={tasa}
              onChange={(e) => setTasa(e.target.value)}
            />
          </div>

          <NumberInput
            label="Número de cuotas"
            value={cuotas}
            onChange={(e) => setCuotas(e.target.value)}
          />

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <TextInput
              label="Fecha apertura"
              type="date"
              value={fechaApertura}
              onChange={(e) => setFechaApertura(e.target.value)}
            />
            <TextInput
              label="Fecha vencimiento"
              type="date"
              value={fechaVencimiento}
              onChange={(e) => setFechaVencimiento(e.target.value)}
            />
          </div>

          <div style={{ marginTop: '16px' }}>
            <Button type="submit">Crear Crédito</Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreditoFormScreen;
