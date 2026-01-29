import React from 'react';
import { Link } from 'react-router-dom';
import { routes } from '../../routing/routes';

const HomeScreen: React.FC = () => (
    <div>
        <h2>Resume</h2>
        <ul>
            <li><Link to={routes.clientes}>Clientes</Link></li>
            <li><Link to={routes.creditos}>Créditos</Link></li>
            <li><Link to={routes.pagos}>Pagos</Link></li>
            <li><Link to={routes.reportes}>Reportes</Link></li>
        </ul>
    </div>
    )

export default HomeScreen;