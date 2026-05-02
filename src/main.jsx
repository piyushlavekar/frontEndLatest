import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

import App from './App.jsx';
import { store } from './store/index.js';
import { ThemeBoot } from './components/common/ThemeBoot.jsx';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <ThemeBoot />
        <App />
        <Toaster
          position="top-right"
          toastOptions={{
            className:
              '!bg-white/90 !text-ink-800 !border !border-ink-200 dark:!bg-ink-900/90 dark:!text-ink-100 dark:!border-white/10 !rounded-xl !backdrop-blur-xl',
          }}
        />
      </BrowserRouter>
    </Provider>
  </React.StrictMode>
);
