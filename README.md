# hmzeta.github.io

Sito personale di Hamza Ettalibi — [hmzeta.github.io](https://hmzeta.github.io)

Statico: HTML, CSS e un file JavaScript. Nessun build step, nessuna dipendenza da
installare. Si apre con qualsiasi server di file:

```
python3 -m http.server 8000
```

## Com'è fatto

```
index.html                     home, italiano
turni-guardia-medica.html      scheda progetto, italiano
404.html                       pagina non trovata, servita da GitHub Pages
en/                            le stesse due pagine in inglese
assets/css/site.css            gettoni di colore e tipografia, impianto, componenti
assets/js/site.js              tema, testata, prospetto di apertura, modulo dei contatti
assets/fonts/                  caratteri self-hosted, sottoinsieme latino
```

La 404 usa indirizzi assoluti: GitHub Pages la serve per qualsiasi percorso
sbagliato, anche annidato, dove i relativi non tornerebbero.

Le due lingue sono pagine separate, non testi scambiati da JavaScript: si indicizzano
entrambe e funzionano anche a JavaScript spento.

Il prospetto in apertura è scritto nell'HTML con uno stato di partenza. JavaScript lo
rigenera e lo anima; senza JavaScript resta la griglia dell'HTML.

## Impianto della pagina

L'apertura è una griglia di tre pezzi: occhiello e titolo sfondano tutta la larghezza,
sotto si aprono la colonna del testo e quella del prospetto. Il titolo largo sta su due
righe, e insieme ai tasti e al prospetto entra nel primo schermo.

I tre progetti stanno in tre celle: il primo prende la riga intera e si apre a sua volta
in due colonne (il racconto a sinistra, numeri, tecnologie e collegamenti a destra), gli
altri due si dividono la riga sotto.

`.targhette` è una voce per elemento, non una stringa separata da punti in mezzo: la
stessa forma serve alle tecnologie di ogni progetto e alle competenze.

Nel percorso e nella formazione il filetto è uno solo, sopra il gruppo. A separare le
tappe è lo spazio; `.tappa--ora` segna in verde quella in corso.

Due raggi soli: 2px per quello che contiene o si preme, 1px per le caselle della griglia
e le pastiglie della legenda.

## Testata e movimento

La testata resta agganciata in alto da 40rem in su, e da 62rem mostra le sezioni della
pagina: quella che si sta leggendo è segnata con `aria-current`. La sua altezza la misura
`site.js` e la scrive in `--testata-h`, così i salti agli ancoraggi e le targhette di
sezione si fermano sotto e non dietro.

Le sezioni entrano scorrendo. L'attributo `data-anima` lo mette il copione in testa alla
pagina, prima del primo disegno, e solo se il browser sa osservare gli incroci e nessuno
ha chiesto meno movimento: senza quell'attributo il foglio di stile non nasconde niente,
quindi a JavaScript spento la pagina resta intera. Quello che è già nello schermo al
caricamento si scopre subito, senza aspettare il primo giro dell'osservatore.

## Il tema

Segue l'impostazione del sistema finché non si tocca il pulsante. Da quel momento vale la
scelta, salvata in `localStorage`.

## Il modulo dei contatti

GitHub Pages serve solo file statici, quindi il modulo passa da [Formspree](https://formspree.io).

Il `<form>` ha `action` e `method`, così funziona anche a JavaScript spento: in quel caso è
Formspree a mostrare la conferma su una sua pagina. Con JavaScript attivo `site.js` intercetta
l'invio, chiama lo stesso endpoint in AJAX e mostra esito e errori dentro la pagina, senza farla
ricaricare.

Un campo `_gotcha` fuori schermo fa da esca per i robot: se risulta compilato, Formspree scarta
l'invio in silenzio.

Per cambiare endpoint si aggiornano `action` e `data-endpoint` sul `<form>` in entrambe le lingue.
Con `data-endpoint` vuoto il modulo ripiega sull'apertura del programma di posta.

## Caratteri

[Archivo](https://fonts.google.com/specimen/Archivo),
[Source Serif 4](https://fonts.google.com/specimen/Source+Serif+4) e
[IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono), tutti con licenza SIL Open
Font License 1.1. Sono ridotti al sottoinsieme latino, con gli assi variabili non usati
fissati: 91 KB in tutto invece di 244.
