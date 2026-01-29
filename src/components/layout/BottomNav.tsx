
import React from 'react';
import { NavLink } from 'react-router-dom';
import { routes } from '../../routing/routes';

const BottomNav: React.FC = () => (
  <nav className="bottom-nav">
    <NavLink to={routes.home}>Inicio</NavLink>
    <NavLink to={routes.clientes}>Clientes</NavLink>
    <NavLink to={routes.creditos}>Créditos</NavLink>
    <NavLink to={routes.pagos}>Pagos</NavLink>
    <NavLink to={routes.reportes}>Reportes</NavLink>
  </nav>
);

export default BottomNav;
