import React from 'react';
import type { Credito } from '../../core/models/Credito';

interface Props {
  estado: Credito['estado'];
}

const EstadoBadge: React.FC<Props> = ({ estado }) => {
  return <span className={`estado-badge estado-${estado}`}>{estado}</span>;
};

export default EstadoBadge;
