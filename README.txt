MARATHON GRONINGEN 2027 - APP (installeerbare webapp)

Bestanden
- index.html            de app
- data.js               je Strava-runs (alleen dit bestand vervangen om te verversen)
- manifest.webmanifest  zorgt dat Chrome hem als app installeert
- sw.js                 maakt de app offline bruikbaar
- icon-*.png            app-icoon

Online zetten (eenmalig, gratis)
Een installeerbare app moet op een https-adres staan.
Optie A, Netlify Drop: ga naar app.netlify.com/drop en sleep de hele map
  "marathon-app" erheen. Je krijgt direct een adres.
Optie B, GitHub Pages: zet de bestanden in een repository en zet bij
  Settings > Pages de hoofdmap aan.

Installeren op Android
1. Open het adres in Chrome op je telefoon.
2. Menu (drie puntjes) > "App installeren" of "Toevoegen aan startscherm".
3. De app staat nu tussen je andere apps en werkt ook zonder internet.

Verversen met nieuwe Strava-runs
Vraag Claude om data.js bij te werken en vervang dat ene bestand op de
site. De app laadt de nieuwe gegevens bij de volgende keer openen met
internet.
