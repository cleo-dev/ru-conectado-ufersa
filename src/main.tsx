
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

// Configurando o Mock Service Worker para ambiente de desenvolvimento
async function setupMocks() {
  if (process.env.NODE_ENV === 'development') {
    const { worker } = await import('./mocks/server');
    return worker.start({
      onUnhandledRequest: 'bypass',
    });
  }
  return Promise.resolve();
}

// Iniciar mocks antes de renderizar o aplicativo
setupMocks().then(() => {
  ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
});
