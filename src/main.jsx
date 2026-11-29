import { StrictMode, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import './i18n';
import './index.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#eeeef0] flex items-center justify-center p-6 font-sans text-sm font-medium text-[#52525b]">
          Loading CertiScholar...
        </div>
      }
    >
      <App />
    </Suspense>
  </StrictMode>,
);
