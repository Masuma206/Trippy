
import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './CustomApp.jsx';
import { BrowserRouter } from 'react-router-dom';
import "./index.css";
import GlobalState from './context/index.jsx';

createRoot(document.getElementById('root')).render(
   <BrowserRouter>
     <GlobalState>
      <App/>
     </GlobalState>
   </BrowserRouter>
);

