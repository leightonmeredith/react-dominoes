import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import itemStorage from './item-storage'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App todoItems={itemStorage.getItems()} onSaveItems={itemStorage.saveItems}/>
  </StrictMode>,
)
