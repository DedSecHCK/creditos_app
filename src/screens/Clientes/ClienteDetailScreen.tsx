import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getDb } from '../../core/db/sqliteClient';
import type { Cliente } from '../../core/models/Cliente';
import Button from '../../components/ui/Button';

const ClienteDetailScreen: React.FC = () => {
  const { id } = useParams();
  const [cliente, setCliente] = useState<Cliente | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    (async () => {
      if (!id) return;
      const db = await getDb();
      const res = await db.query('SELECT * FROM clientes WHERE id = ?;', [Number(id)]);
      const row = (res.values ?? [])[0] as Cliente | undefined;
      setCliente(row ?? null);
      setLoading(false);
    })();
  }, [id]);

  if (loading) return <div>Cargando cliente...</div>;
  if (!cliente) return <div>Cliente no encontrado</div>;

  return (
    <div>
      <h2>{cliente.nombre}</h2>
      <div>Código: {cliente.cliente_code}</div>
      <div>Documento: {cliente.documento}</div>
      {cliente.telefono && <div>Teléfono: {cliente.telefono}</div>}
      {cliente.direccion && <div>Dirección: {cliente.direccion}</div>}

      <div style={{ marginTop: 16 }}>
        <Button
          onClick={() =>
            navigate(`/creditos/nuevo?clienteId=${cliente.id}`, {
              state: { from: 'clienteDetalle' },
            })
          }
        >
          Crear crédito
        </Button>
      </div>
    </div>
  );
};

export default ClienteDetailScreen;
