/* Hamza Ettalibi — portfolio
   Tre comportamenti, nient'altro: il tema, il prospetto di apertura e il
   modulo dei contatti. */

(function () {
  'use strict';

  var radice = document.documentElement;
  var fermo = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* --- tema ------------------------------------------------------------- */

  /* Il tema si salva solo quando e' l'utente a sceglierlo: altrimenti la
     prima visita fisserebbe per sempre il tema del sistema di quel momento. */
  function applicaTema(tema, salva) {
    radice.dataset.tema = tema;
    if (salva) {
      try {
        localStorage.setItem('tema', tema);
      } catch (e) {
        /* navigazione privata: il tema vale per questa pagina soltanto */
      }
    }
    document.querySelectorAll('[data-tema-tasto]').forEach(function (tasto) {
      var scuro = tema === 'scuro';
      tasto.setAttribute('aria-pressed', String(scuro));
      tasto.setAttribute('aria-label', tasto.dataset.temaTasto);
      tasto.querySelector('[data-tema-segno]').textContent = scuro ? '☾' : '☀';
    });
  }

  document.querySelectorAll('[data-tema-tasto]').forEach(function (tasto) {
    tasto.addEventListener('click', function () {
      applicaTema(radice.dataset.tema === 'scuro' ? 'chiaro' : 'scuro', true);
    });
  });

  applicaTema(radice.dataset.tema === 'scuro' ? 'scuro' : 'chiaro', false);

  /* Chi non ha mai scelto continua a seguire il sistema, anche se cambia
     mentre la pagina e' aperta. */
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function (e) {
    var scelto = null;
    try {
      scelto = localStorage.getItem('tema');
    } catch (err) {}
    if (!scelto) applicaTema(e.matches ? 'scuro' : 'chiaro', false);
  });

  /* --- il prospetto ------------------------------------------------------
     Griglia di esempio con dati inventati: mostra la forma del problema —
     coprire ogni casella di un mese — senza dire nulla di come venga risolto. */

  var prospetto = document.querySelector('[data-prospetto]');

  if (prospetto) {
    var celle = prospetto.querySelector('[data-celle]');
    var conti = prospetto.querySelector('[data-conti]');
    var rigenera = prospetto.querySelector('[data-rigenera]');
    var TOTALE = 35;
    var attesa = null;

    function mescola(elenco) {
      for (var i = elenco.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var t = elenco[i];
        elenco[i] = elenco[j];
        elenco[j] = t;
      }
      return elenco;
    }

    function componi() {
      var stati = new Array(TOTALE).fill('coperto');
      var colonnaChiusa = 1 + Math.floor(Math.random() * 6);

      /* una sede chiusa tende a restare chiusa lo stesso giorno della
         settimana: la colonna la fa sembrare un prospetto vero */
      for (var r = 0; r < 5; r++) {
        if (Math.random() < 0.7) stati[r * 7 + colonnaChiusa] = 'chiusa';
      }

      var scoperti = 2 + Math.floor(Math.random() * 2);
      var liberi = [];
      stati.forEach(function (s, i) {
        if (s === 'coperto') liberi.push(i);
      });
      mescola(liberi)
        .slice(0, scoperti)
        .forEach(function (i) {
          stati[i] = 'scoperto';
        });

      return stati;
    }

    function conta(stati) {
      var c = { coperto: 0, scoperto: 0, chiusa: 0 };
      stati.forEach(function (s) {
        c[s] += 1;
      });
      return c;
    }

    function disegna() {
      var stati = componi();
      var caselle = celle.children;
      var ordine = mescola(
        Array.from({ length: TOTALE }, function (_, i) {
          return i;
        })
      );

      window.clearTimeout(attesa);
      for (var i = 0; i < TOTALE; i++) caselle[i].removeAttribute('data-stato');

      if (fermo.matches) {
        for (var j = 0; j < TOTALE; j++) caselle[j].dataset.stato = stati[j];
      } else {
        rigenera.disabled = true;
        ordine.forEach(function (indice, posto) {
          window.setTimeout(function () {
            caselle[indice].dataset.stato = stati[indice];
          }, 60 + posto * 22);
        });
        attesa = window.setTimeout(function () {
          rigenera.disabled = false;
        }, 60 + TOTALE * 22);
      }

      var c = conta(stati);
      conti.querySelector('[data-conto="coperto"]').textContent = c.coperto;
      conti.querySelector('[data-conto="scoperto"]').textContent = c.scoperto;
      conti.querySelector('[data-conto="chiusa"]').textContent = c.chiusa;
    }

    /* Le caselle sono gia' nell'HTML con un prospetto scritto a mano: senza
       JavaScript la griglia resta leggibile. Qui la si rimette in gioco. */
    rigenera.hidden = false;
    rigenera.addEventListener('click', disegna);
    disegna();
  }

  /* --- modulo dei contatti ----------------------------------------------
     Con un endpoint configurato il messaggio parte da qui. Senza, apre il
     programma di posta con il testo gia' scritto: nessun vicolo cieco. */

  var modulo = document.querySelector('[data-modulo]');

  if (modulo) {
    var esito = modulo.querySelector('[data-esito]');
    var invio = modulo.querySelector('[data-invio]');
    var etichettaInvio = invio.textContent;

    function mostra(tipo, testo) {
      esito.dataset.tipo = tipo;
      esito.textContent = testo;
      esito.hidden = false;
    }

    modulo.addEventListener('submit', function (evento) {
      evento.preventDefault();

      var dati = new FormData(modulo);
      var nome = (dati.get('name') || '').trim();
      var posta = (dati.get('email') || '').trim();
      var testo = (dati.get('message') || '').trim();

      if (!nome || !posta || !testo) {
        mostra('errore', modulo.dataset.vuoto);
        return;
      }

      var endpoint = modulo.dataset.endpoint;

      if (!endpoint) {
        var oggetto = encodeURIComponent(modulo.dataset.oggetto + ' — ' + nome);
        var corpo = encodeURIComponent(testo + '\n\n' + nome + '\n' + posta);
        window.location.href =
          'mailto:' + modulo.dataset.posta + '?subject=' + oggetto + '&body=' + corpo;
        mostra('ok', modulo.dataset.posta_aperta);
        return;
      }

      invio.disabled = true;
      invio.textContent = modulo.dataset.inCorso;

      fetch(endpoint, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: dati
      })
        .then(function (risposta) {
          return risposta
            .json()
            .catch(function () {
              return {};
            })
            .then(function (corpo) {
              if (risposta.ok) {
                modulo.reset();
                mostra('ok', modulo.dataset.inviato);
                return;
              }
              /* Formspree spiega cosa non va: meglio la sua frase della mia generica */
              var spiegazione = (corpo.errors || [])
                .map(function (e) {
                  return e.message;
                })
                .filter(Boolean)
                .join('. ');
              mostra('errore', spiegazione || modulo.dataset.fallito);
            });
        })
        .catch(function () {
          mostra('errore', modulo.dataset.fallito);
        })
        .finally(function () {
          invio.disabled = false;
          invio.textContent = etichettaInvio;
        });
    });
  }

  /* --- anno in chiusura --------------------------------------------------- */

  document.querySelectorAll('[data-anno]').forEach(function (nodo) {
    nodo.textContent = new Date().getFullYear();
  });
})();
