import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { applyBrand, loadBrand } from './brand';
import App from './App';

applyBrand(loadBrand());

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  });
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
