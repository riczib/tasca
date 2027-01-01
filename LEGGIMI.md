# Tasca: finanze personali, solo sul tuo iPhone

Tasca è una web app installabile (PWA). Dopo la prima apertura funziona completamente offline.
Tutti i dati (conti, movimenti, budget…) restano nel database interno del telefono: niente server, niente account, niente tracciamento.

## Installazione su iPhone (una volta sola, circa 10 minuti)

iOS installa le web app solo da un indirizzo https. Quell'indirizzo ospita **solo il codice dell'app**, mai i tuoi dati.

### Opzione consigliata: GitHub Pages (gratis e permanente)
1. Crea un account su github.com e poi un nuovo repository **pubblico**, per esempio `tasca`.
2. "Add file → Upload files": carica tutti i file di questa cartella (index.html, sw.js, manifest.webmanifest, le tre icone .png) e i quattro file del font `titillium-*.woff2`.
3. Settings → Pages → Source: "Deploy from a branch" → branch `main`, cartella `/ (root)` → Save.
4. Dopo un minuto l'app è su `https://TUONOME.github.io/tasca/`.

### Su iPhone
1. Apri quell'indirizzo in **Safari** (non in Chrome).
2. Tocca Condividi → **Aggiungi alla schermata Home**.
3. Da quel momento apri Tasca **sempre dall'icona**. Funziona anche in modalità aereo.

> L'app installata sulla Home ha un archivio separato da Safari. Se la apri dal browser vedrai un'app vuota: è normale.

## Backup (importante)
Se elimini l'icona dalla Home, iOS cancella anche i dati.
Altro → Dati e backup → **Esporta backup completo** → Salva in File / iCloud Drive. Fallo una volta al mese.

## Aggiornare l'app
Se modifichi i file, cambia `CACHE = 'tasca-v1.0.0'` in sw.js (es. v1.0.1) e ricaricali su GitHub.
L'app si aggiorna alla seconda apertura con connessione. I dati non vengono toccati.

## Funzioni
- Conti multipli e multivaluta (contanti, conto, carte, risparmio, investimenti…), correzione del saldo, archiviazione
- Spese, entrate e trasferimenti (anche tra valute diverse), con categorie/sottocategorie, beneficiario, note, etichette, metodo di pagamento e stato
- Home con widget configurabili: saldo totale, andamento, spese per categoria, flusso di cassa, budget, obiettivi, pagamenti in arrivo, ultimi movimenti
- Statistiche: panoramica, spese ed entrate per categoria con drill-down, flusso di cassa, report (per beneficiario, etichetta, metodo di pagamento, conto). Periodi: settimana, mese, anno, ultimi N giorni, personalizzato
- Budget settimanali, mensili e annuali, con indicatore di ritmo di spesa
- Obiettivi di risparmio
- Pagamenti programmati (manuali o automatici)
- Debiti e prestiti con rimborsi
- Ricerca e filtri
- Esportazione CSV, importazione dell'estratto conto CSV della banca (con mappatura delle colonne e salto dei duplicati), backup e ripristino JSON
- PIN con cifratura AES-256 del database, tema chiaro/scuro

## Versioni
- 1.1 · Sblocco con Face ID
- 1.2 · Confronto con il periodo precedente, patrimonio netto
- 1.3 · Nuovo design (blu notte e vetro, font Titillium Web incluso (file titillium-*.woff2, licenza SIL OFL in titillium-OFL.txt)), navigazione in alto, "Puoi ancora spendere" con budget mensile, obiettivo di crescita del patrimonio, soglie di liquidità (Altro → Obiettivi e soglie)
- 1.3.1 · Cinque temi da scegliere in Altro → Impostazioni → Tema: Notte, Peonia, Bordeaux, Grafite, Carta
- 1.3.2 · Corretto: l'aggiornamento si bloccava se mancava un file del font. Font spostati nella cartella principale, così si caricano anche dal telefono
- 1.3.3 · Occhio per nascondere gli importi, barra di stato del colore del tema, patrimonio netto in cima alla Home senza schede finte dietro
- 1.3.4 · Schermata del PIN con il colore del tema, pallini uguali alla lunghezza del PIN e sblocco automatico all'ultima cifra
- 1.4.0 · Budget calcolato sullo stipendio (percentuale e cifra collegate), Piani mostra solo gli Obiettivi (gli altri si riattivano in Impostazioni), obiettivi collegati a un conto con risparmio mensile reale, ritmo ottimale e data stimata
- 1.4.1 · Rosso delle spese più rosso in tutti i temi; in Analisi nuovi grafici: ritmo di spesa con previsione a fine mese, calendario delle spese (tocca un giorno per i movimenti), giorni della settimana, categorie mese per mese, spesa media al giorno, quanto risparmi dello stipendio, composizione del patrimonio nel tempo
- 1.4.2 · Estrai report: PDF completo del periodo scelto (riepilogo, budget, andamento, categorie, abitudini, patrimonio, obiettivi, elenco movimenti) da salvare o far analizzare. Si apre da Altro o da Analisi → Report
- 1.5.0 · Il centro è il patrimonio: la scheda Piani diventa Patrimonio (prima di Analisi) con l'obiettivo di patrimonio a fine anno, tappe mensili uguali, avanti/indietro rispetto al programma e proiezione; gli obiettivi di risparmio diventano una lista compatta in fondo. In Home la card del patrimonio mostra obiettivo e tappa del mese; il widget Obiettivi è spento (riattivabile). Obiettivo impostabile in cifra o percentuale (collegate), usato anche in Analisi e nel report PDF
- 1.5.1 · Home più pulita: tolti dalla card del patrimonio obiettivo e tappa (restano nella scheda Patrimonio) e tolto il riquadro "Puoi ancora spendere" (il budget resta in Analisi e nel report)
- 1.5.2 · Tornano obiettivo e tappa del mese nella card del patrimonio in Home; resta tolto solo "Puoi ancora spendere"
