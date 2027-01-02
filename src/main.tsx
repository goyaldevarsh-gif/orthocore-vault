import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { applyTheme } from './lib/store';
import { startUpdates } from './lib/update';
import { startOfflineFigures } from './lib/offline';
import { warmSearch } from './lib/search';
import { startInstallWatch } from './lib/install';
import './styles.css';

applyTheme();
startUpdates();
startInstallWatch();
startOfflineFigures();
createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>);
// The search index is built a few seconds after the app opens, while nobody is typing, so the first search is instant.
setTimeout(warmSearch, 5000);
