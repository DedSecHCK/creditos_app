// src/routing/router.tsx
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AppLayout from '../components/layout/AppLayout';
import HomeScreen from '../screens/Home/HomeScreen';
import ClientesListScreen from '../screens/Clientes/ClientesListScreen';
import ClienteFormScreen from '../screens/Clientes/ClienteFormScreen';
import ClienteDetailScreen from '../screens/Clientes/ClienteDetailScreen';
import CreditosListScreen from '../screens/Creditos/CreditosListScreen';
import CreditoFormScreen from '../screens/Creditos/CreditoFormScreen';
import CreditoDetailScreen from '../screens/Creditos/CreditoDetailScreen';
import PagosListScreen from '../screens/Pagos/PagosListScreen';
import PagoFormScreen from '../screens/Pagos/PagoFormScreen';
import PagoTimelineScreen from '../screens/Pagos/PagoTimelineScreen';
import ReportesScreen from '../screens/Reportes/ReportesScreen';
import { routes } from './routes';

const AppRouter: React.FC = () => {
  return (
    <BrowserRouter>
      <AppLayout>
        <Routes>
          <Route path={routes.home} element={<HomeScreen />} />

          <Route path={routes.clientes} element={<ClientesListScreen />} />
          <Route path={routes.nuevoCliente} element={<ClienteFormScreen />} />
          <Route path="/clientes/:id" element={<ClienteDetailScreen />} />

          <Route path={routes.creditos} element={<CreditosListScreen />} />
          <Route path={routes.nuevoCredito} element={<CreditoFormScreen />} />
          <Route path="/creditos/:id" element={<CreditoDetailScreen />} />

          <Route path={routes.pagos} element={<PagosListScreen />} />
          <Route path="/pagos/nuevo/:creditoId" element={<PagoFormScreen />} />
          <Route path="/pagos/credito/:creditoId" element={<PagoTimelineScreen />} />

          <Route path={routes.reportes} element={<ReportesScreen />} />
        </Routes>
      </AppLayout>
    </BrowserRouter>
  );
};

export default AppRouter;
