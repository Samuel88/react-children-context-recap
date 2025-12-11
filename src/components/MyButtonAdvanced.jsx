/**
 * APPROCCIO AVANZATO: Componente con la props speciale "children"
 *
 * Questo componente usa la props speciale "children" fornita automaticamente da React.
 * "children" rappresenta tutto ciò che viene inserito TRA i tag di apertura e chiusura
 * del componente quando lo usi.
 *
 * COME SI USA:
 * <MyButtonAdvanced>Cliccami!</MyButtonAdvanced>
 *
 * VANTAGGI:
 * - Sintassi più naturale e leggibile (simile all'HTML)
 * - Puoi passare qualsiasi cosa: testo, componenti, icone, HTML complesso
 * - Maggiore flessibilità
 *
 * ESEMPI AVANZATI:
 * <MyButtonAdvanced>
 *   <strong>Testo in grassetto</strong>
 * </MyButtonAdvanced>
 *
 * <MyButtonAdvanced>
 *   <Icon /> Bottone con icona
 * </MyButtonAdvanced>
 */
export default function MyButtonAdvanced({ children }) {
    return (
        <button>
            {/* Renderizza tutto ciò che è stato passato tra i tag del componente */}
            {children}
        </button>
    )
}