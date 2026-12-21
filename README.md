# NexiOffice — sito download

Sito statico della suite ufficio Nexiquar: NexiWord, NexiDeck, NexiGrid, NexiPDF.
Grafica, testi e loghi originali Nexiquar (liquid glass).

- `index.html` — home con le quattro app e tutte le sezioni download
- `nexiword.html`, `nexideck.html`, `nexigrid.html`, `nexipdf.html` — pagina per app
- Download: file diretti delle release v1.0.0 su GitHub
  (`Informatibotweb/NexiWord`, `NexiDeck`, `NexiGrid`, `NexiPDF`).
  Le piattaforme non ancora pubblicate portano alla pagina `releases/latest`
  e il pulsante si aggiorna da solo quando il pacchetto compare (vedi `app.js`).

## Pubblicazione Netlify

Nessuna build: publish directory = root (`.`), già impostata in `netlify.toml`.
Per collegarlo come gli altri siti Nexiquar: Netlify → Add new site →
Import an existing project → GitHub → `Informatibotweb/NexiOffice-Sito`,
nome sito suggerito `nexioffice` (→ https://nexioffice.netlify.app).
Da lì ogni push su `main` si pubblica da solo.
