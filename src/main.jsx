import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Provider } from './components/ui/provider'
import GlobalState from './context'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <GlobalState>
    <Provider>
    <App />
    </Provider>
    </GlobalState>
  </StrictMode>
)