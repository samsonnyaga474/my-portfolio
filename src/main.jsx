
import React from 'react';
import ReactDOM from 'react-dom/client';

// Bootstrap CSS and JS bundle
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

// Our own stylesheets (order matters: base first)
import './styles/index.css';
import './styles/layout.css';
import './styles/components.css';
import './styles/sections.css';
import './styles/projects.css';
import './styles/responsive.css';

import App from './App.jsx';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
