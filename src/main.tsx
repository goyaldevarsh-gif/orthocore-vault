import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { applyTheme } from './lib/store';
import { startUpdates } from './lib/update';
import './styles.css';

applyTheme();
startUpdates();
createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>);
