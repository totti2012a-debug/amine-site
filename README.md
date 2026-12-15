# AMINE

Sito statico in italiano, pubblicato con GitHub Pages.

- **Sito:** https://totti2012a-debug.github.io/amine-site/
- **Repository:** https://github.com/totti2012a-debug/amine-site

Le modifiche pubblicate sul branch `main` si riflettono sul sito dopo il nuovo deploy automatico di GitHub Pages.

## Personalizzazione

- In `script.js`, inserisci gli ID YouTube (11 caratteri) e i titoli/durate reali nell'array `VIDEOS`.
- Aggiungi i profili social desiderati in `SOCIAL_LINKS`.
- Sostituisci i segnaposto di setup, risorse, eventi, storia, statistiche e prodotti con informazioni verificate. Download, acquisti e dati non configurati restano inattivi o esplicitamente indicati.
- Il sondaggio della pagina Community salva solo la preferenza nel browser locale: non raccoglie né mostra voti globali.
- I moduli inviano i dati a `totti2012a@gmail.com` tramite FormSubmit solo dopo il consenso. Il destinatario dovrà confermare FormSubmit al primo invio. L'indirizzo destinatario è visibile nel codice del sito; non inserire dati sensibili.

## Pagine

La navigazione collega la home alle pagine Video, Setup, Risorse, Community, Chi sono, Shop e Collabora.

I moduli richiedono una connessione HTTPS. Per una verifica locale, usa `Avvia anteprima.bat` nella cartella `Amine-Anteprima`; non aprire direttamente i file HTML se vuoi provare l'invio del modulo.
