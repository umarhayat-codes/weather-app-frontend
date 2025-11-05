import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { BrowserRouter } from "react-router-dom";
import reportWebVitals from './reportWebVitals';
const root = ReactDOM.createRoot(document.getElementById('root'));
// import "bootstrap/dist/css/bootstrap.bundle";
root.render(
  <React.StrictMode>
    
  <BrowserRouter>
    <App />
  </BrowserRouter>
  </React.StrictMode>
);
