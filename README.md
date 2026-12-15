# AMINE

Sito statico in italiano, pubblicato con GitHub Pages.

- **Sito:** https://totti2012a-debug.github.io/amine-site/
- **Repository:** https://github.com/totti2012a-debug/amine-site

Le modifiche pubblicate sul branch `main` si riflettono sul sito dopo il nuovo deploy automatico di GitHub Pages.

All'apertura del sito compare un avviso “Sito in sviluppo — Questa è un'anteprima del sito AMINE.”, che si chiude da solo dopo 10 secondi o con il pulsante ×.

## Personalizzazione

- In `script.js`, inserisci gli ID YouTube (11 caratteri) e i titoli/durate reali nell'array `VIDEOS`.
- Aggiungi i profili social desiderati in `SOCIAL_LINKS`.
- Sostituisci i segnaposto di setup, risorse, eventi, storia, statistiche e prodotti con informazioni verificate. Download, acquisti e dati non configurati restano inattivi o esplicitamente indicati.
- I supporter e le idee in lavorazione sono segnaposto; pubblica nomi solo con consenso e proposte solo dopo approvazione.
- La richiesta newsletter invia un'email all'autore, ma non crea una mailing list automatica.
- Il sondaggio della pagina Community salva solo la preferenza nel browser locale: non raccoglie né mostra voti globali.
- I moduli inviano i dati a `totti2012a@gmail.com` tramite FormSubmit solo dopo il consenso. Il destinatario dovrà confermare FormSubmit al primo invio. L'indirizzo destinatario è visibile nel codice del sito; non inserire dati sensibili.

## Pagine

La navigazione collega Home, Video, Setup, Risorse, Community, Chi sono, Shop, Collabora, Supporter, Proponi un video, FAQ, Dietro le quinte e Link in bio.

I moduli richiedono una connessione HTTPS. Per una verifica locale, usa `Avvia anteprima.bat` nella cartella `Amine-Anteprima`; non aprire direttamente i file HTML se vuoi provare l'invio del modulo.
