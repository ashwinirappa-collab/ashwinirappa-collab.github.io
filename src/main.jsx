import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { applyBrand, loadBrand } from './brand';
import App from './App';

applyBrand(loadBrand());

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
