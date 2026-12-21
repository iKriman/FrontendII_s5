import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router';
import { Provider } from 'react-redux';
import { setupWorker } from 'msw/browser';
import { handlers } from './mocks/handlers';
import { makeStore } from './store/library';
import App from './App';
import './styles.css';
const root = createRoot(document.getElementById('root'));
root.render(<p role="status">Iniciando biblioteca…</p>);
setupWorker(...handlers)
  .start({
    serviceWorker: { url: new URL('mockServiceWorker.js', document.baseURI).href },
    quiet: true,
    onUnhandledRequest: 'bypass',
  })
  .then(() => {
    root.render(
      <Provider store={makeStore()}>
        <HashRouter>
          <App />
        </HashRouter>
      </Provider>,
    );
  })
  .catch(() =>
    root.render(
      <p role="alert">No se pudo iniciar la biblioteca. Recarga desde localhost o HTTPS.</p>,
    ),
  );
