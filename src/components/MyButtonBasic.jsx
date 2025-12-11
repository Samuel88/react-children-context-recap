/**
 * APPROCCIO BASE: Componente con props esplicita
 *
 * Questo componente riceve il contenuto del bottone tramite una prop chiamata "testo".
 * È l'approccio più semplice ma anche più limitato.
 *
 * COME SI USA:
 * <MyButtonBasic testo="Cliccami!" />
 *
 * LIMITI:
 * - Puoi passare solo TESTO semplice
 * - Non puoi inserire elementi HTML complessi (es: icone, grassetto, ecc.)
 * - Devi sempre specificare la prop "testo"
 */
export default function MyButtonBasic({ testo }) {
    return (
        <button>
            {/* Mostra il valore della prop "testo" */}
            {testo}
        </button>
    );
}