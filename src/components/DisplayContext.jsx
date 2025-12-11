/**
 * ============================================
 * ESEMPIO: VISUALIZZARE DATI DAL CONTEXT
 * ============================================
 *
 * Questo componente LEGGE il contatore dal Context ma NON lo modifica.
 * È un esempio di componente "display only" (solo visualizzazione).
 *
 * NOTA IMPORTANTE:
 * Anche se questo componente non modifica il contatore, si ri-renderizza
 * AUTOMATICAMENTE ogni volta che il contatore cambia (da qualsiasi altro componente).
 * Questo è il "superpotere" del Context: sincronizzazione automatica!
 */

import { useMyContext } from '../contexts/MyContext';

export default function DisplayContext() {
    // Preleviamo SOLO il contatore (non setContatore) perché non lo modifichiamo
    // Questo è un esempio di "destructuring selettivo": prendiamo solo ciò che ci serve
    const {contatore} = useMyContext();

    return (
        <h1>
            {/* Questo valore si aggiorna automaticamente quando cambia! */}
            Il contatore condiviso: {contatore}
        </h1>
    );
}

/*
============================================
SINCRONIZZAZIONE AUTOMATICA TRA COMPONENTI
============================================

Immagina questa situazione:

1. DisplayContext mostra il contatore
2. MyButtonThatUseContext lo modifica quando clicchi
3. Quando clicchi il bottone, DisplayContext si aggiorna AUTOMATICAMENTE!

FLUSSO COMPLETO:
-----------------
1. Utente clicca MyButtonThatUseContext
2. MyButtonThatUseContext chiama setContatore(contatore + 1)
3. Il Context aggiorna il valore globale
4. React notifica TUTTI i componenti che usano useMyContext()
5. DisplayContext si ri-renderizza con il nuovo valore
6. L'utente vede il numero aggiornato sullo schermo

Tutto questo accade SENZA passare props tra componenti!


CONFRONTO TRA I DUE COMPONENTI:
--------------------------------

MyButtonThatUseContext:
- Preleva: contatore e setContatore
- Ruolo: MODIFICA il valore
- Usa: entrambi i valori del Context

DisplayContext:
- Preleva: solo contatore
- Ruolo: VISUALIZZA il valore
- Usa: solo lettura, nessuna modifica


BEST PRACTICE:
--------------
✅ Preleva SOLO ciò che ti serve dal Context (come fa questo componente)
✅ Se devi solo leggere, non prelevare le funzioni di modifica
✅ Mantieni i componenti semplici: chi legge legge, chi modifica modifica

Questo rende il codice più pulito e l'intento più chiaro!
*/