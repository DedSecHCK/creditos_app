import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Credito, Cliente } from '../../types';
import { creditoService, clienteService } from '../../dbService';
import Button from '../../components/ui/Button';
import Modal from '../../components/ui/Modal';
import FormCredito from '../../components/ui/FormCredito';

const CreditosListScreen: React.FC = () => {
  const [creditos, setCreditos] = useState<Credito[]>([]);
  const [clientes, setClientes] = useState<Map<number, string>>(new Map());
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const navigate = useNavigate();

  const fetchCreditos = useCallback(async () => {
    setLoading(true);
    const [creditosData, clientesData] = await Promise.all([
      creditoService.getAll(),
      clienteService.getAll(),
    ]);

    const today = new Date().toISOString().split('T')[0];
    const updatedCreditos = await Promise.all(
        creditosData.map(async (credito) => {
            if (credito.estado === 'ACTIVO' && credito.fecha_vencimiento && credito.fecha_vencimiento < today) {
                const updatedCredito = { ...credito, estado: 'MORA' as const };
                await creditoService.update(updatedCredito);
                return updatedCredito;
            }
            return credito;
        })
    );

    const clienteMap = new Map(clientesData.map((c) => [c.id, c.nombre]));
    setClientes(clienteMap);
    setCreditos(updatedCreditos);
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchCreditos();
  }, [fetchCreditos]);

  const handleSave = async (data: Omit<Credito, 'id' | 'credito_code' | 'saldo_actual'>) => {
    await creditoService.save(data);
    fetchCreditos();
    setMessage("Crédito creado con éxito.");
    setTimeout(() => setMessage(null), 3000);
    setIsModalOpen(false);
  };

  const handleDeleteCredito = async (e: React.MouseEvent, id: number) => {
    e.stopPropagation();
    if (window.confirm("¿Estás seguro de eliminar este crédito? Esta acción no se puede deshacer.")) {
      await creditoService.remove(id);
      fetchCreditos();
      setMessage("Crédito eliminado.");
      setTimeout(() => setMessage(null), 3000);
    }
  };

  const handleReopenCredito = async (e: React.MouseEvent, credito: Credito) => {
    e.stopPropagation();
    if (window.confirm("¿Deseas reaperturar este crédito? Pasará a estado ACTIVO.")) {
      const updated = { ...credito, estado: 'ACTIVO' as const };
      await creditoService.update(updated);
      fetchCreditos();
      setMessage("Crédito reaperturado.");
      setTimeout(() => setMessage(null), 3000);
    }
  };

  const handleApplyPenalty = async (e: React.MouseEvent, credito: Credito) => {
    e.stopPropagation();
    const rate = prompt("Ingrese el porcentaje de recargo a aplicar al saldo actual (Ej: 10 para 10%):");
    if (rate) {
      const percentage = parseFloat(rate);
      if (!isNaN(percentage) && percentage > 0) {
        const penaltyAmount = credito.saldo_actual * (percentage / 100);
        const updated = { ...credito, saldo_actual: credito.saldo_actual + penaltyAmount };
        await creditoService.update(updated);
        fetchCreditos();
        setMessage(`Recargo aplicado. Nuevo saldo: $${updated.saldo_actual.toFixed(2)}`);
        setTimeout(() => setMessage(null), 3000);
      }
    }
  };

  if (loading) return <div className="animate-pulse" style={{textAlign: 'center', padding: '40px'}}>Cargando créditos...</div>;

  const gridStyle: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: '24px',
  };

  return (
    <div className="animate-fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2>Portafolio de Créditos</h2>
        <Button onClick={() => setIsModalOpen(true)}>Nuevo Crédito</Button>
      </div>
      
      {message && <div className="alert-success">{message}</div>}

      <div style={gridStyle}>
        {creditos.map((c) => (
          <div key={c.id} className="card" style={{ cursor: 'pointer' }} onClick={() => navigate(`/creditos/${c.id}`)}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
              <span style={{ fontWeight: 'bold', color: '#38bdf8', backgroundColor: 'rgba(56, 189, 248, 0.1)', padding: '4px 12px', borderRadius: '20px', fontSize: '12px' }}>{c.credito_code}</span>
              <span style={{ fontSize: '12px', color: c.estado === 'PAGADO' ? '#4ade80' : (c.estado === 'MORA' ? '#f87171' : '#fbbf24'), fontWeight: 600 }}>{c.estado}</span>
            </div>
            
            <div style={{ marginBottom: '8px', opacity: 0.7, fontSize: '14px' }}>Saldo Pendiente</div>
            <div style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '16px' }}>${c.saldo_actual.toFixed(2)}</div>
            
            <div style={{ borderTop: '1px solid #334155', paddingTop: '16px', display: 'flex', justifyContent: 'space-between', fontSize: '13px', opacity: 0.7 }}>
              <span>Original: ${c.monto_original.toFixed(2)}</span>
              <span>Cliente: {clientes.get(c.cliente_id) || 'N/A'}</span>
            </div>

            <div style={{ marginTop: '16px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <Button variant="danger" style={{ fontSize: '12px', padding: '6px 12px' }} onClick={(e) => handleDeleteCredito(e, c.id)}>Eliminar</Button>
              {c.estado === 'PAGADO' && (
                <Button variant="secondary" style={{ fontSize: '12px', padding: '6px 12px' }} onClick={(e) => handleReopenCredito(e, c)}>Reaperturar</Button>
              )}
              {c.estado === 'MORA' && (
                <Button variant="secondary" style={{ fontSize: '12px', padding: '6px 12px', backgroundColor: '#b91c1c' }} onClick={(e) => handleApplyPenalty(e, c)}>Aplicar Recargo</Button>
              )}
            </div>
          </div>
        ))}
      </div>
      {!creditos.length && <div style={{ textAlign: 'center', padding: '40px', opacity: 0.7 }}>No hay créditos registrados en el sistema.</div>}

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Nuevo Crédito"
      >
        <FormCredito onSave={handleSave} onCancel={() => setIsModalOpen(false)} />
      </Modal>
    </div>
  );
};

export default CreditosListScreen;
