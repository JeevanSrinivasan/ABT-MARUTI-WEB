import React from 'react';
import { createRoot } from 'react-dom/client';
import '@shared/styles/tokens.css';
import './styles/sales.css';
import '@true-value/styles/trueValue.css';
import './styles/admin.css';
import App from './App';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
