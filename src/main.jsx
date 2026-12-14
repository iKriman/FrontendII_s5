import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import { setupWorker } from 'msw/browser';
import { handlers } from './mocks/handlers';
import App from './App';
import './styles.css';
const root = createRoot(document.getElementById('root'));
const worker = setupWorker(...handlers);
worker.start({ serviceWorker: { url: new URL('mockServiceWorker.js', document.baseURI).href }, onUnhandledRequest: 'bypass', quiet: true }).then(() => {
    root.render(<HashRouter><App /></HashRouter>);
}).catch(() => {
    root.render(<p role="alert">No se pudo iniciar la API simulada. Recarga la página desde localhost o HTTPS.</p>);
});
