import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { creditoService } from '../../dbService';
import { Credito } from '../../types';
import Button from '../../components/ui/Button';

const CreditoDetailScreen: React.FC = () => {
  const { id } = useParams();
  const [credito, setCredito] = useState<Credito | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    (async () => {
      if (!id) return;
      try {
        const data = await creditoService.getById(Number(id));
        setCredito(data ?? null);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  if (loading) return <div className="animate-pulse" style={{ padding: 40, textAlign: 'center' }}>Cargando crédito...</div>;
  if (!credito) return <div style={{ padding: 40, textAlign: 'center' }}>Crédito no encontrado</div>;

  const containerStyle: React.CSSProperties = {
    maxWidth: '1000px',
    margin: '0 auto',
    padding: '32px 24px',
  };

  const heroCardStyle: React.CSSProperties = {
    background: 'linear-gradient(135deg, #0052cc 0%, #0747a6 100%)',
    color: 'white',
    borderRadius: '16px',
    padding: '32px',
    marginBottom: '32px',
    boxShadow: '0 8px 24px rgba(0, 82, 204, 0.2)',
  };

  const detailGridStyle: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '24px',
    marginBottom: '32px',
  };

  return (
    <div style={containerStyle} className="animate-fade-in">
      <div style={heroCardStyle}>
        <div style={{ fontSize: '14px', opacity: 0.8, marginBottom: '8px' }}>Crédito {credito.credito_code}</div>
        <div style={{ fontSize: '36px', fontWeight: 'bold', marginBottom: '8px' }}>${credito.saldo_actual.toFixed(2)}</div>
        <div style={{ fontSize: '14px', opacity: 0.9 }}>Saldo Actual Pendiente</div>
      </div>

      <div style={detailGridStyle}>
        <div className="card">
          <div style={{ opacity: 0.7, fontSize: '12px', marginBottom: '4px' }}>Monto Original</div>
          <div style={{ fontSize: '18px', fontWeight: '600' }}>${credito.monto_original.toFixed(2)}</div>
        </div>
        <div className="card">
          <div style={{ opacity: 0.7, fontSize: '12px', marginBottom: '4px' }}>Estado</div>
          <div style={{ fontSize: '18px', fontWeight: '600', color: credito.estado === 'ACTIVO' ? '#00875a' : '#de350b' }}>{credito.estado}</div>
        </div>
        <div className="card">
          <div style={{ opacity: 0.7, fontSize: '12px', marginBottom: '4px' }}>Fecha Apertura</div>
          <div style={{ fontSize: '18px', fontWeight: '600' }}>{credito.fecha_apertura}</div>
        </div>
        <div className="card">
          <div style={{ opacity: 0.7, fontSize: '12px', marginBottom: '4px' }}>Cuotas</div>
          <div style={{ fontSize: '18px', fontWeight: '600' }}>{credito.numero_cuotas}</div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '16px' }}>
        <Button onClick={() => navigate(`/pagos/credito/${credito.id}`)}>Ver Historial de Pagos</Button>
        <Button variant="secondary" onClick={() => navigate(`/pagos/nuevo/${credito.id}`)}>Registrar Nuevo Pago</Button>
      </div>
    </div>
  );
};

export default CreditoDetailScreen;
