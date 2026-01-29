import React from 'react';

interface Props {
  montoOriginal: number;
  saldoActual: number;
}

const SaldoResumen: React.FC<Props> = ({ montoOriginal, saldoActual }) => {
  return (
    <div className="saldo-resumen">
      <div>Monto original: {montoOriginal.toFixed(2)}</div>
      <div>Saldo actual: {saldoActual.toFixed(2)}</div>
    </div>
  );
};

export default SaldoResumen;
