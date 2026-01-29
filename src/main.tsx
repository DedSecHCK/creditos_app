import { defineCustomElements as jeepSqlite } from 'jeep-sqlite/loader';
jeepSqlite(window);
import React from 'react';
import ReactDOM from 'react-dom/client';
import { DbProvider } from './context/DbProvider';
import App from './App';
import './styles/globals.css';

if (typeof window !== 'undefined') {
  import('jeep-sqlite/loader').then(({ defineCustomElements }) => {
    defineCustomElements(window);
  });
}

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
    <React.StrictMode>
        <DbProvider>
            <App />
        </DbProvider>
    </React.StrictMode>
);