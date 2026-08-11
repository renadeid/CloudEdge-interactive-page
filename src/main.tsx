import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';

import App from './App';
import './styles/global.css';

const container = document.getElementById('root');

if (!container) {
  throw new Error('Root element #root was not found in index.html');
}

createRoot(container).render(
  <StrictMode>
    {/* Hash routing matches the deployed CloudEdge console (…/#/app/cloud-edge) */}
    <HashRouter>
      <App />
    </HashRouter>
  </StrictMode>,
);
