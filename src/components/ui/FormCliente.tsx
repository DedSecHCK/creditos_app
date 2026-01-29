import React, { useState, useEffect } from 'react';
import { Cliente } from '../../types';
import Button from '../ui/Button';
import TextInput from '../ui/TextInput';

interface FormClienteProps {
  clienteToEdit: Cliente | null;
  onSave: (cliente: Omit<Cliente, 'id' | 'cliente_code'> & { id?: number }) => void;
  onCancel: () => void;
}

const FormCliente: React.FC<FormClienteProps> = ({ clienteToEdit, onSave, onCancel }) => {
  const [nombre, setNombre] = useState('');
  const [documento, setDocumento] = useState('');
  const [telefono, setTelefono] = useState('');
  const [direccion, setDireccion] = useState('');
  const [lat, setLat] = useState('');
  const [lon, setLon] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (clienteToEdit) {
      setNombre(clienteToEdit.nombre);
      setDocumento(clienteToEdit.documento);
      setTelefono(clienteToEdit.telefono || '');
      setDireccion(clienteToEdit.direccion || '');
      setLat(clienteToEdit.lat?.toString() || '');
      setLon(clienteToEdit.lon?.toString() || '');
    } else {
      // Reset form for new client
      setNombre('');
      setDocumento('');
      setTelefono('');
      setDireccion('');
      setLat('');
      setLon('');
    }
  }, [clienteToEdit]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!nombre.trim() || !documento.trim()) {
      setError('El nombre y el documento son obligatorios.');
      return;
    }

    onSave({
      id: clienteToEdit?.id,
      nombre,
      documento,
      telefono: telefono || undefined,
      direccion: direccion || undefined,
      lat: lat ? parseFloat(lat) : undefined,
      lon: lon ? parseFloat(lon) : undefined,
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      {error && <div className="alert-error">{error}</div>}
      <TextInput
        label="Nombre Completo"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
        required
      />
      <TextInput
        label="Documento (Cédula/RUC)"
        value={documento}
        onChange={(e) => setDocumento(e.target.value)}
        required
      />
      <TextInput
        label="Teléfono (Opcional)"
        value={telefono}
        onChange={(e) => setTelefono(e.target.value)}
      />
      <TextInput
        label="Dirección (Opcional)"
        value={direccion}
        onChange={(e) => setDireccion(e.target.value)}
      />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
        <TextInput
          label="Latitud"
          value={lat}
          type="number"
          onChange={(e) => setLat(e.target.value)}
        />
        <TextInput
          label="Longitud"
          value={lon}
          type="number"
          onChange={(e) => setLon(e.target.value)}
        />
      </div>
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '20px' }}>
        <Button type="button" variant="secondary" onClick={onCancel}>Cancelar</Button>
        <Button type="submit">{clienteToEdit ? 'Actualizar' : 'Guardar'}</Button>
      </div>
    </form>
  );
};

export default FormCliente;