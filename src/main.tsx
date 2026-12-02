import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App';

const container = document.getElementById('root');
if (!container) {
  throw new Error('No se encontró el contenedor #root');
}

createRoot(container).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

// Service Worker (PWA offline): sólo en el build de producción y si el navegador lo soporta.
// En HTTP no seguro (p. ej. http://100.x.y.z por Tailscale) el navegador no lo expone y se omite sin error.
if (import.meta.env.PROD && 'serviceWorker' in navigator && window.isSecureContext) {
  import('virtual:pwa-register')
    .then(({ registerSW }) => registerSW({ immediate: true }))
    .catch(() => undefined);
}
