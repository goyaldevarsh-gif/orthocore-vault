import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { applyTheme } from './lib/store';
import { startUpdates } from './lib/update';
import { startOfflineFigures } from './lib/offline';
import './styles.css';

applyTheme();
startUpdates();
startOfflineFigures();
createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>);
