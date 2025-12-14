import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'
import { YikProvider } from './context/YikContext'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <YikProvider>
      <App />
    </YikProvider>
  </React.StrictMode>
)
