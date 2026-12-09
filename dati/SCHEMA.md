# Schema del catalogo Locali

Il catalogo dei locali è gestito tramite un foglio Google pubblicato in formato CSV. La prima riga contiene le intestazioni; ogni riga successiva descrive un locale.

| Campo | Significato | Esempio |
|---|---|---|
| `id` | Identificativo univoco del locale | `1` |
| `nome` | Nome del locale | `Mercato delle Erbe` |
| `categoria` | Tipo di luogo | `Mercato coperto` |
| `zona` | Zona o quartiere di Bologna | `Centro storico` |
| `indirizzo` | Indirizzo completo | `Via Ugo Bassi, 25, 40121 Bologna` |
| `fascia_prezzo` | Indicazione orientativa del costo | `€` |
| `descrizione` | Breve descrizione del locale | `Mercato coperto con banchi di prodotti alimentari.` |
| `fonte` | Fonte usata per le informazioni | `Bologna Welcome` |

## Intestazioni richieste

```text
id,nome,categoria,zona,indirizzo,fascia\_prezzo,descrizione,fonte
