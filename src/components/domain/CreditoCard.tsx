import React from 'react';
import type { Credito } from '../../core/models/Credito';
import Card from '../ui/Card';
import EstadoBadge from './EstadoBadge';

interface Props {
  credito: Credito;
  onClick?: () => void;
}

const CreditoCard: React.FC<Props> = ({ credito, onClick }) => {
  return (
    <Card>
      <div onClick={onClick}>
        <div>{credito.credito_code}</div>
        <div>Monto: {credito.monto_original.toFixed(2)}</div>
        <div>Saldo: {credito.saldo_actual.toFixed(2)}</div>
        <EstadoBadge estado={credito.estado} />
      </div>
    </Card>
  );
};

export default CreditoCard;
