# entrenador-de-espanol (es-ES) – v2

En återanvändbar språkspelsmotor byggd för GitHub Pages (HTML/CSS/JS utan externa beroenden), förinställd för **europeisk spanska (`es-ES`)**.

## Ändringar i v2 efter kodgranskning
- **`engine.js`**
  - Rättat regexen för accentnormalisering från råa kombinerande tecken till `/[\u0300-\u036f]/g`.
  - Rättat markörbugg i `insertCharAtCursor` (`selectionStart ?? value.length`) så att `¿`/`¡` nu sätts in i början av fältet när markören står på index `0`.
  - Separerat accenttecken (`á é í ó ú`) från egna bokstäver (`distinctLetters: ["ñ"]` i `config.js`) för tydligare *"Nästan rätt"*-feedback.
  - Låst `🔊 Lyssna`-knappen tills svaret visas så att man inte råkar avslöja svaret, lagt till `🔊 Läs exempel` i exempelpanelen och gjort `es-ES`-röstmatchningen mer robust (`voiceschanged` + `_`/`-`-normalisering).
  - Rättat SRS för **Igen** (`due = now` + kort `recentIds`-kö) så att *"Att repetera nu"* uppdateras direkt och missade kort kommer tillbaka efter 1–2 kort.
  - Lagt till validering (`sanitizeProgress`) vid läsning/import, UTF-8-säker `TextEncoder`/`TextDecoder` i stället för deprecated `escape()`/`unescape()`, DST-säker `Date.UTC`-jämförelse för streak, tvåstegsbekräftelse på **Nollställ** samt `Escape`/bakgrundsklick för att stänga modalen.
  - Flyttat kvarvarande hårdkodade UI-texter till `config.js`, ersatt `innerHTML` i filter-listor med `createElement("option")`, dolt helskärmsknappen där Fullscreen API saknas (t.ex. iOS) och begränsat auto-focus till pekdon/desktop.
- **`cards.js`**
  - Tagit bort `"esta"` ur `accept` på `p01` (så att saknat accenttecken ger *"Nästan rätt"* i stället för *"Rätt"*).
  - Justerat `vb05` (`vamos`), `vb08` (`vi` – förklarar avsaknaden av accenttecken i stället för att kalla den oregelbunden), `p03` (genusnot), `vb10` (`tú tengas`), `s01`, `s02` (fullständig betoning) och `s03`.
- **`index.html` & `style.css`**
  - Uppdaterat cache-busting till `?v=2`.
  - Större tryckytor på specialteckenknapparna (`40×42 px`), tydliga `:disabled`-stilar, grön markering när dagligt mål är nått och scrollbar modal.

## Filer
- `index.html`
- `style.css`
- `config.js`
- `cards.js`
- `engine.js`
- `README.md`

## Så uppdaterar du på GitHub Pages
1. Ersätt `index.html`, `style.css`, `config.js`, `cards.js` och `engine.js` i rotmappen i ditt repo.
2. Vänta en minut tills GitHub Pages har publicerat om sidan och ladda om i webbläsaren (`?v=2` hjälper mot gammal cache).
