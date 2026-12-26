import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { BrowserRouter } from 'react-router-dom';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const legacy = window.location.hash.slice(1)
if (/^\/(contact|services|process|about|qa|service-area)\/?$/.test(legacy)) window.location.replace(legacy)
ReactDOM.hydrateRoot(rootElement,
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
