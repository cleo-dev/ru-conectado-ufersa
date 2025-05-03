
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

// Renderizando diretamente o aplicativo sem iniciar mocks
ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
