import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HelmetProvider } from 'react-helmet-async';
import './styles/global.css';
import App from './App.jsx';
import HelmetTags from './HelmetTags';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HelmetProvider>
      <HelmetTags />
      <App />
    </HelmetProvider>
  </StrictMode>,
);
