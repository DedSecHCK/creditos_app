import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { pagoService, creditoService } from '../../dbService';
import { Credito, Pago } from '../../types';
import Button from '../../components/ui/Button';

const PagoTimelineScreen: React.FC = () => {
  const { creditoId } = useParams();
  const [credito, setCredito] = useState<Credito | null>(null);
  const [pagos, setPagos] = useState<Pago[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    (async () => {
      if (!creditoId) return;
      setLoading(true);
      try {
        const [creditoData, pagosData] = await Promise.all([
          creditoService.getById(Number(creditoId)),
          pagoService.getAll()
        ]);
        setCredito(creditoData ?? null);
        const filtered = pagosData
          .filter(p => p.credito_id === Number(creditoId))
          .sort((a, b) => new Date(b.fecha_pago).getTime() - new Date(a.fecha_pago).getTime());
        setPagos(filtered);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    })();
  }, [creditoId]);

  if (loading) return <div className="animate-pulse" style={{ padding: 40, textAlign: 'center' }}>Cargando...</div>;
  if (!credito) return <div style={{ padding: 40, textAlign: 'center' }}>Crédito no encontrado</div>;

  const containerStyle: React.CSSProperties = {
    maxWidth: '800px',
    margin: '0 auto',
    padding: '32px 24px',
  };

  const headerStyle: React.CSSProperties = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '32px',
  };

  return (
    <div style={containerStyle} className="animate-fade-in">
      <div style={headerStyle}>
        <div>
          <h2 style={{ margin: '0 0 8px 0' }}>Historial de Transacciones</h2>
          <div style={{ opacity: 0.7 }}>Crédito {credito.credito_code} • Saldo: ${credito.saldo_actual.toFixed(2)}</div>
        </div>
        <Button variant="secondary" onClick={() => navigate(`/pagos/nuevo/${credito.id}`)}>
          + Nuevo Pago
        </Button>
      </div>

      <div style={{ marginTop: '24px' }}>
        {pagos.map((p) => (
          <div key={p.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderLeft: '4px solid #3b82f6' }}>
            <div>
              <div style={{ fontWeight: 'bold', fontSize: '16px', marginBottom: '4px' }}>
                Pago Recibido {p.numero_cuota ? `(Cuota ${p.numero_cuota})` : ''}
              </div>
              <div style={{ opacity: 0.7, fontSize: '13px' }}>
                {p.fecha_pago} • {p.medio_pago || 'Efectivo'} • Ref: {p.pago_code}
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ color: '#4ade80', fontWeight: 'bold', fontSize: '18px' }}>+${p.monto.toFixed(2)}</div>
              <div style={{ opacity: 0.6, fontSize: '12px' }}>Saldo: ${p.saldo_nuevo.toFixed(2)}</div>
            </div>
          </div>
        ))}
        {!pagos.length && (
          <div style={{ textAlign: 'center', padding: '40px', opacity: 0.7 }}>
            No hay pagos registrados para este crédito.
          </div>
        )}
      </div>
    </div>
  );
};

export default PagoTimelineScreen;
