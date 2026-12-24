# entrenador-de-espanol (es-ES) – v3

Förenklad och mobiloptimerad version av **Entrenador de español** för GitHub Pages (HTML/CSS/JS utan externa beroenden), för europeisk spanska (`es-ES`).

## Nyheter i v3
- **Ren startsida (1. Nivel → 2. Práctica):** Välj först nivå (`A1`, `A2`, `B1`, `Todas`) och sedan övningstyp – ingen menyrad eller undertitel som stjäl plats inne i övningen.
- **2 knappar i stället för 4 SRS-intervall:** `Otra vez` (*Öva igen*) och `¡Lo sé!` (*Kan det*). Missade kort återkommer automatiskt efter 1–2 kort i passet.
- **Gloskort (tryck på kortet) med båda språken synliga samtidigt:** Svaret visas direkt under frågan med **spanska ordet + betoning + svenska översättningen** och `🔊`.
- **Riktningsväljare (`ES → SV` / `SV → ES`)** i *Gloskort* och *Meningar & fraser*.
- **Nytt läge: Emoji + ord** för 42 konkreta substantiv (t.ex. `🚗 el coche`, `💧 el agua`) med bild och genusfärg direkt på framsidan.
- **Färgkodning och symboler:** Stormblå (`♂ el`), terrakotta (`♀ la`), `⚠` för genusfällor, mossgrön (`↻ verb`), varm ockra (`◈ adj/adv/uttryck`), dämpad plommon (`⇄ par`) och petroleum/teal (`💬 fras`). När du ska gissa artikeln själv döljs genusfärgen tills svaret visas.
- **Lyssna-knapp (`🔊 Escuchar`)** visas på framsidan när framsidan har ett spanskt ord/fras, och döljs helt när framsidan bara är svensk (ingen *"Efter svar"*-knapp).
- **Förväxlingspar med hela meningar:** Snabba valknappar (`es`/`está`, `por`/`para`, `gusta`/`gustan`, `lo`/`la`/`le`) som visar **hela den ifyllda spanska meningen + full svensk översättning** efter svar.
- **Spanska UI-ord:** `Menú`, `Comprobar`, `Respuesta…`, `¡Correcto!`, `Incorrecto`, `Casi…`, `Otra vez`, `¡Lo sé!`, `Escuchar`, `Toca la tarjeta`.
- **Bortplockat för renare vy:** Streak, *"Nytt kort"*, *"Efter svar"*, Data-knappen (export/import) och tung header inne i övningen. Extra `padding-bottom` för iOS-verktygsfältet (`env(safe-area-inset-bottom)`).
- **115 kort totalt:** 42 konkreta substantiv med emoji + 30 övriga glosor + 19 verbdrillar + 12 förväxlingspar + 12 vardagsmeningar.

## Filer
- `index.html`
- `style.css`
- `config.js`
- `cards.js`
- `engine.js`
- `README.md`

## Så uppdaterar du på GitHub Pages
1. Ersätt `index.html`, `style.css`, `config.js`, `cards.js` och `engine.js` i rotmappen i ditt repo.
2. Vänta en minut tills GitHub Pages har publicerat om sidan och ladda om (`?v=3` hjälper mot gammal cache).
