# React Children & Context API

Progetto educativo per studenti di programmazione web che dimostra due concetti fondamentali di React:
1. **La props speciale `children`**
2. **La Context API**

## 📚 Argomenti

- La differenza tra props esplicite e la props `children`
- Come e quando usare `children` per componenti più flessibili
- Cos'è la Context API e come funziona
- Come condividere dati tra componenti senza props drilling
- Best practices per l'uso di Context in applicazioni React

---

## 🗂️ Struttura del progetto

### 1. Props `children` - Confronto tra approcci

#### `src/components/MyButtonBasic.jsx`
**Approccio BASE con props esplicita**
- Usa una prop chiamata `testo` per il contenuto
- Limitato a testo semplice
- Sintassi: `<MyButtonBasic testo="Cliccami!" />`

#### `src/components/MyButtonAdvanced.jsx`
**Approccio AVANZATO con `children`**
- Usa la props speciale `children` di React
- Può contenere qualsiasi elemento (testo, HTML, componenti)
- Sintassi più naturale: `<MyButtonAdvanced>Cliccami!</MyButtonAdvanced>`
- Maggiore flessibilità

**💡 Lezione chiave:** `children` rende i componenti più riutilizzabili e mantiene una sintassi simile all'HTML standard.

---

### 2. Context API - Condivisione dati globali

#### `src/contexts/MyContext.jsx`
**Definizione completa del Context**

Contiene tre elementi fondamentali:
1. **MyContext** - Il "canale di comunicazione" creato con `createContext()`
2. **MyProvider** - Componente che "trasmette" i dati a tutti i figli
3. **useMyContext** - Custom hook per accedere facilmente ai dati

**Cosa condivide:**
- `contatore`: valore numerico condiviso
- `setContatore`: funzione per modificare il contatore

**💡 Lezione chiave:** La Context API risolve il "props drilling", permettendo ai componenti di accedere ai dati senza passarli manualmente attraverso ogni livello.

---

#### `src/main.jsx`
**Setup del Provider a livello app**

L'intera applicazione è avvolta in `<MyProvider>`, rendendo il contatore disponibile ovunque.

```jsx
<MyProvider>
  <App />
</MyProvider>
```

**💡 Lezione chiave:** Il Provider deve avvolgere tutti i componenti che hanno bisogno di accedere al Context.

---

#### `src/components/MyButtonThatUseContext.jsx`
**Componente che MODIFICA il Context**

- Preleva `contatore` e `setContatore` dal Context
- Incrementa il contatore quando cliccato
- Nessuna props necessaria!
- Usa anche `children` per flessibilità

```jsx
<MyButtonThatUseContext>
  Incrementa il contatore
</MyButtonThatUseContext>
```

**💡 Lezione chiave:** Componenti possono modificare dati condivisi senza ricevere props esplicite.

---

#### `src/components/DisplayContext.jsx`
**Componente che VISUALIZZA il Context**

- Preleva solo `contatore` (non la funzione di modifica)
- Mostra il valore corrente
- Si aggiorna AUTOMATICAMENTE quando il contatore cambia

**💡 Lezione chiave:** Tutti i componenti che usano un Context si ri-renderizzano automaticamente quando i dati cambiano. Questo è la "magia" della sincronizzazione!

---

## 🚀 Come usare il progetto

### Installazione
```bash
npm install
```

### Avvio
```bash
npm run dev
```

### Cosa vedere nell'app
1. Un titolo che mostra il valore corrente del contatore
2. Un bottone per incrementare il contatore
3. Quando clicchi, il titolo si aggiorna automaticamente!

---

## 🎯 Flusso completo dell'applicazione

```
main.jsx
  └─ <MyProvider> (fornisce contatore = 10)
       └─ <App>
            ├─ <DisplayContext /> (mostra il valore)
            └─ <MyButtonThatUseContext> (modifica il valore)
```

### Quando clicchi il bottone:
1. `MyButtonThatUseContext` chiama `setContatore(contatore + 1)`
2. Il Context aggiorna il valore globale
3. React notifica tutti i componenti che usano `useMyContext()`
4. `DisplayContext` si ri-renderizza con il nuovo valore
5. Vedi il numero aggiornato sullo schermo

**Tutto senza passare props!**

---

**Buono studio! 🚀**
