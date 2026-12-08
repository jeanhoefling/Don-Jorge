import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import '@fontsource/saira/300.css'
import '@fontsource/saira/400.css'
import '@fontsource/saira/600.css'
import '@fontsource/saira-condensed/600.css'
import '@fontsource/saira-condensed/800.css'
import App from './App.jsx'
import './styles.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* HashRouter: sem backend, não precisa configurar rewrite no servidor */}
    <HashRouter>
      <App />
    </HashRouter>
  </StrictMode>,
)
