/**
 * ============================================
 * ESEMPIO: CONSUMARE UN CONTEXT
 * ============================================
 *
 * Questo componente mostra come USARE i dati condivisi tramite Context API.
 * Non ha bisogno che gli vengano passati "contatore" o "setContatore" come props!
 * Li "preleva" direttamente dal Context.
 *
 * VANTAGGI:
 * - Nessun props drilling: non serve passare props attraverso componenti intermedi
 * - Il componente è più pulito e indipendente
 * - Può essere usato ovunque nell'app (basta che sia dentro MyProvider)
 */

// Importiamo il custom hook per accedere al Context
import { useMyContext } from "../contexts/MyContext";


export default function MyButtonThatUseContext({ children }) {

  // "Sintonizzati" sul Context e preleva i dati condivisi
  // Questa riga ci dà accesso al contatore e alla funzione per modificarlo
  // senza bisogno di props!
  const {contatore, setContatore} = useMyContext();

  return (
    <button onClick={() => {
      // Quando clicchi, incrementa il contatore CONDIVISO
      // Tutti gli altri componenti che usano useMyContext() vedranno il nuovo valore!
      setContatore(contatore + 1);
    }}>
        {children}
    </button>
  )
};

/*
============================================
COME FUNZIONA QUESTO COMPONENTE
============================================

1. Il componente chiama useMyContext() per "connettersi" al Context
2. Ottiene contatore e setContatore SENZA bisogno di props
3. Quando clicchi il bottone, chiama setContatore() per aggiornare il valore
4. Questo aggiornamento è GLOBALE: tutti i componenti che usano il Context vedono il cambiamento


CONFRONTO CON L'APPROCCIO TRADIZIONALE:
----------------------------------------

SENZA Context (props drilling):
<MyButtonThatUseContext
  contatore={contatore}
  setContatore={setContatore}
>
  Cliccami
</MyButtonThatUseContext>

CON Context (più pulito):
<MyButtonThatUseContext>
  Cliccami
</MyButtonThatUseContext>

Niente props da passare! Il componente preleva i dati dal Context automaticamente.


IMPORTANTE:
-----------
- Questo componente DEVE essere renderizzato dentro <MyProvider>
- Se lo usi fuori da MyProvider, useMyContext() non funzionerà
- Ogni volta che "contatore" cambia (da qualsiasi componente),
  QUESTO componente si ri-renderizza automaticamente con il nuovo valore
*/