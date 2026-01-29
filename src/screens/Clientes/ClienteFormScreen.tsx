import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TextInput from '../../components/ui/TextInput';
import Button from '../../components/ui/Button';
import { crearCliente } from '../../core/services/clienteService';
import { routes } from '../../routing/routes';

const ClienteFormScreen: React.FC = () => {
  const [nombre, setNombre] = useState('');
  const [documento, setDocumento] = useState('');
  const [telefono, setTelefono] = useState('');
  const [direccion, setDireccion] = useState('');
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!nombre || !documento) {
      setError('Nombre y documento son obligatorios');
      return;
    }

    try {
      await crearCliente({
        nombre,
        documento,
        telefono: telefono || undefined,
        direccion: direccion || undefined,
        device_id: 'device-1',
      });
      navigate(routes.clientes);
    } catch (err: any) {
      setError(err.message ?? 'Error creando cliente');
    }
  }

  return (
    <div>
      <h2>Nuevo cliente</h2>
      {error && <div className="alert-error">{error}</div>}
      <form onSubmit={handleSubmit}>
        <TextInput
          label="Nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />
        <TextInput
          label="Documento"
          value={documento}
          onChange={(e) => setDocumento(e.target.value)}
        />
        <TextInput
          label="Teléfono"
          value={telefono}
          onChange={(e) => setTelefono(e.target.value)}
        />
        <TextInput
          label="Dirección"
          value={direccion}
          onChange={(e) => setDireccion(e.target.value)}
        />
        <Button type="submit">Guardar</Button>
      </form>
    </div>
  );
};

export default ClienteFormScreen;
