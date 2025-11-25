import { createRoot } from 'react-dom/client';
import App from './App';

// Suppress MUI focus-visible warning
const originalWarn = console.warn;
console.warn = (...args) => {
  const message = args[0]?.toString() || '';
  if (message.includes('focus-visible') || message.includes(':focus-visible')) {
    return;
  }
  originalWarn.apply(console, args);
};

createRoot(document.getElementById('root')!).render(<App />);
