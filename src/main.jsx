import React from 'react';
import ReactDOM from 'react-dom/client';

// Bootstrap 5 Styles & Icons
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';

// Custom Design System & CSS
import './styles/main.css';

// Root Application
import App from './App';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
