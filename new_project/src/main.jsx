import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import { initialStores } from "./data/Stores.js";

if (!localStorage.getItem("stores")) {
  localStorage.setItem("stores", JSON.stringify(initialStores));
}


createRoot(document.getElementById('root')).render(
  <>
    <App />
  </>,
)
