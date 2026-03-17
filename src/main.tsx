import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './index.css';
import QueryProvider from './providers/QueryProvider';
import ErrorBoundary from './components/common/ErrorBoundary';
import ToastContainer from './components/common/Toast';

ReactDOM.createRoot(document.getElementById('app')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <QueryProvider>
        <ErrorBoundary>
          <App />
          <ToastContainer />
        </ErrorBoundary>
      </QueryProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
