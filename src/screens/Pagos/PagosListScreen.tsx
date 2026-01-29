import React, { useState, useEffect, useCallback } from 'react';
import { Pago, Credito, Cliente } from '../../types';
import { pagoService, creditoService, clienteService } from '../../dbService';
import Modal from '../../components/ui/Modal';
import FormPago from '../../components/ui/FormPago';
import Button from '../../components/ui/Button';

const PagosListScreen: React.FC = () => {
  const [pagos, setPagos] = useState<Pago[]>([]);
  const [creditos, setCreditos] = useState<Map<number, { code: string, clienteId: number }>>(new Map());
  const [clientes, setClientes] = useState<Map<number, string>>(new Map());
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const [pagosData, creditosData, clientesData] = await Promise.all([
          pagoService.getAll(),
          creditoService.getAll(),
          clienteService.getAll()
      ]);
      
      const creditoMap = new Map(creditosData.map(c => [c.id, { code: c.credito_code, clienteId: c.cliente_id }]));
      const clienteMap = new Map(clientesData.map(c => [c.id, c.nombre]));

      setCreditos(creditoMap);
      setClientes(clienteMap);
      setPagos(pagosData.sort((a, b) => new Date(b.fecha_pago).getTime() - new Date(a.fecha_pago).getTime()));
    } catch (error) {
      console.error("Error fetching data for pagos:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleSave = async (data: Omit<Pago, 'id' | 'pago_code' | 'saldo_anterior' | 'saldo_nuevo'>) => {
    try {
      await pagoService.save(data);
      fetchData();
      setMessage("Pago registrado con éxito.");
      setTimeout(() => setMessage(null), 3000);
      setIsModalOpen(false);
    } catch (error: any) {
      alert(`Error al guardar el pago: ${error.message}`);
    }
  };

  const handleDeletePago = async (id: number) => {
    if (window.confirm("¿Existe un error en este pago? Al eliminarlo, el monto se sumará nuevamente al saldo del crédito. ¿Desea continuar?")) {
      await pagoService.remove(id);
      fetchData();
      setMessage("Pago eliminado y saldo revertido.");
      setTimeout(() => setMessage(null), 3000);
    }
  };

  if (loading) return <div className="animate-pulse" style={{textAlign: 'center', padding: '40px'}}>Cargando pagos...</div>;

  return (
    <div className="animate-slide-up">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2>Pagos Recientes</h2>
        <Button onClick={() => setIsModalOpen(true)}>
          Registrar Pago
        </Button>
      </div>

      {message && <div className="alert-success">{message}</div>}

      <section>
        <table>
          <thead>
            <tr>
              <th>Código Pago</th>
              <th>Código Crédito</th>
              <th>Cliente</th>
              <th>Fecha</th>
              <th>Monto</th>
              <th>Método</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {pagos.map(pago => {
              const creditoInfo = creditos.get(pago.credito_id);
              const clienteNombre = creditoInfo ? clientes.get(creditoInfo.clienteId) : 'Desconocido';
              return (
                <tr key={pago.id}>
                  <td>{pago.pago_code}</td>
                  <td>{creditoInfo?.code || 'N/A'}</td>
                  <td>{clienteNombre}</td>
                  <td>{pago.fecha_pago}</td>
                  <td>${pago.monto.toLocaleString()}</td>
                  <td>{pago.medio_pago}</td>
                  <td>
                    <Button variant="danger" style={{ fontSize: '12px', padding: '6px 12px' }} onClick={() => handleDeletePago(pago.id)}>Eliminar</Button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {pagos.length === 0 && <p style={{ textAlign: 'center', padding: '20px' }}>No hay pagos registrados.</p>}
      </section>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Registrar Nuevo Pago"
      >
        <FormPago onSave={handleSave} onCancel={() => setIsModalOpen(false)} />
      </Modal>
    </div>
  );
};

export default PagosListScreen;
