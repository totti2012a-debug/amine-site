# AMINE

Sito statico in italiano, pronto per GitHub Pages. La navigazione collega la home alle pagine Video, Setup, Risorse, Community, Chi sono, Shop e Collabora.

## Personalizzazione

- In `script.js`, inserisci gli ID YouTube (11 caratteri) e i titoli/durate reali nell'array `VIDEOS`.
- Aggiungi i profili social desiderati in `SOCIAL_LINKS`.
- Sostituisci i segnaposto di setup, risorse, eventi, storia, statistiche e prodotti con informazioni verificate. Download, acquisti e dati non configurati restano inattivi o esplicitamente indicati.
- Il sondaggio della pagina Community salva solo la preferenza nel browser locale: non raccoglie né mostra voti globali.
- I moduli inviano i dati a `totti2012a@gmail.com` tramite FormSubmit solo dopo il consenso. Il destinatario dovrà confermare FormSubmit al primo invio. L'indirizzo destinatario è visibile nel codice del sito; non inserire dati sensibili.

## Pubblicazione con GitHub Pages

1. Crea su GitHub un nuovo repository pubblico, ad esempio `amine-site`.
2. Carica **tutti i file contenuti in questa cartella** nella radice del repository, inclusi i sette file HTML aggiuntivi e `pages.css`.
3. In **Settings → Pages**, seleziona **Deploy from a branch**, scegli `main` e `/ (root)`, quindi salva.
4. Attendi il completamento della pubblicazione; GitHub mostrerà l'indirizzo del sito nella stessa pagina.

I moduli richiedono una connessione HTTPS. Per una verifica locale, usa `Avvia anteprima.bat` nella cartella `Amine-Anteprima`; non aprire direttamente i file HTML se vuoi provare l'invio del modulo.
