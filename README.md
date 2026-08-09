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
en/                            le stesse due pagine in inglese
assets/css/site.css            gettoni di colore e tipografia, impianto, componenti
assets/js/site.js              tema, prospetto di apertura, modulo dei contatti
assets/fonts/                  caratteri self-hosted, sottoinsieme latino
```

Le due lingue sono pagine separate, non testi scambiati da JavaScript: si indicizzano
entrambe e funzionano anche a JavaScript spento.

Il prospetto in apertura è scritto nell'HTML con uno stato di partenza. JavaScript lo
rigenera e lo anima; senza JavaScript resta la griglia dell'HTML.

## Il tema

Segue l'impostazione del sistema finché non si tocca il pulsante. Da quel momento vale la
scelta, salvata in `localStorage`.

## Il modulo dei contatti

GitHub Pages serve solo file statici, quindi il modulo apre il programma di posta con il
messaggio già scritto. Per farlo partire da un servizio esterno basta valorizzare
`data-endpoint` sul `<form>` in entrambe le lingue e aggiornare la nota sotto il modulo.

## Caratteri

[Archivo](https://fonts.google.com/specimen/Archivo),
[Source Serif 4](https://fonts.google.com/specimen/Source+Serif+4) e
[IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono), tutti con licenza SIL Open
Font License 1.1. Sono ridotti al sottoinsieme latino, con gli assi variabili non usati
fissati: 91 KB in tutto invece di 244.
