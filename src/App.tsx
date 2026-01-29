import React from 'react';
import { useDbStatus } from './context/DbProvider';
import AppRouter from './routing/router';
import './styles/globals.css';

const App: React.FC = () => {
    const { ready, error } = useDbStatus();

    if (error) return (
        <div style={{ 
            display: 'flex', 
            justifyContent: 'center', 
            alignItems: 'center', 
            height: '100vh', 
            color: '#f87171',
        }}>
            <div className="alert-error">
                Error inicializando base de datos: {error.message}
            </div>
        </div>
    );
    if (!ready) return (
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', height: '100vh', color: '#cbd5e1' }}>
            <div style={{ fontSize: '40px', marginBottom: '20px' }} className="animate-pulse">🏦</div>
            <div style={{ fontWeight: 500 }}>Iniciando sistema bancario...</div>
        </div>
    );

    return <AppRouter />;
};

export default App;