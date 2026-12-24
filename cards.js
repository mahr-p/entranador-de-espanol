// Kortdatabas för europeisk spanska (es-ES).
// Substantiv har alltid artikel (el/la) och fält för genus, emoji (konkreta ord) samt genusfällor.
// Alla förväxlingspar har fullAnswer (hel mening) + translation (svensk översättning).
window.CARDS_DATA = [
  {
    "id": "n01",
    "type": "vocab",
    "pos": "noun",
    "gender": "m",
    "genderTrap": true,
    "level": "A1",
    "emoji": "📅",
    "front": "dagen",
    "answer": "el día",
    "accept": [
      "día"
    ],
    "stress": "el DÍ-a",
    "hint": "Genusfälla: slutar på -a men är maskulint.",
    "example": "Hoy hace un día estupendo en Alicante. (Idag är det en härlig dag i Alicante.)",
    "rule": "«el día» slutar på -a men är maskulint (un buen día, los días)."
  },
  {
    "id": "n02",
    "type": "vocab",
    "pos": "noun",
    "gender": "f",
    "genderTrap": true,
    "level": "A1",
    "emoji": "🖐️",
    "front": "handen",
    "answer": "la mano",
    "accept": [
      "mano"
    ],
    "stress": "la MA-no",
    "hint": "Genusfälla: slutar på -o men är feminint.",
    "example": "Me duele la mano derecha. (Jag har ont i högerhanden.)",
    "rule": "«la mano» slutar på -o men är feminint (las manos)."
  },
  {
    "id": "n03",
    "type": "vocab",
    "pos": "noun",
    "gender": "f",
    "genderTrap": true,
    "level": "A1",
    "emoji": "💧",
    "front": "vattnet",
    "answer": "el agua",
    "accept": [
      "agua"
    ],
    "stress": "el A-gua",
    "hint": "Genusfälla: feminint ord som tar «el» i singular.",
    "example": "El agua está muy fría. (Vattnet är väldigt kallt.)",
    "rule": "Feminina ord som börjar på betonat a- tar «el» i singular men förblir feminina (el agua fría, las aguas)."
  },
  {
    "id": "n04",
    "type": "vocab",
    "pos": "noun",
    "gender": "m",
    "level": "A1",
    "emoji": "🚗",
    "front": "bilen",
    "answer": "el coche",
    "accept": [
      "coche"
    ],
    "stress": "el CO-che",
    "hint": "Standardordet i Spanien (es-ES).",
    "example": "Voy al trabajo en coche. (Jag åker bil till jobbet.)",
    "rule": "I europeisk spanska (inkl. Alicante) säger man «el coche»."
  },
  {
    "id": "n05",
    "type": "vocab",
    "pos": "noun",
    "gender": "f",
    "level": "A1",
    "emoji": "🏠",
    "front": "huset / hemmet",
    "answer": "la casa",
    "accept": [
      "casa"
    ],
    "stress": "la CA-sa",
    "hint": "Regelbundet feminint ord.",
    "example": "Mi casa está cerca del mar. (Mitt hus ligger nära havet.)",
    "rule": "Regelbundet feminint substantiv på -a → «la casa»."
  },
  {
    "id": "n06",
    "type": "vocab",
    "pos": "noun",
    "gender": "f",
    "level": "A1",
    "emoji": "🪟",
    "front": "fönstret",
    "answer": "la ventana",
    "accept": [
      "ventana"
    ],
    "stress": "la ven-TA-na",
    "hint": "Feminint substantiv.",
    "example": "¿Puedes abrir la ventana? (Kan du öppna fönstret?)",
    "rule": "Regelbundet feminint ord på -a → «la ventana»."
  },
  {
    "id": "n07",
    "type": "vocab",
    "pos": "noun",
    "gender": "f",
    "level": "A1",
    "emoji": "🚪",
    "front": "dörren",
    "answer": "la puerta",
    "accept": [
      "puerta"
    ],
    "stress": "la PUER-ta",
    "hint": "Börjar på p- och har diftongen ue.",
    "example": "Cierra la puerta, por favor. (Stäng dörren, tack.)",
    "rule": "Vanligt feminint substantiv → «la puerta»."
  },
  {
    "id": "n08",
    "type": "vocab",
    "pos": "noun",
    "gender": "m",
    "level": "A1",
    "emoji": "📚",
    "front": "boken",
    "answer": "el libro",
    "accept": [
      "libro"
    ],
    "stress": "el LI-bro",
    "hint": "Regelbundet maskulint ord.",
    "example": "Estoy leyendo un libro muy bueno. (Jag läser en jättebra bok.)",
    "rule": "Regelbundet maskulint substantiv på -o → «el libro»."
  },
  {
    "id": "n09",
    "type": "vocab",
    "pos": "noun",
    "gender": "m",
    "level": "A1",
    "emoji": "☕",
    "front": "kaffet",
    "answer": "el café",
    "accept": [
      "café"
    ],
    "stress": "el ca-FÉ",
    "hint": "Accent på sista vokalen.",
    "example": "Un café con leche, por favor. (En kaffe med mjölk, tack.)",
    "rule": "«el café» är maskulint och betyder både drycken och kaféet."
  },
  {
    "id": "n10",
    "type": "vocab",
    "pos": "noun",
    "gender": "m",
    "level": "A1",
    "emoji": "🍞",
    "front": "brödet",
    "answer": "el pan",
    "accept": [
      "pan"
    ],
    "stress": "el PAN",
    "hint": "Kort maskulint ord.",
    "example": "Compro el pan en la panadería. (Jag köper bröd på bageriet.)",
    "rule": "Enstavigt maskulint substantiv → «el pan»."
  },
  {
    "id": "n11",
    "type": "vocab",
    "pos": "noun",
    "gender": "m",
    "level": "A1",
    "emoji": "🐶",
    "front": "hunden",
    "answer": "el perro",
    "accept": [
      "perro"
    ],
    "stress": "el PE-rro",
    "hint": "Rullande dubbel-r.",
    "example": "El perro duerme en el sofá. (Hunden sover i soffan.)",
    "rule": "Maskulint → «el perro» (tik: «la perra»)."
  },
  {
    "id": "n12",
    "type": "vocab",
    "pos": "noun",
    "gender": "m",
    "level": "A1",
    "emoji": "🐱",
    "front": "katten",
    "answer": "el gato",
    "accept": [
      "gato"
    ],
    "stress": "el GA-to",
    "hint": "Slutar på -o.",
    "example": "El gato está en la ventana. (Katten sitter i fönstret.)",
    "rule": "Maskulint → «el gato» (honkatt: «la gata»)."
  },
  {
    "id": "n13",
    "type": "vocab",
    "pos": "noun",
    "gender": "m",
    "level": "A1",
    "emoji": "☀️",
    "front": "solen",
    "answer": "el sol",
    "accept": [
      "sol"
    ],
    "stress": "el SOL",
    "hint": "Enstavigt ord.",
    "example": "Hoy hace mucho sol. (Idag är det väldigt soligt.)",
    "rule": "Väderuttryck bildas ofta med «hacer»: «hace sol»."
  },
  {
    "id": "n14",
    "type": "vocab",
    "pos": "noun",
    "gender": "m",
    "level": "A1",
    "emoji": "📱",
    "front": "mobilen",
    "answer": "el móvil",
    "accept": [
      "móvil",
      "el teléfono móvil"
    ],
    "stress": "el MÓ-vil",
    "hint": "Standardord i Spanien (es-ES).",
    "example": "¿Tienes el móvil cargado? (Har du laddat mobilen?)",
    "rule": "I Spanien säger man «el móvil» (i Latinamerika oftast «el celular»)."
  },
  {
    "id": "n15",
    "type": "vocab",
    "pos": "noun",
    "gender": "f",
    "level": "A1",
    "emoji": "🪑",
    "front": "stolen",
    "answer": "la silla",
    "accept": [
      "silla"
    ],
    "stress": "la SI-lla",
    "hint": "Dubbelt l i mitten.",
    "example": "¿Está libre esta silla? (Är den här stolen ledig?)",
    "rule": "Feminint ord → «la silla»."
  },
  {
    "id": "n16",
    "type": "vocab",
    "pos": "noun",
    "gender": "f",
    "level": "A1",
    "emoji": "🛏️",
    "front": "sängen",
    "answer": "la cama",
    "accept": [
      "cama"
    ],
    "stress": "la CA-ma",
    "hint": "Feminint ord på -a.",
    "example": "Me voy a la cama temprano. (Jag går och lägger mig tidigt.)",
    "rule": "«irse a la cama» = gå och lägga sig."
  },
  {
    "id": "n17",
    "type": "vocab",
    "pos": "noun",
    "gender": "m",
    "level": "A1",
    "emoji": "🚆",
    "front": "tåget",
    "answer": "el tren",
    "accept": [
      "tren"
    ],
    "stress": "el TREN",
    "hint": "Nästan som engelska «train».",
    "example": "El tren sale a las diez. (Tåget går klockan tio.)",
    "rule": "Maskulint → «el tren» (plural: los trenes)."
  },
  {
    "id": "n18",
    "type": "vocab",
    "pos": "noun",
    "gender": "f",
    "level": "A1",
    "emoji": "🚲",
    "front": "cykeln",
    "answer": "la bicicleta",
    "accept": [
      "bicicleta",
      "la bici",
      "bici"
    ],
    "stress": "la bi-ci-CLE-ta",
    "hint": "Kallas ofta kort «la bici».",
    "example": "Voy al centro en bicicleta. (Jag cyklar in till centrum.)",
    "rule": "I vardagstal säger man ofta förkortningen «la bici»."
  },
  {
    "id": "n19",
    "type": "vocab",
    "pos": "noun",
    "gender": "f",
    "level": "A1",
    "emoji": "🍎",
    "front": "äpplet",
    "answer": "la manzana",
    "accept": [
      "manzana"
    ],
    "stress": "la man-ZA-na",
    "hint": "Betyder även «kvarter» i städer.",
    "example": "Como una manzana cada día. (Jag äter ett äpple varje dag.)",
    "rule": "I Spanien uttalas «z» här som ett läspande läte (/θ/)."
  },
  {
    "id": "n20",
    "type": "vocab",
    "pos": "noun",
    "gender": "m",
    "level": "A1",
    "emoji": "🧀",
    "front": "osten",
    "answer": "el queso",
    "accept": [
      "queso"
    ],
    "stress": "el QUE-so",
    "hint": "Stavningen «qu» före e låter som k.",
    "example": "¿Quieres un poco de queso? (Vill du ha lite ost?)",
    "rule": "Före e/i stavas k-ljudet «qu» på spanska."
  },
  {
    "id": "n21",
    "type": "vocab",
    "pos": "noun",
    "gender": "m",
    "level": "A1",
    "emoji": "🍷",
    "front": "vinet",
    "answer": "el vino",
    "accept": [
      "vino"
    ],
    "stress": "el VI-no",
    "hint": "Maskulint ord på -o.",
    "example": "Una copa de vino tinto, por favor. (Ett glas rödvin, tack.)",
    "rule": "«vino tinto» = rödvin, «vino blanco» = vitt vin."
  },
  {
    "id": "n22",
    "type": "vocab",
    "pos": "noun",
    "gender": "f",
    "level": "A1",
    "emoji": "🍺",
    "front": "ölen",
    "answer": "la cerveza",
    "accept": [
      "cerveza"
    ],
    "stress": "la cer-VE-za",
    "hint": "En liten fatöl i Spanien kallas ofta «una caña».",
    "example": "Dos cervezas frías, por favor. (Två kalla öl, tack.)",
    "rule": "«una caña» är klassikern i Spanien för ett litet glas fatöl."
  },
  {
    "id": "n23",
    "type": "vocab",
    "pos": "noun",
    "gender": "m",
    "level": "A1",
    "emoji": "⌚",
    "front": "klockan (armbandsur)",
    "answer": "el reloj",
    "accept": [
      "reloj"
    ],
    "stress": "el re-LOJ",
    "hint": "Slutar på -j (många uttalar -j svagt).",
    "example": "He olvidado el reloj en casa. (Jag har glömt klockan hemma.)",
    "rule": "Obs: «el reloj» = själva uret; «la hora» = vad klockan är."
  },
  {
    "id": "n24",
    "type": "vocab",
    "pos": "noun",
    "gender": "f",
    "level": "A1",
    "emoji": "🏖️",
    "front": "stranden",
    "answer": "la playa",
    "accept": [
      "playa"
    ],
    "stress": "la PLA-ya",
    "hint": "Feminint substantiv.",
    "example": "En Alicante la playa está muy cerca. (I Alicante ligger stranden väldigt nära.)",
    "rule": "Regelbundet feminint ord → «la playa»."
  },
  {
    "id": "n25",
    "type": "vocab",
    "pos": "noun",
    "gender": "m",
    "level": "A1",
    "emoji": "💶",
    "front": "pengarna",
    "answer": "el dinero",
    "accept": [
      "dinero"
    ],
    "stress": "el di-NE-ro",
    "hint": "Singular på spanska (ej plural som «pengar»).",
    "example": "No llevo dinero en efectivo. (Jag har inga kontanter med mig.)",
    "rule": "«el dinero» används i singular på spanska."
  },
  {
    "id": "n26",
    "type": "vocab",
    "pos": "noun",
    "gender": "f",
    "level": "A1",
    "emoji": "🌧️",
    "front": "regnet",
    "answer": "la lluvia",
    "accept": [
      "lluvia"
    ],
    "stress": "la LLU-via",
    "hint": "Dubbelt l i början.",
    "example": "No me gusta la lluvia en verano. (Jag gillar inte regn på sommaren.)",
    "rule": "Hör ihop med verbet «llover» (att regna)."
  },
  {
    "id": "n27",
    "type": "vocab",
    "pos": "noun",
    "gender": "m",
    "level": "A2",
    "emoji": "💻",
    "front": "datorn",
    "answer": "el ordenador",
    "accept": [
      "ordenador"
    ],
    "stress": "el or-de-na-DOR",
    "hint": "Europeisk spanska (es-ES).",
    "example": "Tengo que reiniciar el ordenador. (Jag måste starta om datorn.)",
    "rule": "I Spanien heter dator «el ordenador» (i Latinamerika «la computadora»)."
  },
  {
    "id": "n28",
    "type": "vocab",
    "pos": "noun",
    "gender": "f",
    "level": "A2",
    "emoji": "🔑",
    "front": "nyckeln",
    "answer": "la llave",
    "accept": [
      "llave"
    ],
    "stress": "la LLA-ve",
    "hint": "Dubbelt l i början.",
    "example": "¿Dónde has dejado la llave? (Var har du lagt nyckeln?)",
    "rule": "Både «la llave» (nyckel) och «la calle» (gata) är feminina."
  },
  {
    "id": "n29",
    "type": "vocab",
    "pos": "noun",
    "gender": "m",
    "genderTrap": true,
    "level": "A2",
    "emoji": "🗺️",
    "front": "kartan",
    "answer": "el mapa",
    "accept": [
      "mapa"
    ],
    "stress": "el MA-pa",
    "hint": "Genusfälla: slutar på -a men är maskulint.",
    "example": "Necesitamos el mapa del centro. (Vi behöver kartan över centrum.)",
    "rule": "Liksom «el día» och «el problema» är «el mapa» maskulint trots -a."
  },
  {
    "id": "n30",
    "type": "vocab",
    "pos": "noun",
    "gender": "f",
    "genderTrap": true,
    "level": "A2",
    "emoji": "📷",
    "front": "fotot / bilden",
    "answer": "la foto",
    "accept": [
      "foto",
      "la fotografía"
    ],
    "stress": "la FO-to",
    "hint": "Genusfälla: förkortning av «la fotografía».",
    "example": "¿Me haces una foto? (Kan du ta ett kort på mig?)",
    "rule": "Förkortade feminina ord på -o behåller sitt feminina genus: «la foto», «la moto»."
  },
  {
    "id": "n31",
    "type": "vocab",
    "pos": "noun",
    "gender": "f",
    "genderTrap": true,
    "level": "A2",
    "emoji": "🏍️",
    "front": "motorcykeln",
    "answer": "la moto",
    "accept": [
      "moto",
      "la motocicleta"
    ],
    "stress": "la MO-to",
    "hint": "Genusfälla: förkortning av «la motocicleta».",
    "example": "Va al trabajo en moto. (Han åker motorcykel till jobbet.)",
    "rule": "Precis som «la foto» är «la moto» feminint trots ändelsen -o."
  },
  {
    "id": "n32",
    "type": "vocab",
    "pos": "noun",
    "gender": "m",
    "level": "A2",
    "emoji": "🌊",
    "front": "havet",
    "answer": "el mar",
    "accept": [
      "mar"
    ],
    "stress": "el MAR",
    "hint": "Kort ord, oftast maskulint.",
    "example": "El mar está tranquilo hoy. (Havet är lugnt idag.)",
    "rule": "I vardagsspråk nästan alltid maskulint («el mar»); feminint förekommer ibland poetiskt."
  },
  {
    "id": "n33",
    "type": "vocab",
    "pos": "noun",
    "gender": "f",
    "level": "A2",
    "emoji": "🏪",
    "front": "affären / butiken",
    "answer": "la tienda",
    "accept": [
      "tienda"
    ],
    "stress": "la TIEN-da",
    "hint": "Diftongen ie.",
    "example": "La tienda cierra a las nueve. (Affären stänger klockan nio.)",
    "rule": "Vanligt ord för butik (i Spanien ofta även «el supermercado»)."
  },
  {
    "id": "n34",
    "type": "vocab",
    "pos": "noun",
    "gender": "m",
    "level": "A2",
    "emoji": "✈️",
    "front": "flygplanet",
    "answer": "el avión",
    "accept": [
      "avión"
    ],
    "stress": "el a-VIÓN",
    "hint": "Accent på o.",
    "example": "El avión aterriza en Alicante. (Flygplanet landar i Alicante.)",
    "rule": "Maskulint ord på -ión (till skillnad från -ción som oftast är feminint)."
  },
  {
    "id": "n35",
    "type": "vocab",
    "pos": "noun",
    "gender": "m",
    "level": "A2",
    "emoji": "🎁",
    "front": "presenten",
    "answer": "el regalo",
    "accept": [
      "regalo"
    ],
    "stress": "el re-GA-lo",
    "hint": "Från verbet «regalar» (ge bort).",
    "example": "Este regalo es para ti. (Den här presenten är till dig.)",
    "rule": "Regelbundet maskulint ord → «el regalo»."
  },
  {
    "id": "n36",
    "type": "vocab",
    "pos": "noun",
    "gender": "f",
    "level": "A2",
    "emoji": "✉️",
    "front": "brevet",
    "answer": "la carta",
    "accept": [
      "carta"
    ],
    "stress": "la CAR-ta",
    "hint": "Betyder även «menyn» på restaurang!",
    "example": "¿Nos trae la carta, por favor? (Kan vi få menyn, tack?)",
    "rule": "Dubbelbetydelse: «la carta» = brev eller restaurangmeny."
  },
  {
    "id": "n37",
    "type": "vocab",
    "pos": "noun",
    "gender": "f",
    "level": "A2",
    "emoji": "⛰️",
    "front": "berget",
    "answer": "la montaña",
    "accept": [
      "montaña"
    ],
    "stress": "la mon-TA-ña",
    "hint": "Innehåller ñ!",
    "example": "Nos gusta caminar por la montaña. (Vi tycker om att vandra i bergen.)",
    "rule": "Kom ihåg «ñ» (uttalas ungefär som ny/nj)."
  },
  {
    "id": "n38",
    "type": "vocab",
    "pos": "noun",
    "gender": "m",
    "level": "A2",
    "emoji": "⛵",
    "front": "båten",
    "answer": "el barco",
    "accept": [
      "barco"
    ],
    "stress": "el BAR-co",
    "hint": "Maskulint ord på -o.",
    "example": "El barco sale del puerto. (Båten avgår från hamnen.)",
    "rule": "«el barco» används om både mindre och större båtar/fartyg."
  },
  {
    "id": "n39",
    "type": "vocab",
    "pos": "noun",
    "gender": "f",
    "level": "A2",
    "emoji": "🎒",
    "front": "ryggsäcken",
    "answer": "la mochila",
    "accept": [
      "mochila"
    ],
    "stress": "la mo-CHI-la",
    "hint": "Ljudet ch i mitten.",
    "example": "Guardo el libro en la mochila. (Jag lägger boken i ryggsäcken.)",
    "rule": "Feminint vardagsord → «la mochila»."
  },
  {
    "id": "n40",
    "type": "vocab",
    "pos": "noun",
    "gender": "f",
    "level": "A2",
    "emoji": "🎫",
    "front": "biljetten (inträde)",
    "answer": "la entrada",
    "accept": [
      "entrada"
    ],
    "stress": "la en-TRA-da",
    "hint": "För konsert/museum (tåg-/flygbiljett heter oftast «el billete»).",
    "example": "Ya tenemos las entradas para el museo. (Vi har redan biljetterna till museet.)",
    "rule": "«la entrada» = inträdesbiljett / entré; «el billete» = färdbiljett (es-ES)."
  },
  {
    "id": "n41",
    "type": "vocab",
    "pos": "noun",
    "gender": "m",
    "level": "B1",
    "emoji": "📰",
    "front": "dagstidningen",
    "answer": "el periódico",
    "accept": [
      "periódico",
      "el diario"
    ],
    "stress": "el pe-RIÓ-di-co",
    "hint": "Accent på o.",
    "example": "Leo el periódico cada mañana. (Jag läser tidningen varje morgon.)",
    "rule": "Maskulint ord som är betonat på tredje stavelsen från slutet (måste ha accent)."
  },
  {
    "id": "n42",
    "type": "vocab",
    "pos": "noun",
    "gender": "m",
    "level": "B1",
    "emoji": "🌉",
    "front": "bron",
    "answer": "el puente",
    "accept": [
      "puente"
    ],
    "stress": "el PUEN-te",
    "hint": "Ord på -e: maskulint här!",
    "example": "Cruzamos el puente a pie. (Vi går över bron till fots.)",
    "rule": "«el puente» betyder även «långhelg» (klämdag) i Spanien!"
  },
  {
    "id": "v01",
    "type": "vocab",
    "pos": "noun",
    "gender": "m",
    "genderTrap": true,
    "level": "A1",
    "front": "problemet",
    "answer": "el problema",
    "accept": [
      "problema"
    ],
    "stress": "el pro-BLE-ma",
    "hint": "Grekiskt lånord på -ma.",
    "example": "No pasa nada, no hay ningún problema. (Ingen fara, det är inga problem.)",
    "rule": "Ord på -ma av grekiskt ursprung (el problema, el tema, el sistema) är maskulina."
  },
  {
    "id": "v02",
    "type": "vocab",
    "pos": "verb",
    "level": "A1",
    "front": "att prata / tala",
    "answer": "hablar",
    "accept": [],
    "stress": "ha-BLAR",
    "hint": "Regelbundet -ar-verb (stumt h).",
    "example": "Hablo un poco de español. (Jag pratar lite spanska.)",
    "rule": "H uttalas aldrig på spanska."
  },
  {
    "id": "v03",
    "type": "vocab",
    "pos": "verb",
    "level": "A1",
    "front": "att äta",
    "answer": "comer",
    "accept": [],
    "stress": "co-MER",
    "hint": "Regelbundet -er-verb.",
    "example": "En España se come más tarde. (I Spanien äter man senare.)",
    "rule": "I Spanien betyder «comer» ofta både «äta» och specifikt «äta lunch»."
  },
  {
    "id": "v04",
    "type": "vocab",
    "pos": "verb",
    "level": "A1",
    "front": "att dricka",
    "answer": "beber",
    "accept": [
      "tomar"
    ],
    "stress": "be-BER",
    "hint": "Regelbundet -er-verb.",
    "example": "Es importante beber mucha agua. (Det är viktigt att dricka mycket vatten.)",
    "rule": "I kafé-/bar-sammanhang används ofta «tomar» (ta/dricka)."
  },
  {
    "id": "v05",
    "type": "vocab",
    "pos": "verb",
    "level": "A1",
    "front": "att bo / leva",
    "answer": "vivir",
    "accept": [],
    "stress": "vi-VIR",
    "hint": "Regelbundet -ir-verb.",
    "example": "Mis amigos viven en Valencia. (Mina vänner bor i Valencia.)",
    "rule": "b och v låter nästan likadant på spanska."
  },
  {
    "id": "v06",
    "type": "vocab",
    "pos": "verb",
    "level": "A1",
    "front": "att sova",
    "answer": "dormir",
    "accept": [],
    "stress": "dor-MIR",
    "hint": "O-till-ue-verb i presens (duermo).",
    "example": "Necesito dormir ocho horas. (Jag behöver sova åtta timmar.)",
    "rule": "Diftongeras i presens: yo duermo, tú duermes, nosotros dormimos."
  },
  {
    "id": "v07",
    "type": "vocab",
    "pos": "adj",
    "level": "A1",
    "front": "stor",
    "answer": "grande",
    "accept": [
      "gran"
    ],
    "stress": "GRAN-de",
    "hint": "Samma form för maskulinum och femininum.",
    "example": "Tienen una casa muy grande. (De har ett väldigt stort hus.)",
    "rule": "Framför substantiv i singular förkortas det till «gran» (un gran día)."
  },
  {
    "id": "v08",
    "type": "vocab",
    "pos": "adj",
    "level": "A1",
    "front": "liten",
    "answer": "pequeño",
    "accept": [
      "pequeña"
    ],
    "stress": "pe-QUE-ño",
    "hint": "Innehåller ñ!",
    "example": "Un pueblo pequeño y tranquilo. (En liten och lugn by.)",
    "rule": "Böjs efter genus och numerus: pequeño / pequeña / pequeños / pequeñas."
  },
  {
    "id": "v09",
    "type": "vocab",
    "pos": "adj",
    "level": "A1",
    "front": "bra / god",
    "answer": "bueno",
    "accept": [
      "buena",
      "buen"
    ],
    "stress": "BUE-no",
    "hint": "Diftongen ue.",
    "example": "Hace muy buen tiempo hoy. (Det är väldigt fint väder idag.)",
    "rule": "Framför maskulint substantiv i singular förkortas det till «buen»."
  },
  {
    "id": "v10",
    "type": "vocab",
    "pos": "noun",
    "gender": "f",
    "level": "A2",
    "front": "notan / räkningen",
    "answer": "la cuenta",
    "accept": [
      "cuenta"
    ],
    "stress": "la CUEN-ta",
    "hint": "Fras: «¿La cuenta, por favor?»",
    "example": "Perdone, ¿nos trae la cuenta? (Ursäkta, kan vi få notan?)",
    "rule": "«la cuenta» betyder både nota på restaurang och bankkonto."
  },
  {
    "id": "v11",
    "type": "vocab",
    "pos": "noun",
    "gender": "m",
    "genderTrap": true,
    "level": "A2",
    "front": "ämnet / temat",
    "answer": "el tema",
    "accept": [
      "tema"
    ],
    "stress": "el TE-ma",
    "hint": "Genusfälla: grekiskt lånord på -ma.",
    "example": "Es un tema muy interesante. (Det är ett väldigt intressant ämne.)",
    "rule": "Liksom «el problema» är «el tema» maskulint trots ändelsen -a."
  },
  {
    "id": "v12",
    "type": "vocab",
    "pos": "adv",
    "level": "A2",
    "front": "fortfarande / ännu",
    "answer": "todavía",
    "accept": [
      "aún"
    ],
    "stress": "to-da-VÍ-a",
    "hint": "Accent på i.",
    "example": "Todavía no he llegado a casa. (Jag har inte kommit hem ännu.)",
    "rule": "Motsatsen är «ya» (redan)."
  },
  {
    "id": "v13",
    "type": "vocab",
    "pos": "adv",
    "level": "A2",
    "front": "redan",
    "answer": "ya",
    "accept": [],
    "stress": "YA",
    "hint": "Kort ord på två bokstäver.",
    "example": "Ya hemos comido. (Vi har redan ätit.)",
    "rule": "«ya» kan även betyda «nu» eller «jaha, jag förstår»."
  },
  {
    "id": "v14",
    "type": "vocab",
    "pos": "adv",
    "level": "A2",
    "front": "alltid",
    "answer": "siempre",
    "accept": [],
    "stress": "SIEM-pre",
    "hint": "Diftongen ie.",
    "example": "Siempre tomo café por la mañana. (Jag dricker alltid kaffe på morgonen.)",
    "rule": "Motsatsen är «nunca» (aldrig)."
  },
  {
    "id": "v15",
    "type": "vocab",
    "pos": "adv",
    "level": "A2",
    "front": "aldrig",
    "answer": "nunca",
    "accept": [
      "jamás"
    ],
    "stress": "NUN-ca",
    "hint": "Ofta ihop med «no».",
    "example": "No como nunca carne. (Jag äter aldrig kött.)",
    "rule": "Efter verbet krävs dubbel negation: «No… nunca»."
  },
  {
    "id": "v16",
    "type": "vocab",
    "pos": "expr",
    "level": "A2",
    "front": "emellertid / dock",
    "answer": "sin embargo",
    "accept": [],
    "stress": "sin em-BAR-go",
    "hint": "Tvåordigt bindeord.",
    "example": "Llovió ayer; sin embargo, hoy hace sol. (Det regnade igår; idag skiner dock solen.)",
    "rule": "Skapar tydlig kontrast mellan två satser."
  },
  {
    "id": "v17",
    "type": "vocab",
    "pos": "adv",
    "level": "A2",
    "front": "tidigt",
    "answer": "temprano",
    "accept": [
      "pronto"
    ],
    "stress": "tem-PRA-no",
    "hint": "Motsatsen till «tarde».",
    "example": "Mañana me levanto temprano. (Imorgon går jag upp tidigt.)",
    "rule": "«temprano» = tidigt (på dygnet); «pronto» = snart / tidigt."
  },
  {
    "id": "v18",
    "type": "vocab",
    "pos": "adv",
    "level": "A2",
    "front": "sent (eftermiddag)",
    "answer": "tarde",
    "accept": [],
    "stress": "TAR-de",
    "hint": "Även substantiv: «la tarde».",
    "example": "Hoy hemos llegado un poco tarde. (Idag kom vi lite sent.)",
    "rule": "«por la tarde» = på eftermiddagen / tidig kväll."
  },
  {
    "id": "v19",
    "type": "vocab",
    "pos": "adj",
    "level": "A2",
    "front": "trött",
    "answer": "cansado",
    "accept": [
      "cansada"
    ],
    "stress": "can-SA-do",
    "hint": "Används med «estar».",
    "example": "Estoy muy cansado hoy. (Jag är väldigt trött idag.)",
    "rule": "Tillfälligt tillstånd → «estar cansado/cansada»."
  },
  {
    "id": "v20",
    "type": "vocab",
    "pos": "verb",
    "level": "A2",
    "front": "att komma fram / anlända",
    "answer": "llegar",
    "accept": [],
    "stress": "lle-GAR",
    "hint": "Dubbelt l i början.",
    "example": "¿A qué hora llegas? (Vilken tid kommer du fram?)",
    "rule": "Vanligt med «a»: «llegar a casa», «llegar a Alicante»."
  },
  {
    "id": "v21",
    "type": "vocab",
    "pos": "verb",
    "level": "A2",
    "front": "att leta efter / söka",
    "answer": "buscar",
    "accept": [],
    "stress": "bus-CAR",
    "hint": "Utan preposition efter!",
    "example": "Busco la estación de tren. (Jag letar efter tågstationen.)",
    "rule": "Säg inte «buscar por» – objektet kommer direkt efter verbet."
  },
  {
    "id": "v22",
    "type": "vocab",
    "pos": "verb",
    "level": "A2",
    "front": "att hitta",
    "answer": "encontrar",
    "accept": [],
    "stress": "en-con-TRAR",
    "hint": "O-till-ue-verb (encuentro).",
    "example": "No encuentro mis llaves. (Jag hittar inte mina nycklar.)",
    "rule": "Betyder även «träffa» i vissa sammanhang."
  },
  {
    "id": "v23",
    "type": "vocab",
    "pos": "verb",
    "level": "B1",
    "front": "att ta vara på / utnyttja",
    "answer": "aprovechar",
    "accept": [],
    "stress": "a-pro-ve-CHAR",
    "hint": "Ett -ar-verb.",
    "example": "Vamos a aprovechar el buen tiempo. (Vi ska ta vara på det fina vädret.)",
    "rule": "«¡Que aproveche!» = Smaklig måltid!"
  },
  {
    "id": "v24",
    "type": "vocab",
    "pos": "adv",
    "level": "B1",
    "front": "dessutom",
    "answer": "además",
    "accept": [],
    "stress": "a-de-MÁS",
    "hint": "Accent på sista vokalen.",
    "example": "Es barato y además está muy rico. (Det är billigt och dessutom väldigt gott.)",
    "rule": "Binder ihop två förstärkande argument."
  },
  {
    "id": "v25",
    "type": "vocab",
    "pos": "expr",
    "level": "B1",
    "front": "till slut / äntligen",
    "answer": "por fin",
    "accept": [
      "finalmente"
    ],
    "stress": "por FIN",
    "hint": "Två korta ord.",
    "example": "¡Por fin es viernes! (Äntligen är det fredag!)",
    "rule": "Uttrycker lättnad i vardagsspråk."
  },
  {
    "id": "v26",
    "type": "vocab",
    "pos": "adv",
    "level": "B1",
    "front": "medan / under tiden",
    "answer": "mientras",
    "accept": [],
    "stress": "MIEN-tras",
    "hint": "Diftongen ie.",
    "example": "Leo mientras tomo el café. (Jag läser medan jag dricker kaffe.)",
    "rule": "Kan också stå som «mientras tanto» = under tiden."
  },
  {
    "id": "v27",
    "type": "vocab",
    "pos": "adv",
    "level": "B1",
    "front": "fastän / även om",
    "answer": "aunque",
    "accept": [],
    "stress": "AUN-que",
    "hint": "Börjar på au-.",
    "example": "Salimos aunque hace frío. (Vi går ut även om det är kallt.)",
    "rule": "Styrs av indikativ för fakta, konjunktiv för osäkert antagande."
  },
  {
    "id": "v28",
    "type": "vocab",
    "pos": "verb",
    "level": "B1",
    "front": "att lyckas med / uppnå",
    "answer": "conseguir",
    "accept": [
      "lograr"
    ],
    "stress": "con-se-GUIR",
    "hint": "Slutar på -guir.",
    "example": "He conseguido reservar una mesa. (Jag lyckades boka ett bord.)",
    "rule": "Mycket vanligt i vardagsspanska (yo consigo)."
  },
  {
    "id": "v29",
    "type": "vocab",
    "pos": "noun",
    "gender": "m",
    "genderTrap": true,
    "level": "B1",
    "front": "systemet",
    "answer": "el sistema",
    "accept": [
      "sistema"
    ],
    "stress": "el sis-TE-ma",
    "hint": "Genusfälla: grekiskt lånord på -ma.",
    "example": "El sistema funciona bien. (Systemet fungerar bra.)",
    "rule": "Maskulint trots att det slutar på -a."
  },
  {
    "id": "v30",
    "type": "vocab",
    "pos": "noun",
    "gender": "m",
    "level": "B1",
    "front": "landskapet",
    "answer": "el paisaje",
    "accept": [
      "paisaje"
    ],
    "stress": "el pai-SA-je",
    "hint": "Ord på -aje är maskulina.",
    "example": "El paisaje es precioso. (Landskapet är jättevackert.)",
    "rule": "Alla substantiv som slutar på -aje (el viaje, el paisaje) är maskulina."
  },
  {
    "id": "vb01",
    "type": "verb",
    "pos": "verb",
    "level": "A1",
    "infinitive": "hablar",
    "pronoun": "yo",
    "tense": "presens",
    "front": "yo + hablar (presens)",
    "answer": "hablo",
    "accept": [
      "yo hablo"
    ],
    "svMeaning": "jag pratar",
    "stress": "HA-blo",
    "hint": "Regelbundet -ar-verb i presens.",
    "example": "Yo hablo un poco de español. (Jag pratar lite spanska.)",
    "rule": "-ar-verb i presens (yo): byt -ar mot -o."
  },
  {
    "id": "vb02",
    "type": "verb",
    "pos": "verb",
    "level": "A1",
    "infinitive": "hablar",
    "pronoun": "nosotros",
    "tense": "presens",
    "front": "nosotros + hablar (presens)",
    "answer": "hablamos",
    "accept": [
      "nosotros hablamos"
    ],
    "svMeaning": "vi pratar",
    "stress": "ha-BLA-mos",
    "hint": "«Vi pratar».",
    "example": "Hablamos mañana por teléfono. (Vi pratar i telefon imorgon.)",
    "rule": "-ar-verb i presens (nosotros): byt -ar mot -amos."
  },
  {
    "id": "vb03",
    "type": "verb",
    "pos": "verb",
    "level": "A1",
    "infinitive": "comer",
    "pronoun": "tú",
    "tense": "presens",
    "front": "tú + comer (presens)",
    "answer": "comes",
    "accept": [
      "tú comes"
    ],
    "svMeaning": "du äter",
    "stress": "CO-mes",
    "hint": "Regelbundet -er-verb i presens.",
    "example": "¿A qué hora comes? (Vilken tid äter du?)",
    "rule": "-er-verb i presens (tú): byt -er mot -es."
  },
  {
    "id": "vb04",
    "type": "verb",
    "pos": "verb",
    "level": "A1",
    "infinitive": "comer",
    "pronoun": "él / ella",
    "tense": "presens",
    "front": "él / ella + comer (presens)",
    "answer": "come",
    "accept": [
      "él come",
      "ella come"
    ],
    "svMeaning": "han / hon äter",
    "stress": "CO-me",
    "hint": "Regelbundet -er-verb i tredje person.",
    "example": "Ella come en casa los lunes. (Hon äter hemma på måndagar.)",
    "rule": "-er-verb i presens (él/ella/usted): byt -er mot -e."
  },
  {
    "id": "vb05",
    "type": "verb",
    "pos": "verb",
    "level": "A1",
    "infinitive": "vivir",
    "pronoun": "ellos",
    "tense": "presens",
    "front": "ellos + vivir (presens)",
    "answer": "viven",
    "accept": [
      "ellos viven"
    ],
    "svMeaning": "de bor / lever",
    "stress": "VI-ven",
    "hint": "Regelbundet -ir-verb i presens.",
    "example": "Ellos viven cerca de la playa. (De bor nära stranden.)",
    "rule": "-ir-verb i presens (ellos/ellas): byt -ir mot -en."
  },
  {
    "id": "vb06",
    "type": "verb",
    "pos": "verb",
    "level": "A1",
    "infinitive": "ir",
    "pronoun": "yo",
    "tense": "presens",
    "front": "yo + ir (presens)",
    "answer": "voy",
    "accept": [
      "yo voy"
    ],
    "svMeaning": "jag går / åker",
    "stress": "VOY",
    "hint": "Oregelbundet verb.",
    "example": "Ahora voy al supermercado. (Nu går jag till matbutiken.)",
    "rule": "Oregelbundet «ir»: voy, vas, va, vamos, vais, van."
  },
  {
    "id": "vb07",
    "type": "verb",
    "pos": "verb",
    "level": "A1",
    "infinitive": "ir",
    "pronoun": "nosotros",
    "tense": "presens",
    "front": "nosotros + ir (presens)",
    "answer": "vamos",
    "accept": [
      "nosotros vamos"
    ],
    "svMeaning": "vi går / åker (även nära framtid)",
    "stress": "VA-mos",
    "hint": "Används i «ir + a + infinitiv».",
    "example": "Vamos a viajar a Alicante. (Vi ska resa till Alicante.)",
    "rule": "Nära framtid: «vamos a» + infinitiv."
  },
  {
    "id": "vb08",
    "type": "verb",
    "pos": "verb",
    "level": "A1",
    "infinitive": "tener",
    "pronoun": "yo",
    "tense": "presens",
    "front": "yo + tener (presens)",
    "answer": "tengo",
    "accept": [
      "yo tengo"
    ],
    "svMeaning": "jag har",
    "stress": "TEN-go",
    "hint": "Ett -go-verb i jag-form.",
    "example": "Tengo una pregunta. (Jag har en fråga.)",
    "rule": "Presens av «tener»: tengo, tienes, tiene, tenemos, tenéis, tienen."
  },
  {
    "id": "vb09",
    "type": "verb",
    "pos": "verb",
    "level": "A1",
    "infinitive": "ser",
    "pronoun": "yo",
    "tense": "presens",
    "front": "yo + ser (presens)",
    "answer": "soy",
    "accept": [
      "yo soy"
    ],
    "svMeaning": "jag är (identitet)",
    "stress": "SOY",
    "hint": "Slutar på -y.",
    "example": "Soy de Suecia. (Jag kommer från Sverige.)",
    "rule": "Presens av «ser»: soy, eres, es, somos, sois, son."
  },
  {
    "id": "vb10",
    "type": "verb",
    "pos": "verb",
    "level": "A1",
    "infinitive": "estar",
    "pronoun": "yo",
    "tense": "presens",
    "front": "yo + estar (presens)",
    "answer": "estoy",
    "accept": [
      "yo estoy"
    ],
    "svMeaning": "jag är (läge / tillstånd)",
    "stress": "es-TOY",
    "hint": "Slutar på -oy.",
    "example": "Estoy muy bien, gracias. (Jag mår jättebra, tack.)",
    "rule": "Presens av «estar»: estoy, estás, está, estamos, estáis, están."
  },
  {
    "id": "vb11",
    "type": "verb",
    "pos": "verb",
    "level": "A2",
    "infinitive": "hablar",
    "pronoun": "vosotros",
    "tense": "presens (es-ES)",
    "front": "vosotros + hablar (presens)",
    "answer": "habláis",
    "accept": [
      "vosotros habláis"
    ],
    "svMeaning": "ni pratar",
    "stress": "ha-BLÁIS",
    "hint": "«Ni»-formen som används i Spanien.",
    "example": "¿Habláis inglés o español? (Pratar ni engelska eller spanska?)",
    "rule": "I europeisk spanska (es-ES) används «vosotros»: -áis / -éis / -ís."
  },
  {
    "id": "vb12",
    "type": "verb",
    "pos": "verb",
    "level": "A2",
    "infinitive": "hacer",
    "pronoun": "yo",
    "tense": "presens",
    "front": "yo + hacer (presens)",
    "answer": "hago",
    "accept": [
      "yo hago"
    ],
    "svMeaning": "jag gör",
    "stress": "HA-go",
    "hint": "Ett -go-verb i yo-form.",
    "example": "¿Qué hago ahora? (Vad gör jag nu?)",
    "rule": "Oregelbundet i yo-form: «hago» (tú haces, él hace)."
  },
  {
    "id": "vb13",
    "type": "verb",
    "pos": "verb",
    "level": "A2",
    "infinitive": "ver",
    "pronoun": "yo",
    "tense": "preteritum",
    "front": "yo + ver (preteritum)",
    "answer": "vi",
    "accept": [
      "yo vi"
    ],
    "svMeaning": "jag såg",
    "stress": "VI",
    "hint": "Enstavig form utan accenttecken.",
    "example": "Ayer vi una película buenísima. (Igår såg jag en jättebra film.)",
    "rule": "Preteritum av «ver»: vi, viste, vio, vimos, visteis, vieron (inga accenter på vi/vio)."
  },
  {
    "id": "vb14",
    "type": "verb",
    "pos": "verb",
    "level": "A2",
    "infinitive": "comer",
    "pronoun": "yo",
    "tense": "preteritum",
    "front": "yo + comer (preteritum)",
    "answer": "comí",
    "accept": [
      "yo comí"
    ],
    "svMeaning": "jag åt",
    "stress": "co-MÍ",
    "hint": "Accent på sista bokstaven!",
    "example": "Ayer comí paella en la playa. (Igår åt jag paella på stranden.)",
    "rule": "-er/-ir-verb i preteritum (yo): -í."
  },
  {
    "id": "vb15",
    "type": "verb",
    "pos": "verb",
    "level": "A2",
    "infinitive": "ir",
    "pronoun": "yo",
    "tense": "imperfekt",
    "front": "yo + ir (imperfekt)",
    "answer": "iba",
    "accept": [
      "yo iba"
    ],
    "svMeaning": "jag brukade gå / åka",
    "stress": "I-ba",
    "hint": "Återkommande vana i dåtid.",
    "example": "Cuando era niño, iba en bicicleta. (När jag var barn cyklade jag alltid.)",
    "rule": "Imperfekt av «ir» är oregelbundet: iba, ibas, iba, íbamos, ibais, iban."
  },
  {
    "id": "vb16",
    "type": "verb",
    "pos": "verb",
    "level": "B1",
    "infinitive": "tener",
    "pronoun": "tú",
    "tense": "konjunktiv",
    "front": "tú + tener (konjunktiv)",
    "answer": "tengas",
    "accept": [
      "que tengas",
      "tú tengas"
    ],
    "svMeaning": "att du har / får (önskan)",
    "stress": "TEN-gas",
    "hint": "Utgår från yo-formen «tengo».",
    "example": "Espero que tengas un buen viaje. (Jag hoppas att du får en bra resa.)",
    "rule": "Efter «espero que…» används konjunktiv: tengo → tengas."
  },
  {
    "id": "vb17",
    "type": "verb",
    "pos": "verb",
    "level": "B1",
    "infinitive": "hablar",
    "pronoun": "tú",
    "tense": "konjunktiv",
    "front": "tú + hablar (konjunktiv)",
    "answer": "hables",
    "accept": [
      "que hables",
      "tú hables"
    ],
    "svMeaning": "att du pratar (önskan / råd)",
    "stress": "HA-bles",
    "hint": "-ar-verb byter till -e- i konjunktiv.",
    "example": "No creo que hables en serio. (Jag tror inte att du menar allvar.)",
    "rule": "Konjunktiv för regelbundna -ar-verb: byt ändelsen mot -e, -es, -e, -emos, -éis, -en."
  },
  {
    "id": "vb18",
    "type": "verb",
    "pos": "verb",
    "level": "B1",
    "infinitive": "ir",
    "pronoun": "nosotros",
    "tense": "preteritum",
    "front": "nosotros + ir (preteritum)",
    "answer": "fuimos",
    "accept": [
      "nosotros fuimos"
    ],
    "svMeaning": "vi gick / åkte (avslutad händelse)",
    "stress": "FUI-mos",
    "hint": "Samma form som «ser» i preteritum!",
    "example": "El verano pasado fuimos a Alicante. (Förra sommaren åkte vi till Alicante.)",
    "rule": "«ir» och «ser» har identisk preteritum: fui, fuiste, fue, fuimos, fuisteis, fueron."
  },
  {
    "id": "vb19",
    "type": "verb",
    "pos": "verb",
    "level": "B1",
    "infinitive": "ser",
    "pronoun": "él / ella",
    "tense": "imperfekt",
    "front": "él / ella + ser (imperfekt)",
    "answer": "era",
    "accept": [
      "él era",
      "ella era"
    ],
    "svMeaning": "han / hon var (bakgrund / beskrivning)",
    "stress": "E-ra",
    "hint": "Oregelbundet i imperfekt.",
    "example": "Cuando era niño, vivía cerca del mar. (När han var barn bodde han nära havet.)",
    "rule": "Imperfekt av «ser»: era, eras, era, éramos, erais, eran."
  },
  {
    "id": "p01",
    "type": "pair",
    "pos": "pair",
    "level": "A1",
    "pairLabel": "ser / estar",
    "choices": [
      "es",
      "está"
    ],
    "front": "Madrid ______ en España.",
    "answer": "está",
    "fullAnswer": "Madrid está en España.",
    "translation": "Madrid ligger i Spanien.",
    "stress": "es-TÁ",
    "hint": "Geografisk placering.",
    "example": "Alicante está en la costa mediterránea. (Alicante ligger vid Medelhavskusten.)",
    "rule": "All geografisk placering – även permanent – tar «estar»."
  },
  {
    "id": "p02",
    "type": "pair",
    "pos": "pair",
    "level": "A1",
    "pairLabel": "ser / estar",
    "choices": [
      "es",
      "está"
    ],
    "front": "Ella ______ médica.",
    "answer": "es",
    "fullAnswer": "Ella es médica.",
    "translation": "Hon är läkare.",
    "stress": "ES",
    "hint": "Yrke / identitet.",
    "example": "Mi hermano es profesor. (Min bror är lärare.)",
    "rule": "Yrken, nationalitet och identitet tar «ser»."
  },
  {
    "id": "p03",
    "type": "pair",
    "pos": "pair",
    "level": "A1",
    "pairLabel": "ser / estar",
    "choices": [
      "es",
      "está"
    ],
    "front": "¿Dónde ______ la estación?",
    "answer": "está",
    "fullAnswer": "¿Dónde está la estación?",
    "translation": "Var ligger stationen?",
    "stress": "es-TÁ",
    "hint": "Plats / läge.",
    "example": "La estación está cerca del centro. (Stationen ligger nära centrum.)",
    "rule": "För att fråga var något ligger används alltid «estar»."
  },
  {
    "id": "p04",
    "type": "pair",
    "pos": "pair",
    "level": "A2",
    "pairLabel": "ser / estar",
    "choices": [
      "soy",
      "estoy"
    ],
    "front": "Hoy ______ muy cansado.",
    "answer": "estoy",
    "fullAnswer": "Hoy estoy muy cansado.",
    "translation": "Idag är jag väldigt trött.",
    "stress": "es-TOY",
    "hint": "Tillfälligt tillstånd (mask.; fem. skulle vara «cansada»).",
    "example": "Estoy contento hoy. (Jag är glad idag.)",
    "rule": "Tillfälliga känslor och tillstånd tar «estar»."
  },
  {
    "id": "p05",
    "type": "pair",
    "pos": "pair",
    "level": "A2",
    "pairLabel": "por / para",
    "choices": [
      "por",
      "para"
    ],
    "front": "Este regalo es ______ ti.",
    "answer": "para",
    "fullAnswer": "Este regalo es para ti.",
    "translation": "Den här presenten är till dig.",
    "stress": "PA-ra",
    "hint": "Mottagare / destination.",
    "example": "Tengo una pregunta para ti. (Jag har en fråga till dig.)",
    "rule": "«para» används för mottagare, mål, syfte och deadline."
  },
  {
    "id": "p06",
    "type": "pair",
    "pos": "pair",
    "level": "A2",
    "pairLabel": "por / para",
    "choices": [
      "por",
      "para"
    ],
    "front": "Gracias ______ venir.",
    "answer": "por",
    "fullAnswer": "Gracias por venir.",
    "translation": "Tack för att du kom.",
    "stress": "POR",
    "hint": "Orsak / tack för något.",
    "example": "Gracias por tu ayuda. (Tack för din hjälp.)",
    "rule": "«por» används för orsak, utbyte och efter «gracias»."
  },
  {
    "id": "p07",
    "type": "pair",
    "pos": "pair",
    "level": "A2",
    "pairLabel": "por / para",
    "choices": [
      "por",
      "para"
    ],
    "front": "Salimos ______ la mañana.",
    "answer": "por",
    "fullAnswer": "Salimos por la mañana.",
    "translation": "Vi går ut / åker på morgonen.",
    "stress": "POR",
    "hint": "Del av dygnet.",
    "example": "Trabajo mejor por la mañana. (Jag jobbar bäst på morgonen.)",
    "rule": "Tidsuttryck för delar av dygnet tar «por»: por la mañana / tarde / noche."
  },
  {
    "id": "p08",
    "type": "pair",
    "pos": "pair",
    "level": "A2",
    "pairLabel": "gusta / gustan",
    "choices": [
      "gusta",
      "gustan"
    ],
    "front": "A mí me ______ mucho los perros.",
    "answer": "gustan",
    "fullAnswer": "A mí me gustan mucho los perros.",
    "translation": "Jag tycker väldigt mycket om hundar.",
    "stress": "GUS-tan",
    "hint": "«los perros» är plural.",
    "example": "Me gustan las tapas. (Jag gillar tapas.)",
    "rule": "Verbet böjs efter saken man gillar: singular/verb → «gusta», plural → «gustan»."
  },
  {
    "id": "p09",
    "type": "pair",
    "pos": "pair",
    "level": "A2",
    "pairLabel": "gusta / gustan",
    "choices": [
      "gusta",
      "gustan"
    ],
    "front": "¿Te ______ el café con leche?",
    "answer": "gusta",
    "fullAnswer": "¿Te gusta el café con leche?",
    "translation": "Tycker du om kaffe med mjölk?",
    "stress": "GUS-ta",
    "hint": "«el café» är singular.",
    "example": "Sí, me gusta mucho. (Ja, jag gillar det mycket.)",
    "rule": "Singular substantiv (el café) → «gusta»."
  },
  {
    "id": "p10",
    "type": "pair",
    "pos": "pair",
    "level": "B1",
    "pairLabel": "lo / la / le",
    "choices": [
      "lo",
      "la",
      "le"
    ],
    "front": "¿Dónde está mi libro? No ______ encuentro.",
    "answer": "lo",
    "fullAnswer": "¿Dónde está mi libro? No lo encuentro.",
    "translation": "Var är min bok? Jag hittar den inte.",
    "stress": "LO",
    "hint": "«el libro» är maskulint direkt objekt i singular.",
    "example": "¿Tienes el móvil? Sí, lo tengo. (Har du mobilen? Ja, jag har den.)",
    "rule": "Maskulint direkt objekt i singular ersätts med «lo»."
  },
  {
    "id": "p11",
    "type": "pair",
    "pos": "pair",
    "level": "B1",
    "pairLabel": "lo / la / le",
    "choices": [
      "lo",
      "la",
      "le"
    ],
    "front": "¿Has visto la llave? No ______ veo.",
    "answer": "la",
    "fullAnswer": "¿Has visto la llave? No la veo.",
    "translation": "Har du sett nyckeln? Jag ser den inte.",
    "stress": "LA",
    "hint": "«la llave» är feminint direkt objekt i singular.",
    "example": "Aquí está la carta, ya la he leído. (Här är brevet, jag har redan läst det.)",
    "rule": "Feminint direkt objekt i singular ersätts med «la»."
  },
  {
    "id": "p12",
    "type": "pair",
    "pos": "pair",
    "level": "B1",
    "pairLabel": "por / para",
    "choices": [
      "por",
      "para"
    ],
    "front": "Estudio español ______ viajar por España.",
    "answer": "para",
    "fullAnswer": "Estudio español para viajar por España.",
    "translation": "Jag pluggar spanska för att resa i Spanien.",
    "stress": "PA-ra",
    "hint": "Syfte / mål (för att).",
    "example": "Voy al gimnasio para estar en forma. (Jag går till gymmet för att hålla mig i form.)",
    "rule": "«para» + infinitiv = «för att» (syfte)."
  },
  {
    "id": "s01",
    "type": "sentence",
    "pos": "sentence",
    "level": "A1",
    "front": "Ska vi ta en kaffe?",
    "answer": "¿Tomamos un café?",
    "accept": [
      "¿Te apetece un café?",
      "¿Te apetece tomar un café?",
      "Tomamos un café"
    ],
    "stress": "to-MA-mos un ca-FÉ",
    "hint": "Använd verbet «tomar» (eller «¿Te apetece…?» i Spanien).",
    "example": "¿Te apetece tomar un café luego? (Är du sugen på en kaffe sen?)",
    "rule": "I Spanien är «¿Te apetece…?» (är du sugen på) ett av de vanligaste vardagsuttrycken."
  },
  {
    "id": "s02",
    "type": "sentence",
    "pos": "sentence",
    "level": "A1",
    "front": "Notan, tack.",
    "answer": "La cuenta, por favor.",
    "accept": [
      "¿Me trae la cuenta, por favor?",
      "La cuenta por favor"
    ],
    "stress": "la CUEN-ta por fa-VOR",
    "hint": "Klassisk restaurangfras.",
    "example": "Perdone, la cuenta, por favor. (Ursäkta, notan, tack.)",
    "rule": "Kort och artigt i både barer och restauranger."
  },
  {
    "id": "s03",
    "type": "sentence",
    "pos": "sentence",
    "level": "A1",
    "front": "Var ligger toaletten?",
    "answer": "¿Dónde está el baño?",
    "accept": [
      "¿Dónde está el servicio?",
      "¿Dónde están los servicios?"
    ],
    "stress": "DÓN-de es-TÁ el BA-ño",
    "hint": "Använd «estar» för placering.",
    "example": "Perdone, ¿dónde está el baño? (Ursäkta, var ligger toaletten?)",
    "rule": "I Spanien hör man ofta både «el baño» och «el servicio» / «los servicios»."
  },
  {
    "id": "s04",
    "type": "sentence",
    "pos": "sentence",
    "level": "A1",
    "front": "Jag förstår inte, kan du upprepa?",
    "answer": "No entiendo, ¿puedes repetir?",
    "accept": [
      "No entiendo puedes repetir",
      "No comprendo, ¿puedes repetir?"
    ],
    "stress": "no en-TIEN-do PUE-des re-pe-TIR",
    "hint": "«förstår inte» = no entiendo.",
    "example": "Perdona, no entiendo, ¿puedes repetir más despacio? (Förlåt, jag förstår inte, kan du upprepa långsammare?)",
    "rule": "Lägg till «más despacio» för «långsammare»."
  },
  {
    "id": "s05",
    "type": "sentence",
    "pos": "sentence",
    "level": "A2",
    "front": "Jag jobbar hemifrån två dagar i veckan.",
    "answer": "Trabajo desde casa dos días a la semana.",
    "accept": [
      "Yo trabajo desde casa dos días a la semana"
    ],
    "stress": "tra-BA-jo DES-de CA-sa dos DÍ-as a la se-MA-na",
    "hint": "«hemifrån» = desde casa.",
    "example": "Los martes y jueves trabajo desde casa. (Tisdagar och torsdagar jobbar jag hemifrån.)",
    "rule": "«dos días a la semana» = två dagar i veckan (med prepositionen «a»)."
  },
  {
    "id": "s06",
    "type": "sentence",
    "pos": "sentence",
    "level": "A2",
    "front": "Jag äter aldrig kött.",
    "answer": "No como nunca carne.",
    "accept": [
      "Nunca como carne",
      "Yo no como nunca carne",
      "No como carne nunca"
    ],
    "stress": "no CO-mo NUN-ca CAR-ne",
    "hint": "Dubbel negation på spanska är korrekt!",
    "example": "No como nunca carne, soy vegetariano. (Jag äter aldrig kött, jag är vegetarian.)",
    "rule": "När «nunca» står efter verbet krävs alltid «no» före verbet."
  },
  {
    "id": "s07",
    "type": "sentence",
    "pos": "sentence",
    "level": "A2",
    "front": "Är du sugen på en promenad längs stranden?",
    "answer": "¿Te apetece dar un paseo por la playa?",
    "accept": [
      "¿Te apetece un paseo por la playa?"
    ],
    "stress": "te a-pe-TE-ce dar un pa-SE-o por la PLA-ya",
    "hint": "«ta en promenad» = dar un paseo.",
    "example": "Hace sol, ¿te apetece dar un paseo por la playa? (Solen skiner, vill du ta en promenad längs stranden?)",
    "rule": "«por» används för rörelse längs/genom en plats."
  },
  {
    "id": "s08",
    "type": "sentence",
    "pos": "sentence",
    "level": "A2",
    "front": "Jag skulle vilja boka ett bord för två.",
    "answer": "Me gustaría reservar una mesa para dos.",
    "accept": [
      "Quería reservar una mesa para dos",
      "Quiero reservar una mesa para dos"
    ],
    "stress": "me gus-ta-RÍ-a re-ser-VAR u-na ME-sa PA-ra dos",
    "hint": "Artig fras: «Me gustaría…»",
    "example": "Hola, me gustaría reservar una mesa para dos esta noche. (Hej, jag skulle vilja boka ett bord för två ikväll.)",
    "rule": "«para dos» använder «para» eftersom det anger mottagare/antal."
  },
  {
    "id": "s09",
    "type": "sentence",
    "pos": "sentence",
    "level": "A2",
    "front": "Igår kom jag fram lite sent.",
    "answer": "Ayer llegué un poco tarde.",
    "accept": [
      "Ayer llegué tarde"
    ],
    "stress": "a-YER lle-GUÉ un PO-co TAR-de",
    "hint": "llegar → llegué (preteritum, med «gu»).",
    "example": "Perdón, ayer llegué un poco tarde por el tráfico. (Förlåt, igår kom jag fram lite sent på grund av trafiken.)",
    "rule": "Verb på -gar lägger till «u» före «é» i preteritum (llegar → llegué) för att behålla g-ljudet."
  },
  {
    "id": "s10",
    "type": "sentence",
    "pos": "sentence",
    "level": "B1",
    "front": "Jag hoppas att du får en trevlig dag.",
    "answer": "Espero que tengas un buen día.",
    "accept": [
      "Espero que pases un buen día"
    ],
    "stress": "es-PE-ro que TEN-gas un buen DÍ-a",
    "hint": "«espero que» + konjunktiv.",
    "example": "¡Hasta luego! Espero que tengas un buen día. (Vi ses sen! Ha en bra dag.)",
    "rule": "Kombinerar konjunktiv (tengas) och genusfällan (el/un buen día)."
  },
  {
    "id": "s11",
    "type": "sentence",
    "pos": "sentence",
    "level": "B1",
    "front": "Även om det regnade igår skiner solen härligt idag.",
    "answer": "Aunque ayer llovió mucho, hoy hace un sol estupendo.",
    "accept": [
      "Aunque ayer llovió, hoy hace sol"
    ],
    "stress": "AUN-que a-YER llo-VIÓ MU-cho, hoy HA-ce un sol es-tu-PEN-do",
    "hint": "«även om» = aunque.",
    "example": "Aunque ayer llovió mucho, hoy hace un sol estupendo y vamos a la playa. (Även om det regnade mycket igår skiner solen härligt idag och vi åker till stranden.)",
    "rule": "Kombinerar «aunque», preteritum (llovió) och väderuttrycket «hace sol»."
  },
  {
    "id": "s12",
    "type": "sentence",
    "pos": "sentence",
    "level": "B1",
    "front": "Vi ska ta vara på det fina vädret i helgen.",
    "answer": "Vamos a aprovechar el buen tiempo este fin de semana.",
    "accept": [
      "Vamos a aprovechar el buen tiempo el fin de semana"
    ],
    "stress": "VA-mos a a-pro-ve-CHAR el buen TIEM-po es-te fin de se-MA-na",
    "hint": "nära framtid: vamos a + aprovechar.",
    "example": "Dan sol el sábado: vamos a aprovechar el buen tiempo este fin de semana. (De lovar sol på lördag: vi ska ta vara på det fina vädret i helgen.)",
    "rule": "«el fin de semana» = helgen; «este» = denna."
  }
];
