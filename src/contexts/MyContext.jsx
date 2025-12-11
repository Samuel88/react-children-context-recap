/**
 * ============================================
 * CONTEXT API DI REACT - Guida per studenti
 * ============================================
 *
 * La Context API serve per CONDIVIDERE DATI tra componenti senza dover
 * passare props manualmente attraverso ogni livello dell'albero dei componenti.
 *
 * PROBLEMA CHE RISOLVE:
 * Senza Context, se un componente "nipote" ha bisogno di dati dal "nonno",
 * devi passare le props attraverso il componente "padre" anche se lui non le usa.
 * Questo si chiama "props drilling" ed è scomodo.
 *
 * CON CONTEXT:
 * I dati vengono "trasmessi" come in una radio: il Provider trasmette,
 * e tutti i componenti figli possono "sintonizzarsi" e ricevere i dati.
 */

import { createContext, useContext, useState } from "react";

// ============================================
// STEP 1: CREARE IL CONTEXT
// ============================================
/**
 * createContext() crea un "canale di comunicazione" vuoto.
 * È come creare una stazione radio che ancora non trasmette nulla.
 *
 * Questo Context sarà il contenitore per i nostri dati condivisi.
 */
const MyContext = createContext();


// ============================================
// STEP 2: CREARE IL PROVIDER
// ============================================
/**
 * Il Provider è un componente che "trasmette" i dati a tutti i suoi figli.
 * Avvolge la parte dell'app che ha bisogno di accedere ai dati condivisi.
 *
 * NOTA: Usa "children" per permettere di avvolgere qualsiasi componente!
 */
function MyProvider({ children }) {
    // Stato locale del Provider
    // Questo stato sarà condiviso con tutti i componenti figli
    let [contatore, setContatore] = useState(10);

    // Creiamo un oggetto con tutto ciò che vogliamo condividere
    // In questo caso: il valore del contatore E la funzione per modificarlo
    const share = {
        contatore: contatore,        // Il valore corrente
        setContatore: setContatore   // La funzione per aggiornarlo
    }

    // Il Provider "trasmette" i dati tramite la prop "value"
    // Tutti i componenti dentro {children} potranno accedere a questi dati
    // NOTA: Nelle versioni moderne di React, non serve più scrivere ".Provider"
    return <MyContext value={share}>
        {children}
    </MyContext>
}


// ============================================
// STEP 3: CREARE UN CUSTOM HOOK (opzionale ma consigliato)
// ============================================
/**
 * Custom hook per accedere facilmente al Context.
 * Invece di scrivere "useContext(MyContext)" ogni volta,
 * possiamo semplicemente usare "useMyContext()".
 *
 * VANTAGGI:
 * - Codice più pulito e leggibile
 * - Un solo punto dove gestire il Context
 * - Possiamo aggiungere validazioni o logica extra qui
 */
function useMyContext() {
    return useContext(MyContext);
}

// ============================================
// EXPORT
// ============================================
/**
 * Esportiamo:
 * - MyProvider: per avvolgere l'app
 * - useMyContext: per accedere ai dati nei componenti
 * - MyContext: (opzionale) per usi avanzati
 */
export {
    MyProvider,
    useMyContext,
    MyContext,
};

/*
============================================
COME USARE QUESTO CONTEXT NELL'APP
============================================

STEP 1: Avvolgi la tua app (o parte di essa) con il Provider
--------------------------------------------------------------
Nel file main.jsx o App.jsx:

import { MyProvider } from './contexts/MyContext';

function App() {
    return (
        <MyProvider>
            <Header />
            <Content />
            <Footer />
        </MyProvider>
    );
}

Ora Header, Content, Footer (e tutti i loro figli!) possono accedere al contatore.


STEP 2: Accedi ai dati in qualsiasi componente figlio
------------------------------------------------------
In qualsiasi componente dentro MyProvider:

import { useMyContext } from './contexts/MyContext';

function MioComponente() {
    // "Sintonizzati" sul Context per ricevere i dati
    const { contatore, setContatore } = useMyContext();

    return (
        <div>
            <p>Valore: {contatore}</p>
            <button onClick={() => setContatore(contatore + 1)}>
                Incrementa
            </button>
        </div>
    );
}


IMPORTANTE:
-----------
- Il componente DEVE essere dentro <MyProvider> per accedere ai dati
- Quando "contatore" cambia, TUTTI i componenti che usano useMyContext()
  si ri-renderizzano automaticamente
- Non serve passare props! Il Context "trasporta" i dati magicamente


QUANDO USARE CONTEXT:
---------------------
✅ Dati globali: tema, lingua, utente autenticato
✅ Quando molti componenti hanno bisogno degli stessi dati
✅ Dati che cambiano raramente o moderatamente

❌ NON usare per tutto! Se solo 2-3 componenti vicini hanno bisogno dei dati,
   meglio usare le props normali
❌ Non usare per dati che cambiano molto velocemente (può rallentare l'app)
*/