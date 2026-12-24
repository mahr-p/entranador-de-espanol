// Kortdatabas för europeisk spanska (es-ES).
// Substantiv har alltid artikel (el/la) för att träna genus naturligt.
// Betoning markeras med versal på betonad stavelse för snabb läsbarhet.
window.CARDS_DATA = [
  // === GLOSOR & VARDAG (A1–B1) ===
  {
    id: "v01", type: "vocab", level: "A1", category: "vocab",
    front: "dagen", answer: "el día", accept: ["día"],
    stress: "el DÍ-a",
    hint: "Genusfälla: slutar på -a men är maskulint.",
    example: "Hoy hace un día estupendo en Alicante. (Idag är det en härlig dag i Alicante.)",
    rule: "«el día» är ett klassiskt undantag: slutar på -a men tar artikeln «el»."
  },
  {
    id: "v02", type: "vocab", level: "A1", category: "vocab",
    front: "handen", answer: "la mano", accept: ["mano"],
    stress: "la MA-no",
    hint: "Genusfälla: slutar på -o men är feminint.",
    example: "Me duele la mano derecha. (Jag har ont i högerhanden.)",
    rule: "«la mano» är ett klassiskt undantag: slutar på -o men tar artikeln «la»."
  },
  {
    id: "v03", type: "vocab", level: "A1", category: "vocab",
    front: "problemet", answer: "el problema", accept: ["problema"],
    stress: "el pro-BLE-ma",
    hint: "Grekiskt lånord på -ma.",
    example: "No pasa nada, no hay ningún problema. (Ingen fara, det är inga problem.)",
    rule: "Ord på -ma av grekiskt ursprung (el problema, el tema, el sistema) är maskulina."
  },
  {
    id: "v04", type: "vocab", level: "A1", category: "vocab",
    front: "bilen", answer: "el coche", accept: ["coche"],
    stress: "el CO-che",
    hint: "Standardordet i Spanien (es-ES).",
    example: "Voy al trabajo en coche. (Jag åker bil till jobbet.)",
    rule: "I europeisk spanska (inkl. Alicante) säger man «el coche» (i stora delar av Latinamerika «el carro» eller «el auto»)."
  },
  {
    id: "v05", type: "vocab", level: "A1", category: "vocab",
    front: "mobilen", answer: "el móvil", accept: ["móvil", "el teléfono móvil"],
    stress: "el MÓ-vil",
    hint: "Vanligt ord i Spanien för mobiltelefon.",
    example: "¿Tienes el móvil cargado? (Har du laddat mobilen?)",
    rule: "I Spanien säger man «el móvil» (i Latinamerika oftast «el celular»)."
  },
  {
    id: "v06", type: "vocab", level: "A1", category: "vocab",
    front: "fönstret", answer: "la ventana", accept: ["ventana"],
    stress: "la ven-TA-na",
    hint: "Feminint substantiv.",
    example: "¿Puedes abrir la ventana? (Kan du öppna fönstret?)",
    rule: "Regelbundet feminint ord på -a → «la ventana»."
  },
  {
    id: "v07", type: "vocab", level: "A2", category: "vocab",
    front: "datorn", answer: "el ordenador", accept: ["ordenador"],
    stress: "el or-de-na-DOR",
    hint: "Europeisk spanska (es-ES).",
    example: "Tengo que reiniciar el ordenador. (Jag måste starta om datorn.)",
    rule: "I Spanien heter dator «el ordenador» (i Latinamerika «la computadora»)."
  },
  {
    id: "v08", type: "vocab", level: "A2", category: "vocab",
    front: "fortfarande / ännu", answer: "todavía", accept: ["aún"],
    stress: "to-da-VÍ-a",
    hint: "Tidsadverb som ofta paras med «no».",
    example: "Todavía no he llegado a casa. (Jag har inte kommit hem ännu.)",
    rule: "«todavía» = fortfarande / ännu. Motsatsen «ya» = redan."
  },
  {
    id: "v09", type: "vocab", level: "A2", category: "vocab",
    front: "redan", answer: "ya", accept: [],
    stress: "YA",
    hint: "Kort ord på två bokstäver.",
    example: "Ya hemos comido. (Vi har redan ätit.)",
    rule: "«ya» kan också betyda «nu» eller «jaha, okej» beroende på sammanhang."
  },
  {
    id: "v10", type: "vocab", level: "A2", category: "vocab",
    front: "emellertid / dock", answer: "sin embargo", accept: [],
    stress: "sin em-BAR-go",
    hint: "Tvåordigt bindeord.",
    example: "Llovió ayer; sin embargo, hoy hace sol. (Det regnade igår; idag skiner dock solen.)",
    rule: "Användbart bindeord på A2–B1-nivå för att skapa kontrast."
  },
  {
    id: "v11", type: "vocab", level: "A2", category: "vocab",
    front: "notan (på restaurang)", answer: "la cuenta", accept: ["cuenta"],
    stress: "la CUEN-ta",
    hint: "Fras: «¿La cuenta, por favor?»",
    example: "Perdone, ¿nos trae la cuenta? (Ursäkta, kan vi få notan?)",
    rule: "«la cuenta» betyder både nota och räkning/konto."
  },
  {
    id: "v12", type: "vocab", level: "A2", category: "vocab",
    front: "kartan", answer: "el mapa", accept: ["mapa"],
    stress: "el MA-pa",
    hint: "Genusfälla: slutar på -a men är maskulint.",
    example: "Necesitamos el mapa del centro. (Vi behöver kartan över centrum.)",
    rule: "Liksom «el día» och «el problema» är «el mapa» maskulint trots -a."
  },
  {
    id: "v13", type: "vocab", level: "B1", category: "vocab",
    front: "att ta vara på / utnyttja", answer: "aprovechar", accept: [],
    stress: "a-pro-ve-CHAR",
    hint: "Ett -ar-verb.",
    example: "Vamos a aprovechar el buen tiempo. (Vi ska passa på att ta vara på det fina vädret.)",
    rule: "Mycket vanligt i vardagsspanska: «¡Que aproveche!» = Smaklig måltid!"
  },
  {
    id: "v14", type: "vocab", level: "B1", category: "vocab",
    front: "dessutom", answer: "además", accept: [],
    stress: "a-de-MÁS",
    hint: "Accent på sista vokalen.",
    example: "Es barato y además está muy rico. (Det är billigt och dessutom väldigt gott.)",
    rule: "«además» binder ihop två förstärkande argument."
  },
  {
    id: "v15", type: "vocab", level: "B1", category: "vocab",
    front: "till slut / äntligen", answer: "por fin", accept: ["finalmente"],
    stress: "por FIN",
    hint: "Två korta ord.",
    example: "¡Por fin es viernes! (Äntligen är det fredag!)",
    rule: "«por fin» låter naturligt i tal och uttrycker lättnad."
  },
  {
    id: "v16", type: "vocab", level: "A2", category: "vocab",
    front: "nyckeln", answer: "la llave", accept: ["llave"],
    stress: "la LLA-ve",
    hint: "Dubbelt L i början.",
    example: "¿Dónde has dejado la llave? (Var har du lagt nyckeln?)",
    rule: "Både «la llave» (nyckel) och «la calle» (gata) är feminina."
  },

  // === FÖRVÄXLINGSPAR (ser/estar, por/para, gustar, objektpronomen) ===
  {
    id: "p01", type: "pair", level: "A1", category: "pair",
    front: "ser / estar: Madrid ______ en España.", answer: "está", accept: [],
    stress: "es-TÁ",
    hint: "Geografisk placering.",
    example: "Alicante está en la costa mediterránea. (Alicante ligger vid Medelhavskusten.)",
    rule: "All geografisk placering – även permanent – tar «estar»."
  },
  {
    id: "p02", type: "pair", level: "A1", category: "pair",
    front: "ser / estar: Ella ______ médica.", answer: "es", accept: [],
    stress: "ES",
    hint: "Yrke / identitet.",
    example: "Mi hermano es profesor. (Min bror är lärare.)",
    rule: "Yrken, nationalitet och identitet tar «ser»."
  },
  {
    id: "p03", type: "pair", level: "A2", category: "pair",
    front: "ser / estar: Hoy ______ muy cansado.", answer: "estoy", accept: [],
    stress: "es-TOY",
    hint: "Tillfälligt tillstånd (yo, mask.; fem. skulle vara «cansada»).",
    example: "Estoy contento hoy. (Jag är glad idag.)",
    rule: "Tillfälliga känslor och tillstånd tar «estar»."
  },
  {
    id: "p04", type: "pair", level: "A2", category: "pair",
    front: "por / para: Este regalo es ______ ti.", answer: "para", accept: [],
    stress: "PA-ra",
    hint: "Mottagare / destination.",
    example: "Tengo una pregunta para ti. (Jag har en fråga till dig.)",
    rule: "«para» används för mottagare, mål, syfte och deadline."
  },
  {
    id: "p05", type: "pair", level: "A2", category: "pair",
    front: "por / para: Gracias ______ venir.", answer: "por", accept: [],
    stress: "POR",
    hint: "Orsak / tack för något.",
    example: "Gracias por tu ayuda. (Tack för din hjälp.)",
    rule: "«por» används för orsak, utbyte, «genom/längs» och efter «gracias»."
  },
  {
    id: "p06", type: "pair", level: "A2", category: "pair",
    front: "gustar: A mí me ______ mucho los perros.", answer: "gustan", accept: [],
    stress: "GUS-tan",
    hint: "«los perros» är plural.",
    example: "Me gustan las tapas. (Jag gillar tapas.)",
    rule: "Verbet böjs efter saken man gillar: singular/verb → «gusta», plural → «gustan»."
  },
  {
    id: "p07", type: "pair", level: "A2", category: "pair",
    front: "gustar: ¿Te ______ el café con leche?", answer: "gusta", accept: [],
    stress: "GUS-ta",
    hint: "«el café» är singular.",
    example: "Sí, me gusta mucho. (Ja, jag gillar det mycket.)",
    rule: "Singular substantiv (el café) → «gusta»."
  },
  {
    id: "p08", type: "pair", level: "B1", category: "pair",
    front: "Objektpronomen: ¿Dónde está mi libro? No ______ encuentro.", answer: "lo", accept: [],
    stress: "LO",
    hint: "«el libro» är maskulint direkt objekt i singular.",
    example: "¿Tienes el móvil? Sí, lo tengo. (Har du mobilen? Ja, jag har den.)",
    rule: "Maskulint direkt objekt i singular ersätts med «lo»."
  },
  {
    id: "p09", type: "pair", level: "B1", category: "pair",
    front: "Objektpronomen: ¿Has visto la llave? No ______ veo.", answer: "la", accept: [],
    stress: "LA",
    hint: "«la llave» är feminint direkt objekt i singular.",
    example: "Aquí está la carta, ya la he leído. (Här är brevet, jag har redan läst det.)",
    rule: "Feminint direkt objekt i singular ersätts med «la»."
  },

  // === VERB & TEMPUS (mini-verbdrill + kort) ===
  {
    id: "vb01", type: "verb", level: "A1", category: "verb",
    infinitive: "hablar", pronoun: "yo", tense: "presens",
    front: "yo + hablar (presens)", answer: "hablo", accept: ["yo hablo"],
    stress: "HA-blo",
    hint: "Regelbundet -ar-verb i presens.",
    example: "Yo hablo un poco de español. (Jag pratar lite spanska.)",
    rule: "Regelbundna -ar-verb i presens (yo): byt -ar mot -o."
  },
  {
    id: "vb02", type: "verb", level: "A1", category: "verb",
    infinitive: "hablar", pronoun: "nosotros", tense: "presens",
    front: "nosotros + hablar (presens)", answer: "hablamos", accept: ["nosotros hablamos"],
    stress: "ha-BLA-mos",
    hint: "«Vi pratar».",
    example: "Hablamos mañana por teléfono. (Vi pratar i telefon imorgon.)",
    rule: "-ar-verb i presens (nosotros): byt -ar mot -amos."
  },
  {
    id: "vb03", type: "verb", level: "A1", category: "verb",
    infinitive: "comer", pronoun: "tú", tense: "presens",
    front: "tú + comer (presens)", answer: "comes", accept: ["tú comes"],
    stress: "CO-mes",
    hint: "Regelbundet -er-verb i presens.",
    example: "¿A qué hora comes? (Vilken tid äter du?)",
    rule: "-er-verb i presens (tú): byt -er mot -es."
  },
  {
    id: "vb04", type: "verb", level: "A1", category: "verb",
    infinitive: "vivir", pronoun: "ellos", tense: "presens",
    front: "ellos + vivir (presens)", answer: "viven", accept: ["ellos viven"],
    stress: "VI-ven",
    hint: "Regelbundet -ir-verb i presens.",
    example: "Ellos viven cerca de la playa. (De bor nära stranden.)",
    rule: "-ir-verb i presens (ellos/ellas): byt -ir mot -en."
  },
  {
    id: "vb05", type: "verb", level: "A1", category: "verb",
    infinitive: "ir", pronoun: "nosotros", tense: "presens",
    front: "nosotros + ir (presens)", answer: "vamos", accept: ["nosotros vamos"],
    stress: "VA-mos",
    hint: "Används även för nära framtid: ir + a + infinitiv (t.ex. vamos a viajar).",
    example: "Vamos a viajar a Alicante. (Vi ska resa till Alicante.)",
    rule: "Oregelbundet «ir»: voy, vas, va, vamos, vais, van."
  },
  {
    id: "vb06", type: "verb", level: "A1", category: "verb",
    infinitive: "tener", pronoun: "yo", tense: "presens",
    front: "yo + tener (presens)", answer: "tengo", accept: ["yo tengo"],
    stress: "TEN-go",
    hint: "Oregelbunden jag-form.",
    example: "Tengo una pregunta. (Jag har en fråga.)",
    rule: "«tener» är ett -go-verb i yo-form: tengo (tú tienes, él tiene)."
  },
  {
    id: "vb07", type: "verb", level: "A2", category: "verb",
    infinitive: "hablar", pronoun: "vosotros", tense: "presens",
    front: "vosotros + hablar (presens, es-ES)", answer: "habláis", accept: ["vosotros habláis"],
    stress: "ha-BLÁIS",
    hint: "«Ni»-formen som används i Spanien.",
    example: "¿Habláis inglés o español? (Pratar ni engelska eller spanska?)",
    rule: "I europeisk spanska (es-ES) används «vosotros» för «ni»: -áis / -éis / -ís."
  },
  {
    id: "vb08", type: "verb", level: "A2", category: "verb",
    infinitive: "ver", pronoun: "yo", tense: "preteritum",
    front: "yo + ver (igår / preteritum)", answer: "vi", accept: ["yo vi"],
    stress: "VI",
    hint: "Kort enstavig form utan accenttecken.",
    example: "Ayer vi una película buenísima. (Igår såg jag en jättebra film.)",
    rule: "Avslutad handling igår → preteritum: vi, viste, vio, vimos, visteis, vieron (inga accenttecken på vi/vio)."
  },
  {
    id: "vb09", type: "verb", level: "A2", category: "verb",
    infinitive: "ir", pronoun: "yo", tense: "imperfekt",
    front: "yo + ir (vana i dåtid / imperfekt)", answer: "iba", accept: ["yo iba"],
    stress: "I-ba",
    hint: "«Jag brukade gå / åka».",
    example: "Cuando era niño, iba en bicicleta. (När jag var barn cyklade jag alltid.)",
    rule: "Imperfekt av «ir» är oregelbundet: iba, ibas, iba, íbamos, ibais, iban."
  },
  {
    id: "vb10", type: "verb", level: "B1", category: "verb",
    infinitive: "tener", pronoun: "tú", tense: "konjunktiv",
    front: "tú + tener (konjunktiv: Espero que...)", answer: "tengas", accept: ["que tengas", "tú tengas"],
    stress: "TEN-gas",
    hint: "Utgår från yo-formen «tengo».",
    example: "Espero que tengas un buen viaje. (Jag hoppas att du får en bra resa.)",
    rule: "Efter «espero que...» (önskan) används konjunktiv: tengo → tengas."
  },

  // === BYGG MENING / VARDAGSFRASER ===
  {
    id: "s01", type: "sentence", level: "A1", category: "sentence",
    front: "Ska vi ta en kaffe?", answer: "¿Tomamos un café?", accept: ["¿Te apetece un café?", "¿Te apetece tomar un café?", "Tomamos un café"],
    stress: "to-MA-mos un ca-FÉ",
    hint: "Använd verbet «tomar» (eller «¿Te apetece...?» i Spanien).",
    example: "¿Te apetece tomar un café luego? (Är du sugen på en kaffe sen?)",
    rule: "I Spanien är «¿Te apetece...?» (är du sugen på) ett av de vanligaste vardagsuttrycken."
  },
  {
    id: "s02", type: "sentence", level: "A2", category: "sentence",
    front: "Jag jobbar hemifrån två dagar i veckan.", answer: "Trabajo desde casa dos días a la semana.", accept: ["Yo trabajo desde casa dos días a la semana"],
    stress: "tra-BA-jo DES-de CA-sa dos DÍ-as a la se-MA-na",
    hint: "«hemifrån» = desde casa.",
    example: "Los martes y jueves trabajo desde casa. (Tisdagar och torsdagar jobbar jag hemifrån.)",
    rule: "«dos días a la semana» = två dagar i veckan (med prepositionen «a»)."
  },
  {
    id: "s03", type: "sentence", level: "A2", category: "sentence",
    front: "Jag äter aldrig kött.", answer: "No como nunca carne.", accept: ["Nunca como carne", "Yo no como nunca carne", "No como carne nunca"],
    stress: "no CO-mo NUN-ca CAR-ne",
    hint: "Dubbel negation på spanska är korrekt!",
    example: "No como nunca carne, soy vegetariano. (Jag äter aldrig kött, jag är vegetarian.)",
    rule: "När «nunca» står efter verbet krävs alltid «no» före verbet."
  },
  {
    id: "s04", type: "sentence", level: "B1", category: "sentence",
    front: "Jag hoppas att du får en trevlig dag.", answer: "Espero que tengas un buen día.", accept: ["Espero que pases un buen día"],
    stress: "es-PE-ro que TEN-gas un buen DÍ-a",
    hint: "«espero que» + konjunktiv.",
    example: "¡Hasta luego! Espero que tengas un buen día. (Vi ses sen! Ha en bra dag.)",
    rule: "Kombinerar både konjunktiv (tengas) och genusfällan (el/un buen día)."
  }
];
