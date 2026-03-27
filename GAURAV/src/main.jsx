import React from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';

// =========================================================
// INTERVIEW TIP: BrowserRouter
// In React Router v6, we must wrap our ENTIRE application in a 
// <BrowserRouter> component at the very highest level (main.jsx).
// This component "listens" to the browser's URL and lets our app 
// react to changes instantly without reloading the page!
// =========================================================
import { BrowserRouter } from 'react-router-dom';

/* --- OLD WAY: Standard React Render without Router ---
createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
-------------------------------------------------------- */

// --- NEW WAY: Wrapped in BrowserRouter ---
createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
