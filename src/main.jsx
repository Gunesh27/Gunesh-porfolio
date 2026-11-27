import React from 'react';
import ReactDOM from 'react-dom/client';

// Bootstrap first so our own styles can override it.
import 'bootstrap/dist/css/bootstrap.min.css';
import './styles/variables.css';
import './styles/base.css';
import './styles/layout.css';
import './styles/sections.css';

import App from './App';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
