import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { ValidationProvider } from './context/ValidationContext'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ValidationProvider>
      <App />
    </ValidationProvider>
  </React.StrictMode>,
)