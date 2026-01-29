import React from 'react';
import type { Pago } from '../../core/models/Pago';

interface Props {
  pago: Pago;
}

const PagoRow: React.FC<Props> = ({ pago }) => {
  return (
    <div className="pago-row">
      <div>{pago.fecha_pago}</div>
      <div>{pago.pago_code}</div>
      <div>Monto: {pago.monto.toFixed(2)}</div>
      <div>
        Saldo: {pago.saldo_anterior.toFixed(2)} → {pago.saldo_nuevo.toFixed(2)}
      </div>
    </div>
  );
};

export default PagoRow;
