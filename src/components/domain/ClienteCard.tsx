import React from 'react';
import type { Cliente } from '../../core/models/Cliente';
import Card from '../ui/Card';

interface Props {
  cliente: Cliente;
  onClick?: () => void;
}

const ClienteCard: React.FC<Props> = ({ cliente, onClick }) => {
  return (
    <Card>
      <div onClick={onClick}>
        <strong>{cliente.nombre}</strong>
        <div>{cliente.cliente_code}</div>
        <div>{cliente.documento}</div>
        {cliente.telefono && <div>{cliente.telefono}</div>}
      </div>
    </Card>
  );
};

export default ClienteCard;
