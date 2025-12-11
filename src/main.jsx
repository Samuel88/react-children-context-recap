import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { MyProvider } from './contexts/MyContext.jsx'

createRoot(document.getElementById('root')).render(
    // Avvolgiamo tutta l'app con MyProvider per rendere disponibile
    // il Context (contatore e setContatore) in TUTTI i componenti dell'applicazione.
    // Qualsiasi componente dentro <App /> può ora usare useMyContext() per accedere ai dati.
    <MyProvider>
      <App />
    </MyProvider>,
)
