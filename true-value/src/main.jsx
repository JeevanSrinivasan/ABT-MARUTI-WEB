import React from 'react';
import { createRoot } from 'react-dom/client';
import '@shared/styles/tokens.css';
import './styles/trueValue.css';
import App from './App';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
