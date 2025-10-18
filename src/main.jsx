import React from 'react'

import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
// import { ApiProvider } from './Context/ApiContext'
import Modal from 'react-modal';
import { AuthProvider } from './Context/AuthContext.jsx' // ✅ Import AuthProvider


Modal.setAppElement('#root');

createRoot(document.getElementById('root')).render(
  
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        {/* <ApiProvider> */}
          <App />
        {/* </ApiProvider> */}
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
)
