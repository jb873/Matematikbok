# KÖ — öppna punkter som väntar på en egen order

Joachim 2026-11-26: kön bor här i repot, inte i en chatts minne. **Öppna punkter läggs hit i varje rapport, och
avklarade stryks.** En punkt här görs inte förrän Joachim ger en order om den — den smygs inte in i andra ordrar.

Varje punkt säger vad som brister, var det mättes och när.

## Grindarna

- [x] ~~**Sidlist-grinden är röd med 13 brott.** Uppgiftssidorna i nytt format (k3 d1, d3, d5 och procent) står utanför
  `kontroll-svep.js`, `yt-kontrakt.js` och `smalruta-svep.js` (V9: "ingen sida växer utanför mätningen"). Samma 13 på
  HEAD fadf77d, före 2026-11-27 års justeringar. Mätt 2026-11-27 (`verktyg/sidlist-grind.js`). 2026-11-28: samma 13,
  med procent delkapitel 2 Problemlösning (momentsidan och uppgiftssidan) varje brott omfattar 7 sidor i stället för 5. 2026-11-29:
  samma 13, nu 10 sidor per brott (Mönster k3 d2 och Plugg till prov k4 d3 i nytt format tillkom). 2026-12-01: samma 13, nu
  13 sidor per brott (procentens avsnittssidor Grunder, Andelen, Delen och Det hela tillkom; den gamla d1-sidan leder vidare). 2026-12-05: samma
  13, nu 15 sidor per brott (åttans procent moment 2 Repetition från åk 7, momentsidan och uppgiftssidan). Två brott på vägen
  rättades: kapitelsida-grindens handskrivna sidlista (nu upptäckt på disk) och nämnar- och flerruts-grindens filter, som
  inte tog med `ak8/k3/` (nu som sjuans k4, se nästa punkt). 2026-12-05 (senare): samma 13, nu 16 sidor per brott (moment 1
  Grundläggande färdigheter laddar metodträningens motorfiler och räknas som bladsida). 2026-12-05 (repetitionsprovet):
  samma 13, 57 bladsidor; provsidan är en bladsida och mäts av alla verktyg, utan undantag. 2026-12-07: samma 13, nu 18
  sidor per brott (k1 d1:s uppgiftssida tillkom; `verktyg/grindlogg/sidlist-f7639eb.txt`). 2026-12-08 (svar punkt 5): samma 13. Kontroll-
  svepet når nu uppgiftssidorna i nytt format; utanför det står 10 (k3 d5:s uppgiftssida, som ritas med ProbBlad, och nio
  avsnitts- och momentsidor i k4 och ak8/k3 utan blad). Övriga verktyg: 23 sidor per brott, mätt med k1 d5:s nya sidor
  på disk (`verktyg/grindlogg/sidlist-be0e819.txt`). 2026-12-08 (k1 d5): samma 13, samma sidor; `blad-k1-d5.js` står
  bland motorfilerna som ingen sida laddar, som d1–d4:s gamla filer (`verktyg/grindlogg/sidlist-b796385.txt`).
  2026-12-09 (k1 d6): samma 13; 24 sidor per brott (d6:s uppgiftssida tillkom) och 7 motorfiler som ingen sida laddar
  (`blad-k1-d6.js` tillkom, som d5:s) (`verktyg/grindlogg/sidlist-bfeaf4d.txt`). 2026-12-10 (k1 d7): samma 13; 25
  sidor per brott (d7:s uppgiftssida tillkom) och 8 motorfiler som ingen sida laddar (`blad-k1-d7.js` tillkom)
  (`verktyg/grindlogg/d7-sidlist-620c72d.txt`).
  2026-12-18 (procent Förändring): samma 13; kontroll-svepet 11 utanför (nu med `ak7/k4/forandring/index.html`), övriga verktyg
  27 sidor per brott, 8 motorfiler som ingen räknad sida laddar (`verktyg/grindlogg/forand-sidlist-c1cec62.txt`).~~
  **Rättat (sidlist-commiten, order Joachim 2026-12-24):** grön, se "sidlist-grind" under Bråk d7 nedan.

- [x] **Alla svarsrutor växer (order Breda rutor, Joachim 2026-12-10: "inget nytt beslut", K-E och golvregeln).**
  Bladkärnan b: `BLAD_VAXER` är `.ovn-in`, så varje svarsruta växer, också de breda (`ovn-langsvar`: bredden efter
  facit är golvet), talrutorna, luckorna, bråkets rutor och rutnätens rutor; en bredd i rutans markup (style) är golvet
  (luckan i det staplade bråket 64 px, timmar och minuter 70 px). Hela boken: `AK8_UI.grow` räknade `scrollWidth + 6`
  och lämnade texten 1–10 px bortom kanten i rutor med utfyllnad och ram (k2:s bråkceller och mellanledsrutor, åttans
  byggda bråk); nu mäts texten i rutans typsnitt (`textKrav`). Pyramiden (`ak7-k1blad-kanon.css`) hade en fast flex-bas
  och växte inte; den magiska kvadraten växte in över grannen (kolumnen hade 116 px som tak), nu växer kolumnen med.
  Tallinjens svarsruta på k1 d10 hade ingen växt (yt-kontraktet). Mätt: smalruta 1748 → 0 (58 ruttyper, 397 sidor),
  brytning 4 (nians kända), yt-kontrakt 48 → 47 (alla 47 är autospace-punkten under Äldre kö), d10 grönt
  (`verktyg/grindlogg/vaxer-*-32b3cd8.txt`). Skärmbilder: d1 Storlek och ordning 2A, d7 Små tal 2A och Stora tal 3A,
  k3 d3 pyramiden och kvadraten.
- [ ] **Smalruta-svepet ser inte en ruta som inte kan växa när facit ryms** (2026-12-10). Svepet provar rutans facit
  eller "1234"/"12 + 15"; ryms texten i tomma rutan mäts aldrig växten. Pyramiden i k3 d3 stod grön men klippte en
  längre text (hittat med skärmbild). Förslag: prova också facit plus några tecken. Grinden är inte ändrad.

- [x] ~~**Kontrollera ger bort facit i valrutan (2026-12-08, kontroll-svepet, svar punkt 5).**~~ **Rättat 2026-12-09
  (Joachims order "ja, rätta det"):** i `blad-karna-b.js` visas de rätta alternativen bara i en valruta där eleven valt
  något; en obesvarad valruta är obesvarad vid Kontrollera, som teckenrutan. En besvarad valruta rättas som förut.
  Kontroll-svepet på alla sidor: 0 valrutor röda (`verktyg/grindlogg/kontroll-4e34cbe.txt`); de 22 röda är k2 d3:s 16
  och nians 4 (kända, punkterna nedan) och en mätnolla på k1 d3 multdiv 4B som var grön vid omkörning
  (`kontroll-d3-4e34cbe.txt`, 18 blad gröna). Röktest på ett blad per delkapitel (15 delkapitel): tom Kontrollera
  markerar 0, facit ger allt rätt, fel ger 0 rätt. k2 d3:s index ger 43 av 67 med facit, den kända luckan.
  Nämnar-grinden: röd 6, samma som förut (d8 miniräknaren, åttans d3 miniräknare, k3 d5:s nolla;
  `valruta-namnare-4e34cbe.txt`). Flerruts: röd 124 mot 104 på c1ed1f4; skillnaden är åttans d3 miniräknare (byggd
  efter c1ed1f4, typvalets rader utan status per ruta, punkten "Nämnar- och flerruts-grinden" nedan), och
  d2-repetition är borta ur listan (`valruta-flerruts-4e34cbe.txt`). Ingen röd gäller valrutan.

- [ ] **Nämnar- och flerruts-grinden mäter inte sidorna i nytt format.** Sidorna står i grindarnas lista men ger noll
  mätpunkter (`ak7/k4/andelen`, mätt 2026-12-05), och på `ak8/k3/d2-repetition/uppgift.html` räknar nämnar-grinden 12 av
  104 svarsenheter: raderna är dolda tills typvalet är gjort, och proben gör inga typval (flerruts: 4 rader utan status).
  Grindarna är röda på de sidorna; proben behöver lära sig typvalet. 2026-12-08: samma lucka på åttans blandade blad
  (`ak8/k3/d3-miniraknare/uppgift.html`, punkt 6): 12 av 74, de 12 synliga är bladets 12 typval
  (`verktyg/grindlogg/namnare-be0e819.txt`). 2026-12-08 (åttans moment 2 v2): `ak8/k3/d2-repetition` har inget typval
  längre och mäts fullt, 100/100 (`verktyg/grindlogg/rep2-namnare-a33eb15.txt`); kvar med typvalet är åttans blandade
  blad i moment 3. 2026-12-08 (k1 d5): grinden mäter bara uppgiftssidans första blad
  (Multiplikation Blad 1A, 14/14; B-bladet "onåbart"), inte `?moment=&blad=` eller testen; flerruts provar 0 rader.
  Kontroll-svepet och loggningsgrinden når alla 18 blad (`verktyg/grindlogg/d5-*-b796385.txt`). Förslag: låt
  grindarna gå över `verktyg/uppgiftssidor.js` som kontroll-svepet. Inte gjort utan order.

- [ ] **Koppling-grinden är röd med 1 brott: `alg-forenkla-parentes:problem` (k3 d3).** visning.formagaKey
  «problemlosning» ≠ id-suffix «problem», så kortet i navet öppnar ingen drill. Samma brott på HEAD d559c02, före
  2026-12-01 års ändringar. Mätt 2026-12-01 (`verktyg/koppling-grind.js`).

- [x] **Keypad-grinden och dolda bokstäver — BESLUT (Joachim 2026-12-05): bladets bokstäver gäller.** En bokstavsplats
  som bladets `keypadBokstaver` döljer är rätt; alla andra dolda tangenter fäller (KONVENTIONER, "Keypaden är alltid
  helt upplåst"). `keypadBokstaver` skriver bladets bokstäver på keypaden (`data-bokstaver`), och grinden godtar en dold
  bokstavsplats bara efter dem. Hela boken 2026-12-05: 784 ytor, 504 med bladets bokstäver, ingen dold tangent.
  `--sabba siffra` (7 dold), `--sabba dold` (π) och `--sabba bokstav` (x dold utan bladets data) fäller. Stängd.
- [ ] **Keypad-grinden är röd med 4: nians sidor utan mätpunkter (V14).** `ak9/k1/rakna-med-brak-akr9-ova.html`,
  `rakna-med-brak-fordjupning.html`, `rakna-med-brak-ova.html` och `tal-och-berakna-ova.html` står som "känd röd —
  väntar genomgång" i `verktyg/matpunkt.js` (nians struktur inte genomtänkt än). Samma 4 före beslutet ovan. Mätt
  2026-12-05. 2026-12-06: samma 4 efter Delen och Det hela med miniräknare; godkänt av Joachim som kända. 2026-12-07:
  samma 4 efter k1 d1 i nytt format (`verktyg/grindlogg/keypad-f7639eb.txt`); d1:s uppgiftssida mäts, utan brott.
- [ ] **Delkapitel-grinden är röd med 4 fel, alla om testen och `alg-samla:rakna`.** `ak7/k3/d3-forenkla-uttryck`:
  testet "Förenkla uttryck · täcker 1 färdighet" har 0 frågor (ingen testgenerator för `alg-samla:rakna`).
  `ak8/k2/d1-algebraiska-uttryck`: Test 1, 2 och 3 täcker inte `alg-samla:rakna`. Samma 4 på den orörda utcheckningen
  3d0606c, alltså gamla. Står kvar tills k3 d3 tas upp (Joachim 2026-12-06). Mätt 2026-12-06 med grinden ensam
  (`verktyg/delkapitel-grind.js`, 14 min per körning; loggarna i `verktyg/grindlogg/`). Ett
  femte fel i nattens körning (8 h, samtidigt med andra grindar och andra sessioners servrar) kom inte tillbaka när
  grinden kördes ensam: det var samtidighet. Antalet kända skulder varierar mellan körningar (9, 10, 11), eftersom
  drillens upprepningskontroll är slumpad (`div-rakna/storasma`, 7 av 8 distinkta). 2026-12-07: samma 4 fel, 16
  varningar och 11 kända skulder efter k1 d1 i nytt format (`delkapitel-f7639eb.txt`).

- [x] **Åttans k3 momentsidor d1 och d3 och samlingssidan Repetition fälls av notation-, figur- och brytningsgrinden**
  (mätt 2026-12-07, ingen körning av de tre på basen 8785632). `ak8/k3/d1-grundlaggande/index.html` och
  `ak8/k3/d3-miniraknare/index.html`: "inga länkar till uppgiftssidan hittades", båda storlekarna, 4 brott i varje
  grind. `ak7/k3/repetition-taluppfattning/index.html`: V14 "NOLL mätpunkter, utan skäl och utan etikett" i notation-
  och brytningsgrinden. Ingen av sidorna ändrades i d1-flytten (bara versionsmärket). Notation-grinden röd med 9: de
  4 åttan, repetitionen och nians 4 kända. Loggarna: `verktyg/grindlogg/notation-f7639eb.txt`, `figur-e92e549.txt`,
  `brytning-e92e549.txt`. Brytningsgrindens timeout på `ak7/k4/d3-pluggtillprov/uppgift.html?blad=5A` (Chrome svarade
  inte) kom inte tillbaka när sidan kördes ensam (`brytning-k4d3-f7639eb.txt`, grön).
  **Åtgärdat 2026-12-07 (nattens order 1b), i grinden; sidorna rördes inte.** Åttans d1/d3 länkar sjuans blad med djupa
  vägar ("../../../ak7/k4/d1-procent/uppgift.html?…", "../../../ak7/k1/d6-multiplikation/index.html?blad=decimal-a"),
  som upptäckaren (`verktyg/niva-las-upp.js`) inte kände igen. Nu godtas varje relativ väg till en uppgift.html, och en
  länk till en gammal bladsida räknas som funnen (den mäts i grindens egen lista). Upptäckten fristående: inga sidor utan
  länkar. Repetitionssidan är ett prov i bokskalet (inga blad; uppgifterna ritas av provets kärna efter "Starta
  testet"): undantag i notation- och brytningsgrinden med `repprov-karna.js` som bevis (`verktyg/matpunkt.js`). Se
  nästa punkt.
- [ ] **Grindkedjan efter grindluckorna (nattens order punkt 1, mätt på c1ed1f4 2026-12-07/08, en grind i taget,
  `verktyg/grindlogg/*-c1ed1f4.txt`).** Gröna: navram-beteende, figur. Röda, inget undersökt eller ändrat (ingen order):
  - kontroll-svep 20: 16 på `ak7/k2/d3-forlanga-forkorta` (luckan i svepet, punkten under Äldre kö) och nians 4 kända.
    ~~Svepet läser bara `Sidor.blad()`, så uppgiftssidorna i nytt format mäts inte där.~~ **Rättat 2026-12-08 (svar
    punkt 5):** svepet mäter varje moment, blad och variant på uppgiftssidorna i nytt format (301 adresser på 12 sidor,
    `verktyg/uppgiftssidor.js`), se punkten "Kontrollera ger bort facit i valrutan" nedan.
  - flerruts 104: rader som räknas men inte provas, på `ak8/k1/*` (addsub-brak, div-brak, grundpotenser, potenser,
    negativa-tal, rakna-med-brak, tiopotenser), `ak7/k4/d1-procent/uppgift.html` (Procent och byta form) och
    `ak8/k3/d2-repetition/uppgift.html` (typvalet, punkten "Nämnar- och flerruts-grinden" ovan; borta 2026-12-08, v2 har
    inget typval: flerruts provar 52 rader, grönt).
  - nämnare 6: d2-repetition 12/104 (typvalet, samma punkt; 2026-12-08 med v2: 100/100, grönt), `ak7/k1/d8-avrundning` "Avrunda miniräknarens svar"
    53/60 och 52/60 ("allt fyllt ur data men 53 av 60"), och en ny V14-nolla: `ak7/k3/d5-problemlosning-nyformat/uppgift.html`
    gav noll mätpunkter utan skäl. **Utrett 2026-12-08 (svar punkt 5): grindens lucka, inte sidans.** Sidan ritar sina
    blad med ProbBlad och ProbBlad2 (`.prob-kort`), inte med bladkärnans `.ovn-sheet`; nämnar-grindens prob för sjuan
    letar bara `.ovn-sheet` och hittar inget. Proben som kan `.prob-kort` (`PROBE_D5`) mätte den gamla d5-sidan och
    används inte sedan den sidan lämnade grindarna. Sidan själv: Kontrollera finns, "Du har löst 0 av 6 uppgifter" och
    6 synliga svarsytor på Följa instruktion 1A. Fråga till Joachim: ska `PROBE_D5` lära sig sidans adresser
    (`?typ=…&blad=A|B`, testen och de blandade bladen)? Sidan står också utanför kontroll-svepet (ingen MOMENTEN-karta).
  - ~~loggning 36, alla på `ak7/k3/d3-forenkla-uttryck-nyformat/uppgift.html` (moment parenteser)~~ **Utrett och
    rättat 2026-12-08 (Joachims svar punkt 1): felet låg i proben, inte i rättningen.** Mellanledet utan parentes
    (`data-parentesmellan`) har inget eget facit, så proben skrev "undefined" i det. Rättningen är riktig: tomt
    frivilligt led räknas inte, rätt led blir rätt, fel led blir fel. Proben skriver nu kärnans facit för ledet
    (`MellanledRattare.facitTermer`, som facitvisningen). k3 d3 nytt format: 52 sidor, 1266 försök, grönt; sabotagen
    tyst, dubbel och nod fäller.
  - ~~smalruta 1838 (1810 före 1c, nu fler sidor mätta): samma ruttyper som förut (bråkceller, `fr-ruta`, mellanled,
    `ml-cell`); `ovn-in` klipper "tiotal" på `ak7/k1/d6-multiplikation`; `brak-cell` på procentens uppgiftssida
    (`andelen_mr` 2A, `blad=1A`); `forlang-in` (fast, 42 px, kapitel 2:s bråksidor). Kedjan mätte c1ed1f4, före k1 d2–d4 och åttans
    blandade blad; deras egna mätningar står i punkterna för d2, d3 och d4.~~ **Rättat 2026-12-10 (order Breda rutor):
    smalruta grönt i hela boken, 58 ruttyper på 397 sidor** (`verktyg/grindlogg/vaxer-smalruta-32b3cd8.txt`), se punkten
    "Alla svarsrutor växer" nedan.
  - notation 4 och brytning 4: nians fyra kända. Åttans k3 d1/d3 och repetitionssidan fälls inte längre (1b).
- [ ] **Notation- och brytningsgrinden mäter inte repetitionsprovets egen rendering** (efter "Starta testet", `rp-*`).
  Provets facit och innehåll mäts av `repprov-grind.js`; brytningen och notationen i provet är omätta. Mätt 2026-12-07.

## Repetitionsprovet (order 2026-12-05)

- [x] **Versionsmärkning för hela boken — BESLUT (Joachim 2026-12-05): ja.** Alla 104 sidor med lokala skript och css
  (också kapitelsidorna) har `?v=<md5-märke>` på sina 1 367 länkar; `verktyg/versionsmarkera.js` kontrollerar alla sidor
  och fäller en ändrad fil utan nytt märke (KONVENTIONER §2, VERSIONSMÄRKTA LÄNKAR). Stängd.
- [x] **Filer som laddas i kod — BESLUT (Joachim 2026-12-05): ja, enligt förslaget.** `--skriv` skriver registret
  `js/versionsmarken.js` (205 filer → märke); drillens bankfiler, ramens bank-läge och blad-css från
  ovamer-k2-mult-ak8.js får `?v=` ur registret, och css-filernas tre `@import` är märkta i css-filen. Grinden
  kontrollerar registret, `@import` och att registret laddas före koden; en ändrad bankfil utan nytt märke fäller.
  F5-prov på Pages med en ändrad bankfil: drillen fick den nya filen (KONVENTIONER §2). Stängd.
- [ ] **Provsidans `innehall/prov.js` laddas utan märke (öppen, kvar som den är).** bok.js laddar den och ändras inte
  (byte-identisk med Fysikbokens). Filen är bara stubben `Bok.niva('prov', RepprovBok.bokdata())`; innehållet står i
  märkta filer, och repprov-grind (PROVSTUBBEN) fäller om stubben får eget innehåll. Ett nytt bokskal med innehåll i
  `innehall/` (texter, nivåer) blandas fortfarande vid F5; ska det märkas behövs ett beslut om bok.js.
- [x] **Provets 20 uppgifter — byggda ur Repetition-taluppfattning-ak7-v2.docx (Joachim 2026-12-05: "bygg från docs
  filen nu, facit är kontrollerat av chatten som byggde det").** Ordagrant, med innehållsfilens bilder och exempel;
  filen ligger i `doc/innehall/repetition-taluppfattning-ak7/`. Stängd.
- [x] **Momentens löv — AVSTÄMDA (Joachim 2026-12-05).** Ingen md-fil kommer: provet är byggt från Joachims docx,
  och facit är kontrollräknat av ramverkschatten. Löven är avstämda mot K1_TAXONOMI: Tallinjer och decimaltal =
  `position:rakna` (1–3), `position:resonera` (4), `position:enhet` (5), `position:begrepp` (6); Avrundning =
  `avr-avrundning:begrepp` (enda lövet); Överslagsräkning = `avr-overslag:rakna` (enda lövet). Stängd.
- [x] **Uppgift 12 — BESLUT (Joachim 2026-12-05): "Primtalsfaktorisera talen. Gör faktorträden."** Byggt. Stängd.
- [x] **Det jag lade till — GODKÄNT (Joachim 2026-12-05).** "Minsta"/"Största" i 16, "38 + 26 + 29 ≈" i 19, intervallen
  i 18 och mellanledsregeln i 10–11 (KONVENTIONER REPETITIONSPROV). Överslagen i 18 och 19 kräver nu ett led med
  avrundade tal före svaret (ÖVERSLAGSREGELN); ett exakt svar ensamt är fel. Stängd.
- [x] **Momenten i mockupen — BESLUT (Joachim 2026-12-05): ett moment i provet är en grupp av befintliga löv.** Inga
  nya noder. Momentnamnen kommer från mockupen, poängen summeras per moment och varje uppgift loggar på sitt eget löv
  (KONVENTIONER REPETITIONSPROV, MOMENTEN). Byggt: `moment: [{ namn, lov }]` i provets data; repprov-grind prövar
  grupperna. Stängd.
- [x] **Faktorträdets uppdelningar — BESLUT (Joachim 2026-12-05): varje uppdelning måste stämma.** 18 → 3 · 5 är fel,
  också om primtalen till sist ger 18. Byggt i `faktortrad.js` och i KONVENTIONER; repprov-grind rättar Joachims
  sabotage 18 → 3 · 5, 5 → 2 · 3 som fel. Stängd.
- [x] **En tom uppgift — BESLUT (Joachim 2026-12-05): loggas inte, men ger 0 poäng i provet.** Så fungerar provet;
  repprov-grind och kontroll-svepet prövar det. Stängd.
- [x] **Ny elevtext: 1 333 mallar i elevtext-låset — Joachim godkänner dem själv (2026-12-05).** Stängd här. Andra
  omgången 2026-12-05: +31 mallar, innehållsfilens rubriker och frågor ordagrant och "Exempel" (exempelprovets
  rubriker är borta). Provets ram, 43 mallar
  (`repprov-bok.js` 29, `faktortrad.js` 8, `kapitel-lista.js` 6):
  - knappar och rubriker: Starta testet, Fortsätt testet, Visa resultatet, Avsluta provet, Ja, avsluta och rätta,
    Nej, fortsätt, Klart!, Innehåll, Poäng per moment, Repetition, Resultat · {namn};
  - texter: "Ett test för att repetera äldre moment. …" (mockupen), "Är du klar med testet?" och "När du avslutar …"
    (ordern), "Du behöver träna mer på: " (ordern), "Du kan göra testet igen {tid}.", "Resultatet visas här när du har
    avslutat testet.", "Du har full poäng på alla moment." (min formulering, för ett prov utan moment under grönt);
  - rader: "{n} uppgifter · {p} poäng", "Miniräknare: av — huvudräkning" (mockupen), "Miniräknare: på", "{n} uppg",
    "Uppgift {upg} av {n}", " / {max} poäng";
  - faktorträdet: Tryck på ett tal:, Dela upp, Ta bort delning, Primtal, primtal;
  - kortet: Test, Starta, Fortsätt, Resultat, "{n} uppgifter · {p} p · rättas vid avslut", "Kan göras igen {tid}".

  Momentens namn, 6 mallar, ur mockupen (Tallinjer och decimaltal, Mult/div med 10, 100, 1000, Talsorterna var för sig,
  Avrundning, Överslagsräkning, Primtalsfaktorisering).
  Exempelprovet, 7 mallar (titel, kortets beskrivning och uppgifternas fem rubriker); de byts med innehållsfilen.
  Bokskalets kopia (`js/bok/bok.js`), 13 mallar från Fysikboken.
  De flesta syns inte i provet (nivånamnen, Djupdykning, Stödbok); "Tillbaka till delkapitlet (Esc)" är Stäng-knappens
  tooltip och leder till kapitelsidan. Kopian ändras inte (KALLA.md).
- [ ] **Keypaden täcker nederdelen av uppslagets andra sida; Joachim tittar.** Keypaden är hel och upplåst (KONVENTIONER §3) och
  för bred för marginalen. Den står därför nederst på den sida i uppslaget som eleven inte skriver i, medan en ruta har
  fokus: cirka 390 × 175 px vid 1366 × 633. Står det en uppgift där, flyttar keypaden när eleven trycker i den. Med 20
  uppgifter kan den täcka text som eleven vill läsa under tiden. Mätt 2026-12-05.
- [x] **Mindre text och en samlingssida (order 2026-12-06) — byggd.** Kapitelsidans kort heter bara "Repetition" (guldkant,
  Test) och öppnar `ak7/k3/repetition/`, som listar kapitlets repetitioner ur sin data (`repetitioner: [{ prov, fil }]`,
  en datafil per repetition). Raden har namnet (`namn` i provets data) och en knapp; under spärren "Kan göras igen sön
  6 dec 14.32". Provsidans Stäng/Esc leder nu till samlingssidan. Kortets gamla rad (antal, poäng, "rättas vid avslut")
  och provets `sub` visas inte längre; `sub` står kvar i datan. KONVENTIONER REPETITIONSPROV är ändrad. Stängd.
- [x] **"Fortsätt" på samlingssidans rad — BESLUT (Joachim 2026-12-06): ja, för ett prov som är påbörjat men inte
  avslutat.** Eleven kommer tillbaka till sina sparade svar; rättningen sker fortfarande bara vid avslut. Prövat i
  webbläsaren (1366×768 och 1366×633): Starta, skriv 4,7 i 1 a, samlingssidan visar "Fortsätt", provsidan "Fortsätt
  testet", rutan har 4,7 och är öppen, inget försök loggat. repprov-grind prövar raden i läget påbörjat. KONVENTIONER
  REPETITIONSPROV. Stängd.
- [x] ~~**Elevtext: alla 1 711 ogodkända mallar i en fil, per sida (Joachim godkänner sida för sida).**
  `elevtexter-att-godkanna.md` i Hämtade filer (2026-12-06): 86 rubriker, nyast först, med fil, rad och en
  kryssruta "- [ ] Godkänd" per rubrik (inga kommandon i filen, Joachim 2026-12-06). Joachim kryssar och kommenterar;
  på "godkänn elevtexterna" körs `verktyg/elevtext-lista.js --godkann`, kommentarerna förs in här som ändringar att
  göra och en ny fil läggs i Hämtade filer (KONVENTIONER §4). Låset är inte ändrat. Bland dem 10 nya mallar från samlingssidan: `repprov-samling.js`:
  Repetition, ← Kapitel {n}, Starta, Fortsätt, Resultat, "Kan göras igen {tid}" och sidans ram (Matematikbok,
  Årskurs {n}, Kapitel {n}, Åk {n}, Digitalt läromedel i matematik); `kapitel-lista.js`: Repetition; provets data:
  Taluppfattning. Elevtext-låset står på 1 711 nya mallar. 2026-12-08, efter k1 d4 och d5 i nytt format: 2 504 nya
  och 160 borttagna (d5:s blad, test och banker väntar på godkännande som de andra). Efter åttans moment 2 v2: 2 663 nya
  och 239 borttagna (v2:s texter nya, v1:s typvalstexter borta). Efter k1 d4 v2 (2026-12-09): 2 670 nya och 239
  borttagna (d4 v2:s nya texter, bland dem "Räcker grädden?" och "Hur mycket grädde blir över?"). Efter k1 d6
  (2026-12-09): 2 708 nya och 250 borttagna (`verktyg/grindlogg/d6-elevtext-bfeaf4d.txt`). Efter k1 d7 (2026-12-10):
  2 739 nya och 254 borttagna (`verktyg/grindlogg/d7-elevtext-620c72d.txt`).~~ **Rättat 2026-12-11 (order Elevtextlåset):** alla nuvarande texter godkända som utgångsläge (`elevtext-grind.js --uppdatera`). Texter som står ordagrant i en innehållsfil räknas som godkända; Codes egna texter sedan 2026-12-06 står i granskningslistan (ÖPPEN PUNKT: granskningslistan).

## Nattens beslut 2026-12-10, att utvärdera

Nattordern (Joachim 2026-12-10) gav mandat att fatta egna beslut där ordern inte räcker. Varje beslut står här med skäl
och hur det backas.

**Utvärderat (Joachim 2026-12-11): N1–N31 godkända, utom N20**, som fick en egen text (se N20). Svaren på de öppna
punkterna står vid punkterna nedan.

**Del 1, kapitlet Terminsprov (ramen)**
- [x] **N1. Kortet i `ak7.html` har inget kapitelnummer; det säger "Prov".** Skäl: kapitlen behåller sina nummer (ordern),
  och "Kapitel 5" mellan 3 och 4 vore fel. Geometri (6), Statistik (7) och Läsårsprovet (8) är orörda, så numren hoppar
  från 4 till 6. Backa: ge kortet `nr` igen (fältet `nr:null` i `KAPITEL`), raden `card-num` visar då "Kapitel n".
- [x] **N2. Adressen är `ak7/terminsprov/`, och kortet öppnar momentsidan direkt** (ingen kapitelsida `ak7-k5.html`).
  Skäl: ordern säger att formen är momentsidan; en kapitelsida med ett enda kort vore ett extra klick. Backa: en
  kapitelsida med ett kort som leder hit.
- [x] **N3. Bokraderna heter "Bok 1 Positionssystem" …**, som "Blad 1" på andra momentsidor. En bok utan innehåll står
  grå med "Kommer senare" (skalets `is-kommer`), Algebra-fältet med "Kommer senare". Backa: texten i `FALT`
  (`ak7/terminsprov/index.html`). **2026-12-11:** Algebra-fältet har sina fem böcker (order Terminsprov Algebra), och
  "Kommer senare" står inte längre där.
- [x] **N4. Mina kunskaper visar kunskapsläget för kapitel 1 (Taluppfattning) och kapitel 2 (Bråk)**, de kapitel
  böckerna repeterar och loggar till. Backa: listan `mina` på sidan.
- [x] **N5. Momentsida-grinden: Terminsprovet står i `UTAN_METOD`**, som Plugg till prov (beviset `utanTraning: true`
  i sidans källa). Backa: ta bort raden i `verktyg/momentsida-grind.js`.
- [x] **N6. En boksida för alla böcker, `ak7/terminsprov/bok.html?prov=<id>`**, och A och B som två prov (`<bok>-a`,
  `<bok>-b`) i en datafil per bok; växeln Bok A / Bok B står i bokens topplist (byggs i del 3). Skäl: tjugo provsidor
  med samma innehåll vore tjugo kopior. Backa: en mapp per bok som `ak7/k3/repetition-taluppfattning/`.

**Del 2, d8:s småsaker**
- [x] **N7. Bankens åttonde form (tusendelar) drar ett tal mellan 0 och 1 med tre decimaler och avrundar till
  hundradelar** (0,467 ≈ 0,47). Skäl: "två till tre decimaler, enligt talregeln" — ett tal med högst tre decimaler är
  redan avrundat till tusendelar, så formen kan inte både ha tusendelar och talregelns decimaler. Bankens egen uppgift
  8 (0,0952 till tusendelar) står kvar ordagrant. Backa: `DRA.dec(0.001, 4, 4)` i `LOV.avrundning`
  (`blad-k1-d8-metod.js`).
- [x] **N8. "Nästan – avrunda först i sista steget" visas när svaret har decimaler, eller när talet i uppgiftens rad
  är ett decimaltal** (7,483 till heltal: 8 ger "Nästan"; 4 872 till tiotal: 4 871 ger facit). Skäl: "när det finns
  decimaler att avrunda"; Petras 37,46 ≈ 37,5 ≈ 38 är just det fallet. Kärnan läser radens text (`avrundatBesked`).
  Backa: villkoret `d === 0` i `avrundatBesked` (`blad-karna-b.js`).
- [x] **N9. Termer och faktorer byter plats i kärnans `jamforMellan`, alltså på alla överslagsrader och
  mellanledsrader**, inte bara d8: d10 och k3 d7 (överslag, ett led) och d2 och d10 (`mellan`, talsorterna) godtar nu
  också termerna i annan ordning. Ett led med minus eller parentes jämförs som förut (k3 d7:s "−6 + 2"). Skäl: regeln
  gäller överslagsraden, och raderna delar rättning. Backa: villkor på radtyp i `jamforMellan`. Kommatecknen
  normaliseras nu alla, inte bara det första.

**Del 3, Terminsprov Taluppfattning (sex böcker i A och B)**
- [x] **N10. Varje uppgift har sitt moment (`moment: '<namn>'`), innehållsfilens avsnitt.** Skäl: momenttabellerna har
  samma löv i flera moment (bok 2: `add-rakna:rakna` i tre), och kärnan valde förut momentet efter lövet. Grinden
  godtar ett löv i flera moment bara om varje uppgift på lövet har sitt moment. Backa: `if(u.moment)` i
  `Repprov.momentAv` och fältet i datafilerna.
- [x] **N11. Metodledsregeln: ledet ska ha ett räknetecken och får inte vara frågan själv** (296 + 147 = 443 och
  443 = 443 är fel), men frågan i annan ordning räknas som ett led (147 + 296 = 443 är rätt). Skäl: ordern säger "minst
  ett led före svaret"; att skriva om frågan är inget led, som i mellanledsregeln. Omkastningen är själva metoden i
  "Räkna smart" (37 + 63 + 48), så den kan inte fällas generellt. Backa: `harMetodled` i `repprov-karna.js`.
- [x] **N12. Varje led har uttryckets värde också i mellanledsregeln, också med ≈ mellan leden.** Skäl: röktestet
  kräver att en kedja med ett led av fel värde är fel; med = fällde kedjan det redan, med ≈ inte. Gäller också
  repetitionsprovet Taluppfattning (inget av dess facit ändras). Backa: `ledenHarVardet` i mellanledsraden i `rattaDel`.
- [x] **N13. Etiketter och meningar (`likhet: false`) står med rutan efter, utan =:** talnamnen ("arton tusendelar"),
  "Vilket värde har siffran 4?" (talet), "3,9 och 4", "Minsta"/"Största" och problemlösningens frågor (ingen fråga i
  rutans rad, uppgiftens text står i rubriken). Grinden räknar inte en etikett som ett uttryck ("7 438" är inte frågan
  7438). Backa: `likhet` i generatorn (`delAv`).
- [x] **N14. Överslagsuppgiften i problemlösningen (bok 6 uppg 11) har facits uttryck "19 · 48" före rutan**, som "38 +
  26 + 29" i repetitionsprovet. Skäl: överslagsregeln jämför ledet med uppgiftens tal. Backa: tom `fraga`.
- [x] **N15. Talföljderna (bok 1 uppg 7) är luckor utan =;** grinden prövar att talen har samma steg (ny kontroll i
  `repprov-grind.js`, ingen ny form). Backa: kontrollen TALFÖLJD.
- [x] **N16. Spärren: grinden godtar `sparrTimmar: 0`** (provet kan startas igen direkt); förut krävde den en spärr.
  Backa: grenen INGEN SPÄRR i `repprov-grind.js`.
- [x] **N17. Växeln Bok A / Bok B står i rälen (topplisten på smal skärm)**, inte i topplisten som N6 sa: bokens
  topplist syns bara på smal skärm. Rälens rubrik är "Terminsprov" (`rail`), raden ovanför titeln "Terminsprov ·
  Taluppfattning" och titeln "Positionssystem · Bok A". Växelns knappar ser ut som bladens `.blad-nav-btn` men har en egen klass (`rp-vaxel-knapp`): keypad-grinden klickar varje `.blad-nav-btn` för att byta blad, och växelns länk lämnade sidan mitt i mätningen. Backa: `vaxel` i `RepprovBok.oppna`, `rail`/`overrad`/`kortTitel`
  i datan.
- [x] **N18. Datafilerna är genererade ur innehållsfilerna** (generatorn finns inte i repot; den läser tabellen
  Momenten, uppgifterna med ‹löv›, facit och märkningen). Skäl: tolv prov för hand vore tolv chanser till skrivfel.
  Backa: inget att backa; filerna kan redigeras för hand.
- [x] **N19. Tallinjebilderna (bok 1 uppg 6 A och B) är ritade i provet Taluppfattnings stil** (vit, svart axel, röda
  pilar), med ett streck per hundradel och långa streck vid de utskrivna talen; pil C pekar mitt mellan 3,51 och 3,52
  (B: 5,81 och 5,82). Backa: bilderna i `ak7/terminsprov/bilder/`.
- [x] ~~**N20. Startuppslagets text och resultatets knapp är repetitionsprovets** ("Ett test för att repetera äldre
  moment …", platshållaren "Träna på detta i dagens uppgift →").~~ **Rättat 2026-12-11 (Joachim: "startsidan i
  Terminsprov får en egen text i stället för repetitionsprovets"):** startuppslaget säger "Öva inför terminsprovet.
  Skriv dina uträkningar i rutorna. Provet rättas när du avslutar." (`TEXT.startTerminsprov` i `repprov-bok.js`;
  sidan öppnar boken med `start: 'terminsprov'`). Repetitionsprovet har sin text som förut. Resultatets knapp är
  oförändrad (ordern gällde startsidan).

**Del 4, bråk i fria rutan (format A)**
- [x] **N21. Svaret sparas som text med bråken inom hakparentes** (`[3/4]`, blandad form `2[1/3]`, k2 d7:s bråk
  `[([3/4])/([1/2])]`), och sidan bygger de staplade bråken igen ur texten. Skäl: bladens bråkruta bär uttrycket som
  "21/3" för 2 1/3, och det går inte att skilja från 21/3; provets svar sparas mellan besöken. Bladens kod är orörd.
  Backa: `serialisera`/`sattSvar` i `repprov-bok.js` och `brakText` i kärnan.
- [x] **N22. Formerna:** enklaste form och blandad form godtar ett heltal när värdet är helt; bråkform godtar likvärdiga
  bråk (15/20 för 3/4); decimalform godtar ett heltal; tal godtar heltal och decimaltal men inte ett bråk. Skäl:
  innehållsfilens definitioner (enklaste form: täljare och nämnare utan gemensam faktor; blandad form: bråkdelen mindre
  än 1 och i enklaste form). Backa: tabellen `FORMER` i `repprov-karna.js`. **Ändrat 2026-12-11 (Joachim: "svaret
  ska vid beräkning alltid vara i enklaste form och då ska svaret vara i blandad form om bråket är större än 1"):**
  enklaste form är blandad form när värdet är större än 1; 7/4 är fel, 1 3/4 rätt. Alla facit med enklaste form är
  mindre än 1, så ingen datafil ändras.
- [x] **N23. Beskedet "Skriv svaret i <form>" visas efter avslut, under rutan**, bara när formen är delens enda fel;
  för formen tal: "Skriv svaret som ett tal" ("i tal" är inte svenska). Skäl: provet rättas först vid avslut och har
  inga besked per ruta i övrigt. Beskedet visar alltså att värdet var rätt. Backa: `rp-besked` i `ritaRutor`.
- [x] **N24. Handskrivet 3/4 och 2 1/3 och "av" som gånger gäller bara bråkprov** (`brak: true` på provet), så att
  Taluppfattnings tal med mellanrum (1 000) läses som förut. I ett bråkprov är också ett handskrivet / ett bråkstreck,
  inte ett räknetecken: "28/4 · 3" har ett räknetecken (skriv 28 : 4 · 3 för två). Ett staplat bråk är alltid ett
  bråk, också i Taluppfattning (bråkknappen fanns redan där). Backa: flaggan `brak`.
- [x] **N25. Chrome i bakgrunden uppdaterades i natt (158.0.8127.108 väntar på omstart), och headless-Chrome slutade
  svara runt 23.19.** (Joachim 2026-12-11: inget att göra; kör med Edge tills Chrome har startats om.) Proberna och grindarna efter det kördes med Edge (`CHROME=…/msedge.exe`, samma Chromium;
  `verktyg/cdp-kor.js` läser `CHROME`). Inget i repot är ändrat för det. Backa: starta om Chrome, så kör grindarna som
  förut.
- [ ] **Om mätningen av del 4 (ingen åtgärd):** del 4 och del 5 delar kärnan, bokens fil, grinden och sidproben, så
  del 5:s stöd i dem (delade noder och STORE-REGELN, N27, kvoten som staplat bråk, `visa`) följer med i del 4:s commit;
  det är verkningslöst utan bråkdata. Del 4:s webbläsargrindar (natt4-*) kördes medan del 5 byggdes i samma träd;
  repprov-grinden och Taluppfattnings rök kördes om på del 4:s slutliga träd (natt4-repprov-slut, natt4-rok-tal-slut).
  Elevtext-loggen (3072 nya) räknar redan Bråk-texterna. Del 5:s filer (datan, bilderna, sidans skript) kom i del 5.

**Del 5, Terminsprov Bråk (fyra böcker i A och B)**
- [x] **N26. Två löv i en tagg:** uppgiften loggar på det första lövet (‹brak-forlanga, bd-forlang› → brak-forlanga).
  Med ‹brak-add, brak-sub› och bokstavsdelar loggar varje del på lövet för sitt tecken (+ → brak-add, − → brak-sub).
  Skäl: provet loggar ett försök per uppgift och löv, och de andra paren (tillbrak/hundra, lika/riktmark, mgn/likformig,
  div-bb/div-inv) går inte att skilja säkert per del. Backa: generatorn (`uppgiftAv` i genbrak.py) och datafilerna.
- [x] **N27. Metodled i bråkprov:** ett led före slutsvaret räknas också utan räknetecken, om det varken är frågan eller
  slutsvaret (5/12 + 1/12 = 6/12 = 1/2). Skäl: facit i bok 2 uppgift 2 och bok 3 uppgift 1 har sådana kedjor, och med
  bråkstrecket oräknat hade facit självt underkänts. "5/12 + 1/12 = 1/2" och "1/2 = 1/2" är fortfarande fel. Backa:
  `harMetodled` i `repprov-karna.js`.
- [x] ~~**N28. bd-forlang:rakna står inte i bok 1:s moment** "Förlänga och förkorta".~~ **Rättat 2026-12-11
  (Joachim: "lägg bd-forlang:rakna till K2:s delatMed och generera om bok 1:s moment"):** noden står i `brak-byta.delatMed`
  i `k2-taxonomi.js`, och bok 1 (A och B) har den i momentet. Joachim godkände 2026-12-11 att lövet därmed också syns
  som en färdighetsrad i K2 Del 2 Byta form och som en rad under Byta form i K2:s självskattning och kunskapsläge.
  Uppgift 5 loggar fortfarande på brak-forlanga (N26).
- [x] **N29. "Svara i … form." står efter rutan** (delens `enhet`, som enheten i Taluppfattning), och frågan står utan
  den. Backa: generatorn.
- [x] **N30. Kvoten "(4/5) / 7" ritas som k2 d7:s staplade bråk** med visningens markup (`.ovn-kbrak-visa`, som i åttans
  d8), i `repprov-bok.js` (`kvotFraga`), bara i bråkprov. Backa: `kvotFraga`.
- [x] **N31. "Vilket …"-frågorna (bok 1 uppgift 8, bok 3 uppgift 9) och lästalen har rutan utan =** ("4/7 = 7/4" hade
  varit fel matematik). Backa: generatorn (`likhetAv`).
- [x] ~~**ÖPPEN FRÅGA: bok 1 uppgift 10, tallinjen** ("Svara i bråkform eller blandad form", facit binder formen
  per pil).~~ **Besvarat 2026-12-11 (Joachim):** "svaret ska vid beräkning alltid vara i enklaste form och då ska svaret
  vara i blandad form om bråket är större än 1". Facit står kvar: A 3/4, B och C i blandad form; 5/4 för B är fel med
  beskedet. Ingen ny form i FORMER; enklaste form kräver nu blandad form över 1 (N22).
- [x] ~~**ÖPPEN PUNKT: rälens boknamn bryts mitt i ordet**~~ **Rättat 2026-12-11 (Joachim: "bryt aldrig mitt i ett
  ord"):** namnet bryts bara mellan orden och raden blir högre; ett ord som ensamt är bredare än rälen (80 px) krymps på
  just den raden (`railNamn`/`passaRailNamn` i `repprov-bok.js`, `.rp-rail-ord` i `repprov.css`). Rälen är kolumnens
  bredd, inte det längsta ordets. Vid 1366×768 krymps Positionssystem (0,85), Grundförståelse (0,8) och Multiplikation
  (0,875); samma räl i Repetition Taluppfattning krymper Taluppfattning (0,875), som förut bröts mitt i ordet.
- [x] ~~**ÖPPEN PUNKT: elevtexterna.** Elevtext-låset har 3072 nya mallar (Taluppfattning och Bråk, rubriker, frågor,
  "Svara i … form.", "Skriv svaret i …"). De väntar på "Godkänn elevtexterna". 2026-12-11: 3073, med terminsprovets
  starttext (N20). 2026-12-11, efter Algebra: 3271 nya och 268 borttagna (`verktyg/grindlogg/alg-elevtext-9a2e40e.txt`),
  med algebraböckernas rubriker, uppgifter och facit och radrutornas "+ Ny rad" och "rad i lösningen" (A14). Efter bok 1 v2
  (2026-12-11): 3275 nya och 268 borttagna (`verktyg/grindlogg/tp1-elevtext-d5885a8.txt`), med "Avsluta och rätta" och bok 1:s
  nya texter (T5). Efter A9 (2026-12-11): 3279 nya och 268 borttagna (`verktyg/grindlogg/a129-elevtext-f3273ba.txt`), med
  radernas fyra besked efter avslut (`TEXT.radKlar`, `radFel`, `radPagang`, `radForFa`; ekvationssidans texter, A9e). Efter A1
  (2026-12-11): 3278 nya och 268 borttagna (`verktyg/grindlogg/a1b-elevtext-70cc20d.txt`): stickfigurens bildtext
  "figur {n}" ny (som bladens), Mönster uppgift 4:s figurtext i A och B borta (figuren ritas).~~ **Rättat 2026-12-11 (order Elevtextlåset):** alla nuvarande texter godkända som utgångsläge (`elevtext-grind.js --uppdatera`). Texter som står ordagrant i en innehållsfil räknas som godkända; Codes egna texter sedan 2026-12-06 står i granskningslistan (ÖPPEN PUNKT: granskningslistan).
- [x] **Order Elevtextlåset (Joachim 2026-12-11).** (1) Alla nuvarande texter godkända som utgångsläge: 244 filer, 6 911
  mallar (`elevtext-grind.js --uppdatera`); den gamla listan i Hämtade filer (2 130 texter, inga kryss eller kommentarer)
  tömd. (2) KONVENTIONER: en text som står ordagrant i en innehållsfil i `doc/innehall` räknas som godkänd (raden om
  elevtext, §4). (3) `elevtext-grind.js` (`iInnehall`, avsnittet INNEHÅLLSFILERNA) och `elevtext-lista.js` (listan och
  `--godkann` använder samma prövning; `--sedan <datum>`). Av dagens 6 911 mallar står 4 488 i en innehållsfil. KOPIORNA
  (A9) står kvar. (4) Granskningslistan skriven (ÖPPEN PUNKT: granskningslistan).
- [x] ~~**ÖPPEN PUNKT: granskningslistan (2026-12-11).** `elevtexter-att-godkanna.md` i Hämtade filer har 152 texter som Code
  har skrivit eller ändrat sedan 2026-12-06 och som inte står i någon innehållsfil, under 30 rubriker, per sida. Alla är
  godkända i låset (utgångsläget); ett kryss betyder "läst, får stå", en kommentar förs in här som en ändring att göra
  ("godkänn elevtexterna"). Urvalet går på git blame: en äldre text på en rad som ändrats efter 2026-12-06 kommer med.
  Några punkter är låsets egna extraktionsrester, inte text eleven läser: `{}flerled{}bada{}…` och
  `{}bada{} = {}forl{}…` i `blad-k1-d4-moment.js` (fältet `fraga:` i kod) och dubbletterna med `{}` först
  (`{}Positionssystemet`, `{}Repetition`, `{}Taluppfattning`).~~ **Stängt 2026-12-13 (Joachim: "jag godkänner allt"; han granskar texterna i den digitala boken medan eleverna arbetar).**
- [ ] **ÖPPEN PUNKT (2026-12-11, inget beslut): yt-kontraktet är rött på K2 Byta form, bladet Bråk ↔ decimal** (8 ytor:
  AUTOSPACE, "3+4" blir inte "3 + 4" i bråkcellen `friv-t`). Felet fanns före nattens arbete (samma 8 på b4f4522 och på
  fa6bda7); det märktes när grinden kördes på sidan för N28. Inte ändrat: utanför ordern. Logg:
  `verktyg/grindlogg/morgon-yt-k2d2-fa6bda7.txt`.

## Terminsprov, Joachims genomgång av Taluppfattning bok 1 (2026-12-11)

Bok 1 ersatt med v2 (`doc/innehall/plugg-slutprov-taluppfattning-1-positionssystem.md` och `-B.md`), datan genererad
om: uppgift 3 svar med ord, uppgift 14 a–d (de tre första primtalen, markera primtalen, de gamla a och b som c och d),
uppgift 16 ny mening.

- [x] **Rätta-knappen och faktorträdet: orsaken var att boken inte var startad.** Före "Starta testet" är rutor och träd
  låsta och rälens "Avsluta provet" dold; efter start fungerade båda, också i provet Taluppfattning, som inte heller
  hade någon knapp sist. **Joachim 2026-12-11 (fråga i terminalen): "Öppen direkt + knapp sist".** Terminsprovets
  böcker startas när de öppnas (`direkt: true` i `ak7/terminsprov/bok.html`), och resultatsidan har "Avsluta och
  rätta" under ett pågående försök. Repetitionsprovet är oförändrat. Faktorträdet är repetitionsprovets
  (`faktortrad.js`), oförändrat, med reglerna där.
- [x] **T1. En gjord bok startas inte om när den öppnas:** den visar sitt resultat och de låsta svaren, och
  startuppslagets "Starta testet" gör den igen (som förut). Skäl: annars försvinner resultatet när eleven öppnar boken
  för att titta på det. Backa: villkoret `!st0.senaste` i `oppna` (`repprov-bok.js`).
- [x] **T2. Ordsvaret godtas också utan mellanslag** ("4hundratal"), eftersom bladens `jamforFritext` tar bort alla
  mellanslag. Värdet som tal (400) är fel ("Svara med ord"). Knappsatsen står kvar vid rutan; ordet skrivs med
  tangentbordet (rutan har inputmode text, så surfplattans tangentbord öppnas). Backa: `rattaOrd` i kärnan.
- [x] ~~**T3. Markera: valrutans stil står som en kopia i `repprov.css`** (`.repprov-sida .rp-markera .valruta-btn`), eftersom
  provets sida inte laddar bladens stilfiler (de har globala regler för `.ovn-in` och `.brak`). Klassnamnen och
  beteendet (ett tryck markerar, ett till tar bort) är bladens. Backa: reglerna i `repprov.css`.~~ **Rättat 2026-12-11 (Joachim: "Kopiera inte bladens stil till provets stilfil. Ladda bladens
  stilfil … och ta bort kopian"):** `ak7/terminsprov/bok.html` laddar bladens `ak7-k1blad-kanon.css` och `karna-b-grund.css`
  (valknapparnas grundform står i den ena, det markerade läget i den andra), och kopiorna är borta ur `repprov.css`, också
  algebrafigurernas (`af-*`, samma regler som i `ak7-k1blad-kanon.css`). Kontrollen: beräknad stil och läge för varje
  element på varje uppslag i sju böcker före och efter. Identiskt utom uppgift 14:s uppslag, där valknapparna har
  bladens stil och 14c–d flyttats 4 px nedåt. Skärmbild: `bok1a-uppg14-bladstil-1366x768.png`.
- [x] ~~**T6. Förslag, inte gjort: valknapparnas typsnitt.** Bladens stil skriver `'Cormorant Garamond'`, som provsidan inte laddar,
  så siffrorna står i webbläsarens serif, som knappsatsens (`keypad.css` skriver samma typsnitt). Att ladda bladens
  `fonts/fonts.css` på provsidan ger knapparna bladens typsnitt men ändrar också knappsatsen och figurernas etiketter
  (`'Source Serif 4'`), alltså mer än knapparna. Inte gjort: din kontroll var att inget annat ändras.~~
  **Joachim 2026-12-11 (order A1, A2, A9): inte gjort, typsnittet står kvar.**
- [x] **T4. Talföljder i frågan fick samma mellanrum** (Algebra bok 2 uppgift 2 och 3, A och B: "8   13   18   23   …"),
  som samma fel som bok 1 uppgift 7. Texten efter följden ("Uttryck: 8n, 5n + 3, n + 5") står efter ett större
  mellanrum. Backa: `foljdFraga` i `repprov-bok.js`.
- [x] ~~**T5. Nya elevtexter:** "Avsluta och rätta", uppgift 14:s rubrik "Primtal." och deluppgifter, uppgift 3:s och 16:s
  nya meningar och ordsvarens facit. De står i elevtextpunkten (ÖPPEN PUNKT: elevtexterna).~~ **Rättat 2026-12-11 (order Elevtextlåset):** alla nuvarande texter godkända som utgångsläge (`elevtext-grind.js --uppdatera`). Texter som står ordagrant i en innehållsfil räknas som godkända; Codes egna texter sedan 2026-12-06 står i granskningslistan (ÖPPEN PUNKT: granskningslistan).

**Joachim 2026-12-11: T1, T2 och T4 godkända.**

**Genomgången av alla böcker** (15 böcker, A och B, 30 prov):
- Knappen: alla 30 prov startas när de öppnas och har "Avsluta och rätta" sist (en ändring i `bok.html`).
- Faktorträd: bara Taluppfattning bok 1 (uppgift 15, A och B, fyra träd var) har träd; de är öppna från start.
- Talföljder: Taluppfattning bok 1 uppgift 7 och Algebra bok 2 uppgift 1 (rutor i följden), Algebra bok 2 uppgift 2
  och 3 (följden i frågan), A och B. Inga andra böcker har talföljder; repetitionsprovet har inga.

## Terminsprov Algebra, fem böcker i A och B (order Joachim 2026-12-11)

Byggt ordagrant ur `doc/innehall/plugg-slutprov-algebra-*.md`: Uttryck, Mönster, Förenkla, Balansmetoden,
Problemlösning, i A och B (`js/data/repprov/ak7-tp-alg-1..5.js`), utan spärr. Fria rutan kopplar plattformens rättare
(KONVENTIONER: ALGEBRA I FRIA RUTAN). Beslut där ordern eller filerna inte räckte, med hur de backas:

- [x] ~~**ÖPPEN PUNKT (2026-12-11): ordern om A1, A2 och A9.** Joachims svar på rapporten om bok 1 säger "Kör sedan ordern om
  A1, A2 och A9 … om den inte redan är körd", men ordern finns inte i chatten eller i Hämtade filer. Inget gjort; väntar
  på ordern.~~ **Ordern kom 2026-12-11 ("Terminsprov Algebra, punkterna A1, A2 och A9"): A2 och A9 byggda, A1 rapporterad
  före bygget (se A1). A3 och A8 står kvar som de är.**
- [x] ~~**A1. Stickfiguren (Mönster uppgift 4) står som text**, som innehållsfilen skriver den ("(Figur: en figurserie av
  stickor. Figur 1 har 9 stickor …)"). Skäl: att rita den kräver en ny figurfamilj i `SvgAlgebraFigur`, och ordern säger
  ingen ny komponent. Triangeln (Förenkla uppgift 6) ritas med den befintliga `sidtriangel`. Förslag: en stickfigur som
  egen order. Backa: fältet `intro` i datan.
  **ÖPPEN PUNKT, väntar på Joachims val (order 2026-12-11: "Stanna och rapportera familjen, figurernas antal och det nya
  facit innan du bygger").** Ordern: en befintlig stickfamilj i `svg-monster.js` vars uttryck inte finns i k3:s blad,
  banker, test eller Terminsprovet. Sökt i 139 filer (k3:s blad, sidor, övningar, banker och test, innehållsfilerna och
  hela Terminsprovet; skrivsätten 5n + 1, 5·n+1, 5n − 1 med −, – eller -): ALLA åtta stickfamiljers egna uttryck finns, var
  och ett i minst tio filer (kvadrater 3n + 1, trianglar 2n + 1, sexhorningar och langaSexhorningar 5n + 1,
  fristaendeTrianglar 3n, triangelremsa 4n − 1, kvadraterDiagonal 5n, fristaendeSexhorningar 6n). Fria uttryck finns bara
  om figur 1 är familjens steg 2, 3 eller 4 (samma familj och ritare, figurerna numreras från ett senare steg; antalet
  räknat ur det ritade): trianglar 2–4: 5, 7, 9 (2n + 3); trianglar 3–5: 7, 9, 11 (2n + 5); sexhorningar 3–5: 16, 21, 26
  (5n + 11); fristaendeTrianglar 3–5: 9, 12, 15 (3n + 6); fristaendeTrianglar 4–6: 12, 15, 18 (3n + 9); triangelremsa 3–5:
  11, 15, 19 (4n + 7); fristaendeSexhorningar 2–4: 12, 18, 24 (6n + 6). Förslag: A sexhorningar 3–5 (16, 21, 26 stickor,
  facit 5n + 11), B triangelremsa 3–5 (11, 15, 19 stickor, facit 4n + 7). Rättningen godtar likvärdiga skrivsätt
  (5(n + 2) + 1, 16 + 5(n − 1)) och underkänner familjens eget 5n + 1. Bild: `natt/a1/a1-forslag.png` i sessionens
  scratchpad.~~ **Rättat 2026-12-11 (Joachims svar: "bygg Codes förslag"):** innehållsfilerna har de nya antalen och facit
  (A: 16, 21, 26 stickor, 5n + 11; B: 11, 15, 19 stickor, 4n + 7), datan är omgenererad, och figuren ritas med
  `SvgMonster.figur` i bladens mönsterrad (KONVENTIONER: ALGEBRA I FRIA RUTAN, STICKFIGUREN). Generatorn och
  repprov-grinden prövar antalen mot ritningen och facit. Skärmbild: `natt/a1/bok2a-uppg4-…png` och `bok2b-uppg4-…png`.
- [x] ~~**A2. Förslag, inte gjort: Mina kunskaper visar fortfarande kapitel 1 och 2** (N4). Algebraböckerna loggar i
  kapitel 3:s store (`MasteryK3`), så kapitel 3:s kunskapsläge hör hemma i listan `mina` på momentsidan. Inte ändrat:
  ordern sa inget om Mina kunskaper.~~ **Rättat 2026-12-11 (order A1, A2, A9):** Mina kunskaper i Terminsprov har
  Taluppfattning, Bråk och Algebra; Algebra visar `ak7/k3/kunskapslage/index.html?embed=1`, som kapitel 3:s egna
  momentsidor. Kontroll: provets alla 15 algebralöv finns som lövnoder i K3-taxonomin, och kartan färgas av loggningen.
- [ ] **A2a. Iakttagelse, inget ändrat (kapitel 3:s egen sida): räknaren överst i Mina kunskaper** ("0 av 4 färdigheter
  befästa") räknar bara de lövnoder som har en övningskälla (`generator` eller `bank`, `harKalla` i `karta-motor.js`), i
  dag 4; provets löv utan källa syns i kartan men inte i räknaren. **Joachim 2026-12-11: räknaren står kvar som den är;
  punkten får vara öppen.**
- [ ] **A3. En ekvationsrad rättas inte mot uppgiftens ekvation när ekvationen inte står tryckt** (Problemlösning, Mönster
  uppgift 6): elevens första rad ska ha facits lösning, och alla rader samma lösning. En annan ekvation med samma
  lösning godtas alltså. Skäl: uppgiftens ekvation kan skrivas på många sätt (x + x + 8 = 46, 2x + 8 = 46, 8 + 2x = 46),
  och plattformen har ingen rättning av att ställa upp en ekvation. Backa: `rattaEkvation` i `repprov-karna.js`.
- [ ] **A4. Den tryckta ekvationen (Balansmetoden) får skrivas av som första rad**: facit står så, och raden hoppas över.
  Utan den räknas raderna från den tryckta ekvationen. Backa: `upprepar` i `rattaEkvation`.
- [ ] **A5. Radkravet räknas av balansmetoden** (`EkvParser.minstaAntalRader`, utskrivet läge, 1 + 2 rader per steg),
  inte ur datans `minRader`, som bara är facits antal. Grinden prövar att de är lika. Fler rader än kravet godtas.
- [ ] **A6. I en uträkning får bara första raden ha bokstäver, och bara när den är uppgiftens uttryck** (`radUttryck`,
  likvärdiga godtas: Mönster uppgift 7, 4n + 5). Övriga led är tal. Skäl: facit; ett led med n har inget värde förrän
  talet är insatt. Backa: `rattaUtrakning`.
- [ ] **A7. Facit med enhet ("7 år", "105 platser") godtas med och utan enheten** (`svarEnhet`). I radrutorna står
  enheten efter sista raden (`enhet`), som i facit. Backa: `utanSvarEnhet`.
- [ ] **A8. Förenkla visar förenklingsrättningens alla besked för rätt värde i fel form**, inte bara bokstavsordningen
  (också "Rätt värde – men två termer hör ihop. Slå ihop dem." och de andra i `AlgBrak`). Skäl: samma rättning; beskedet
  visar att värdet var rätt, som "Skriv svaret i <form>" (N23). Backa: `formBesked` i kärnan.
- [x] ~~**A9. Ekvationsrättarens besked per rad visas inte, och raderna färgas inte efter avslut**; deluppgiften är rätt
  eller fel som andra rutor. Skäl: provet har inga besked per ruta utom formbeskedet. Förslag: visa radernas status
  efter avslut, som ekvationssidan.~~ **Rättat 2026-12-11 (order A1, A2, A9):** efter avslut markeras ekvationsraderna
  med ekvationssidans `EkvKedja.markera` (kanten grön eller röd, ✓ eller ✗): raderna fram till den första felaktiga, den
  röd, raderna efter orörda; för få rader gör sista ifyllda raden röd. Under raderna ekvationssidans besked (KONVENTIONER:
  ALGEBRA I FRIA RUTAN, EFTER AVSLUT). Domen per rad är kärnans nya `ekvationDom`, och rättningen läser samma dom: prövat
  mot den gamla `rattaEkvation` på 584 svar i 36 ekvationsdelar (facit, tomma rader, avskriven ekvation, rader borttagna,
  ändrade, omvända, bara svaret, annan bokstav, tomt): samma dom överallt. Skärmbild: `natt/a1/bok4a-uppg1-avslut-true-
  1366x768.png`. Beslut där ordern inte räckte:
  - [x] **A9a. Bara svaret (x = 21) som enda rad utan tryckt ekvation** (Mönster 6, Problemlösning): "Skriv ut varje steg …"
    och raden röd, som ekvationssidans för få rader; rättningen var redan fel. Backa: raden "Bara svaret" i `ekvationDom`.
  - [x] **A9b. Fel lösning i elevens egen ekvation** (ingen tryckt ekvation): första raden röd med "Någon rad har inte samma
    värde på båda sidor – den är rödmarkerad.", som en rad som inte följer.
  - [x] **A9c. En avskriven tryckt ekvation (A4) är grön**, eftersom den godtas.
    **Joachim 2026-12-11: A9a (ensam svarsrad) och A9c (avskriven tryckt ekvation) godkända.**
  - [x] **A9d. Uträkningarna (`rader: 'utrakning'`, Mönster 7, Problemlösning) markeras inte:** ekvationssidan har inga
    uträkningar och alltså ingen markering att låna. **Joachim 2026-12-11: markeras inte, ingen egen order nu.**
  - [x] **A9e. Fyra texter och färgerna är kopierade.** Texterna ("✓ Löst!", "Någon rad …", "De ifyllda raderna stämmer …",
    "Skriv ut varje steg …") står i ekvationssidans `EKV_TEXT` i `ekvationer-balans.js`, som inte kan laddas på provsidan
    (den monterar en egen knappsats); de står ordagrant i provets `TEXT.rad*`. Färgerna och statuscellens mått står i
    `ekv-kedja.css`, som inte kan laddas (globala regler för .sida, som bokskalets sidor); de står i `repprov.css`,
    avgränsade till radrutan. Förslag: flytta de fyra texterna till `ekv-rattare.js` (BESKED), som båda sidorna redan
    laddar, så att de står på ett ställe. Det ändrar ekvationssidans fil och är därför inte gjort.
    **Joachim 2026-12-11: kopiorna står kvar (ekvationer-balans.js får inte röras); elevtext-grinden jämför dem med
    originalen och slår larm om de skiljer sig.** Byggt: avsnittet KOPIORNA i `verktyg/elevtext-grind.js` (4 texter mot
    `EKV_TEXT`, 4 färger mot `ekv-kedja.css` `:root`), prövat med `--sabba kopia-text` och `--sabba kopia-farg`.
- [ ] **A10. En uppgift med flera deluppgifter, där någon har rader, står med en deluppgift per block**, så att raderna
  får plats och kan flyttas till nästa sida. Backa: `bokdata` i `repprov-bok.js`.
- [ ] **A11. Två löv i taggen och flera deluppgifter: varje deluppgift loggar på lövet i sin ordning** (Uttryck uppgift
  7: a på alg-skriva, b på alg-berakna; Förenkla 5 och 6). En uppgift med två löv och en enda deluppgift (Mönster
  uppgift 7) loggar på det första, som N26. Backa: generatorn.
- [ ] **A12. Rutorna i raderna växer med texten** (`field-sizing: content`). Safari och äldre Firefox har inte det; där
  är rutorna fasta och texten rullar. Ingen åtgärd.
- [ ] **A13. Talföljderna står med ett mellanslag mellan talen** (11 20 29 38), som i Taluppfattning (N15); filens
  bredare mellanrum syns inte. Grindens TALFÖLJD godtar nu också en konstant andra differens (30 31 33 36, filens
  "ökningen ökar med 1"). Backa: kontrollen TALFÖLJD i `repprov-grind.js`.
- [x] ~~**A14. Nya elevtexter:** knappen "+ Ny rad" (ekvationssidans) och etiketten "rad i lösningen" (skärmläsarens namn
  på en rad), utöver böckernas rubriker och uppgifter. De står i elevtextpunkten (ÖPPEN PUNKT: elevtexterna).~~ **Rättat 2026-12-11 (order Elevtextlåset):** alla nuvarande texter godkända som utgångsläge (`elevtext-grind.js --uppdatera`). Texter som står ordagrant i en innehållsfil räknas som godkända; Codes egna texter sedan 2026-12-06 står i granskningslistan (ÖPPEN PUNKT: granskningslistan).

## Terminsprov åk 8, ramen (order Joachim 2026-12-13)

- [x] **Kapitlet.** `ak8/terminsprov/index.html`, åk 7:s momentsida med tre fält: Taluppfattning (sju böcker, alla
  "Kommer senare", proven `ak8-tp-tal-1` … `-7`), Algebra och Procent (fältets rad "Kommer senare"). Ingen spärr.
  Kortet i `ak8/index.html` är platsen som hette Kapitel 4 Terminsprov: öppet, utan nummer, säger "Prov" (som åk 7);
  Geometri 5, Sannolikhet och statistik 6, Samband 7 och Läsårsprov 8 behåller sina nummer. KONVENTIONER: TERMINSPROV ÅK 8.
- [x] **Potenser i fria rutan.** `form: 'potensform'` och `'grundpotensform'` i `repprov-karna.js` (`lasPotens`, `FORMER`,
  `rattaDel`, `formBesked`), knappsatsens potensknapp (`AK8_UI` byggarKnapp) och `AlgBrak.utanUpphojt`; regler som
  potenssidornas skrivpot och gps (`blad-ak8-d4.js`). Grinden: POTENSER I RUTAN, `--sabba potens`. KONVENTIONER: POTENSER I
  FRIA RUTAN. Stegringsregeln står i KONVENTIONER: STEGRINGEN I TERMINSPROVET.
- [ ] **Mina kunskaper i åttans terminsprov (2026-12-13, inte ändrat).** Taluppfattning visar `ak8/k1/karta`, som inte har
  inbäddat läge (`?embed=1`): kartans egen rubrik och ingress står i vyn, på åk 7 är de dolda. Algebra (åk 8 kapitel 2) har
  ingen kunskapslägessida och står inte i Mina kunskaper. Att ge kartan inbäddat läge ändrar en sida utanför ordern.
- [x] ~~**Potenslagarna och mellanledsregeln (2026-12-13, inget beslut).** `mellanled: true` kräver ett led med fler räknetecken
  än frågan; 2^(3+4) har lika många som 2³ · 2⁴, så en potenslag med mellanled godtas inte med den regeln. Bestäms när
  bok 6 Potenser skrivs. Negativa exponenter: knappsatsen skriver inte ⁻; tangentbordets 4,7 · 10^-3 läses.~~
  **Rättat 2026-12-13 (order "åtta böcker i A och B"):** innehållsfilerna märker kedjor med potenser `metodled`, och
  potensrutans exponent tar ett minus först (10⁻³).
- [x] ~~**Nya elevtexter (2026-12-13):** fältens och bokens namn på `ak8/terminsprov/index.html` som inte står i en innehållsfil:
  Terminsprov, Taluppfattning, Algebra, Procent, Potenser (ur ordern). Elevtext-låset: 5 nya, väntar på "godkänn elevtexterna".~~ **Godkänt 2026-12-13 (Joachim: "jag godkänner allt").**

## Terminsprov åk 8, Taluppfattning, åtta böcker i A och B (order Joachim 2026-12-13)

- [x] **Åtta böcker.** `js/data/repprov/ak8-tp-tal-1.js` … `-8.js`, genererade ordagrant ur de 17 innehållsfilerna
  (`doc/innehall/plugg-slutprov-ak8-taluppfattning-*`), A och B; `ak8/terminsprov/bok.html` och `innehall/prov.js`;
  momentsidan med åtta böcker (7 Tiopotenser och kvadratrötter, 8 Problemlösning). Tallinjen i bok 1: två bilder
  (`ak8/terminsprov/bilder/`). Storleksordningen per deluppgift (talen, pil, rutor). KONVENTIONER: TERMINSPROV ÅK 8.
- [x] **Potenser.** Potensknappen bygger åttans potensruta i den fria rutan (som bråkknappen), ^ godtas, √ räknas,
  formerna potens, grundpotensform och primtalsfaktorer i potensform med besked, "godtas också" (9⁰: 1; x² = 64: −8;
  10⁶; 2¹⁰), luckan i exponenten upphöjd. KONVENTIONER: POTENSER I FRIA RUTAN.
- [x] ~~**Bok 7 uppgift 8 d (2026-12-13, byggt som facit).** Uppgiften säger "Beräkna." men facit är märkt `metodled: true`
  (√(5² + 12²) = √(25 + 144) = √169 = 13). Byggt som facit: ett ensamt 13 är fel. Säg till om d ska rättas på slutsvaret,
  eller om uppgiften ska säga "Skriv mellanleden".~~ **Rättat 2026-12-13 (efterarbetet punkt 1):** uppgiften säger
  "Beräkna. Skriv mellanleden i d." i A och B (innehållsfilerna och datan omgenererad); facit och märkning oförändrade.
  repprov-grind läser "Skriv mellanleden i d." som en regel för delen d.
- [x] ~~**Bokens titel har "· variant A" (2026-12-13, byggt som innehållsfilen).** Innehållsfilernas rubrik slutar på
  "· variant A" / "· variant B" (åk 7:s A-filer saknar det); titeln står som rubriken.~~ **Rättat 2026-12-13
  (efterarbetet punkt 2):** rubriken utan variant i alla 16 innehållsfiler och böcker, som i åk 7; varianten står på bokraden.
- [x] ~~**Nya elevtexter (2026-12-13):** bokens rad (`sub`, "Bok 6 Potenser, variant A." …, 16 st, samma mönster som åk 7),
  ramens 4 och kärnans åtta formbesked (efterarbetet punkt 3: `FORMBESKED` i `repprov-karna.js`, nu synliga för låset:
  "Skriv svaret i enklaste form", "… i blandad form", "… i bråkform", "… i decimalform", "… i grundpotensform",
  "Skriv svaret som ett tal", "… som en potens", "… som primtalsfaktorer i potensform"). Elevtext-låset: 28 nya, alla i
  granskningslistan i Hämtade filer (181 texter under 33 rubriker), väntar på "godkänn elevtexterna".~~ **Godkänt 2026-12-13 (Joachim: "jag godkänner allt"):** alla 28 i låset (`elevtext-grind.js --uppdatera`), listan omskriven: 181 texter, alla godkända.
- [ ] **Förenklingens besked syns inte för låset (2026-12-13, iakttagelse, inget ändrat).** Kärnan visar i ett
  förenklingsprov (åk 7 Algebra) beskedet från `js/motor/alg-brak.js` (`FORMBESKED`: "Rätt värde – men två termer hör
  ihop. Slå ihop dem." …, och `OMKRETSBESKED`). Det byggs inte i kärnan och står inte i ett fält som låset ser
  (`besked:` / värden i en tabell), så det står inte i granskningslistan. Att göra det synligt ändrar en fil utanför ordern
  (alg-brak.js laddas av många sidor i åk 7 och åk 8, bland annat k2–k4).

## Terminsprov åk 8, Algebra, tio böcker i A och B (order Joachim 2026-12-13)

- [x] **Tio böcker.** `js/data/repprov/ak8-tp-alg-1.js` … `-10.js`, genererade ordagrant ur de 21 innehållsfilerna
  (`doc/innehall/plugg-slutprov-ak8-algebra-*`, Hämtade filers kontrollerade filer utan "-kontrollerad"), A och B:
  1 Uttryck, 2 Förenkla uttryck, 3 Parenteser, 4 Parenteser, svårare, 5 Mönster, 6 Ekvationer, 7 Ekvationer med parentes,
  8 Ekvationer, blandade, 9 Problemlösning 1, 10 Problemlösning 2. Rubriken utan variant. Momentsidan med tio böcker.
  KONVENTIONER: TERMINSPROV ÅK 8 och ALGEBRA I FRIA RUTAN, ÅK 8.
- [x] **Analysens beslut 1–5.** Mellanledet utan parentes (`parentesled`, i ekvationer `parentesrad`) rättas med åttans
  mellanledsrättare från ak8/k2/d3 (`js/motor/mellanled-rattare.js`, inläst på provsidan, ingen kopia). Svar med potenser
  med högsta graden först, annars beskedet "Skriv svaret i enklaste form" (KONVENTIONER §3, raden efter bokstavsordningen).
  Mellansteget med parentesen kvar krävs inte. Kvadrattalen står kvar. Teckna-uppgifterna: ett redan förenklat uttryck är fel.
- [x] **Röktest.** `natt/alg8/alg8-rok.js` på alla 20 böckerna: facit ger allt rätt, allt fel ger 0, ensamt slutsvar på
  mellanled, metodled, parentesled och radform ger fel, facit utan parentesraden ger fel, ett redan förenklat uttryck ger
  fel, fel form ger fel (gradordningen med beskedet, bokstavsordningen med förenklingens besked). Grönt.
- [x] **Knappsatsen i bok 4.** Bok 4 har a och b ((5a + 2b) − (3a − 4b)); knappsatsen och förenklingsrättaren tar bara
  provets bokstäver, så bok 4 har `keypadBokstaver: 'xynab'`. De andra nio har x, y och n, som åk 7.
- [x] **En lång fråga på en radformsdel** (bok 1 uppgift 8 c, bok 5 uppgift 9 och 10) stod på raden bredvid rutnätet och bröts
  inte; den gick ut över sidan (skärmbilden bok 5 uppgift 9). Den står nu som deltext ovanför raderna, som Problemlösningens
  "a) Jag tänker på ett tal …".
- [x] **"Fortsätter på nästa sida" krockade med "▾ mer längre ner på sidan"** längst ned på en sida som måste rullas
  (skärmbilden bok 8 uppgift 1; också bok 1 uppgift 1–2 och bok 7 uppgift 1). Båda står absolut längst ned (bok.css).
  `repprov.css`: medan sidan har mer längre ner står bara den raden, rullad till botten står "Fortsätter på nästa sida".
  bok.js och bok.css är orörda. Prövat på alla 46 andra böcker i åk 7 och åk 8 Taluppfattning: ingen har krocken, så
  regeln ändrar inget som syns där.
- [ ] **Radkravet ur facit (2026-12-13, byggt som facit).** Ekvationssidans rättare (`EkvParser`, läget utskriven) räknar en
  parentes som en operation och kräver då två rader mer än facit skriver; i bok 5 9 d (90 − 6n = −30) kräver den två färre.
  Åttans ekvationer kräver därför facits antal rader (`radkravFacit`). 45 delar skiljer sig: bok 7 (alla med parentes),
  bok 8 uppgift 2 och 3, bok 9 1 c, bok 10 1 och 2 b–c, bok 5 9 d; repprov-grinden skriver dem som info. Säg till om
  ekvationssidans räkning ska gälla i stället.
- [ ] **"Skriv mellanleden" i rubriken, "mellanled valfritt" i facit (2026-12-13, byggt som facit).** Bok 3 uppgift 4 a
  (3(x + 2) + (5x − 4)) och bok 4 uppgift 2 a och 2 c ((4x + 3y) + (2x − y), 3(2x − y) + 4y), i A och B: ett ensamt svar
  godtas. Säg till om mellanledet ska krävas där.
- [x] ~~**Bok 5: figurerna står som text (2026-12-13).** Uppgift 4 (stickfigurer 3n + 1, 5n + 3, 6n − 4; B: 4n + 1, 7n + 2,
  7n − 4) och uppgift 7 (plattor i en rad) har ingen familj i `svg-monster.js` med de antalen; de står som innehållsfilens
  text "(Figur: …)". Att rita dem kräver nya familjer (en ny komponent).~~
  **Rättat 2026-12-14 (order Joachim 2026-12-14, punkt 2):** platshållarformen "(Figur: …)" är borta i A och B. Uppgift 4
  a–c: "Figur 1 har 4 stickor, figur 2 har 7 stickor och figur 3 har 10 stickor." (B med sina antal). Uppgift 7: "Blå plattor
  ligger i en rad, omgivna av vita plattor. Figur 1 har 1 blå och 8 vita plattor, figur 2 har 2 blå och 10 vita och figur 3
  har 3 blå och 12 vita." (B: gula och gröna). Ändrat i innehållsfilerna, datan omgenererad, facit oförändrat.
- [ ] **Bok 5: rubrikerna "Del A – repetition av sjuan", "Del B – åttans svårigheter", "Del C – talet och figurens nummer"**
  står i innehållsfilen men inte i boken (generatorn läser dem och hoppar över dem). Säg till om de ska stå.
- [ ] **Bok 10: kategorierna 7, 8 och 11** saknar underlag och är inte byggda (ordern: läggs till senare).
- [ ] **Gradordningen bara i Terminsprovet (2026-12-13, förslag).** Regeln "högsta graden först" står i provets kärna
  (`gradOrdningOk` i `repprov-karna.js`). Bladens förenklingsrättning (`alg-brak.js`, åk 8 k2 och åk 7 k3) är orörd och godtar
  5x + x². Förslag: samma kontroll i `AlgBrak.gradePoly`, med beskedet; det ändrar sidor utanför ordern.
- [ ] **Mina kunskaper: Algebra** står inte (åk 8 kapitel 2 har ingen kunskapslägessida), se punkten under ramen ovan.
- [x] ~~**Boken bryter om sidorna när knappsatsen öppnas (2026-12-14, iakttagelse, inget ändrat i boken).** I röktestet föll
  bråk bok 3 uppgift 8 och Taluppfattning åk 8 bok 5 B uppgift 9 med "delen syns inte". Spårat: när en ruta fylls i öppnas
  knappsatsen, och ungefär två sekunder senare ritas boken om; uppgiften som stod i uppslaget står då på ett annat. Samma
  sak i en ren utcheckning av 8f3cd84 (före nattens order). Röktestets prob (`verktyg/repprov-sidprob.js`) bläddrar nu dit
  igen när delen saknas. För eleven kan det betyda att uppslaget byter innehåll medan hen skriver; det ligger i bokskalet
  (`js/bok/bok.js`, som inte får ändras) eller i hur provsidan ger knappsatsen plats. Säg till om det ska utredas.~~
  **Utrett och rättat 2026-12-14 (order Joachim 2026-12-14, punkt 1):** orsaken var testmiljön, inte knappsatsen. Edge
  (headless) krymper sitt fönster 34 px ungefär 4 s efter start, på alla sidor (också ak7/index.html utan bok); bokskalet
  bryter om sidorna vid resize, och knappsatsen hade bara öppnats strax före. Knappsatsen står fast (position: fixed) och
  ändrar inte sidans höjd. Mätt i appen i 1366×768 och 1536×864, en bok per fält (åk 7 Taluppfattning, Bråk, Algebra;
  åk 8 Taluppfattning, Algebra bok 3 och 8): 142 rutor per storlek, knappsatsen öppnad och stängd vid varje, ingen
  ombrytning, uppslaget detsamma, rutan synlig och inte täckt. Ingen ändring i boken. Röktestets prob
  (`verktyg/repprov-sidprob.js`): tillbakabläddringen är borttagen; rutan får riktigt fokus (knappsatsen öppnas och stängs
  som för eleven); ny kontroll "boken bröts om medan rutorna fylldes" (uppslaget ritat om eller fönstret ändrat storlek
  under en uppgift); sidorna körs med fast vyport 1366×768 (`RP.VYPORT`, i namnare-grind, flerruts-grind och
  kontroll-svep). Sabotage (scenen 150 px lägre när knappsatsen öppnas) ger felet; utan sabotage grönt.
- [x] ~~**Nya elevtexter (2026-12-13):** bokraderna (`sub`, "Bok 3 Parenteser, variant A." …, 20 st) och bokens namn
  på momentsidan och i datan som inte står i en innehållsfil (Parenteser; Parenteser, svårare; Problemlösning 2), 26 i låset.~~
  **Godkänt 2026-12-13 (Joachim i nattens order: "jag godkänner allt"):** `elevtext-grind.js --uppdatera`, granskningslistan
  omskriven.

## Bråk d7 i k1-formatet (order Joachim 2026-12-24)

- [x] **Byggt:** `ak7/k2/d7-division-brak` med tre moment, ett per löv, alla fördjupning i åk 7 (F ur taxonomin): Bråk ÷
  heltal (`db-bh`, `brak-div-bh:rakna`, divBrakHeltalEngine), Heltal ÷ bråk (`db-hb`, `brak-div-hb:rakna`,
  divHeltalBrakEngine) och Bråk ÷ bråk, visa metoden (`db-bb`, `brak-div-bb:rakna`, divBrakBrakEngine). I varje Blad 1–3 (A
  och B), spärren (`k2d7`) och "<Moment>, Test 1" (`bh1`, `hb1`, `bb1`). Innehållet: `doc/innehall/k2-d7-div-brak-k1.md`
  (lika med den kontrollerade filen), 62 deluppgifter; Joachims 18 uppgifter ordagrant där filen placerar dem, exemplet 1/2
  ÷ 3/4 överst i Bråk ÷ bråk Blad 1A och 1B. Invertera och Skriva reciprok ingår inte. Momentfilen
  `js/motor/blad/blad-k2-d7-moment.js` (BLAD_K2_DB), `uppgift.html`. Bladkärnan (bara tillägg): dagens d7-rader divBH,
  divHB och femstegskedjan divBB, svar över 1 med blandad form sist (avvikelse 1). `blad-k2-d7.js` borttagen.
  Röktest (1366×768, en sida i taget, `verktyg/grindlogg/k2h-rok-425d40c.txt`): 18 blad och 3 test gröna (52 rader med
  146 svarsenheter, 4 bråksvar och 6 talrutor i lästalen, en loggning per deluppgift på momentets löv, 62), inget spill,
  inga JS-fel; 2/6 och 2/12 underkänns, blandad form tom ger ingen ✓ och ingen loggning, 20/20 i femstegskedjan röd;
  gamla adressen, spärren och de tre drillarna rätt. Skärmbilder i Hämtade filer (`brak-d7-k1-ak7.png`,
  `brak-d7-bb-blad1A.png`, `brak-d7-hb-blad3A.png`).
  Grindar en i taget med minnesregeln (`verktyg/grindlogg/k2h-*-425d40c.txt`, minst 4,25 GB ledigt): gröna
  versionsmärkningen, elevtext (0 nya), spec-fuzzarna (d7: 62 deluppgifter, `--sabba d7` röd), repprov-grind, momentsida
  (32 sidor), uppgift (593 sidor, 5975 uppgifter; dagens d7-sida hade 6 och den nya `uppgift.html` mäts inte förrän
  sidlistan tagit k1-formatets sidor), niva-las-upp d7, mellanled-grind, navram-beteende och de andra fuzzarna;
  mellanled-grind `--sabba-genvag` röd som den ska; röda sedan tidigare koppling-grind (samma 1 brott) och sidlist-grind
  (samma 14 brott, nästa commit).
- [ ] **Ordertexten "Bygg om Bråk d7 i k1-formatet" kom aldrig till matte-chatten** (2026-12-24): bara svaret efter 425d40c
  ("Kör d7 enligt ordern …"). Byggt efter innehållsfilen och d1–d6. Tre val som ordern kan ha sagt annat om:
  (a) LOGGNINGEN: en evidens per deluppgift, bara när alla rutor i raden är ifyllda, rätt om alla är rätt (som HEL KEDJA);
  dagens blad loggade varje svarsenhet för sig. (b) DEN GAMLA ADRESSEN `?visa=uppgift:1:<grupp>`: grupp 1–6 till momentet
  där gruppen står nu (Blad 1A för 1–3, 1B för 4–6), utan grupp Bråk ÷ heltal Blad 1A. (c) RUTORNA i Heltal ÷ bråk Blad 3
  och testet: andra rutan är bråket i enklaste form (14/3, inte 28/6), tredje blandad form, som filens regel. Stämmer det?
- [x] **Svar på fyndet i yt-kontraktet (Bråk ÷ bråk Blad 1A), Joachim 2026-12-24:** inget fel i innehållet; d7-filens
  Beteckningar säger att division skrivs som staplat bråk i bladet, ÷ är bara md-filens skrivsätt. **Rättat (i
  sidlist-commiten):** (1) uppgifterna, exemplet 1/2 ÷ 3/4 och femstegskedjans första led ritas staplade (divBH, divHB,
  divBB och divExempel i bladkärnan, som kvotFraga); ÷ står bara i lästalens kontrollräkning, som inte ritas, och i
  kommentarer. (2) Momentnamnen heter som löven: "Dividera bråk med heltal", "Dividera heltal med bråk" och "Dividera
  bråk med bråk" (`NAMN` i `blad-k2-d7-moment.js`): momentsidan, bladens rubrik, testens namn ("<Moment>, Test 1") och
  metodträningens rubrik (kategorin i trädet, `metodFor`). (3) yt-kontraktet på d7:s sidor
  (`verktyg/grindlogg/sl2-yt-kontrakt-d7-39db955.txt`): 18 blad och 3 test gröna, ingen ÷. Momentsidan
  (`index.html`) ger noll mätpunkter (V14), som alla momentsidor i yt-kontraktet (13 i baslinjen); se nästa punkt.
  elevtext-grind: de tre namnen är nya mallar utan godkännande (de gamla tre borttagna).
- [x] ~~**yt-kontraktet: momentsidorna ger noll mätpunkter (V14)** (uppmätt 2026-12-24): momentsidan i k1-formatet har inga
  rutor (uppgifterna står på uppgiftssidan, som mäts), men yt-kontraktet saknar det undantag som keypad-, kontroll-,
  flerruts-, nämnare- och navram-grinden har (`SKAL` i `verktyg/matpunkt.js`, Joachim 2026-11-30 och 2026-12-07, beviset
  `js/motor/arbetsyta/momentsida.js`). Därför är d7:s sidor inte gröna utan undantag. Ska yt-kontraktet få samma
  undantag för momentsidorna?~~
  **Svar (Joachim 2026-12-25, svar efter d9ff360):** samma undantag som de andra grindarna. **Rättat:** raden för
  `yt-kontrakt.js` i `SKAL` (`verktyg/matpunkt.js`), samma form och bevis (`js/motor/arbetsyta/momentsida.js`).

## Svar efter d9ff360 (Joachim 2026-12-25)

- [x] ~~**Minnesregeln: stäng aldrig Joachims program (Edge eller annat) för att frigöra minne.**~~ Räcker minnet inte:
  vänta och rapportera. Inskrivet i KONVENTIONER (MINNESREGELN) och doc/LEVERANSGUIDE.md avsnitt 1.
- [x] ~~**Snabbknapparna i k2-ramen ("Bråk ÷ heltal" m.fl.)**~~ heter som momenten, utan ÷: "Dividera bråk med heltal",
  "Dividera heltal med bråk", "Dividera bråk med bråk" (`ak7-k2-ram.html`, `G.mellanled`).
- [x] ~~**÷ kvar i k2-ramens drilltexter för Del 7** (iakttagelse, inget ändrat utan order): uppgiftens text och facit i
  metodträningen och drillarna (`ak7-k2-ram.html`: "Räkna ut steg för steg: 3/4 ÷ 2", förklaringen "… ÷ … = … · …",
  och invertera-drillen) skriver division med ÷ och bråken platta. Ska de följa d7-bladen (staplat bråk)?~~
  **Svar (Joachim 2026-12-26):** ja, Del 7 följer d7-bladen: division som staplat bråk (som kvotFraga), inga platta bråk
  och inget ÷ i det eleven ser, också i svarsvisningen. **Rättat:** testen i `ak7-k2-ram.html` (brak-div-bh, -hb, -bb och
  brak-div-inv) skriver kvoten med nästlat BRAK (hjälparen `Bk`, som åttans dk7), och ledens fråga och facit och förklaringen
  staplas; talen, leden och rättningen som förut. Drillarnas facit ("Rätt svar", `ovamer-k2-div.js`) staplas med `frac`;
  frågan var redan staplad. Grindarna fick ramläget `--ram` (yt-kontrakt och minus, `Sidor.ramDel7()`: de tre drillarna och
  testet k2d7, uppgiften och svarsvisningen). På en ren 45bd006 gav ramläget yt 9 och minus 77 (÷ i testet, platta bråk i
  facit och förklaringar); efter rättningen yt 7 (keypaden 6, GROW 1) och minus 1 (poängen), de tre första fynden nedan, som fanns före.

## K2-ramen Del 7 staplad (Joachim 2026-12-26), fynd ur ramläget

- [ ] **Testets poäng "0 / 12" fälls av bråkbenet** (`minus-grind --ram`, `div.test-result-score` i
  `provbyggar-motor.js`, gäller alla ramars test): poängen står med snedstreck, och raden under säger redan "0 av 12
  rätt". Stapla, ta bort raden med snedstreck, eller namngivet undantag i `BRAK_NAMN`?
- [ ] **Drillarnas keypad i k2-ramen är inte plattformens** (`yt-kontrakt --ram`, KEYPAD saknas på de tre drillarna, både
  uppgift och svarsvisning): `korOvning` ritar en egen keypad (`.kp-btn`, bara siffror), inte AK8_UI:s (`.kp-key`). Gäller
  alla korOvning-drillar i ramen. Ska de få plattformens keypad?
- [ ] **GROW i testets heltalsruta** (`yt-kontrakt --ram`, testet k2d7): "1234" behöver 36 px men rutan
  `test-sub-input tsb-hel` ger 34 (provbyggar-motorns slutsvarsruta för heltal).
- [ ] **÷ och platta bråk i Del 6:s test "Lös ut faktorn"** (iakttagelse, `ak7-k2-ram.html`, `mult-losut`): förklaringen
  skriver "x = 3/8 ÷ 1/2 = …" och frågan har platta bråk, som Del 7 hade. Ingår inte i ordern (bara Del 7); samma rättning?

## Ekvationer d4 i k1-formatet (order Joachim 2026-12-26)

- [x] **Byggt:** `ak7/k3/d4-ekvationer` med tre moment, ett per löv: Lösa ekvationer med balansmetoden
  (`alg-ekv-ensidig:rakna`) och Variabel i båda leden (`alg-ekv-badaled:rakna`), kärna i åk 7, och Parentes i ekvation
  (`alg-ekv-parentes:resonera`), F i åk 7. Varje moment har Blad 1–3 (A och B), en spärr och "<Moment>, Test 1".
  Metodträningen står som "Kommer senare". Innehållet är `doc/innehall/k3-d4-ekvationer-k1.md`, lika med den
  kontrollerade filen: 98 deluppgifter, varav 90 kedjor, 8 pröva-rader och 18 lästal. Bladen ritas med kedjan via datavägen
  (`EkvBlad.stegUrData`, `js/motor/ekvationer-balans/ekv-moment.js`). `ekvationer-balans.js` och `ekv-parser.js` är orörda.
- [x] ~~**Radkravet ur facit, notering och fråga:** rättaren (`ekv-rattare.js`) har fått två regler som bara gäller när ett
  blad har dem (`regler.radkrav`, `regler.parentesrad`). Radkravet sätts till antalet rader i facit när det är lägre än
  sjuans eget krav. Det gäller 17 uppgifter: parentesen löst på en rad (Parentes i ekvation 1A/1B a–c, 2A/2B 1a och 2a,
  3A-1a, 3A-1c, 3B-1a, 3B-1c, Test 1 a) och vändningen i "27 = 5x − 8" (Lösa ekvationer Blad 3A och 3B 1a). Utan regeln
  hade facit själv fått "för få rader". Ska facits radantal gälla, eller ska facit skrivas med fler rader?~~
  **Svar 2026-12-26 (Joachim, svar efter d8cccf2):** facits radantal gäller, och facit skrivs inte om. Regeln "radkravet
  aldrig högre än facit" står kvar och är inskriven i KONVENTIONER (EKVATIONER D4 I K1-FORMATET).
- [x] ~~**360 px: kedjans rader spiller när de fylls** (73–100 px när långa rader är ifyllda, 0 px på tom sida). Det beror på
  den gemensamma `ekv-kedja.css` och fanns före ordern: den gamla d4-sidan gav 74 px och åttans Ekvationer steg 1 gav 62 px
  med samma rader, den nya sidan 46. Ingen ändring i ordern.~~
  **Rättat 2026-12-26 (svar efter d8cccf2):** `ekv-kedja.css` har en regel för smal skärm (max 560 px): kolumnerna VL och
  HL krymper (`minmax(0,1fr)`), och en lång sida scrollar inne i sin cell i stället för att skjuta ut sidan. Gäller
  sjuans och åttans kedjor; `ekvationer-balans.js` och `ekv-parser.js` är orörda. Uppmätt med två långa rader ifyllda:
  d4 Lösa ekvationer 2A 0 px (förut 46), åttans Ekvationer steg 1 0 px (förut 62), 1366 px oförändrat 0. yt-kontrakt
  grönt på k3 d4 (24 ytor) och åttans Ekvationer (6 ytor). Skärmbild `k3d4-360-par3A.png` i Hämtade filer.
- [x] **Gamla adresser:** `?ko=alg-ekv-ensidig` (dagens Steg 1 och 2) leder till Lösa ekvationer Blad 1A och
  `?ko=alg-ekv-badaled` (Steg 3) till Variabel i båda leden Blad 1A, med `?ar=` och `?retur=`. Steg 2 hade ingen egen
  adress. Den gamla sidan hade inga spärrnycklar, och loggen visar samma noder som förut, så ingen evidens flyttas.
- [x] **`k3-balans-wiring.js` borttagen:** bara den gamla d4-sidan läste filen. `verktyg/nivatak-svep.js` tål nu att den
  saknas, med samma utdata som förut.
- [x] **Länken efter provet, åk 8:** `alg-ekv-parentes:resonera` leder nu till sjuans Parentes i ekvation (`?ar=7`). Raden
  i VANTAR (`verktyg/lov-mal.js`) är struken, och `js/data/lov-mal.js` är omskriven.
- [ ] **Nya elevtexter (3):** "Kunskapsläge" och "Självskattning" på d4:s momentsida, och bladnamnet "Metod (A och B)" i
  `blad-k3-d4-moment.js`. Samma ord är redan godkända i d7. Joachim godkänner.
  **Svar 2026-12-26 (svar efter d8cccf2):** Joachim godkänner dem själv.
- [x] ~~**Loggnings-grinden röd sedan tidigare (179 brott, inga i d4):** k2 d1–d7 (166 adresser): "sidan laddar ingen store".
  Sidorna loggar i `MasteryK2`, som grindens kapitel 4-ben inte känner till (`STORAR` i `verktyg/loggning-k4.js` har k1, k3
  och k4). k3 d5 Problemlösning (13 adresser): "inga loggade enheter efter rättningen". Grinden kördes senast före
  k2-flytten. Ska grinden lära sig k2-storen och problemlösningens loggning?~~
  **Rättat 2026-12-26 (svar efter d8cccf2):** grinden känner `MasteryK2` (`STORAR.k2`, `k2-taxonomi.js`). k3 d5
  Problemlösning loggar nu första försöket per uppgift på sitt löv (`alg-prob-*`), och grinden fyller varje uppgift med
  modellens lösningsförslag och mäter sidan: 13 adresser gröna (Blad A och B ger +6 på sitt löv, Test 1 och 2 ger +1 på
  vart och ett av fem löv, blandade +8; Rabatter loggar inte, `nod:null`). Motprov på Delar A: tyst, dubbel och fel nod
  röda. Hel körning: **98 brott kvar, alla i k2** (`verktyg/grindlogg/svd8-loggnings-grind-d8cccf2.txt`):
  - k2 d2, d3 och d4: 0 (21, 28 och 33 adresser gröna). k3 d4: 0. k3 d5: 0.
  - k2 d1 Andel och antal: 8 (4 adresser, aa-hela Blad 1A, 1B, 3A och 3B): en ruta per blad loggar fel när grinden fyller
    facit (1A och 1B 9 av 10 rätt, 3A och 3B 3 av 4). Inte utrett om det är grindens fyllare eller sidan.
  - k2 d5 Addition och subtraktion: 42 (21 adresser), k2 d6 Multiplikation: 14 (7 adresser), k2 d7 Division: 34 (17
    adresser; db-hb och db-bb Blad 2A och 2B gröna): rutorna är bråkceller (`.brak5-cell`) som saknar facit i DOM:en
    (bara `data-golv`). Grindens fyllare skriver därför inget giltigt, och raderna loggar fel. Det är grindens gräns, inte
    sidornas loggning (röktestet av d7 loggade rätt). Ska fyllaren lära sig bråkcellerna?
  **Rättat 2026-12-28 (svar efter 249687e):** grindens fyllare läser bråkrutornas facit ur innehållsfilen
  (`verktyg/k2-brak-facit.js`, `doc/innehall/k2-d5..d7-*-k1.md`, 49 adresser) och fyller rutorna i "tre olika sätt"
  med radens värde (v/1, 2v/2, 3v/3). k2 d1 Hela: felet låg i **grinden**, inte på sidan. Fyllaren skrev "undefined"
  i rutorna i "tre olika sätt" (de har inget facit i DOM:en), så den raden loggade fel. Sidan loggar rätt; inga löv
  har fått fel evidens av det. Loggnings-grinden nu **grön på hela k2**: d1 35, d2 21, d3 28, d4 33, d5 21, d6 7 och
  d7 21 adresser, 0 brott (`verktyg/grindlogg/svd9-loggnings-k2d*-8332d8a.txt`, d1 `…-k2d1-d71a7c0.txt`). Motprov
  `--sabba tyst` på d7 rött (21). k3 d5 Problemlösning grön (13).
- [x] ~~**Problemlösningens drill i ramen loggar varje tryck:** d5:s uppgiftssida loggar första försöket (`forstaForsok`),
  men drillen i ramen (`js/motor/ovamer/k3-forfattad-kalla.js`) ritar samma ProbBlad utan flaggan och loggar som förut, ett
  försök per tryck på Kontrollera. Ska drillen också logga bara första försöket?~~
  **Rättat 2026-12-28 (svar efter 249687e):** `ProbBankAk7.drillKalla` sätter `forstaForsok`, så drillen i ramens
  bankläge och på drillsidan loggar bara första försöket per uppgift, som d5. Röktest: fel svar loggas, rätt svar
  efteråt loggar inget men uppgiften blir klar (`verktyg/grindlogg/svd9-rok-d71a7c0.txt`).
- [ ] **flerruts-grind och namnare-grind röda sedan tidigare** (164 och 6 brott, `svd8-flerruts-grind-d8cccf2.txt`,
  `svd8-namnare-grind-d8cccf2.txt`): d5 Problemlösning ger NOLL mätpunkter, som i `arret3-*-99ff0ce`; resten ligger på
  k2-, k4- och åk 8-sidor utanför ordern. Ingen ändring.

## cdp-kor.js och atomtabellen (Joachim 2026-12-27)

- [x] ~~**Grindarnas webbläsare fyllde Windows atomtabell:** `verktyg/cdp-kor.js` startade varje körning med en ny
  profilmapp (mkdtemp) och dödade webbläsaren med `taskkill /T /F`. Varje profil lämnade en atom; tabellen blev full
  (16 320 av 16 384) och Print Screen och urklippet slutade fungera.~~
  **Rättat 2026-12-28 (8332d8a):** Browser.close, dödas bara efter 10 s och bara den egna processen, fast profilmapp
  `cdp-kor-matte-<port>`; regeln i KONVENTIONER (minnesregeln). Prov efter omstarten: 20 körningar efter varandra, 20
  stängda med Browser.close, 0 nya profilmappar, 0 Edge kvar (`verktyg/grindlogg/cdp-prov20-d71a7c0.txt`).
- [ ] **6013 gamla profilmappar `cdp-kor-*` ligger kvar i %TEMP%** från före rättelsen (mkdtemp, en per körning).
  Ingen process använder dem. Ska de tas bort?
- [ ] **Elevtext-låset: 11 mallar utan godkännande** sedan tidigare (`verktyg/grindlogg/svd9-elevtext-d71a7c0.txt`),
  ingen från den här ordern. Joachim godkänner själv.

## Svar efter 77b8077 (Joachim 2026-12-24)

- [x] **1. Bråk d3 "____/100 = ____": raden rätt bara när båda rutorna är rätt.** Nytt radfält `rad.helKedja` i
  bladkärnan (`blad-karna-b.js`, bara tillägg): rutorna rättas i ordning, och efter radens första tomma eller felaktiga
  ruta är resten tyst (ingen markering, inget facit, ingen loggning), som trappan. Raden loggar en gång (`rad.loggRad`),
  och bara när alla rutor är ifyllda. Satt på Likformiga bråk Blad 2A och 2B uppg 2 (`hel()` i `blad-k2-d3-moment.js`).
  Röktest (`ratt1`, en sida per fall): 0,6 med tom täljare → båda rutorna omärkta, ingen loggning; 60 och 0,6 → båda
  gröna, en loggning rätt; 6 och 0,6 → täljaren röd, decimalrutan tyst, en loggning fel; 60 och tom decimalruta →
  täljaren grön, ingen loggning; 2B: 35 och 0,35 gröna, en loggning rätt.
- [x] **2. Bråk d5 Blad 3: "Nytt blad med andra tal" på egen rad.** Arbetsytan (`js/motor/arbetsyta/arbetsyta.js`,
  `arbetsyta.css`) flyttar knappen ur den fasta knappraden till en egen rad direkt under bladet; utan knappen som förut
  (ingen annan sida i k1-formatet har den). Röktest: Subtraktion 3A och Addition 3B 936 px breda som Blad 1A, flikarna A
  och B på samma rad, knappen på egen rad före och efter "Nytt blad". Skärmbilder i Hämtade filer
  (`brak-d5-sub-blad3A-egenrad.png`, `brak-d5-sub-blad3A-nyttblad-rad.png`).
- [x] **3. Drillen markeraRiktmarkEngine: sant eller falskt per kort.** `ovamer-k2-jmf.js`: klickslingan har läget
  `santFalskt` (knapparna Sant och Falskt under varje kort, ett val per kort; varje kort rättas, markeras och loggas för
  sig; resultatet räknas i kort). Samma villkor och kort (`genMarkeraAlla`). Frågan "Vilka av bråken är …? Välj sant
  eller falskt för varje bråk." som bladen; Kontrollera utan val på alla kort rättar inget. Röktest: sex uppgifter, fem
  kort var, fem loggningar per uppgift på `brak-jmf-riktmark:begrepp`, "Du klarade 11 av 30". Skärmbild i Hämtade filer
  (`brak-d4-riktmark-drill-sf.png`).
- [x] **4. Utbudet i sjuan.** `brak-jmf-narmevarde`, `brak-mult-forkorta`, `brak-lana`, `brak-div-inv` och
  `brak-div-reciprok` har `visning.utbudslista: null` i `k2-taxonomi.js` (alla fem stod där: k2d4, k2d6, k2d5, k2d7, k2d7);
  sjuans delkapitel, provbyggare och färdiga test listar dem inte. Löven, årskursrelevansen och drillarna orörda.
  `koppling-grind.js`: OSYNLIG-benet hoppar över k2-löv utan åk 7 (som för k1), `brak-div-inv` (fördjupning i åk 7)
  undantagen med skäl; grinden har kvar sitt enda brott från förut (`alg-forenkla-parentes:problem`). Röktest: d7:s
  gamla sida listar tre färdigheter, utan reciprok och invertera.
- [x] ~~**Terminsprovet i sjuan** (uppmätt 2026-12-24, ingen ändring): `js/data/repprov/ak7-tp-brak-2.js` (uppg 7, Låna en
  hel, `brak-lana:rakna`) och `ak7-tp-brak-3.js` (uppg 6 reciprok, uppg 10 förkorta innan multiplikation, momenten med
  `brak-div-inv:rakna`) har kvar uppgifter på löven som inte längre står i sjuans utbud. Ska de stå kvar?~~
  **Svar (Joachim 2026-12-24):** uppgifterna står kvar som de är (Joachims val till provet). Grindarna räknar dem inte
  som dolda drillar: repprov-grind prövar inte utbudet (grön efter ändringen, 85 prov) och koppling-grind har regeln
  ovan.
- [x] **Grindar** (verktyg/grindlogg/k2g-*-77b8077.txt, en i taget med minnesregeln, samordnat med kemisessionen):
  gröna versionsmärkningen, elevtext (0 nya), spec-fuzz-k2, -nian, -akr9, -k2-blad (`--sabba neg` och `--sabba dubb`
  röda mot d5:s RK-pooler), spec-fuzz-k2-moment, mellanled-fuzz, testgen-fuzz, momentsida (31 sidor, 0 brott), uppgift
  (593 sidor, 5981 uppgifter), niva-las-upp d3–d5, mellanled-grind och navram-beteende; mellanled-grind
  `--sabba-genvag` röd som den ska; koppling-grind (samma 1 brott) och sidlist-grind (samma 14 brott) röda sedan tidigare.
- [x] ~~**Länken efter provet finns inte i dag** (uppmätt 2026-12-24, svar efter 77b8077):
  resultatsidan i `repprov-bok.js` har "Du behöver träna mer på: <moment>" som text och knappen "Träna på detta i
  dagens uppgift →" som platshållare (`aria-disabled`, "kopplingen till dagens uppgift byggs senare", 2026-12-05).
  Ingen länk leder i dag till ett moment i k1-formatet. Provets moment samlar dessutom flera löv ("Bråk med bråk":
  brak-mult-rakna, brak-div-reciprok, brak-div-bb, brak-div-inv). Ordern (de fyra löven till sin drill med `?ar=7` och
  `?retur=`, övriga till sitt moment) kräver att länken byggs: ska den byggas nu, och vart leder ett moment med flera
  löv?~~
  **Svar (Joachim 2026-12-24, efter 425d40c):** byggs inte nu. Punkten står kvar och avgörs när sjuans kapitel är
  migrerade (fråga 1: alla prov eller bara ak7-tp-brak; fråga 2: vart ett moment med flera löv leder). Ingen ändring
  på resultatsidan nu.
  **Rättat (order Joachim 2026-12-24, "Länken efter provet"):** gäller alla prov på resultatsidan (terminsproven i
  åk 7 och 8, repetitionsproven). "Du behöver träna mer på …" är en länk per löv med fel, i provets ordning, utan
  dubbletter; provets moment är bara rubrik. Målet ur EN funktion (`verktyg/lov-mal.js`, skriven till
  `js/data/lov-mal.js`, läst av `Repprov.tranaAdress`): (a) momentet i elevens årskurs, (b) lövets drill utanför året,
  (c) Öva-sidan i ett omigrerat kapitel; med `?ar=` och `?retur=` till resultatet (`?visa=resultat`). Knappen leder dit
  det första lövet med fel leder. Kartläggningen läses ur momentsidorna, kapitelsidorna och taxonomin. Ny grindpunkt i
  koppling-grind (LÄNKEN EFTER PROVET). KONVENTIONER (REPETITIONSPROV, LÄNKEN EFTER PROVET och §5).
  Sidoeffekt: Öva-sidorna på det delade skalet (`delkapitel-skal.js`: åk 7 k3 d1–d5, åk 8 k2) följer nu en relativ
  `?retur=` med "← Alla delkapitel" (texten ur `retur_txt`), annars som förut; behövdes för att c-länkarna ska leda
  tillbaka. Röktest (1366×768, en sida i taget, `verktyg/grindlogg/lk-rok-430a15e.txt`): ak7-tp-brak-2 med fel på
  brak-add och brak-lana (a: Addition med bråk i d5, b: drillen i k2-ramen), ak7-tp-brak-3 med fel på
  brak-div-reciprok (b), ak7-tp-alg-4 (c: ak7/k3/d4-ekvationer), ak8-tp-proc-1 (a: ak8/k3/d2-repetition), ak8-tp-alg-3
  (c: ak8/k2/d3-parentes, b: alg-berakna i k3-ramen) och repetitionsprovet i taluppfattning (a: k1 d1); 26 fall gröna,
  momentet öppet, vägen tillbaka från moment, drill och Öva-sida visar resultatet, inga JS-fel. Skärmbilder i Hämtade
  filer (lank-resultat-brak2.png, lank-resultat-ak8-alg3.png).
- [x] ~~**Löv utan mål för länken efter provet** (uppmätt 2026-12-24, koppling-grind LÄNKEN EFTER PROVET, 17 brott): de
  står som text på resultatsidan, utan länk. Inget av a–c ger ett mål:~~
  - åk 7, kapitlet migrerat men inget moment loggar lövet: `rakneträning:rakna` (ak7-tp-tal-1),
    `alg-samla-faktor:rakna` (ak7-tp-alg-3).
  - åk 8, lövet utanför året utan drill (ingen generator): `alg-talfoljd:resonera`, `alg-monster-uttryck:kommunikation`,
    `alg-monster-rakna:rakna` (ak8-tp-alg-5), `alg-samla-faktor:rakna` (ak8-tp-alg-2), `alg-ekv-parentes:resonera`
    (ak8-tp-alg-7), `avr-overslag:rakna` (ak8-tp-tal-5).
  - åk 8, i årets utbud men varken moment eller Öva-sida i åttans kapitel: `alg-prob-instruktion`, `-delar`, `-procent`
    (ak8-tp-alg-10), `alg-prob-foljd`, `-omkrets`, `-vinklar` (ak8-tp-alg-9) (alla `:problem`; utbudslistan `prob1`/`prob3`
    har ingen sida i åttan), `proc-ranta:rakna` (ak8-tp-proc-7), `proc-forandringsfaktor:rakna` (ak8-tp-proc-8),
    `proc-ekvationer:rakna` (ak8-tp-proc-9).
  Ska de få ett mål (t.ex. sjuans momentsida med `?ar=8` för ett löv utan drill, eller en ny plats i åttan), eller ska
  grindpunkten ha undantag?
  **Svar och rättat (Joachim 2026-12-25):** (d) efter a–c: ett moment i en annan årskurs → det momentet med elevens
  `?ar=` (b utan drill går vidare till c och d). `rakneträning:rakna`: k1 d1 loggade redan lövet; kartläggningen
  godtog inte "ä" i lövets namn (rättat) → Räkna i positionssystemet (`?moment=posrak`). `alg-samla-faktor:rakna`:
  Samma variabel Blad 3A och 3B (Gånger och delat) loggar nu på lövet (förut `alg-samla:rakna`) → `?moment=samma`;
  ingen evidens flyttad. Åk 8 genom (d): `alg-talfoljd`, `alg-monster-uttryck`, `alg-monster-rakna` (sjuans Mönster),
  `avr-overslag` (sjuans Avrundning), `alg-prob-instruktion`, `-delar`, `-foljd`, `-omkrets`, `-vinklar` (sjuans
  Problemlösning); `alg-samla-faktor` i åk 8 genom (c), Öva-sidan ak8/k2/d1. Utan mål, namngivna i `VANTAR`
  (`verktyg/lov-mal.js`, "väntar på migrering", text utan länk): `alg-prob-procent:problem`, `alg-ekv-parentes:resonera`
  (inte i ordens lista: ingen drill och ingen sida), `proc-ranta`, `proc-forandringsfaktor`, `proc-ekvationer`.
  **Godkänt (Joachim 2026-12-25):** båda avvikelserna från ordens lista — (d) ger de fem alg-prob-löven i åk 8 sjuans
  Problemlösning som mål, och `alg-ekv-parentes:resonera` står i väntelistan med skälet.
- [x] ~~**Elevtext "← Tillbaka" på resultatsidan** (2026-12-24, länken efter provet): drillens väg tillbaka till
  resultatet (`retur_txt`; utan den skriver ramen "← Till kunskapsläget" och Öva-sidans skal "← Alla delkapitel") står i `repprov-bok.js` (TEXT.tillbaka), med
  samma lydelse som metodträningens godkända "← Tillbaka" (`metodtrad.html`). elevtext-grind: 1 ny mall utan
  godkännande. Godkänns den?~~
  **Svar (Joachim 2026-12-25):** Joachim godkänner elevtexterna själv.
- [x] ~~**sidlist-grind (beställd 2026-12-24, efter d7, egen commit):** för in k1-formatets sidor (k4, åk 8 k3, k2 d1–d7) i
  `verktyg/sidor.js` och ta bort de handskrivna sökvägarna, så att grindarna mäter dem. Grön sidlist-grind.~~
  **Rättat:** `verktyg/sidor.js` letar upp k1-formatets sidor på disk, på funktionen: `momentsidor()` (index.html som
  monterar skalet `momentsida.js`) och `uppgiftssidor()` (uppgift.html som laddar `arbetsyta.js`); adresserna (moment,
  blad, variant, test; 710 st) bygger `verktyg/uppgiftssidor.js` ur sidornas datafiler, också k2 d1–d7 och
  problemlösningens ProbBank. `ramar()`/`ramLaddar()`: metodträningens ramar och drillsidan, så att en motorfil som bara
  de laddar (k2:s talbanker) inte räknas som död kod. `ARKIV_MOTOR`: kapitel 1:s gamla bladfiler, ersatta av
  momentfilerna, som påståenden sidlist-grinden prövar. De handskrivna sökvägarna borta ur hjalptext-grind, matpunkt
  (nians fyra sidor känns igen på funktionen), momentsida-grind, niva-las-upp och de andra grindarna; alla läser
  sidorna ur `verktyg/sidor.js`. sidlist-grind grön (`verktyg/grindlogg/sl2-sidlist-grind-39db955.txt`). Nya fynd när
  sidorna mäts: se nästa punkt.
- [x] ~~**Nya fynd när k1-formatets uppgiftssidor mäts** (sidlist-commiten, 2026-12-24, `verktyg/grindlogg/sl2-*-39db955.txt`;
  inget rättat, ingen order):~~
  - minus-grind 74 (förut 6, d10:s kända): 60 "SVAR MED SNEDSTRECK" i mellanledsrutor ("24/8" o.d.: k1 d2 prio 1–4,
    d5 div 2 och test, d7 stora 1, storasma 2 och test, d8 överslag 1, 3 och test, k3 d1-nyformat prio 1, 2 och test
    2/4/6) och 10 "BRÅK" med snedstreck i d4 ("Mot 1/2 och 1" i momentets och testets namn, som Joachim godkänt i
    listan; "☐/9", "☐/11" i Mot 1/2 och 1 Blad 3A och 3B). Ska mellanledsrutorna få staplad ruta, eller ska grinden
    godta kvoten som mellanled? Ska namnen i d4 undantas?
  - mellanled-grind 66 (förut grön): k1 d2 (48) och k3 d3-nyformat (18): grupper vars rubrik säger "visa mellanled"
    eller nämner en metod ("talsorterna var för sig", "dubbla och halvera") saknar mellanledskravet i datan
    (`mellanled: 'kravt'`). `--sabba-genvag` röd som den ska (24).
  - kontroll-svep 6 (förut 20): nians fyra kända och 2 nya nollor, d4 Konstruera bråk Blad 3A och 3B. Orsaken låg i
    grindverktyget, inte på sidan: upplåsningen (`preLas` i `verktyg/uppgiftssidor.js`) satte spärrnycklarna efter
    bladens plats i listan (Blad 2), inte efter deras nummer, och Konstruera bråk har Blad 1 och 3 (nyckeln
    `k2d4_naddNiva3_jb-konstr`). **Rättat** i verktyget; d4 körs om i grindarna som använder upplåsningen (uppgift-grind, kontroll-svep, keypad-grind, mellanled-grind och flik-grind gröna på d4;
    minus-grind bara d4:s 4 kända, `sl2-*-d4-39db955.txt`).
  - uppgift-grind 15 (förut grön; nu 768 sidor och 6932 uppgifter mot 593 och 5975): samma 2 i d4 (se ovan) och 13 på
    problemlösningssidan i nytt format (`ak7/k3/d5-problemlosning-nyformat/uppgift.html`, fem typer A och B, två test
    och blandade), som nu mäts för första gången. Sidan ritas (kontroll-svep och keypad-grind mäter 30 rutor per blad)
    men i ProbBlads format (`.prob-kort`), och uppgift-grind känner bara igen `.ovn-grupp`. Ska uppgift-grind lära sig
    problemlösningens format, eller ska sidan stå utanför den (som i dag utan undantag: röd)?
  - keypad-grind 4 (samma som förut).
  - flik-grind 4: nians tre kända och "inget svar" på k1 d1 `?moment=tio&blad=3B`; omkörd ensam grön (64 flikar, 32
    adresser), alltså tillfälligt.
  - yt-kontrakt 133 i fullkörningen (förut 49; nu 886 ytor på 783 sidor mot 237 på 62). 84 av dem var ett fel i
    grindverktyget: regeln "sidan laddar uppställningens yta men ingen uppställning mättes" gällde sidfilen men prövades
    per adress, så k1 d2:s blad utan uppställning fälldes. **Rättat** (`verktyg/yt-kontrakt.js`: sidfilen fäller bara om
    ingen av dess adresser gav en uppställning); d2 omkört grönt (`sl2-yt-kontrakt-d2-39db955.txt`). Kvar, 49: 31 V14-nollor
    på momentsidorna (se frågan under Bråk d7), nians 4 kända, och 14 nya fynd: BREDD på telefon (360 px), dokumentet
    393 px i k1 d1 Storlek Blad 1A och 1B och 465–795 px i k3 d2-nyformat (Fortsätta mönster Blad 1–3, Differensen Blad
    2, Räkna Blad 3; `span.ovn-foljd-led.ovn-foljd-tabb`), och DIVISION: ÷ i texten i k3 d2-nyformat Räkna Blad 3A.
    Rättas de, eller gäller 360 px inte för de här bladen?
  - smalruta 2 (samma som förut): terminsproven i åk 7 och 8 ("inga länkar till uppgiftssidan"; momentsidans skal utan
    uppgiftssida). 54 ruttyper på 668 sidor.
  - figur-grind 4 (förut grön med 0 mätta sidor): nu 158 sidor, 1372 figurer; brotten är samma två terminsprov i två
    bredder.
  **Svar och rättat (Joachim 2026-12-25, svar efter d9ff360):** minus: snedstreck som eleven skriver i en ruta är
  bråkinmatning och godtas (benet noterar, fäller inte); "☐/9" och "☐/11" står staplade (bladkärnans `brakUt`, rutan som
  täljare); "Mot 1/2 och 1" namngivet undantag (`BRAK_NAMN`). mellanled: `mellanled: 'kravt'` i datan på k1 d2:s 14
  grupper (talsorterna var för sig, dubbla och halvera, visa mellanled) och k3 d3-nyformats "Beräkna. Visa mellanled.".
  uppgift-grind mäter problemlösningens format (`.prob-uppg`). yt-kontrakt: momentsidornas undantag; BREDD på 360 px
  rättad (talföljdsraden radbryts på smal skärm, `karna-b-talfoljd.css`); ÷ i k3 d2-nyformat Räkna Blad 3 staplat
  ("84/3", "132/4"). Grindarna efter rättningen: se commiten.
- [ ] **Grindarna tar för lång tid (Joachim 2026-12-25, "skriv in det"):** sidlist-commitens fullkörning tog en natt
  (uppgift-grind cirka 1 h, yt-kontrakt nära 3 h, smalruta cirka 2,5 h; dessutom cirka 4 h väntan på podd-sessionen),
  eftersom grindarna nu mäter alla 710 uppgiftsadresser i k1-formatet och minnesregeln kör en webbläsare och en sida i
  taget. Det mesta av tiden är att starta och stänga Edge för varje sida, inte mätningen; minnet (oftast 5–6 GB
  ledigt) är inte flaskhalsen. Förslag, i ordning, inget byggt utan order:
  1. **Kör bara det som berörs.** En commit kör grindarna på de sidor den ändrar (grindarna har redan `--sida`);
     hela kedjan körs när grindverktygen ändras och annars t.ex. en natt i veckan. Kräver ingen ny dator.
  2. **Återanvänd webbläsaren.** `verktyg/cdp-kor.js` startar en ny Edge per sida; ett verktyg som öppnar Edge en gång
     och laddar många sidor i den gör fullkörningen troligen flera gånger snabbare. Fortfarande en webbläsare i taget.
  3. **Kraftigare dator (32 GB räcker, 64 GB behövs inte).** Hjälper främst så att flera sessioner (matte, podd, kemi)
     kan köra samtidigt utan att vänta på varandra. En enskild grind blir snabbare bara om minnesregeln ändras till
     flera webbläsare samtidigt när minnet räcker.
- [x] **Arbetskopiorna** `Matematikbok-d4`, `-d5`, `-d6` och de lokala grenarna `d3-bas`, `d4-arbete`, `d5-arbete`,
  `d6-arbete` borttagna (Joachim 2026-12-24).

## Bråk d6 i k1-formatet (order Joachim 2026-12-23)

- [x] **Byggt:** `ak7/k2/d6-multiplikation-brak` med ett moment, Multiplikation med bråk (`mb-mult`, `brak-mult-rakna:rakna`,
  kärna i åk 7, metodträning multBrakEngine med `?ko=brak-mult-rakna&formaga=rakna`). Blad 1–3 (A och B), spärren (`k2d6`),
  "Multiplikation med bråk, Test 1" (`mult1`). Innehållet: `doc/innehall/k2-d6-mult-brak-k1.md`, 131 deluppgifter (34 Sant
  / Falskt). Momentfilen `js/motor/blad/blad-k2-d6-moment.js` (BLAD_K2_MB). Bladkärnan fick dagens d6-rader som
  bråksvarsrader (bara tillägg): heltal · bråk, andel av antal, bråk · bråk och "av" med mellanledet (t · t)/(n · n), och
  x-raden. Förkorta innan multiplikation (`brak-mult-forkorta`) ingår inte; lövet och multForkortaEngine står orörda i
  åttan. `blad-k2-d6.js` (1090 → 366 rader) bär talbanken och byggarna; utdata oförändrad. KONVENTIONER (BRÅK D6 I
  K1-FORMATET).
- [ ] **Stora tal till åttans migrering.** De tio talen (Joachims tal 2026-10-25 och 2026-10-26) finns inte i
  `blad-ak8-d7.js`. De står kvar som data i `blad-k2-d6.js` (GRUND_STORATAL_N1/N2, gStoraRad, gStoraTreRad) tills åttans
  Förkorta innan multiplikation har tagit dem:

  | Blad (dagens Stora tal) | Uppgift | Svar |
  |---|---|---|
  | 1, "förkorta korsvis innan beräkning" | 3/4 · 2/9 | 1/6 |
  | 1, "förkorta korsvis innan beräkning" | 3/5 · 1/6 | 1/10 |
  | 1, "förkorta korsvis innan beräkning" | 2/3 · 9/10 | 3/5 |
  | 1, "förkorta korsvis innan beräkning (svårare)" | 8/45 · 9/16 | 1/10 |
  | 1, "förkorta korsvis innan beräkning (svårare)" | 20/9 · 9/28 | 5/7 |
  | 1, "förkorta korsvis innan beräkning (svårare)" | 7/12 · 12/5 | 1 2/5 |
  | 2, "ta bort ett mellanled" | 3/8 · 4/5 · 5/6 | 1/4 |
  | 2, "ta bort ett mellanled" | 5/18 · 6/7 · 14/15 | 2/9 |
  | 2, "ta bort ett mellanled" | 11/4 · 9/22 · 16/5 | 3 3/5 |
  | 2, "ta bort ett mellanled" | 15/8 · 2/3 · 14/15 | 1 1/6 |

- [x] ~~**Röktest och grindarna med webbläsare**~~ **Körda 2026-12-24:** röktestet (1366×768, en sida i taget,
  `verktyg/grindlogg/k2f-rok-29581ea.txt`): Blad 1–3 (A och B) och testet gröna med facit och röda med fel (328 rutor,
  93 bråksvar, 34 Sant / Falskt), inget spill, inga JS-fel; Sant / Falskt per produkt rätt och fel i samma uppgift; 6/15
  underkänns där 2/5 krävs (✗, "rätt svar: 2/5"), 24/11 underkänns där 2 2/11 krävs; gamla adresser (Stora tal →
  momentsidan), spärren, de gamla nycklarna och drillen (brak-mult-rakna) rätt. Skärmbilder i Hämtade filer
  (`brak-d6-k1-ak7.png`, `brak-d6-blad3A.png`). Grindarna (`k2f-*-29581ea.txt`, hela listan, en i taget, minst 2,89 GB
  ledigt): gröna versionsmärkningen, elevtext (0 nya), spec-fuzzarna, momentsida (31 sidor, 0 brott), uppgift (593 sidor,
  5981 uppgifter), niva-las-upp d1–d6, mellanled-grind, navram-beteende och de andra fuzzarna; mellanled-grind
  --sabba-genvag röd som den ska; röda sedan tidigare ekv-rattare-fuzz (samma 1 brott) och sidlist-grind (samma 14 brott,
  d6:s uppgiftssida står nu också i listorna utanför mätningen).
- [x] ~~**Andel av ett antal** har svaret i bråksvarsradens heltalsruta (60), rättat på heltalet; mellanledet (t · N)/n och
  produkten står före. Rätt så, eller den vanliga talrutan utan led?~~
  **Svar (Joachim 2026-12-24):** ja, mellanledet före heltalsrutan, som filen.
- [x] ~~**Talbanken:** Bråk · bråk och "av" (mulBrak) ligger sedan d6 under `brak-mult-rakna:rakna` (förut
  `brak-mult-forkorta:rakna`); de korsvisa raderna (mulKors) står kvar under forkorta. Drillens varianttal i ak7-k2-ram
  (multVariant) får därmed fler tal i sjuan (22 → 36 poster, forkorta 20 → 6). Rätt så?~~
  **Svar (Joachim 2026-12-24):** ja, 36 varianter i drillen.
- [x] ~~**Gamla adresser:** `?visa=uppgift:1` (Heltal · bråk), `:2` (Bråk · bråk) och `:4` (Blandad form) → Blad 1A, med
  nivå 2 (`brak6_niva_<flik>`) Blad 3A; `:3` (Stora tal) → momentsidan; `:5` (Problemlösning, tom) → sidan som förut.
  Spärren: var och en av `brak6_naddNiva2_heltal`, `_brakbrak`, `_blandad` och `_storatal` öppnar Blad 3 (generöst, Stora
  tal medräknad). Rätt?~~
  **Svar (Joachim 2026-12-24):** ja, gamla adresser och spärrnycklar som byggt.
- [ ] **Evidensen:** ingen flyttad. Dagens d6-blad loggade inte (blad-k2-d6.js hade ingen loggning); rättningen gäller
  bladen och talbanken.
- [x] ~~**Avvikelse 4 och 5 i filen:** 7/9 av 8118 (= 6314) står kvar ordagrant; x-uppgifterna står i Blad 3.~~
  **Svar (Joachim 2026-12-24):** ja.
- [x] ~~**Förkortningslövet i sjuans utbud:** `brak-mult-forkorta:rakna` har kvar `utbudslista 'k2d6'` i k2-taxonomi.js
  (orört enligt ordern). Ska sjuans utbud släppa det?~~
  **Rättat 2026-12-24 (svar efter 77b8077):** borta ur sjuans utbud (punkt 4, se överst).
- [x] ~~**spec-fuzz-k2-blad:** d5 tog bort `blad-k2-d2.js` men listorna i "inga negativa svar" och "inga dubbletter" läste
  den ännu (nodelen kraschade). d2 struken ur listorna; `--sabba neg` och `--sabba dubb` pekar på d2:s pooler och fäller
  inte längre. Ska de pekas om till `BLAD_K2_AS.RK`?~~
  **Rättat 2026-12-24 (svar efter 77b8077):** `--sabba neg` och `--sabba dubb` pekar på d5:s RK-pooler
  (`BLAD_K2_AS.RK`) och fäller (1 brott var); utan sabotage grönt (80 uppgifter, 6 pooler).

## Bråk d5 i k1-formatet (order Joachim 2026-12-23)

- [x] **Byggt:** `ak7/k2/d5-addsub-brak` med tre moment, ett per löv, alla kärna i åk 7: Addition med bråk (`brak-add:rakna`,
  raknaEngine('addition')), Heltal minus bråk (`brak-sub:heltal`, "Metodträning: Kommer senare") och Subtraktion med bråk
  (`brak-sub:rakna`, raknaEngine('subtraktion')). Blad 1–3 (A och B), spärren (`k2d5`), test `add1`, `heltal1`, `sub1`.
  Innehållet: `doc/innehall/k2-d5-addsub-brak-k1.md`, 162 deluppgifter. Momentfilen `js/motor/blad/blad-k2-d5-moment.js`
  (BLAD_K2_AS). Bladkärnan fick bråksvarsraden (femledad uppställning, luckraden ☐ − bråk) och d2:s Räkna med former, bara
  tillägg. Räkna med former borta ur d2 (`rakna-former.html` en vidarekoppling), `blad-k2-d2.js` borttagen, `blad-k2-d5.js` bantad (utdata
  oförändrad). KONVENTIONER (BRÅK D5 I K1-FORMATET).
- [x] ~~**Röktest och grindarna med webbläsare**~~ **Körda 2026-12-24:** röktestet (1366×768, en sida i taget,
  `verktyg/grindlogg/k2e-rok-e3feba2.txt`): 18 blad, 3 test och nytt blad i Blad 3 (A och B) gröna med facit och röda med fel
  (740 rutor, 167 bråksvar, 28 formkedjor, 6 Heltal och bråk), inget spill, inga JS-fel; 9/6 underkänns där 1 1/2 krävs (✗,
  facit visas), luckan ☐ − 3/4 = 1 1/4 godtar 2; gamla adresser, d2:s Räkna med former (`?visa=uppgift:3`,
  `?moment=rakna-former`, `rakna-former.html`), spärren och de två drillarna rätt. Grindarna: `k2e-*-e3feba2.txt`.
  spec-fuzz-k2-blad läste ännu `blad-k2-d2.js` i två listor och kraschade; d2 struken ur listorna (`--sabba neg` och `dubb`
  pekar på d2 och fäller inte längre: ska de pekas om till `BLAD_K2_AS.RK`?).
- [x] ~~**Blad 3 med "Nytt blad med andra tal"** (skärmbilden Subtraktion Blad 3A, 1366×768): knappraden har fyra knappar,
  bladet blir smalare (cirka 690 px mot 935 px) och flikarna Blad A och Blad B står under varandra. Rätt så, eller ska
  knappen ligga på en egen rad?~~
  **Rättat 2026-12-24 (svar efter 77b8077):** knappen på egen rad under bladet (punkt 2, se överst).
- [x] ~~**Blandad form utan uppställning:** filen skriver "Mellanledet krävs (femledad uppställning, som i dag)" vid
  "Räkna med blandad form" (Addition och Subtraktion Blad 3 nr 3, testens c). Dagens blad hade ingen uppställning där, och
  den femledade passar bara bråk. Bygget: svaret i blandad form, utan led. Rätt så, eller en egen uppställning (heltalen för
  sig, bråken för sig)?~~
  **Svar (Joachim 2026-12-24):** ja, ingen ny komponent.
- [x] ~~**Luckan i ☐ − bråk** har alla tre rutorna (heltal, täljare, nämnare) oavsett svaret, så att formen inte avslöjar
  svaret. Ett heltal står i heltalsrutan (2), ett äkta bråk med heltalsrutan tom eller 0. Rätt så?~~
  **Svar (Joachim 2026-12-24):** ja, tre rutor.
- [x] ~~**Gamla adresser:** Förläng båda nämnarna nivå 1 står lika (4 och 4) i Addition och Subtraktion Blad 1; bygget väljer
  Addition Blad 1A. `rakna-former.html` är ingen bladsida längre utan en vidarekoppling (huvudsessionen 2026-12-24,
  ordern: "de gamla adresserna leder hit"): den leder via d2:s `?moment=rakna-former` till d5, med `?ar=` och `?retur=`,
  som d2:s `?visa=uppgift:3`. Rätt?~~
  **Svar (Joachim 2026-12-24):** Förläng båda nämnarna (lika många): till Addition, som byggt. (Vidarekopplingen
  `rakna-former.html` fick inget eget svar; den står som byggd.)
- [x] ~~**Nytt blad** ritar bara Räkna med former om (resten av Blad 3 står kvar). Raderna får olika grupper ur poolen, så
  bladets rubriker kan skifta (Addition Blad 3A: tre av fem grupper). Rätt så?~~
  **Svar (Joachim 2026-12-24):** ja, nytt blad bara för Räkna med former.
- [x] ~~**Talbanken i blad-k2-d5.js** lägger dagens blandad form (också additioner) under `brak-lana:rakna`; ingen läser den
  nyckeln. Generatorerna står kvar för talbanken och spec-fuzz-k2-blad. Ska talbanken byggas av den nya filen i stället?~~
  **Svar (Joachim 2026-12-24):** låt ligga.
- [ ] **Evidensen:** ingen flyttad. Dagens d5-blad loggade inte; ingen källa i åk 7 loggar additioner på `brak-lana:rakna`;
  d2:s Räkna med former loggade heltal minus bråk på `brak-sub:rakna`, och loggen visar inte uppgiften.
- [ ] **⌫ i ett byggt bråk** i Räkna med former och "+ led" (åttans bindning, som på d2:s gamla blad) prövas i röktestet.

## Bråk d4 i k1-formatet (order Joachim 2026-12-23)

- [x] **Byggt:** `ak7/k2/d4-jamfora-brak` med fem moment, ett per löv, alla kärna i åk 7 (märket 7 ur taxonomin): Samma
  täljare eller nämnare (`brak-jmf-lika:begrepp`), Mot 1/2 och 1 (`brak-jmf-riktmark:begrepp`), Storleksordna
  (`brak-jmf-ordna:resonera`), Summa mot 1 (`brak-jmf-summa:resonera`) och Konstruera bråk (`brak-jmf-konstr:resonera`; Blad
  1, Blad 3 och test, inget Blad 2). I varje moment bladen (A och B), spärren per moment (`k2d4`), "<Moment>, Test 1"
  (`lika1`, `riktmark1`, `ordna1`, `summa1`, `konstr1`) och metodträningen med lövets drill i k2-ramen (klickaStorstEngine,
  markeraRiktmarkEngine, storleksordnaEngine, summaMot1Engine, konstrueraEngine). Innehållet:
  `doc/innehall/k2-d4-jamfora-brak-k1.md`, 153 deluppgifter; Joachims 13 uppgifter ordagrant där filen placerar dem, uppg 2,
  3 och 4 sant eller falskt per bråk. Momentfilen `js/motor/blad/blad-k2-d4-moment.js` (BLAD_K2_JB); `index.html`
  (momentsidan) och `uppgift.html`. Bladkärnan (bara tillägg): konstruktionsraden (`konstr`, dagens KONSTR, med villkoren
  täljare, nämnare, min < bråket < max och olika värden; `window.provaKonstr`) och bråken staplade i teckenrutan
  (`rad.matte`). Tecken < = > (FORL_TECKEN) flyttat från d3 till Samma täljare eller nämnare; poolen borta ur
  `blad-k2-d3.js`. `blad-k2-d4.js` borttagen. `spec-fuzz-k2-moment` prövar d4 (grön, röd med `--sabba d4`).
  momentsida-grind (GENERATORDRILL), navram-beteende (d4 ur MASTE_HA_RAM), spec-fuzz-k2-blad (FORL_TECKEN borta). Elevtexten
  godkänd för d4:s filer. KONVENTIONER (BRÅK D4 I K1-FORMATET).
- [x] ~~**Röktest och grindarna med webbläsare**~~ **Körda 2026-12-24:** röktestet (1366×768, en sida i taget,
  `verktyg/grindlogg/k2d-rok-eaed1d5.txt`): 28 blad och 5 test gröna med facit och röda med fel (140 rutor, 94 val, 31 tecken,
  10 konstruktionsrader), inget spill, inga JS-fel; sant och falskt per bråk rätt och fel i samma uppgift; konstruktionsraden
  fäller 8/17, 9/10 och 8/8 utanför villkoret och godkänner 8/11 (inte facits); tre förslag med lika värde (1/4, 2/8) fälls;
  Blad 1 i Konstruera bråk med facit sätter `k2d4_naddNiva3_jb-konstr`; gamla adresser, spärren och de fem drillarna rätt.
  Grindarna (`k2d-*-eaed1d5.txt`; momentsida och uppgift för kapitel 2, hela listan körs efter d6) gröna utom sidlist-grind
  (samma 14 brott som före d4) och mellanled-grind `--sabba-genvag` (röd som den ska). niva-las-upp fällde först Konstruera
  bråk Blad 3A: verktyget låste upp `naddNiva2`…`naddNiva<antal blad>` och nådde aldrig 3 när Blad 2 saknas; rättat i
  `verktyg/niva-las-upp.js` (högsta bladnumret), sedan grön (14 blad, 5 test).
- [x] ~~**markeraRiktmarkEngine är ett flerval med flera rätta** (frågan i ordern, ingen ändring): ja.
  `js/motor/ovamer/ovamer-k2-jmf.js` rad 49 `var k = ri(1, 3)` väljer 1–3 bråk som uppfyller villkoret, rad 55 fyller på
  till fem kort med bråk som inte gör det; rad 240 låter varje kort växla `sel` utan `enkelval` (klickaStorstEngine och
  summaMot1Engine skickar `enkelval: true`, rad 299 och 308); rad 246 rättar allt eller inget (valt och rätt → ratt, valt och
  fel → fel, rätt men ovalt → miss), rad 249 loggar en gång per uppgift; rad 293–296 "Markera alla bråk som är …".
  Innehållsfilen säger "Inget flerval med flera rätta: 'Vilka av bråken …' är sant eller falskt per bråk" (rad 25), och
  bladen följer den, men metodträningen gör det inte. Ska drillen bli sant eller falskt per bråk (en enhet per bråk), eller
  får den stå som den är?~~
  **Rättat 2026-12-24 (svar efter 77b8077):** drillen är sant eller falskt per kort (punkt 3, se överst).
- [x] ~~**Knappraden** är valrutan med ett val (som i d1): frågan på bokstavens rad, knapparna under. Lästalens knappar
  ("Svar: Leo / Moa", "Svar: mer / mindre") står utan etiketten "Svar:". Rätt så?~~
  **Svar (Joachim 2026-12-24):** ja, utan "Svar:".
- [x] ~~**"☐/9" i rubriken** (Mot 1/2 och 1 Blad 3A och 3B) står som text, inte staplad, eftersom ☐ inte är ett tal. Rätt så?~~
  **Svar (Joachim 2026-12-24):** ja, som text.
- [x] ~~**Momentens namn** som "Mot 1/2 och 1" står med snedstreck i listan och rubriken (som filen), inte med staplat bråk.
  Rätt så?~~
  **Svar (Joachim 2026-12-24):** ja, "Mot 1/2 och 1" i listan.
- [x] ~~**Gamla adresser:** `?visa=uppgift:1` (och `:1:<uppg>`) → Mot 1/2 och 1 Blad 1A (uppg 2, 3, 4 och 7 där), oavsett
  uppgiftsnumret. Ska `:<uppg>` i stället leda till sin uppgifts moment (t.ex. `:13` till Konstruera bråk)?~~
  **Svar (Joachim 2026-12-24):** `uppgift:1:<n>`: nej, adressen leder till bladet (som byggt).
- [x] ~~**Spärren:** inga gamla nycklar (dagens sida hade en nivå utan spärr). Konstruera bråk: Blad 3 öppnas av 80 % på
  Blad 1. Rätt?~~
  **Svar (Joachim 2026-12-24):** ja, Blad 3 i Konstruera bråk öppnas av Blad 1.
- [ ] **Evidensen:** ingen flyttad. Dagens blad loggade på samma löv i store `k2` som momenten.
- [x] ~~**Ordna med närmevärde:** `brak-jmf-narmevarde` har kvar `visning.utbudslista: 'k2d4'` i `k2-taxonomi.js` (orört
  enligt ordern; momentsidan läser inte utbudslistan). Ska raden tas bort ur k2d4-listan?~~
  **Rättat 2026-12-24 (svar efter 77b8077):** borta ur sjuans utbud (punkt 4, se överst).

## Bråk d3 i k1-formatet (order Joachim 2026-12-23)

- [x] **Byggt:** `ak7/k2/d3-forlanga-forkorta` med fyra moment, ett per löv: Förlänga bråk (`brak-forlanga:rakna`), Likformiga
  bråk (`brak-likformig:rakna`), Förkorta bråk (`brak-forkorta:rakna`) och Minsta gemensamma nämnare (`brak-mgn:rakna`).
  Märket ur taxonomin (`Momentsida.horisontLov`): 7 för de tre första, FF för Minsta gemensamma nämnare från åk 7 (ak8 mål;
  8 med `?ar=8`). I varje moment Blad 1–3 (A och B), spärren per moment (`k2d3`), "<Moment>, Test 1" (`forlanga1`,
  `likformig1`, `forkorta1`, `mgn1`) och metodträningen med lövets drill i k2-ramen (forlangaEngine, likformigEngine,
  forkortaEngine, mgnEngine). Innehållet: `doc/innehall/k2-d3-forlanga-forkorta-k1.md` (lika med den kontrollerade filen),
  194 deluppgifter. Momentfilen `js/motor/blad/blad-k2-d3-moment.js` (BLAD_K2_FF); sidan `index.html` (momentsidan) och
  `uppgift.html`. Bladkärnan fick dagens d3-rader (bara tillägg): mellanledsraden och stambråksraden, faktorn i täljare och
  nämnare i luckraden (`luckaPos: 'bada'`) och enheten efter täljarrutan. `blad-k2-d3.js` (1041 → 182 rader) bär bara
  poolerna, generatorerna och talbanken; utdata oförändrad (samma slump). Tecken < = > (FORL_TECKEN) följer inte med (till
  d4). `spec-fuzz-k2-moment` prövar d3 (grön, röd med `--sabba d3`). momentsida-grind (GENERATORDRILL), navram-beteende
  (d3 ur MASTE_HA_RAM), spec-fuzz-k2-blad (anteckning) och mellanled-grind (benet `--sabba-genvag` till d3). KONVENTIONER
  (BRÅK D3 I K1-FORMATET).
- [x] ~~**Röktest och grindarna med webbläsare**~~ **Körda 2026-12-23/24:** röktestet (1366×768, en sida i taget,
  `verktyg/grindlogg/k2c-rok-013deaf.txt`, `k2c-rok-sar-013deaf.txt`): 24 blad och 4 test gröna med facit och röda med fel
  (635 rutor, 23 val, 134 mellanledsrader, 2 stambråk), inget spill, inga JS-fel; de särskilda rutproven: 2 i "skrivet i
  femtondelar" röd, 12/20 i "Vilket bråk var det från början?" röd, 0,6 utan 60/100 ger täljarrutan omärkt (tom) och
  decimalrutan grön, 6 i täljaren röd, "8"/"10" som led ✗; gamla adresser, spärren och de fyra drillarna rätt. Grindarna
  (`k2c-*-013deaf.txt`) gröna utom ekv-rattare-fuzz (samma 1 brott som förut) och sidlist-grind (se nästa punkt);
  mellanled-grind `--sabba-genvag` röd som den ska (GENVÄGEN ÖPPEN på d3 Förlänga bråk Blad 1A). momentsida-grind fällde
  först Minsta gemensamma nämnare ("inga klickbara löv": drillen grå "ej åk 7" i trädet); rättat i `index.html` (trädets
  årskurs = elevens år om lövet gäller där, annars lövets första år med mål; förut 'ak7' fast), sedan grön.
- [x] ~~**sidlist-grind röd sedan tidigare (14 brott, uppmätt 2026-12-24):** sidlistan i `verktyg/sidor.js` har inte följt
  med k1-formatets sidor (k4 Grunder, Andelen, Delen, Det hela m.fl., åk 8 k3, k2 d1–d3): 16–32 bladsidor utanför
  mätningen i kontroll-svep, yt-kontrakt, keypad-grind m.fl., 9 motorfiler utan räknad sida, handskrivna sökvägar i
  hjalptext-grind, matpunkt och momentsida-grind. Inte orsakat av d3 (d3:s uppgift.html är en till i samma listor). Ingen
  ändring utan order.~~
  **Beställt (Joachim 2026-12-24):** efter d7, egen commit (se "Svar efter 77b8077" överst).
- [x] ~~**"Förläng med talet som står"** (Förlänga bråk Blad 3): filen visar inte talet i uppgiften (bara i facit). Bygget
  skriver det före bråket: "a) Förläng med 8: 5/7 = ▢ = ▢". Rätt så?~~
  **Svar (Joachim 2026-12-24):** ja, "Förläng med 8: 5/7 = ▢ = ▢".
- [x] ~~**Flera bråk i en deluppgift** (Minsta gemensamma nämnare Blad 1 nr 2, Blad 3, Test 1): en mellanledsrad per bråk,
  "1/3 = ▢ = ▢ och" och under den "1/4 = ▢ = ▢" (indragen, ingen egen bokstav), inte på en rad. Varje rad rättas och loggas
  för sig. Rätt så?~~
  **Svar (Joachim 2026-12-24):** ja, en mellanledsrad per bråk, indragen.
- [x] ~~**Parningen** står i filens ordning (bokstäverna A–D är redan blandade mot bråken), inte omblandad vid varje besök som
  dagens blad. Rätt så?~~
  **Rättat 2026-12-24 (svar efter 77b8077):** bokstävernas ordning blandas vid varje besök, som dagens blad (`blanda`
  i `para()`, `blad-k2-d3-moment.js`). Röktest: tre besök, tre olika ordningar, rätta bokstäver gröna.
- [x] ~~**Gamla adresser:** `?visa=uppgift:1` (Förlänga) → Förlänga bråk Blad 1A (nivå 1: 8 av 15, 3 till Likformiga bråk, 4
  tecken till d4); med nivå 2 (`brak3_niva_forlanga`) → Likformiga bråk Blad 1A (3 där, 3 i Blad 3A, 2 i Minsta gemensamma
  nämnare Blad 1A; lika många i Blad 1 och 3, Blad 1 är öppet). `?visa=uppgift:2` (Förkorta) → Förkorta bråk Blad 1A, med
  nivå 2 Blad 3A (alla 7 där). Rätt?~~
  **Svar (Joachim 2026-12-24):** ja.
- [x] ~~**Spärren:** `brak3_naddNiva2_forlanga` öppnar Blad 3 i Förlänga bråk, Likformiga bråk och Minsta gemensamma nämnare;
  `brak3_naddNiva2_forkorta` Blad 3 i Förkorta bråk (bara tillägg). Rätt?~~
  **Svar (Joachim 2026-12-24):** ja.
- [ ] **Evidensen:** ingen flyttad. Dagens d3-blad loggade inte (`blad-k2-d3.js` har ingen loggning); drillarna loggar som
  förut.
- [x] ~~**Märket för Minsta gemensamma nämnare** är FF från åk 7 (märkesregeln: årskursen över elevens ger FF) och 8 från
  `?ar=8`. Filen säger "åk 8". Rätt så?~~
  **Svar (Joachim 2026-12-24):** ja, FF i åk 7 och 8 med `?ar=8`; märkesregeln gäller.

## Bråk d1 och d2 i k1-formatet (order Joachim 2026-12-23)

- [x] **Byggt:** `ak7/k2/d1-andel-antal` med fem moment, ett per löv, alla kärna i åk 7: Andel av en figur (`andel-figur:rakna`),
  Bråk på tallinjen (`andel-tallinje:begrepp`), Andel av ett antal (`andel-antal:rakna`), Hela tal i bråkform
  (`andel-hela:resonera`) och Andel kontra antal (`andel-kontra:resonera`). `ak7/k2/d2-byta-form` med tre moment: Blandad
  form och bråkform (`brak-blandad:rakna`), Decimaltal och blandad form (`brak-blandad:dec-blandad`, ingen metodträning)
  och Tid i bråkform (`brak-tid:rakna`), först i varje moment "Stöd: Bråkform och decimalform" (länk till k1 d4, aldrig
  låst). I varje moment Blad 1–3 (A och B), spärren per moment, "<Moment>, Test 1" och metodträningen (dagens drill i
  k2-ramen). Innehållet: `doc/innehall/k2-d1-andel-och-antal-k1.md` och `k2-d2-byta-form-k1.md`. Momentfilerna
  `js/motor/blad/blad-k2-d1-moment.js` (BLAD_K2_AA) och `blad-k2-d2-moment.js` (BLAD_K2_BF). Bladkärnan fick rutnätet
  och "tre olika sätt" (avvikelse 11) och luckan som nämnare ("3 = 12/▢"). `blad-k2-d1.js` borttagen (ingen annan sida
  läste den), `blad-k2-d2.js` (1388 → 1123 rader) bär bara Räkna med former. `spec-fuzz-k2-moment` (ny grind) prövar alla
  blad och test mot filernas facit och text, lövet, store, spärren och de gamla adresserna. KONVENTIONER (BRÅK D1 OCH D2
  I K1-FORMATET).
- [x] **Röktest** (1366×768, en sida i taget): 30 blad och 5 test i d1, 18 blad och 3 test i d2 gröna (627 rutor, 8 rutnät,
  4 "tre olika sätt", 45 val: facit rätt, fel fel; inget spill, inga JS-fel). Momentsidorna, Stöd-länken till k1 d4,
  Räkna med former, de sju drillarna i k2-ramen, gamla adresser (med `?ar=` och `?retur=`) och spärren (tom, nådd, gamla
  nycklar, direktlänk till låst Blad 3) rätt. Rättat under röktestet: en gammal adress till ett låst blad (d2
  `?visa=uppgift:1` → Decimaltal och blandad form Blad 3) skickade eleven ut till retur-sidan; nu öppnas momentsidan, och
  `?ar=` följer med. På Bråk på tallinjen stod "B = ▢" till vänster om "a)"; kärnan fick indraget (`rad.indrag`, bara
  tillägg). Skärmbilder i Hämtade filer (`brak-d1-k1-ak7.png`, `brak-d2-k1-ak7.png`, `brak-d1-tallinje-blad1A.png`).
- [x] **Grindar** en i taget med minnesregeln, samordnat med kemi- och poddsessionen (`verktyg/grindlogg/k2a-*-0938a9f.txt`,
  omkörda `k2b-*`): gröna versionsmärkningen, elevtext (0 nya, samma 51 borttagna), spec-fuzz-k2-moment (ny), spec-fuzz-k2-blad,
  momentsida (27 sidor, 0 brott; första körningen fällde Räkna med former utan Metodträning-rubrik, rättat: Föreläsningar och
  Metodträning "Kommer senare"), niva-las-upp (24 blad och 8 test upptäckta, Blad 3 upplåst; samma två upptäcktsfel i
  terminsprovssidorna som förut), uppgift (593 sidor, 6050 uppgifter), mellanled-grind och de andra fuzzarna; röd bara
  ekv-rattare-fuzz med samma 1 brott som förut.
- [x] ~~**mellanled-grind `--sabba-genvag`** (inte i grindlistan) sabbar genvägen i rättningen av fliken Bråk ↔ decimal, som inte
  finns längre: körd med benet blev grinden grön (`k2b-mellanled-grind-sabba-genvag-0938a9f.txt`, 51 grupper i andra kapitel,
  ingen i d2), så benet mäter inget. Ta bort benet eller peka om det?~~ **Rättat (Joachim 2026-12-23):** benet pekar på d3 Förlänga bråk Blad 1 (mellanledsraden; `Sidor.mellanledProv()` i `verktyg/sidor.js`, kärnans `window.provaMellanledLed` öppnas av motprovet), och hittar benet inget mellanled att pröva skrivs det ÖVERHOPPAT och grinden är röd (exit 1), aldrig grön.
- [x] ~~**Gamla adresser:** d1 `?visa=uppgift:1` → Andel av en figur Blad 1A (9 av dagens 17 deluppgifter). d2
  `?visa=uppgift:1` (Bråk ↔ decimal) → Decimaltal och blandad form Blad 3A, där de sju flyttade talen står; resten av
  bladet finns redan i k1 d4. Ska den i stället gå till k1 d4 Bråkform och decimalform? `?visa=uppgift:2` → Blandad form
  och bråkform Blad 1A, `?visa=uppgift:3` → Räkna med former (egen sida, `rakna-former.html`).~~ **Rättat (Joachim 2026-12-23):** d2 `?visa=uppgift:1` leder till k1 d4:s moment Bråkform och decimalform (`../../k1/d4-brak-decimal/index.html?moment=brakdec`, där de flesta uppgifterna finns), med `?ar=` och `?retur=` tillbaka till d2 (`blad-k2-d2-moment.js` GAMLA, `ak7/k2/d2-byta-form/index.html`, spec-fuzz-k2-moment). De andra som byggt.
- [x] ~~**Spärren:** d1 hade inga nivåer (inget att översätta). d2: `brak2_naddNiva2_blandad` öppnar Blandad form och
  bråkform Blad 3, `brak2_naddNiva2_btform` Decimaltal och blandad form Blad 3 (bara tillägg). Rätt?~~ **Svar (Joachim 2026-12-23):** ja, rätt som byggt.
- [x] ~~**Evidensen:** ingen flyttad. Dagens d1-blad och d2:s flikar Bråk ↔ decimal och Blandad form loggade inte; bara
  Räkna med former loggar (på `brak-add`/`brak-sub`), och den ligger kvar. Drillarna loggar som förut.~~ **Svar (Joachim 2026-12-23):** ja, rätt som byggt.
- [x] ~~**Räkna med former** står som fjärde rad i d2:s momentlista (bara Uppgifter, en länk till `rakna-former.html`, dagens
  blad oförändrat) tills d5 migreras. Rätt så?~~ **Svar (Joachim 2026-12-23):** ja, tills d5 migreras.
- [x] ~~**Decimaltal och blandad form** (`brak-blandad:dec-blandad`) har bara åk 8 i taxonomin; märket visar kärna i åk 7 som
  ordern säger (efter årskurs och roll). Ska lövet få åk 7 i `js/data/k2-taxonomi.js`?~~ **Rättat (Joachim 2026-12-23):** lövet har `ak7: "mal"` i `js/data/k2-taxonomi.js` (ak8 `repetition` står kvar), och momentet har sitt löv som nod (`blad-k2-d2-moment.js`; undantaget med `nod: null` och `ar: 7` borta), så märket kommer ur taxonomin.
- [x] ~~**Metodträningen** öppnar dagens drill i k2-ramen i hela fönstret med Tillbaka hit (generatordrill, undantaget B1 i
  KONVENTIONER utvidgat till kapitel 2). Rätt?~~ **Svar (Joachim 2026-12-23):** ja, samma undantag som B1.
- [x] ~~**Blandad form utan enhet:** rutan för blandad form har ingen enhet efter sig, så fyra lästal (Decimaltal och blandad
  form Blad 2 nr 2–3, km och kg; Tid i bråkform Blad 3 nr 3, timmar; A och B) har enheten bara i frågan. Ska kärnan få en
  enhet efter blandad form?~~ **Rättat (Joachim 2026-12-23):** formrutan blandad tar `f.enhet` (enheten efter rutan i samma omslutning, som decimal och procent; `blad-karna-b.js`, bara tillägg), och de fyra lästalen har enheten (km, kg, timmar; A och B).
- [x] ~~**Blad 3B i Andel av en figur** saknar L-figuren (innehållsfilens avvikelse 2), så 3A och 3B har olika antal uppgifter.~~ **Svar (Joachim 2026-12-23):** noterat, ingen ändring.

## Grunder i k1-formatet (order Joachim 2026-12-22)

- [x] **Byggt:** `ak7/k4/grunder` som Andelen: sex moment, alla kärna i åk 7: Tre former (`proc-tillprocent:rakna`),
  Standardbråk (`proc-standardbrak:rakna`, nytt), Enklaste form (`proc-formenklast:rakna`, nytt), Hundradelar
  (`proc-hundradelar:rakna`, nytt), Från procent (`proc-franprocent:rakna`) och Det hela är 100 %
  (`proc-hundraprocent:rakna`, nytt). I varje moment: Stöd: Byta form först (aldrig låst), Blad 1–3 (A och B), spärren
  per moment, "<Moment>, Test 1" (`treformer1`, `standardbrak1`, `formenklast1`, `hundradelar1`, `franprocent1`,
  `hundraprocent1`) och metodträningen enligt filen (B1; B2; B3; B4 och B5; B6; B7; ingen bank delad). Figurerna ritas
  med den befintliga andelsfiguren (stapel, kvadrat, 100 rutor, cirkel i fjärdedelar) och tallinjen; ingen figur behövde
  en mening, ingen ny figurtyp. Dagens blad 1 nr 5 är sant eller falskt för varje tal. Innehållet:
  `doc/innehall/ak7-procent-grunder-k1.md`. Momentfilen `js/motor/blad/blad-k4-grunder-moment.js` (BLAD_K4_GR);
  `blad-k4-d1-procent.js` (319 → 84 rader) bär bara radtyperna, som testen, metodträningen, Problemlösningen, Plugga till
  prov, åttans repetition och de andra momentfilerna läser (bladen lästes bara av uppgiftssidan och `k4-avsnitt.js`).
  Gamla adresser och `?test=test1` leder vidare, spärrens gamla nycklar översätts generöst och drillens evidens flyttas
  efter lövet. Kontroller i node: varje blad och test mot filens facit och text (129 uppgifter), lövet per grupp och
  bank, flytten. `spec-fuzz-procent` prövar de sex momentens blad och test (blocket GRUNDER I K1-FORMATET).
  KONVENTIONER (GRUNDER I K1-FORMATET).
- [x] **Röktest** (1366×768, en sida i taget, `verktyg/grindlogg/gr1-rok-1d5cd2b.txt` och `gr1-kedja-1d5cd2b.txt`): 36 blad
  A och B, sex tester och metodträningen B1–B7 gröna (facit rätt, fel fel, sant/falskt, flerval, para ihop). Första
  körningen gav Det hela är 100 % (Blad 1–3, testet) och B7 rött därför att proben skrev in tomt i rutan "▢ %" (facit i
  `data-svar`, inte `data-visa`); sidan rättade rätt, och efter rättningen av proben är de gröna. Gamla adresser
  (`?blad=1A`–`5B` utan `?moment=`, `?moment=byta`, med `?ar=8&retur=`), sidan utan parametrar, stödet med och utan
  `?moment=` (också från åk 8:s Grundläggande och sjuans Bråk och decimalform), `?test=test1`, spärren (tom, 2, 3, 4, 5,
  alla), direktlänken till ett låst Blad 3, momentsidan från åk 7 och flytten i webbläsaren rätt, inga JS-fel.
  Skärmbilder i Hämtade filer (`grunder-k1-ak7.png`, `grunder-k1-det-hela-100-blad1A.png`).
- [x] **Grindar** en i taget med minnesregeln, samordnat med kemi- och poddsessionen (`verktyg/grindlogg/gr1-*-1d5cd2b.txt`):
  gröna versionsmärkningen, elevtext (0 nya, samma 51 borttagna), spec-fuzz-procent, momentsida (25 sidor, 0 brott),
  niva-las-upp (18 blad, 6 test och B1–B7, Blad 3 upplåst), uppgift (593 sidor, 6087 uppgifter) och de andra fuzzarna.
- [x] ~~**ekv-rattare-fuzz inte körd till slut:** avbruten två gånger av minnesregeln (1,38 GB ledigt efter 124 s och 1,47 GB
  efter 104 s). Grinden mäter ekvationsrättaren, som Grunder inte rör; senast körd i dh1 (röd med samma 1 brott som
  förut). Köras om när datorn har mer ledigt minne.~~ **Körd (Joachim 2026-12-23):** en gång med minnesregeln (minst 3,73 GB ledigt, `verktyg/grindlogg/gr2-ekv-rattare-fuzz-4164f04.txt`): röd med samma 1 brott som förut.
- [x] ~~**Gamla adresser:** blad 1 → Tre former Blad 1 (4 av 7 uppgifter), blad 2 → Standardbråk Blad 1 (6 av 7), blad 3
  → Enklaste form Blad 1 (3 av 4), blad 4 → Hundradelar Blad 1 (6 av 7), blad 5 → Från procent Blad 1 (3 av 5; 2 i Det
  hela är 100 %). `?test=test1` (dagens "Procent och byta form, Test 1", fördelat på de sex testen) visar "Tre former,
  Test 1". Rätt?~~ **Svar (Joachim 2026-12-23):** rätt som byggt, också `test1` → Tre former, Test 1.
- [x] ~~**Spärrens översättning:** gammal nyckel n ≥ 2, 3, 4, 5 öppnar Blad 3 i Tre former, Standardbråk, Enklaste form,
  Hundradelar; n = 5 öppnar också Från procent och Det hela är 100 % (gamla blad 5 får aldrig en nyckel efter sig, som
  Jämföra i Delen och Det hela). Rätt?~~ **Svar (Joachim 2026-12-23):** rätt som byggt.
- [x] ~~**Lövens namn på kartan:** `proc-tillprocent:rakna` heter fortfarande "Från bråk och decimalform till procentform"
  och `proc-franprocent:rakna` "Från procentform till bråk och decimalform", medan momenten heter Tre former och Från
  procent (pluggen, åttans repetition och Terminsprovet loggar dit). Ska löven heta som momenten? Och "Enklaste form"
  står nu två gånger på kartan (Andelen och Grunder).~~ **Rättat (Joachim 2026-12-23):** löven heter som momenten, `proc-tillprocent:rakna` "Tre former" och `proc-franprocent:rakna` "Från procent" (`js/data/k4-taxonomi.js`, så kartan och kunskapsläget), och Terminsprovets bok 1 (A och B) har momenten "Tre former" och "Från procent" (förut "Till procentform" och "Från procentform"; `js/data/repprov/ak8-tp-proc-1.js` och innehållsfilerna). "Enklaste form" står i både Andelen och Grunder (olika grenar).
- [x] ~~**Begreppen för de nya löven** (mina förslag, i `js/data/k4-taxonomi.js`): Standardbråk "Standardbråken (halvor,
  fjärdedelar, femtedelar, tiondelar och tredjedelar) i decimalform och procentform."; Enklaste form "Förenkla bråket
  till enklaste form, och skriv det sedan i decimalform och procentform."; Hundradelar "Förläng eller förkorta bråket
  till hundradelar, och skriv det sedan i decimalform och procentform."; Det hela är 100 % "Det hela är 100 %: den del
  som är kvar är 100 % minus den kända delen." Godkänns?~~ **Svar (Joachim 2026-12-23):** godkända som byggda.
- [x] ~~**Evidensen:** B2, B3, B4, B5 och B7 flyttas till de nya löven. Dagens blad 1–5 och testet loggade på
  `proc-tillprocent` och `proc-franprocent` utan att posten visar bladet, så de ligger kvar där (Tre former och Från
  procent). Rätt?~~ **Svar (Joachim 2026-12-23):** rätt; poster som inte går att spåra ligger kvar.

## Delen och Det hela i k1-formatet (order Joachim 2026-12-22)

- [x] **Byggt:** `ak7/k4/delen` och `ak7/k4/det-hela` som Andelen: sex moment var, 1 %-steget, 10 %-steget, Procent som
  bråk, Lästal och Jämföra och hitta felet (kärna i åk 7), och Delen med miniräknare respektive Det hela med miniräknare
  (F i åk 7, kärna i åk 8). Tio nya löv (`proc-delenenprocent`, `-delentioprocent`, `-delenbrak`, `-delenjamfor`,
  `-delenmr`, `proc-helaenprocent`, `-helatioprocent`, `-helabrak`, `-helajamfor`, `-helamr`, alla `:rakna`); Lästal
  loggar på `proc-delen:rakna` och `proc-hela:rakna`. I varje moment: Stöd: Byta form först (aldrig låst), Blad 1–3 (A och
  B), spärren per moment, "<Moment>, Test 1" (`delenenprocent1` … `delen1` … `delenmr1`, `helaenprocent1` … `hela1` …
  `helamr1`) och metodträningen enligt filerna: Delen D1; D2, D6b, D7b; D3, D6, D7c; D4, D5; D7. Det hela H1, H4b; H2, H4c,
  H6b, H7b; H3, H4, H6, H7c; H5; H7. Miniräknarmomenten har ingen ("Kommer senare"). D7 nr 4 och H7 nr 8 är sant eller
  falskt. Innehållet: `doc/innehall/ak7-procent-delen-k1.md` och `ak7-procent-hela-k1.md`. Momentfilerna
  `js/motor/blad/blad-k4-delen-moment.js` (BLAD_K4_DE) och `blad-k4-hela-moment.js` (BLAD_K4_HE); miniräknarbladen är
  dagens, oförändrade. `blad-k4-d1-delen.js` (446 → 48 rader), `-delen-mr.js` (267 → 48), `-hela.js` (457 → 50) och
  `-hela-mr.js` (256 → 45) bär bara radtyperna, som metodträningen, Problemlösningen, Plugga till prov och åttans
  repetition läser. Gamla adresser leder till bladet där de flesta uppgifterna står, med variant, `?ar=` och `?retur=`;
  spärrens gamla nycklar översätts generöst; evidensen flyttas efter lövet. Åttans moment 3 (`ak8/k3/d3-miniraknare`) har
  tre rader, Andelen, Delen och Det hela, till sjuans moment med miniräknare (`?ar=8&retur=`). Kontroller i node: varje
  rad i bladen och testen mot filernas facit (Delen 187 rader och 66 valrutor, Det hela 529 kontroller och 60 valrutor),
  varje elevtext på sin plats, antalet uppgifter per blad, flyttade uppgifter mot dagens kod, bankerna mot filernas
  metodträning (140 texter), flytten. `spec-fuzz-procent` läser D- och H-bankernas facit ur k1-filerna och prövar de tolv
  momentens blad och test (blocket DELEN OCH DET HELA I K1-FORMATET). KONVENTIONER (DELEN OCH DET HELA I K1-FORMATET).
- [x] **Röktest** (1366×768, en sida i taget, `verktyg/grindlogg/dh1-rok-d2f4b3e.txt` och `dh1-kedja-d2f4b3e.txt`): 72 blad
  A och B, tolv tester och metodträningen D1–D7c och H1–H7c gröna (facit rätt, fel fel, sant/falskt och flerval). Ett
  blad (10 %-steget Blad 3A i Delen) var inte ritat när proben började och gröntes vid omkörning; likaså mätte första
  körningen den gamla stödadressen i Delen mitt i omdirigeringen (rätt vid omkörning). Gamla adresser (blad 1–7 och
  miniräknarbladen 1–3, A och B, med `?ar=8&retur=`), stödadresserna, testen, spärren (tom, 2, 3, 4, 6, 7, `_mr` 2 och 3,
  alla), momentsidorna från åk 7, åk 8:s väg `ak8/k3/d3-miniraknare` → momentet med miniräknare → Blad 1 → Tillbaka →
  `ak8/k3/d3-miniraknare` och flytten i webbläsaren rätt, inga JS-fel. Skärmbilder i Hämtade filer (`delen-k1-ak7.png`,
  `det-hela-k1-ak7.png`).
- [x] **Grindar** en i taget med minnesregeln, samordnat med kemi- och poddsessionen (`verktyg/grindlogg/dh1-*-d2f4b3e.txt`):
  gröna versionsmärkningen, elevtext (0 nya, samma 51 borttagna), spec-fuzz-procent, momentsida (25 sidor, 0 brott),
  niva-las-upp (36 blad, 12 test, D1–D7c och H1–H7c, Blad 3 upplåst), uppgift (562 sidor, 5976 uppgifter) och de andra
  fuzzarna; röd bara ekv-rattare-fuzz med samma 1 brott som förut.
- [ ] **Gamla adresser:** Delen: blad 1 och 2 → 1 %-steget Blad 1, blad 3 → Lästal Blad 2, blad 4 → 10 %-steget Blad 2,
  blad 5 → Lästal Blad 1, blad 6 → Lästal Blad 3, blad 7 → Jämföra Blad 1 (oavgjort mot Blad 2). Det hela: blad 1 och 2 →
  Procent som bråk Blad 1, blad 3 → 10 %-steget Blad 2 (oavgjort med Procent som bråk och Lästal), blad 4 → 1 %-steget
  Blad 2 (oavgjort med 10 %-steget), blad 5 → Procent som bråk Blad 2, blad 6 → Lästal Blad 3, blad 7 → Procent som bråk
  Blad 3. Räknat per deluppgift; vid oavgjort det första momentet. Rätt?
- [ ] **Spärrens översättning:** som Andelen — högsta gamla nyckel n ≥ 2 öppnar Blad 3 i de tre stegmomenten, ≥ 4 i
  Lästal, ≥ 7 i Jämföra och hitta felet (gamla blad 7 får aldrig en nyckel efter sig, så n = 7 räcker); `_mr` n blir samma
  n i momentet med miniräknare. Rätt?
- [ ] **Lövens namn på kartan:** de nya löven heter som momenten, så kartan och självskattningen har "1 %-steget",
  "10 %-steget" och "Procent som bråk" två gånger (Delen och Det hela) och "Jämföra och hitta felet" tre gånger (med
  Andelen). Ska namnen bära avsnittet, t.ex. "Delen: 1 %-steget"? `proc-delen:rakna` och `proc-hela:rakna` heter
  fortfarande "Delen" och "Det hela" (som Andelen, se frågan där).
- [ ] **Begreppen för de nya löven** (mina förslag, i `js/data/k4-taxonomi.js`): Delen 1 %-steget "Delen genom att räkna
  ut 1 % av det hela och multiplicera."; 10 %-steget likadant med 10 %; Procent som bråk "Delen genom att skriva
  procenttalet som ett bråk, eller räkna med ett steg som är ett enkelt bråk (2, 4, 5, 20, 25 eller 50 %)."; Jämföra och
  hitta felet "Jämföra delar av olika helheter, och hitta felet i en uträkning av delen."; Delen med miniräknare "Delen med
  miniräknaren: procenttalet i decimalform gånger det hela, avrundat." Det hela 1 %-steget "Det hela genom att räkna ut 1 %
  ur delen och multiplicera med 100."; 10 %-steget likadant med 10 % och 10; Procent som bråk "Det hela genom ett steg som
  är ett enkelt bråk (20, 25 eller 50 %): steget ur delen, sedan gånger nämnaren."; Jämföra och hitta felet "Jämföra
  helheter, och hitta felet i en uträkning av det hela."; Det hela med miniräknare "Det hela med miniräknaren: delen delad
  med procenttalet i decimalform, avrundat." Godkänns?
- [ ] **Bankernas delning:** D6 (nr 1, 4, 5, 6, 8) och D7c (nr 7) i Procent som bråk, D6b (nr 2, 3, 7) och D7b (nr 6) i
  10 %-steget, D7 (nr 1–5, 8) i Jämföra; H4b (nr 6) i 1 %-steget, H4c (nr 1, 4), H6b (nr 4) och H7b (nr 2) i 10 %-steget,
  H4, H6 och H7c i Procent som bråk, H7 (nr 3, 4, 7, 8) i Jämföra. Originalbanken stannar där flest uppgifter hamnade;
  evidensen följer löv-id:t (D6 → Procent som bråk, D7 och H7 → Jämföra, H4 och H6 → Procent som bråk), eftersom posten
  inte visar uppgiften. Rätt?
- [ ] **Det hela, Lästal Blad 3:** filens gemensamma svarsrad har Resten-raden, och facit skriver "(Resten-raden tom)";
  nr 6 har kombinationen "Resten = 30 − 5 = 25 spelare" (B: 32 − 9 = 23 medlemmar). Byggt som dagens tvåsteg: ingen
  Resten-rad i Blad 3, och nr 6:s kombinationsrad är "▢ − ▢ = ▢ spelare" utan ordet Resten (tvåstegets rad med
  helheter kan inte ha vänstertext i dag). Talen stämmer. Ska Blad 3 ha Resten-raden och nr 6 heta "Resten = …" (en
  ändring i stegraden)?
- [ ] **"Hur mycket är …" två gånger:** stegmomentens Blad 1 i Delen har introt "Hur mycket är …" (som i dag) och uppgift
  2 har samma rubrik enligt filen, så texten syns två gånger på bladet. Det hela har inget intro. Rätt?

## Andelen i k1-formatet (order Joachim 2026-12-22)

- [x] **Byggt:** `ak7/k4/andelen` som Procentenheter och Förändring: sex moment, Förlänga (`proc-andelforlanga:rakna`),
  Förkorta (`proc-andelforkorta:rakna`), Enklaste form (`proc-andelenklast:rakna`), Lästal (`proc-andelen:rakna`) och
  Jämföra och hitta felet (`proc-andeljamfor:rakna`), kärna i åk 7, och Andelen med miniräknare (`proc-andelmr:rakna`),
  F i åk 7 och kärna i åk 8 (fem nya löv). I varje moment: Stöd: Byta form först (aldrig låst), Blad 1 Metod (A och B),
  Blad 2 Lästal, Blad 3 Svårare, spärren per moment (`k4d1_naddNiva<n>_an-<moment>`), "<Moment>, Test 1" (`forlanga1`,
  `forkorta1`, `enklast1`, `andelen1`, `andeljamfor1`, `andelmr1`) och metodträningen: A1 och A7b; A2 och A7c; A3 och A7d;
  A4–A6; A7; miniräknarmomentet ingen ("Kommer senare"). A7 är delad efter innehållsfilen (A7 nr 1, 3, 4, 6, 7; A7b nr 2;
  A7c nr 5; A7d nr 8). Innehållet: `doc/innehall/ak7-procent-andelen-k1.md`. En momentfil,
  `js/motor/blad/blad-k4-andelen-moment.js` (BLAD_K4_AN): moment 1–5 byggda ur innehållsfilen (alla 183 gamla
  andelsrader finns kvar, 129 flyttade uppgifter jämförda med dagens kod), miniräknarbladen dagens, oförändrade.
  `blad-k4-d1-andelen.js` (444 → 34 rader) och `blad-k4-d1-andelen-mr.js` (255 → 41 rader) bär bara radtyperna; ingen
  annan sida läste bladen. Gamla adresser leder till bladet där de flesta uppgifterna står, med variant, `?ar=` och
  `?retur=`; spärrens gamla nycklar översätts generöst; evidensen flyttas efter lövet (nedan). Åttans moment 3
  (`ak8/k3/d3-miniraknare`) har en rad "Andelen · Andelen med miniräknare" till sjuans moment
  (`?moment=an-miniraknare&ar=8&retur=`) i stället för de tre bladraderna. Kontroller i node: varje rad i bladen och testen
  mot innehållsfilens facit (323 rader, 65 valrutor), varje elevtext på sin plats, antalet uppgifter per blad, flytten.
  `spec-fuzz-procent` läser nu A-bankernas facit ur k1-filen (A7 delad) och prövar de sex momentens blad och test mot den.
  KONVENTIONER (ANDELEN I K1-FORMATET).
- [x] **Röktest** (1366×768, en sida i taget; `verktyg/grindlogg/an1-rok-1cc309f.txt`, `an1-kedja-1cc309f.txt`): 36 blad (A
  och B), sex tester och A1–A7d gröna (facit rätt, fel fel, fel val fel, inga JS-fel, inget spill). Gamla adresser
  `?moment=andelen&blad=1A…7B` och `?moment=andelen_mr&blad=1A…3B` leder rätt, också med `?ar=8&retur=`; stödadressen till
  Förlänga (från andelen_mr till Andelen med miniräknare); `?test=andelen1` öppnar "Lästal, Test 1". Spärren: utan nycklar
  är alla Blad 3 låsta och en gammal adress till ett låst Blad 3 leder till momentsidan. Åk 8: d3-miniraknare → Andelen med
  miniräknare (förvalt, "8"; de andra momenten "R") → Blad 1 → Tillbaka → momentet → Tillbaka till d3-miniraknare. Flytten i
  webbläsaren rätt. Skärmbilder i Hämtade filer: andelen-k1-ak7.png, andelen-k1-ak8.png, andelen-k1-jamfora-blad1A.png.
- [x] **Grindar** en i taget med minnesregeln, samordnat med kemi- och poddsessionen (`verktyg/grindlogg/an1-*-1cc309f.txt`):
  gröna versionsmärkningen, elevtext (0 nya, samma 51 borttagna i låset), momentsida (25 sidor, 0 brott), niva-las-upp (18
  blad, 6 test och A1–A7d upptäckta), uppgift (502 sidor, 5595 uppgifter) och 16 fuzzar (spec-fuzz-procent prövar 220
  uppgifter i de sex momenten mot k1-filen); röd bara ekv-rattare-fuzz med samma 1 brott som förut. Uppgift-grinden mätte
  först bara Förlänga, Förkorta och Enklaste form: upptäckten (`verktyg/uppgiftssidor.js`) laddade inte sidans figurfiler,
  och momentfilen, som bygger bladen när den laddas, kastade vid rutnätet (SvgAndel). Upptäckten laddar nu också
  `js/motor/figur/*.js` (listan får exakt de 18 bladen till, inget annat ändras), och uppgift-grinden för
  `ak7/k4/d1-procent` kördes om grön (137 sidor, 1682 uppgifter, `an1-uppgift-procent-1cc309f.txt`).
- [ ] **Gamla adresser vid oavgjort:** gamla blad 1 och 2 delades lika på Förlänga, Förkorta och Enklaste form och leder
  till Förlänga Blad 1 (det första); gamla blad 7 (3 uppgifter i Jämföra Blad 1, 3 i Blad 3) leder till Jämföra Blad 1.
  Övriga: blad 3 → Lästal Blad 1, blad 4 och 5 → Lästal Blad 2, blad 6 → Lästal Blad 3. Rätt?
- [ ] **Spärrens översättning:** högsta gamla nyckel n (k4d1_naddNiva<n>_andelen) ≥ 2 öppnar Blad 3 i Förlänga, Förkorta
  och Enklaste form, ≥ 4 i Lästal, ≥ 7 i Jämföra och hitta felet; andelen_mr n blir samma n i Andelen med miniräknare
  (bladen är desamma). Rätt?
- [ ] **Åttans rad:** i `ak8/k3/d3-miniraknare` står Andelen nu som en rad ("Andelen" · "Andelen med miniräknare") till
  sjuans moment, där bladen och spärren visas; Delen och Det hela har kvar sina bladrader. Rätt form, eller ska åttans sida
  visa Andelens tre blad direkt (med länk till sjuans uppgiftssida)?
- [ ] **Lövets namn:** `proc-andelen:rakna` heter fortfarande "Andelen" (kartan, självskattningen) fast momentet heter
  Lästal; Terminsprovet och Problemlösningen loggar också dit. Byta till "Lästal"?
- [ ] **Begreppen för de nya löven** (mina förslag): Förlänga "Andelen som procent genom att förlänga delen/det hela till
  hundradelar."; Förkorta "Andelen som procent genom att förkorta delen/det hela till hundradelar."; Enklaste form
  "Andelen som procent genom att förenkla delen/det hela till enklaste form först."; Jämföra och hitta felet "Jämföra
  andelar av olika helheter i procent, och hitta felet i en uträkning av andelen."; Andelen med miniräknare "Andelen i
  procent med miniräknaren, avrundad till hela procent eller en decimal." Godkänns?
- [ ] **Evidensen:** drillens poster på `proc-andelen:rakna` följer sitt löv-id: A1 → Förlänga, A2 → Förkorta, A3 →
  Enklaste form, A7 → Jämföra och hitta felet (också poster från dagens A7 nr 2, 5, 8, som nu står i A7b–A7d; posten visar
  inte uppgiften). A4–A6, bladen, testet och dagens miniräknarblad (posten visar inte bladet) ligger kvar. Rätt?
- [ ] **Åk 8:s karta:** det nya lövet Andelen med miniräknare (kärna i åk 8) står nu på åttans kunskapsläge, som Nytt värde
  efter Förändring. Rätt?

## Förändring i k1-formatet (order Joachim 2026-12-22)

- [x] **Byggt:** `ak7/k4/forandring` som Procentenheter: tre moment, Procentuell förändring (`proc-forandring:rakna`),
  Nytt värde (`proc-nyttvarde:rakna`, nytt löv) och Mer än 100 % (`proc-overhundra:rakna`, nytt löv), F i åk 7 och kärna
  i åk 8. I varje moment: Stöd: Byta form först (aldrig låst), Blad 1 Metod (A och B), Blad 2 Lästal, Blad 3 Svårare,
  spärren per moment (`k4d1_naddNiva<n>_fo-<moment>`), "<Moment>, Test 1" (`forandring1`, `nyttvarde1`, `overhundra1`) och
  metodträningens gren: F1 och F6; F2, F5 och F6b; F3, F4 och F6c. F6 är delad efter innehållsfilen (F6 nr 1, 4, 5; F6b
  nr 3, 7, 8; F6c nr 2, 6), och varje bank loggar på sitt moments löv. Innehållet:
  `doc/innehall/ak8-procent-moment4-forandring-k1.md` (kontrollräknad; den gamla filen står kvar). En momentfil,
  `js/motor/blad/blad-k4-forandring-moment.js` (BLAD_K4_FO); alla 98 gamla bladuppgifter (A och B) används en gång, plus de
  sju nya (M1 Blad 3 uppg. 2 och 4, M2 Blad 3 uppg. 4, tre test-uppgifter). Den gemensamma uppgiftssidan med moment-id
  `fo-forandring`, `fo-nyttvarde`, `fo-overhundra`. `blad-k4-d1-forandring.js` bantad till radtyperna (540 → 63 rader;
  ingen annan sida läste bladen, bara momentfilen, metodträningen och drillens källa läser TYPER). Evidensen: drillens
  poster på `proc-forandring:rakna` med lövet F2 eller F5 flyttas till `proc-nyttvarde:rakna`, med F3 eller F4 till
  `proc-overhundra:rakna` (`js/mastery-k4.js`, `flyttaForandring`); F1, F6, bladen och testet ligger kvar. Åttans kort
  (ak8/k3 moment 4) och kortet i `ak7-k4.html` behövde ingen ändring. `spec-fuzz-procent` prövar nu varje blad (A och B)
  och de tre testen mot k1-filens facit. KONVENTIONER (FÖRÄNDRING I K1-FORMATET).
- [x] **Röktest** (1366×768, en sida i taget; `verktyg/grindlogg/fo1-rok-056bf28.txt`, `fo1-kedja-056bf28.txt`): 18 blad (A
  och B), tre tester och F1–F6c gröna: facit ger allt rätt, fel ger fel, **andelen på det nya värdet ger fel** (där en
  andelsrad följer en förändringsrad: Procentuell förändring, Mer än 100 % och deras test; Nytt värde har inga sådana rader),
  förändringsraden kräver uppgiftens två tal, inga JS-fel. Gamla adresser `?moment=forandring&blad=1A…6B` leder rätt, också
  med `?ar=8&retur=`; stödadressen leder till stödet i Procentuell förändring; `?test=forandring1` öppnar det nya testet.
  Spärren: gamla nycklar öppnar Blad 3 som byggt (nedan), utan nycklar är alla Blad 3 låsta och en gammal adress till ett
  låst Blad 3 leder till momentsidan. Åk 8: ak8/k3 → Förändring ("8" på alla tre momenten) → Blad 1 → Tillbaka →
  momentet → Tillbaka till ak8/k3; testen visar `?ar=8&retur=`. Flytten i webbläsaren: F2 och F5 till Nytt värde, F3 och
  F4 till Mer än 100 %, F1, F6 och bladposten kvar. Skärmbilder i Hämtade filer: forandring-k1-ak7.png,
  forandring-k1-ak8.png, forandring-k1-nytt-varde-blad3A.png.
- [x] **Grindar** en i taget med minnesregeln (`verktyg/grindlogg/fo1-*-056bf28.txt`), samordnat med kemi- och
  poddsessionen: gröna versionsmärkningen, elevtext (0 nya; samma 51 borttagna i låset som förut), momentsida (25 sidor,
  0 brott), niva-las-upp (9 blad, 3 test och F1–F6c upptäckta, Blad 3 upplåst), uppgift (499 sidor, 5803 uppgifter; de 21
  nya mäts, de 12 gamla adresserna leder vidare) och fuzzarna spec-fuzz-procent, spec-fuzz-nya-tal, spec-fuzz,
  spec-fuzz-k2, spec-fuzz-nian, spec-fuzz-akr9, spec-fuzz-ak8-alg1, alg1-gen-fuzz, ekv-parser-fuzz, monster-fuzz,
  prob-fuzz, uppst-band-fuzz, mellanled-fuzz, slump-fuzz, testgen-fuzz och spec-fuzz-k2-blad. Röd bara ekv-rattare-fuzz
  med samma 1 brott som förut (öppen punkt under Procentenheter i k1-formatet). Brytning, notation och smalruta kördes
  inte (samma grindlista som Procentenheter; punkten under Efter 99ff0ce står öppen).
- [x] ~~**Gamla adresser, fråga:** ett gammalt blad leder dit de flesta av dess uppgifter hamnade: 1 → Procentuell förändring
  Blad 1, 2 → Nytt värde Blad 1, 3 och 4 → Mer än 100 % Blad 1, 5 → Nytt värde Blad 2, 6 → Nytt värde Blad 3. Blad 6
  delades lika (3 + 3 mellan Nytt värde och Mer än 100 %) och går till det första av de två momenten. Stämmer det?~~ **Svar 2026-12-22 (Joachim): rätt som byggt.**
- [x] ~~**Spärren, fråga:** den högsta gamla nyckeln `k4d1_naddNiva<n>_forandring` översätts generöst, bara tillägg: n ≥ 2
  öppnar Blad 3 i Procentuell förändring, n ≥ 3 även i Nytt värde, n ≥ 4 även i Mer än 100 % (gamla blad 1, 2 och 3 bar
  respektive moments innehåll). Stämmer det?~~ **Svar 2026-12-22 (Joachim): rätt som byggt.**
- [x] ~~**F6:s gamla poster, att veta:** dagens F6 är delad på tre moment, men en loggad F6-post visar inte vilken uppgift den
  kommer från, så den ligger kvar på `proc-forandring:rakna`. De nya bankerna heter F6b och F6c (löv-id `nf-k4d1-F6b`,
  `-F6c`) och har samma namn i metodträdet som F6, "Jämföra och hitta felet".~~ **Svar 2026-12-22 (Joachim): ingen ändring.**
- [x] ~~**Lövets namn och begrepp, fråga:** `proc-forandring:rakna` heter "Förändring" på kartan; momentet heter Procentuell
  förändring (avsnittet, åttans kort och Terminsprovets bok 4 heter Förändring). Byta lövets namn till "Procentuell
  förändring"? Lövets begrepp beskriver fortfarande hela avsnittet ("… nytt värde efter en ökning eller minskning, mer än
  100 % och flera förändringar efter varandra"). Förslag: "Förändringen i procent av det ursprungliga värdet: hur många
  procent ett värde har ökat eller minskat." De nya lövens begrepp skrev jag: Nytt värde "Det nya värdet efter en ökning
  eller minskning i procent, i två steg, och flera förändringar efter varandra steg för steg." och Mer än 100 % "Andelar
  och förändringar över 100 %: fördubbling, tre gånger så mycket och hur många procent mer." Godkänns de?~~ **Rättat 2026-12-22 (Joachim, svar 3 och 4):**
  lövet heter "Procentuell förändring" (`js/data/k4-taxonomi.js`), liksom åttans kort för moment 4 (`ak8/k3/index.html`)
  och momentet (stapeln) i Terminsprovets bok 5 Problemlösning, A och B (`doc/innehall/plugg-slutprov-ak8-procent-5-
  problemlosning.md` och `-B.md`, likadant i den genererade `js/data/repprov/ak8-tp-proc-5.js`; i frågan stod felaktigt bok
  4). Lövets begrepp: "Förändringen i procent av det ursprungliga värdet: hur många procent ett värde har ökat eller
  minskat." De nya lövens begrepp godkända som skrivna. Elevtext: 0 nya, samma 51 borttagna.

## Svar på frågorna efter d8e995d (order Joachim 2026-12-21)

- [x] **Byggt:** (svar 3) metodträningens loggade poster på `proc-procentenheter:rakna` med lövet E1 eller E2 flyttas
  till `proc-jamfor:rakna` och med E6 till `proc-jamforandelar:rakna` (`js/mastery-k4.js`, `flyttaProcentenheter`, vid
  varje laddning; tidsordningen och nivån följer med, lärd-flaggan följer med; bladens, testens, E3–E5:s och poster utan
  löv ligger kvar). (svar 4) Lövet heter "Procentenheter" (`js/data/k4-taxonomi.js`). (svar 5) `blad-k4-d1-procentenheter.js`
  bantad till radtyperna (`BLAD_K4_D1_PROCENTENHETER.TYPER`, 625 → 67 rader); inga sidor läser bladen (Terminsprovet,
  `ak8/terminsprov` och `js/data/repprov/*`, har egna data). Uppgiftssidans MOMENTEN och `K4Avsnitt` har inte längre det
  gamla momentet; en gammal stödadress (`?stod=byta-form&moment=procentenheter`) leder till stödet i momentet
  Procentenheter. Svar 1, 2 och 6: ingen ändring. KONVENTIONER (EFTER d8e995d).
- [x] **Röktest** (1366×768, en sida i taget; `verktyg/grindlogg/pek2-rok-d8e995d.txt`): 18 blad, tre tester och E1–E6
  gröna (som i d8e995d); gamla adresser, stödadressen med och utan `?ar=8&retur=`, testet och spärren (de gamla nycklarna
  öppnar Blad 3 i sitt moment) rätt; flytten i webbläsaren: E1 och E2 till Jämför med procent, E6 till Jämföra andelar,
  bladposten och E3 kvar, inga JS-fel. Första körningen avbröts av minnesregeln (1,37 GB ledigt kl. 20:25 under drill E3,
  minnet togs av en annan sessions körning; `pek2-rok-d8e995d-avbruten.txt`) och kördes om när minnet räckte, samordnat
  med kemi- och poddsessionen.
- [x] **Grindar** en i taget med minnesregeln (`verktyg/grindlogg/pek2-*-d8e995d.txt`): gröna versionsmärkningen,
  elevtext (0 nya; samma 51 borttagna i låset som förut), momentsida (25 sidor, 0 brott) och uppgift (491 sidor, 5787
  uppgifter; de 12 gamla adresserna `?moment=procentenheter&blad=1A…6B` leder nu vidare och mäts inte, förut 503).
- [x] ~~**Det gamla namnet på två ställen till, fråga:** "Procentenheter och jämförelser" står kvar som titel på åttans kort
  för moment 5 (`ak8/k3/index.html`) och som momentnamn i Terminsprovets bok 6 (`js/data/repprov/ak8-tp-proc-6.js`). Bara
  lövet har bytt namn. Ska de också heta Procentenheter?~~ **Rättat 2026-12-22 (Joachim):** åttans kort för moment 5 och
  momentnamnet i Terminsprovets bok 6 (A och B; momenttabellen och varje uppgifts moment) heter "Procentenheter", som
  momentet och lövet. Ändrat i innehållsfilerna (`doc/innehall/plugg-slutprov-ak8-procent-6-procentenheter.md` och `-B.md`)
  och likadant i den genererade filen (ingen generator i repot). Elevtext: 0 nya, samma 51 borttagna
  (`verktyg/grindlogg/pek3-elevtext-eedde27.txt`); versionsmärkningen grön.

## Procentenheter i k1-formatet (order Joachim 2026-12-21)

- [x] **Byggt:** `ak7/k4/procentenheter` med tre moment som k1 d6: Jämför med procent (`proc-jamfor:rakna`, nytt löv),
  Procentenheter (`proc-procentenheter:rakna`) och Jämföra andelar (`proc-jamforandelar:rakna`, nytt löv), F i åk 7 och
  kärna i åk 8. I varje moment: Stöd: Byta form först (aldrig låst), Blad 1 Metod (A och B), Blad 2 Lästal, Blad 3
  Svårare, spärren per moment, "<Moment>, Test 1" och metodträningens gren (E1–E2, E3–E5, E6). En momentfil
  (`js/motor/blad/blad-k4-procentenheter-moment.js`), innehållet ur `doc/innehall/ak8-procent-moment5-procentenheter-k1.md`
  (den gamla filen står kvar). KONVENTIONER (PROCENTENHETER I K1-FORMATET).
- [x] **Röktest** (1366×768; `verktyg/grindlogg/pek1-rok-d8c2a09.txt`): 18 blad (A och B), tre tester och E1–E6 gröna:
  facit ger allt rätt, fel ger fel, andelen på fel helhet ger fel, förändrings- och skillnadsraden kräver uppgiftens två
  tal (det större först), "2 %" fel och "5 %" i termerna rätt. Gamla adresser `?moment=procentenheter&blad=1A…6B` leder
  rätt, också med `?ar=8&retur=`. Spärren: varje gammal nyckel öppnar Blad 3 i sitt moment och inget annat. Åk 8:
  ak8/k3 → Procentenheter ("8") → Blad 1 → Tillbaka → Procentenheter → Tillbaka till ak8/k3. Skärmbilder i Hämtade
  filer: procentenheter-k1-ak7.png, procentenheter-k1-ak8.png, procentenheter-k1-jamfora-andelar-blad2A.png.
- [x] **Grindar** en i taget med minnesregeln (`verktyg/grindlogg/pek1-*-d8c2a09.txt`, `pek1b-uppgift-d8c2a09.txt`):
  gröna versionsmärkningen, elevtext (0 nya; samma 51 borttagna i låset som förut), momentsida (25 sidor, 0 brott),
  niva-las-upp (9 blad, 3 test, 3 stöd och E1–E6 upptäckta, Blad 3 upplåst; upptäcktsfelen är de två kända
  terminsprovssidorna), uppgift (503 sidor, 5967 uppgifter) och fuzzarna spec-fuzz-procent, spec-fuzz-nya-tal, spec-fuzz,
  spec-fuzz-k2, spec-fuzz-nian, spec-fuzz-akr9, spec-fuzz-ak8-alg1, alg1-gen-fuzz, ekv-parser-fuzz, monster-fuzz,
  prob-fuzz, uppst-band-fuzz, mellanled-fuzz, slump-fuzz, testgen-fuzz och spec-fuzz-k2-blad.
- [x] **Uppgiftssidornas upptäckt rättad** (`verktyg/uppgiftssidor.js`, som uppgift-, keypad-, kontroll- och
  loggningsgrinden läser): nyckeln i MOMENTEN får stå inom citattecken och ha bindestreck (`'pe-jamfor'`). Förut hoppades
  de tre nya momenten över, och uppgift-grinden mätte bara de gamla adresserna (485 sidor); nu 503 sidor.
- [x] ~~**ekv-rattare-fuzz röd med 1 brott, också före ordern:** "sjuans tre blad renderas som i e6a9554, utom K-F:s
  gruppomslag — skiljer: steg1, steg2, steg3". Samma på en ren utcheckning av d8c2a09
  (`verktyg/grindlogg/pek1-ekv-rattare-fuzz-HEAD-d8c2a09.txt`). Ekvationssidorna rörs inte av ordern.~~
  **Rättat 2026-12-26 (Ekvationer d4 i k1-formatet):** DOM-jämförelsen pekar på de nya momentbladen. Stegens 18 uppgifter
  står där tabellen FLYTT säger och ritas som steget ritade dem. Hela fuzzen är grön (32 000 kedjor), och `--sabba-dom`
  är röd som den ska (`verktyg/grindlogg/k3d4-ekv-rattare-fuzz-e05907b.txt`).
- [x] ~~**Gamla adresser, fråga:** ett gammalt blad leder dit det mesta av dess innehåll står nu: 1 och 2 → Jämför med
  procent Blad 1, 3 och 5 → Procentenheter Blad 2, 4 → Procentenheter Blad 3, 6 → Jämföra andelar Blad 3. Stämmer det?~~ **Svar 2026-12-21 (Joachim): rätt som byggt.**
- [x] ~~**Spärren, fråga:** den gamla nyckeln för Blad 3 öppnar Jämför med procent Blad 3, den för Blad 4 Procentenheter
  Blad 3 och den för Blad 6 Jämföra andelar Blad 3 (bara tillägg; Blad 1–2 är alltid öppna). Stämmer det?~~ **Svar 2026-12-21 (Joachim): rätt som byggt.**
- [x] ~~**Evidensen, fråga:** E1–E2 loggar nu på `proc-jamfor:rakna` och E6 på `proc-jamforandelar:rakna`, liksom bladen och
  testen i sina moment. Det som redan är loggat på `proc-procentenheter:rakna` ligger kvar där (ingen flytt). Ska det
  flyttas, som kompensationen i k1?~~ **Rättat 2026-12-21 (Joachim, svar 3):** drillens
  poster med lövet E1 eller E2 flyttas till `proc-jamfor:rakna` och med E6 till `proc-jamforandelar:rakna`; övriga ligger
  kvar (`js/mastery-k4.js`, `flyttaProcentenheter`).
- [x] ~~**Lövets namn, fråga:** `proc-procentenheter:rakna` heter fortfarande "Procentenheter och jämförelser" på kartan;
  momentet heter Procentenheter. Byta namn?~~ **Rättat 2026-12-21 (Joachim, svar 4):** lövet heter Procentenheter.
- [x] ~~**Brödsmulorna gäller fler sidor, att veta:** `K4Avsnitt.smulor` körs av alla sjuans avsnittssidor
  (`K4Avsnitt.montera`, t.ex. Förändring) och av den gemensamma uppgiftssidan, så också de visar åttans brödsmulor med
  `?ar=8`. Utan `?ar=8` är de oförändrade.~~ **Svar 2026-12-21 (Joachim): ingen ändring.**
- [ ] **F-märket på båda korten, att veta:** Förändring (kort 5) och Procentenheter (kort 6) i `ak7-k4.html` har F. Inga
  andra kort har märke.
- [x] ~~**Den gamla bladfilen:** `blad-k4-d1-procentenheter.js` laddas fortfarande för radtyperna (TYPER); dess sex blad och
  test används inte längre av någon sida. Får den bantas till radtyperna?~~ **Rättat 2026-12-21 (Joachim, svar 5):** filen bär
  bara radtyperna. Ingen sida läste bladen (Terminsprovet har egna data, `js/data/repprov/ak8-tp-proc-6.js`).

## Grå löv och grenens märke (order Joachim 2026-12-21)

- [x] **Regeln** (`Momentsida.horisontGren`): grå löv, som inte gäller i elevens år (bara senare årskurser, "ej åk N" på
  kartan), räknas inte; bara grå löv → FF; annars regeln från 6d20475 på löven som gäller i elevens år. KONVENTIONER
  (GRENENS MÄRKE).
- [x] **Mätt före och efter** (samma 490 grenar som i 6d20475): en gren ändrad, Jämföra bråk på åk 8:s karta FF → R.
  Skärmbild i Hämtade filer: gra-lov-ak8-karta-jamfora.png.
- [x] **Grindar:** en i taget med minnesregeln (verktyg/grindlogg/gra-*-6d20475.txt): gröna versionsmärkningen, momentsida (25
  momentsidor, 0 brott) och uppgift (483 sidor, 5761 uppgifter). Bara lätta grindar (ordern).

## Grenens märke (order Joachim 2026-12-21)

- [x] **Regeln** (`Momentsida.horisontGren`, kartan och metodträdet): något löv kärna i elevens år → elevens år; R bara
  när alla löv är repetition; annars F/FF efter löven som inte är repetition (lägsta årskurs). Ett moment med flera blad
  följer gruppregeln som förut (`horisontGrupp`), så momentsidorna är oförändrade. KONVENTIONER (HORISONT-BADGES,
  GRENENS MÄRKE).
- [x] **Mätt före och efter** (8 kartor och kunskapslägen, metodträdet på 25 momentsidor utan ar, ?ar=8, ?ar=9; 490
  grenar): 23 grenar ändrade, alla från R. R → 8: åk 8:s karta (Prioriteringsregeln och lagar, Prioriteringsregeln,
  Negativa tal, Räkna med negativa tal, Byta form, Blandad form, Förlänga och förkorta, Addition och subtraktion med
  bråk, Multiplikation med bråk), ak8/k3 kunskapsläget (Procent), metodträdet med ?ar=8 (Negativa tal, Förenkla
  uttryck). R → 9: åk 9:s karta (Multiplikation, Division, Beräkningar, Prioriteringsregeln och lagar,
  Prioriteringsregeln, Förlänga och förkorta, Jämföra bråk), metodträdet med ?ar=9 (Fyra räknesätt,
  Prioriteringsregeln, Division med stora och små tal). R → FF: Jämföra bråk på åk 8:s karta (se frågan nedan).
  Skärmbilder i Hämtade filer: grenens-marke-ak8-karta-prioriteringsregeln.png och -jamfora.png.
- [x] ~~**En gren med repetition och ett grått löv från senare år visar FF.**~~ **Rättat 2026-12-21 (Grå löv och grenens
  märke):** grå löv räknas inte; Jämföra bråk på åk 8:s karta visar R.
- [x] **Grindar:** en i taget med minnesregeln (verktyg/grindlogg/gren-*-b63b983.txt): gröna versionsmärkningen, momentsida (25
  momentsidor, 0 brott) och uppgift (483 sidor, 5761 uppgifter). Bara lätta grindar (ordern).

## Märket i metodträdet och årskursen vid A/B (order Joachim 2026-12-20)

- [x] **En regel överallt** (punkt 1). `momentsida.js`: `Momentsida.horisontLov` (ett löv) och nya `Momentsida.horisontGrupp`
  (en grupp löv: en gren, ett moment med flera blad) läser lövets årskurs och roll i elevens år: relevansen i elevens år
  först (mal → årskursen och kärna, fordjupning → F), annars första år med mal och lövets roll; gruppen tar lägsta
  årskurs och kärna om ett av de löven är kärna. Momentets bladväg (`m.blad`) använder samma grupp. `karta-motor.js`:
  grenarna får märket efter sina löv; `config.elevensAr` och `config.horisontNod`. `metodtrad.html`: märket med
  förälderns `Momentsida`, elevens år från momentsidan (`?ar=`), lövens noder ur momentsidans taxonomi (finns noden inte
  där: trädets årskurs, fördjupning → F); `horisont.css` länkad. Mätt i webbläsaren (1366×768): metodträdet i
  Förändring F på gren och löv i åk 7, "8" med `?ar=8`; Procentenheter "8" med `?ar=8`; Förenkla uttryck "7", R med
  `?ar=8`, Parenteser F (två löv FF, åk 8-stoff). Kartorna: alla grenar och löv har märket; fördjupningsgrenarna i k2 och
  k3 F som förut, grenar med bara senare stoff FF.
- [x] **Momentsidorna före och efter** (75 mätningar: 25 sidor utan `?ar=`, med `?ar=8` och `?ar=9`): en ändring,
  `ak7/k3/d5-problemlosning-nyformat` med `?ar=8`: första momentet "8" i stället för R (lövens taxonomi `ak7: mal,
  ak8: mal`, alltså kärna i åk 8). Ingen sida i åk 8 länkar dit.
- [x] ~~**En gren med repetition och nytt stoff visar R.**~~ **Rättat 2026-12-21 (Grenens märke):** en gren med något löv
  som är kärna i elevens år visar elevens år; R bara när alla löv är repetition.
- [x] **Årskursen vid A/B** (punkt 2). `Arbetsyta.vaxel` lägger tillbaka `?ar=` i adressen efter sidans omskrivning
  (en plats, alla uppgiftssidor). Mätt: `ak7/k4/d1-procent` (procentenheter, `?ar=8`), `ak7/k1/d1` (`?ar=8`) och
  `ak7/k3/d5` (`?ar=7`): A → B → A behåller `?ar=` och `?retur=`, Tillbaka till momentsidan med samma årskurs.
- [x] **Brödsmulorna och kortet** (punkt 3) tas med i ombyggnaden av sjuans procent till k1-formatet.
- [x] **Grindar:** en i taget med minnesregeln (verktyg/grindlogg/mb-*-3cbe7f4.txt): gröna versionsmärkningen, elevtext (0 nya), momentsida (25 momentsidor, 0 brott) och uppgift (483 sidor, 5761 uppgifter); röktestet av länkarna (alla 25 momentsidor utan och med ?ar=) rött bara med de fyra kända på terminsproven (bladet öppnas i boken, som har Stäng i stället för Tillbaka). Brytning, notation och smalruta kördes inte i den här ordern (ordern). Elevtext och röktestet avbröts en gång var för lågt minne (0,02 GB och 1,38 GB, under videojobben) och kördes om.

## Efter 99ff0ce: kartans märke, årskurs och retur i länkarna (order Joachim 2026-12-20)

- [x] **Kartan visar horisont-märket** (punkt 1). `karta-motor.js` ritar märket på varje löv med
  `Momentsida.horisontLov(löv, elevens år)`, som ger `Momentsida.horisont` med lövet som momentets nod: lövets relevans i
  elevens år (mal → årskursen, fordjupning → F), annars lövets årskurs (första år med mal) och roll, mot elevens årskurs
  (kartans `arskurs`). Ingen egen regel för kartan. Märkets regler flyttade ordagrant ur `momentsida.css` till
  `js/motor/arbetsyta/horisont.css` (momentsida.css läser den med `@import`; tokens med reservvärde, kartans sidor laddar
  inte stil.css). Kartans åtta sidor (`ak7/k1/karta`, `ak8/k1/karta`, `ak9/k1/karta`, kunskapsläget i ak7 k1–k4 och
  ak8 k3) laddar `horisont.css` och `momentsida.js`. Mätt i webbläsaren (1366×768, alla grenar utfällda): varje löv har
  märket, 24×24 px. Åk 7 k1: 77 "7", 27 FF. Åk 8 k1: 37 "8", 98 R, 1 FF. Åk 9 k1: 17 "9", 119 R. Procent åk 7: 6 "7",
  Förändring och Procentenheter F, 3 FF; åk 8: 5 "8" (Förändring och Procentenheter "8"), 6 R. Skärmbilder i Hämtade
  filer: `karta-horisont-skarm-ak7-k1-karta.png`, `-ak8-k1-karta.png`, `-ak7-k4-kunskapslage.png`,
  `-ak8-k3-kunskapslage.png`.
- [x] **R på kartan med tät botten.** R:s botten är genomskinlig (`rgba(45,106,79,.1)`); på kartans färgade rutor blev det
  grön text på rött. `karta.css` ger `.node .hz-r` samma ton tät (#eaf0ed, --green på den 5,5:1). Bara utseendet.
- [x] **Årskurs och retur i länkarna** (punkt 2). `momentsida.js` lägger `?ar=` (elevens årskurs, `Momentsida.elevensAr`)
  och `?retur=` (momentsidan med samma moment, samma `?ar=` och sidans egen `?retur=`, relativ från länkens sida) på
  sidans `a.nf-blad` när de ritas (blad, stöddokumentet, böckerna, testen); metodträdets drillänkar och drillens retur
  (`Momentsida.returAdress`) får `?ar=`. Sidorna bygger länkarna som förut. Röktest: åk 8 kapitel 3 → Procentenheter
  (`?ar=8`, "8") → Blad 1 (`?ar=8&retur=../procentenheter/index.html?moment=procentenheter&ar=8&retur=…`) → Tillbaka →
  Procentenheter med "8", och dess Tillbaka → `ak8/k3/index.html`. Alla 25 momentsidor med `momentsida.js`, utan och med
  `?ar=` (8, i åk 8 9): varje blad-, test- och drillänk bär `?ar=` och en retur till sidan med samma årskurs; ett blad,
  ett test och en drill per sida öppnade, Tillbaka till momentsidan med samma `?ar=`. Terminsprovens böcker har Stäng
  i stället för Tillbaka; deras länkar bär returen, och `bok.html` leder dit.
- [x] **De 13 sidorna med egna skal** (punkt 3) rörs inte; se punkten under "Horisont-märket, alternativ B".
- [x] ~~**Metodträdet och kartans grenar behåller F efter rollen.**~~ **Rättat 2026-12-20 (Joachim, "Märket i metodträdet och
  årskursen vid A/B", punkt 1):** se det avsnittet.
- [x] ~~**Uppgiftssidans adress tappar `?ar=` vid växeln A/B.**~~ **Rättat 2026-12-20 (Joachim, "Märket i metodträdet och
  årskursen vid A/B", punkt 2).**
- [x] **Två grindar följer ordern.** `momentsida-grind.js`: en testlänk ska bära `?test=`, `?ar=` och `?retur=` och inga
  andra parametrar (förr bara `?test=`), och en momentsida ska montera skalet (`Momentsida.montera`, `M.montera` eller
  `K4Avsnitt.montera`), inte bara ladda `momentsida.js` som kartans sidor nu gör. `niva-las-upp.js` (grindarnas lista över
  momentsidornas uppgiftssidor): samma regel för momentsidan, och `?ar=` räknas inte som en egen sida, som `?retur=`. Första
  körningen visade varför: skalet skrev länkarna som hela adresser, listan hittade dem inte, och brytning mätte 197 blad
  i stället för 1383. Länkarna är nu relativa som sidorna skrev dem; listan hittar 395 uppgiftssidor som förut.
- [x] **Grindar:** en i taget, med minnesregeln (`doc/LEVERANSGUIDE.md` avsnitt 1; loggar
  `verktyg/grindlogg/arret3-*-99ff0ce.txt`, länkröken `arret2-lankrok-99ff0ce.txt`). Gröna: versionsmärkningen, facit,
  elevtext (0 nya), momentsida (25 sidor, 0 brott, med den ändrade grinden), uppgift (483 sidor, 5761 uppgifter),
  kapitelsida. Röda bara med samma brott som för moment 5, rad för rad jämförda: keypad 4, nämnare 4, flerruts 124,
  kontroll 20, sidlist 13, yt-kontrakt 49, minus 6. Länkröken: alla 25 momentsidor gröna; de fyra "körfel" är
  terminsprovens bok, som har Stäng i stället för Tillbaka.
- [ ] **Brytning, notation och smalruta kördes inte för den här ordern.** Brytningen avbröts efter 7540 s när ledigt minne
  sjönk till 1,39 GB (under 1,5 GB, minnesregeln); notation och smalruta startades inte. Joachim 2026-12-20: committa
  ändå, och kör de tre nästa gång en order ändå kör de tunga grindarna, en i taget med minnesregeln.

## Horisont-märket, alternativ B (order Joachim 2026-12-19)

- [x] **Märket större och fyllt.** Bara `.hz`-reglerna i `js/motor/arbetsyta/momentsida.css`, samma klasser: 24×24 px (FF
  så brett som behövs, 25 px), tecknet 13 px, vikt 500, centrerat, radie 3 px, 10 px till namnet. 7/8/9 fyllt blått, vit
  text (8,7:1). F fyllt guld #8a6420, vit text (5,4:1); `--gold` (#9a7228) gav 4,4:1 och stilfilerna har ingen mörkare
  guldton, så Joachim valde #8a6420 (2026-12-19). FF vit botten, ram och text i `--ink-faint`. R ljus grön botten, ram och
  text i `--green`. `.nf-chip` ("Kommer senare") oförändrad, nu i en egen regel. Kommentaren om färgvalet borttagen;
  beslutet i KONVENTIONER (HORISONT-BADGES).
- [x] **Elevens årskurs från ingången** (punkt 1). `Momentsida.elevensAr(standard)` läser `?ar=7|8|9`, utan parametern
  sidans egen årskurs. Alla 17 momentsidor som satte `ELEVENS_AR` fast läser den nu (ak7/k1 d1–d8, ak7/k3 d1, d2, d3, d5
  nyformat, ak7/k4 d2 och d3, ak8/k3 d1–d3), liksom `k4-avsnitt.js`. Ett moment kan bära sitt löv (`m.nod`):
  `Momentsida.horisont` ger då lövets `arskursRelevans` i elevens år (mal → årskursen, fordjupning → F), annars som förut.
  Förändring och Procentenheter bär sina löv. Åttans moment 4 och 5 i `ak8/k3/index.html` länkar med `?ar=8`. Mätt i
  webbläsaren: F utan parameter och med `?ar=7`, "8" med `?ar=8`, R med `?ar=9`. `k3-forfattad-kalla.js` har kvar
  `ELEVENS_AR = 7`: den spärrar drillar från senare årskurser i sjuans kapitel 3-ram och ritar inget märke.
- [x] **Lövens roll** (punkt 2): gjord i "Svar på frågorna efter moment 4 och 5" nedan (`proc-forandring:rakna` kärna, F i
  åk 7).
- [x] **Terminsprovens startsidor** (punkt 3): fälten märks med `Momentsida.horisont` som kärna i provets årskurs, "7" i
  `ak7/terminsprov`, "8" i `ak8/terminsprov` (elevens år från `?ar=`).
- [x] **Momentsidorna med skalet** (punkt 4): alla 25 sidor i ak7 och ak8 som använder `momentsida.js` visar märket på
  varje moment, mätt i webbläsaren 2026-12-19 (`.nr-rad` med `.hz`, 1366×768). Skärmbilder i Hämtade filer:
  `horisont-b-skarm-forenkla-ak7.png`, `-procentenheter-fran-ak7.png`, `-procentenheter-fran-ak8.png`, `-terminsprov-ak8.png`.
- [x] **Momentsidor utan märke: de använder inte `momentsida.js`** (punkt 4, mätt 2026-12-19). **Beslut 2026-12-20 (Joachim,
  "Efter 99ff0ce", punkt 3):** de 13 sidorna rörs inte nu; de får märket när de migreras. Länkade från
  kapitelsidorna: `ak7/k1/d10-pluggtillprov`; `ak7/k2/d1-andel-antal`, `d2-byta-form`, `d3-forlanga-forkorta`,
  `d4-jamfora-brak`, `d5-addsub-brak`, `d6-multiplikation-brak`, `d7-division-brak`; `ak7/k3/d4-ekvationer`,
  `ak7/k3/d7-pluggtillprov`; `ak8/k2/d1-algebraiska-uttryck`, `d3-parentes`, `d5-ekvationer-steg1`. Utan länk från
  kapitelsidorna (ersatta eller omdirigerade): `ak7/k3/d1-algebraiska-uttryck`, `d2-monster`, `d3-forenkla-uttryck`,
  `d5-problemlosning` (de nya formaten har märket), `ak7/k3/repetition-taluppfattning`, `ak7/k4/d1-procent` (omdirigerar).
  `ak7/k3/repetition` är ett repetitionsprov utan moment. Att flytta sidorna till skalet är en egen order.
- [x] **Grindar:** körda en gång för den här ordern och "Svar på frågorna efter moment 4 och 5" (en commit), se den
  punkten.

## Svar på frågorna efter moment 4 och 5 (order Joachim 2026-12-19)

- [x] **Förändringsraden och skillnadsraden kräver uppgiftens två tal** ("Förändringen = ▢ − ▢ = ▢", "Skillnaden = ▢ − ▢
  = ▢"), det större först, i moment 4 och 5: blad, Test 1 och metodträningen (F1, F3, F4, E1, E2, E3, E5). `fr()` i
  `blad-k4-d1-forandring.js` och `blad-k4-d1-procentenheter.js` sätter `kombo.exakt`; kärnan (`blad-karna-b.js`) ritar
  `data-exakt`, och `stegOk` jämför varje term med facits term på samma plats. Svaret rättas på värde, och andra
  mellanled rättas på värde som förut (baklänges "▢ − ▢ = ▢ %" och tvåstegets kombinationsrad har ingen flagga).
  KONVENTIONER: undantaget i "Mellanled rättas på värde" och FÖRÄNDRINGSRADEN.
- [x] **E2 uppgift 8, lövets roll och Blad 6 uppgift 4 b** (punkterna i moment 4 och 5 nedan): talen bytta till 50 kr och
  40 kr, `proc-forandring:rakna` kärna med F i åk 7, etiketterna "Skola A:" och "Skola B:" på stegraderna. Baklänges och
  knappsatsen oförändrade (svar 2 och 4).
- [x] **Grindar** (`verktyg/grindlogg/hzb-*-fd8f9f0.txt`, en i taget, en körning för den här ordern och horisont-märket;
  röken `exakt-rok-*-fd8f9f0.txt`): röken på moment 4 och 5 (blad 1–6
  A och B, Test 1 och drillen F1–F6 och E1–E6): facit rätt, fel fel, andelen på fel helhet fel, "2 %" i procentenheter fel,
  och på varje förändrings- och skillnadsrad (a + c) − (b + c) fel i termerna (svaret rätt), b − a fel, och med Joachims tal
  "60 − 46 = 14" fel och "46 − 32 = 14" rätt; baklänges-raderna utan flagga rättas som förut. Gröna: versionsmärkningen,
  spec-fuzz-procent (E2 med Ali 50 kr och Adam 40 kr; sabotage regel, facit, bank röda), spec-fuzz-nya-tal (8700), facit,
  elevtext (0 nya), momentsida (25 sidor), uppgift (483 sidor, 5761 uppgifter, 0 brott), loggning och kapitelsida. Röda bara
  med samma brott som för moment 5, rad för rad jämförda: keypad 4, nämnare 4, flerruts 124, kontroll 20, sidlist 13,
  yt-kontrakt 49, brytning 8, notation 8, minus 6, smalruta 2 (se moment 4:s och 5:s punkter nedan).
- [x] ~~**Kartans F-märke läser bara rollen.**~~ **Rättat 2026-12-20 (Joachim, "Efter 99ff0ce", punkt 1):** kartans löv visar
  horisont-märket med momentsidans regel (`Momentsida.horisontLov` → `Momentsida.badge`). Förändring och Procentenheter: F
  i åk 7, "8" i åk 8. Se avsnittet "Efter 99ff0ce" ovan.

## Procent moment 5 Procentenheter och jämförelser (order Joachim 2026-12-18)

- [x] **Sidan, byggd en gång.** Sjuans kapitel 4 avsnitt 6 Procentenheter, `ak7/k4/procentenheter/index.html` (momentet
  märkt F), blad 1–6 i A och B ur `doc/innehall/ak8-procent-moment5-procentenheter.md`
  (`js/motor/blad/blad-k4-d1-procentenheter.js`, NivaRad-spärren `k4d1`/`procentenheter`), "Procentenheter, Test 1"
  (`procentenheter1`, ur `…-procentenheter-test1.md`) och metodträningens gren Procentenheter E1–E6 (`blad-k4-d1-metod.js`;
  E1, E2, E3 och E5 med nya tal efter banken, E4 och E6 författade; grenen och löven märkta F). Lövet
  `proc-procentenheter:rakna` (finns) har nu också `ak7: fordjupning`. Kortet 6 i `ak7-k4.html` har sin fil; åttans moment 5
  i `ak8/k3/index.html` länkar dit med `?retur=` och syns nu (det hade ingen fil, inget "Kommer senare"), ingen kopia.
- [x] **Svarsraderna, inga nya radtyper (beslut 1–9).** `blad-karna-b.js`: förändringsraden får `kombo.enhet` efter
  svarsrutan ("▢ − ▢ = ▢ procentenheter"; med procentenheter är "2 %" i svaret fel, "5 %" i termerna godtas), tom
  vänstertext för baklänges ("▢ − ▢ = ▢ %") och `rad.etikett` före vänstertexten ("Gröna listan:"). Andelens rad med
  etikett ("Skola A:") fanns. Formrutan `exakt` godtar flera par (`'0,3/1,5|0.3/1.5'`), facit visar det första.
  Utan de nya fälten ritas och rättas allt som förut.
- [x] **Grindar** (`verktyg/grindlogg/penh-*-8c530d8.txt`, en i taget): röken på blad 1–6 A och B, Test 1 och drillen
  E1–E6 (facit rätt, fel fel, andelen på fel helhet fel, "2 %" där svaret är procentenheter fel, termer med "5 %" rätt),
  elevtext (de nya vänstertexterna godkända med `--uppdatera`), versionsmärkningen, spec-fuzz-procent med E-blocket
  (sabotage regel, facit, bank röda), spec-fuzz-nya-tal (8700), facit, loggning (alla blad, testet och E1–E6 loggar till
  `k4·proc-procentenheter:rakna`) och kapitelsida gröna; momentsida grön på `ak7/k4/procentenheter` (två röda av maskinens
  last, gröna vid omkörning: `penh-momentsida-om-*`). Röda bara med kända eller gamla brott utanför ordern (punkten nedan).
- [x] ~~**E2 nr 8 utanför talregeln (fråga till Joachim).**~~ **Rättat 2026-12-19 (Joachim, "Svar på frågorna efter moment 4 och 5"):** mallen följer talregeln, talen bytta,
  regeln oförändrad: "Ali har 50 kr och Adam har 40 kr." (5:4, 25 % och 20 %, den sjätte sådana uppgiften), i
  `blad-k4-d1-metod.js` och i innehållsfilen (ÄNDRINGAR i huvudet). Förhållandet 4:1 borttaget ur `E2_K` och ur
  spec-fuzz-procent.
- [x] ~~**Baklänges visar tecknet (fråga till Joachim).**~~ **Rättat 2026-12-19 (Joachim, "Svar på frågorna efter moment 4 och 5"):** facits tecken står kvar som nu. Ingen ändring.
- [x] ~~**Lövets roll (fråga till Joachim).**~~ **Rättat 2026-12-19 (Joachim, "Svar på frågorna efter moment 4 och 5"):** efter planen (procent-ak8-plan-v2) är båda löven
  kärna i åk 8 och F i åk 7: `proc-forandring:rakna` har nu rollen `karna` (som `proc-procentenheter:rakna`), med
  `ak7: fordjupning, ak8: mal`. Förändring är inte längre bortvald på kartan i åk 8 med målet godkänt (se punkten om
  kartans F-märke i avsnittet ovan).
- [x] ~~**Procenttecknet finns inte på knappsatsen.**~~ **Rättat 2026-12-19 (Joachim, "Svar på frågorna efter moment 4 och 5"):** ingen %-tangent på bladen. Ingen ändring.
- [x] ~~**Blad 6 nr 4 b utan etiketter.**~~ **Rättat 2026-12-19 (Joachim, "Svar på frågorna efter moment 4 och 5"):** "Skola A:" och "Skola B:" står på stegraderna, som i
  facit (A och B): `rad.etikett` på den vanliga stegraden, på egen rad ovanför den och under frågan (`blad-karna-b.js`).
  Innehållsfilen har etiketterna (ÄNDRINGAR). Skärmbilder i Hämtade filer: `procent-procentenheter-skarm-blad6A-uppg4b.png`
  och `-blad6B-uppg4b.png`.
- [x] ~~**Rättningen på värde gäller också procentenheterna.**~~ **Rättat 2026-12-19 (Joachim, "Svar på frågorna efter moment 4 och 5"):** procentenhetsraden är förändringsraden och kräver uppgiftens två tal, det större först (avsnittet ovan): 60 − 46 = 14 är fel, 46 − 32 = 14 rätt (röken).
- [ ] **Grindarnas röda utanför ordern, mätta 2026-12-19 på 8c530d8 + ändringarna** (ingenting ändrat; samma listor som
  moment 4:s punkt nedan, ordagrant jämförda):
  - uppgift-grind 1: V14-nolla ("inget svar") på `ak8/terminsprov/bok.html`, grön vid omkörning med `--sida`
    (`penh-uppgift-om-tpbok`). Alla 13 procentenhetssidor gröna. keypad 4: nians kända.
  - brytning 8, notation 8, smalruta 2, minus 6, nämnare 4, flerruts 124, kontroll 20 och yt-kontrakt 49: samma brott som
    för moment 4. sidlist samma 13, nu med `ak7/k4/procentenheter/index.html` i varje lista.

## Procent moment 4 Förändring (order Joachim 2026-12-18)

- [x] **Sidan, byggd en gång.** Sjuans kapitel 4 avsnitt 5 Förändring, `ak7/k4/forandring/index.html` (momentet märkt F),
  blad 1–6 i A och B ur `doc/innehall/ak8-procent-moment4-forandring.md` (`js/motor/blad/blad-k4-d1-forandring.js`,
  NivaRad-spärren `k4d1`/`forandring`), "Förändring, Test 1" (`forandring1`, ur `…-forandring-test1.md`) och
  metodträningens gren Förändring F1–F6 (`blad-k4-d1-metod.js`, F1–F5 med nya tal efter banken, F6 författad; grenen och
  löven märkta F). Nytt löv `proc-forandring:rakna` (F i åk 7, mål i åk 8). Kortet i `ak7-k4.html` har sin fil; åttans
  moment 4 i `ak8/k3/index.html` länkar dit med `?retur=`, ingen kopia.
- [x] **Svarsraderna, inga nya radtyper.** "Förändringen = ▢ − ▢ = ▢" och "Skillnaden = ▢ − ▢ = ▢" är mellanledsraden med
  minus (`blad-karna-b.js`, grenen `K.vanster` följer nu `kombo.tecken`; k1 d6 med + oförändrad), följd av Andelens rad.
  Andelens rad oförändrad (Joachim 2026-12-18, "Raden oförändrad"): i 13 facitkedjor med tre bråk står det första bråket
  i bråkrutan; i 11 utan bråk är bråkrutan valfri och talet står i decimalrutan.
- [x] **Grindar** (`verktyg/grindlogg/forand-*-c1cec62.txt`, en i taget): röken på blad 1–6 A och B, Test 1 och drillen
  F1–F6 (facit rätt, fel fel, andelen på det nya värdet fel), elevtext (de två vänstertexterna ur beslut 1 godkända med
  `--uppdatera blad-k4-d1-forandring`), versionsmärkningen, spec-fuzz-procent med F-blocket (sabotage regel, facit, bank
  röda), spec-fuzz-nya-tal, facit, momentsida, loggning och kapitelsida gröna. Röda bara med kända eller gamla brott
  utanför ordern (se punkterna nedan och "Grindarna" överst).
- [x] ~~**Förändringsraden rättas på värde (fråga till Joachim).**~~ **Rättat 2026-12-19 (Joachim, "Svar på frågorna efter moment 4 och 5"):** förändringsraden och skillnadsraden kräver
  uppgiftens två tal, det större först, i moment 4 och 5 (`kombo.exakt` i `fr()`, `data-exakt` i `stegOk`). 295 − 167 =
  128 är nu fel i "Från 160 kr till 288 kr", och 288 − 160 = 128 är rätt. Andra mellanled rättas på värde som förut
  (KONVENTIONER, "Mellanled rättas på värde").
- [x] ~~**Åttans elev på sjuans F-sida: bladen och testet utan `?ar=` och `?retur=`.**~~ **Rättat 2026-12-20 (Joachim, "Efter
  99ff0ce", punkt 2):** blad, test och metodträning får `?ar=` och `?retur=`; Tillbaka leder till momentsidan med "8".
- [x] ~~**Åttans elev på sjuans F-sida, det som är kvar.**~~ **Rättat 2026-12-21 (Joachim, "Bygg om Procentenheter i
  k1-formatet"):** från åk 8 (`?ar=8`) visar sjuans avsnittssidor och den gemensamma uppgiftssidan åttans brödsmulor
  (Årskurs 8 › Kapitel 3, märket Åk 8; `K4Avsnitt.smulor`), och korten Förändring och Procentenheter i `ak7-k4.html`
  har F-märket.
- [ ] **Grindarnas röda utanför ordern, mätta 2026-12-18/19 på c1cec62 + ändringarna** (ingenting ändrat):
  - uppgift-grind 4 och keypad 1: "inget svar" (webbläsaren svarade inte i tid) på `ak7/k1/d8-avrundning` (Överslag,
    Test 1), `ak7/k3/d2-monster-nyformat` (rakna 2A), `ak7/k3/d3-forenkla-uttryck-nyformat` (parenteser 6A) och
    `ak7/k1/d2-fyraraknesatt` (prio 4A, keypad), och en V14-nolla på `ak8/k1/grunder.html`. Alla fem gröna vid omkörning
    med `--sida` (`forand-uppgift-om-*`, `forand-keypad-om-d2`); keypad har i övrigt nians 4 kända.
  - brytning 8 och notation 8: nians 4 kända och `ak7/terminsprov/index.html`, `ak8/terminsprov/index.html` "inga länkar
    till uppgiftssidan hittades" (startsidorna länkar till bok.html), båda storlekarna.
  - smalruta 2: samma två terminsprovssidor ("inga länkar till uppgiftssidan hittades").
  - minus 6: `ak7/k1/d10-pluggtillprov`, uppgift 7 "Beräkna med överslagsräkning": rutan väntar sig "30/5", "45/9",
    "420/6" … ("SVAR MED SNEDSTRECK — ett bråksvar ska ha staplad ruta").
  - nämnare 4 (typvalet på `ak8/k3/d3-miniraknare`, 12 av 74, och V14-nollan på k3 d5: kända), flerruts 124 (kända, förut
    104: ak8/k1, Byta form, typvalet), kontroll 20 (kända: k2 d3 och nian), yt-kontrakt 49 (32 på k2, 13 V14-nollor på
    momentsidorna i k1 och k3, nians 4), sidlist samma 13 (nu med `ak7/k4/forandring/index.html` i varje lista).
  - Nämnar- och flerruts-grinden mäter bara uppgiftssidans förvalda blad, inte `?moment=forandring`; Förändrings blad mäts
    av uppgift-, keypad-, kontroll-, loggnings-, brytnings- och notationsgrinden.

## Metoden i frågan, åk 8:s Terminsprov Taluppfattning bok 2 och 3 (order Joachim 2026-12-17)

- [x] **Uppgiftstexterna.** I `doc/innehall/plugg-slutprov-ak8-taluppfattning-2-addsub` och `-3-multdiv` (A och B)
  namnger metodavsnitten metoden i uppgiftstexten, som i åk 7: bok 2 uppgift 1–5 (talsorterna var för sig, flytta över,
  tiokompisar och hundrakompisar, öka och minska lika, addition bakifrån), bok 3 uppgift 1–2 (talsorterna var för sig,
  dubbla och halvera). Facit och märkning oförändrade; filens rad om rättningen säger "där uppgiften säger 'Skriv
  mellanleden'". Datan (`js/data/repprov/ak8-tp-tal-2.js`, `-3.js`) omgenererad: bara uppgifternas rubrik ändrad.
- [x] **Grindar.** elevtext, repprov och röken på åk 8:s åtta Taluppfattningsböcker gröna
  (`verktyg/grindlogg/metod8-*-fa6c7fa.txt`; repprov röd (2) bara på versionsmärkningen före `--skriv`, grön efter:
  `metod8-repprov2`). Elevtext: de sju texterna står ordagrant i innehållsfilerna, 0 utan godkännande.

## Åk 7:s Terminsprov Algebra ombyggt med stegringen (order Joachim 2026-12-17)

- [x] **Innehållsfilerna:** de tio kontrollräknade filerna (`plugg-slutprov-algebra-<nr>-<namn>-stegring-kontrollerad.md`,
  A och B, ramverkschatten) kopierade till `doc/innehall/` utan "-stegring-kontrollerad", i stället för bokens förra filer.
  Metodtexterna står ordagrant i filerna och är därmed godkända. En ändring enligt ordern: Mönster B uppgift 4 a
  "(Figur: …)" som vanlig mening (ingen familj ritar 8, 11, 14 stickor), noterad i filens huvud.
- [x] **Datan:** `js/data/repprov/ak7-tp-alg-1.js` … `-5.js` genererade ordagrant ur filerna med samma regler som förut;
  problemlösningen med problemlösningsmotorn i oförändrad form. Deluppgifter per variant: Uttryck 24 (förut 18), Mönster
  20 (14), Förenkla 23 (17), Ekvationer 12 (10), Problemlösning 10 problem (7).
- [x] **Mönster uppgift 4:** figuren på deluppgiften (delens `figur`, som åk 8 bok 4 uppgift 3 d), befintliga familjer i
  `svg-monster.js`: A 4a trianglar steg 2–4 (5, 7, 9; 2n + 3), A 4b sexhörningar steg 3–5 (5n + 11), B 4b triangelremsa
  steg 3–5 (4n + 7). B 4a: "Figur 1 har 8 stickor, figur 2 har 11 stickor och figur 3 har 14 stickor." (3n + 5), som åk 8
  (785d5d5). Repprov-grindens STICKFIGUREN prövar också figurer på delar; `--sabba stickor` ger 3 brott.
- [x] **Generatorn:** insättning med uttryck utan siffra före "när" (Uttryck 6a "x + y när x = 8 och y = 3"); etikett med en
  ensam variabel ("x:   ____", "x: svar 7", Problemlösning uppgift 7, kvadraten) är delens namn, som "Vinkel A:".
- [x] **Kontrolläget** (`verktyg/repprov-sidprob.js`): radernas besked efter avslut (`.rp-rad-besked`, "✓ Löst!") på den
  besvarade uppgiften räknas som dess markering, inte som ny text, som bladens bockar. Kontrollen per bok kördes första
  gången på Ekvationer och larmade där; de obesvarade uppgifterna jämförs som förut.
- [x] **Grindar** (`verktyg/grindlogg/stegalg-*-1904283.txt`): repprov (sabotage metodled, prob och stickor röda),
  versionsmärkningen, elevtext (165 nya mallar, alla ordagrant i innehållsfilerna, 0 utan godkännande), spec-prob-bank,
  prob-fuzz, röken på de tio böckerna (facit full pott, allt fel 0, kedjereglerna; problemlösningen också flerruts, kontroll
  och annat x), flerruts och kontroll per bok, nämnare, flerruts och kontroll på repetitionssidorna, yt-kontrakt och keypad
  på `ak7/terminsprov/`: gröna. Skärmbilder 1366×768 i Hämtade filer: Mönster uppgift 4 (A och B), Ekvationer uppgift 3
  (a, och b–d på nästa uppslag), Problemlösning uppgift 1.

## Åk 7:s Terminsprov Bråk ombyggt med stegringen (order Joachim 2026-12-16)

- [x] **Innehållsfilerna:** de åtta kontrollräknade filerna (`plugg-slutprov-brak-<nr>-<namn>-stegring-kontrollerad.md`,
  A och B, ramverkschatten) kopierade till `doc/innehall/` utan "-stegring-kontrollerad", i stället för bokens förra filer.
  Metodtexterna och avsnittsnamnen godkända i ordern (ordagrant i filerna).
- [x] **Datan:** `js/data/repprov/ak7-tp-brak-1.js` … `-4.js` genererade ordagrant ur filerna med samma regler som förut.
  Deluppgifter per variant: bok 1 34 (förut 26), bok 2 23 (16), bok 3 30 (21), bok 4 10 (8). Nytt löv i momentet
  Tillsammans och skillnad (bok 4): `brak-sub:rakna`. Bok 4 står i filens ordning (svar 1 på frågan).
- [x] **Generatorn:** storleksordning med deluppgifter och pil (bok 1 uppgift 9 a och b) som i Taluppfattning (`fraga`,
  `ordning` och `visa` på delen; repprov-bok ritar talen, pilen och rutorna). Division med blandad form (bok 3 uppgift 9)
  behövde ingen ändring: kvoten staplas som k2 d7:s bråk (`kvotFraga`), det blandade talet staplat i täljaren eller
  nämnaren (svar 2 på frågan), och kärnan läser (1 1/2) som 1 + 1/2. Regeln "direkt förlängning godtas" (metodled, nattorder
  del 5) följer uppgiften förläng båda bråken, nu bok 2 uppgift 5 (förut 4).
- [x] **Grindar** (`verktyg/grindlogg/stegbrak-*-8eae28e.txt`): repprov, versionsmärkningen, elevtext (91 nya mallar, alla
  ordagrant i innehållsfilerna, 0 utan godkännande), röken på de åtta böckerna (facit full pott, allt fel 0, kedjereglerna
  och formen), flerruts och kontroll per bok, nämnare, flerruts och kontroll på repetitionssidorna, yt-kontrakt och keypad
  på `ak7/terminsprov/`: gröna. Skärmbilder 1366×768 i Hämtade filer: bok 1 uppgift 9, bok 3 uppgift 9 och 10 (d).

## Åk 7:s Terminsprov Taluppfattning ombyggt med stegringen (order Joachim 2026-12-16)

- [x] **Innehållsfilerna:** de tolv kontrollräknade filerna (`plugg-slutprov-taluppfattning-<nr>-<namn>-stegring-kontrollerad.md`,
  A och B, ramverkschatten) kopierade till `doc/innehall/` utan "-stegring-kontrollerad", i stället för bokens förra filer.
- [x] **Datan:** `js/data/repprov/ak7-tp-tal-1.js` … `-6.js` genererade ordagrant ur filerna med samma regler som förut.
  Deluppgifter per variant: bok 1 59 (förut 45), bok 2 34 (26), bok 3 47 (33), bok 4 34 (27), bok 5 27 (21), bok 6 16
  (14, nya uppgift 2 och 14). Nytt löv och ny momentrad i bok 6: `add-problem:problem` i Addition och subtraktion.
  Bok 2 uppgift 3: "Beräkna med tiokompisar och hundrakompisar. Skriv mellanleden." (godkänd i ordern).
- [x] **Storleksordningen med deluppgifter** (bok 1 uppgift 8, bok 4 uppgift 1, a och b): talen, pilen och rutorna per
  deluppgift, som i åk 8 (`fraga` och `ordning` på delen; ingen ny komponent). Repprov-grinden läste talraden i delen bara
  i prov med potenser; nu i delen där den står, annars i uppgiftens intro som förut (`--sabba ordning` ger rött).
- [x] **Grindar** (`verktyg/grindlogg/stegtal-*-9424163.txt`): repprov, versionsmärkningen, elevtext (56 nya mallar, alla
  ordagrant i innehållsfilerna, 0 utan godkännande), röken på de tolv böckerna (facit full pott, allt fel 0, kedjereglerna),
  flerruts och kontroll per bok, nämnare, flerruts och kontroll på repetitionssidorna, yt-kontrakt och keypad på
  `ak7/terminsprov/`: gröna.

## Problemlösningen i Terminsprovet använder problemlösningsmotorn (order Joachim 2026-12-15)

- [x] **1. Följa instruktion (åk 7 bok 5 uppgift 1–2, åk 8 bok 9 uppgift 1, bok 10 uppgift 1 med parentes):** formen i
  `prob-blad.js` (`ProbBlad.renderUppgift`): Ekvation, Balansmetoden med en rad och "+ Ny rad", Svar. Inga förtryckta rader.
- [x] **2. Tal som följer varandra, flera personer, omkrets, vinklar:** femstegsformen (`ProbBlad2.renderUppgift`): Delarna
  och Sätt in värdet bredvid varandra med en rad och "+ Ny rad", Ekvation, Balansmetoden (en rad, "+ Ny rad"), Svar.
  Figuren där bladet har figur: rektangeln (åk 7 uppgift 6, åk 8 bok 9 4 b), kvadraten (bok 9 4 a) och triangeln ABC
  (åk 7 uppgift 7, bok 9 5 b).
- [x] **3. Djurpark och Procent och förändringsfaktor (åk 8 bok 10 uppgift 2 och 3):** modellen kan uttrycka dem
  (EkvParser läser 1,2x och 90(12 − x)); samma femstegsform. Inget saknas.
- [x] **4. Rättningen:** ProbRattare med dess regler, via bladens egen rättning (`ProbBlad.ratta`, `ProbBlad2.ratta`), vid
  "Avsluta och rätta"; ingen Kontrollera-knapp. Efter avslut visar bladet sin markering ("✓ Löst!" eller första felet med
  beskedet). Typen Flera personer och saker (också Djurpark) har metod-rättaren och svaret på en rad, de andra ett svar per
  del, som på bladen. Bladens Kontrollera på k3 d5 går genom samma `ratta` (koden bara uppdelad, ingen ny regel); prövat
  på blad A i alla fem typer: facit 6 av 6, ett fel svar 5 av 6 med beskedet. Kontroll-svepets läge (`repprov-sidprob.js`,
  "en obesvarad ruta är inte fel"): på den besvarade uppgiften räknas bladets bockar (`.eq-status`, `.prob-svar-status`)
  och raderna eleven lagt till inte som ny text; de obesvarade prövas som förut. I de andra böckerna mäter det som förut.
- [x] **5. Texterna och svaren ordagrant;** delarna, relationerna och villkoren ur facit. Alla 56 problem (28 per variant)
  gick att skriva i modellen, modellens värden = facit. Ingen uppgift är listad som omöjlig.
- [ ] **Poängen per problem (info).** Ett löst problem är en poäng (poäng per uppgift, KONVENTIONER Problemlösning). Böckerna
  har därför färre poäng än förut: åk 7 bok 5 7 (förut 14), åk 8 bok 9 12 (förut 22) och bok 10 9 (förut 11) per variant. Säg till om det ska
  vara annorlunda.
- [x] ~~**En balansrad från början (info).** Bladen börjar med två balansrader; i Terminsprovet en, som ordern säger (bladens
  nya val `startRader`, bladen i övrigt orörda). Säg till om bladen också ska börja med en.~~ **Rättat 2026-12-16 (Joachim:
  "Bladen i ak7/k3 d5 ska också börja med EN balansrad"):** standardvärdet är en rad i `prob-blad.js` och `prob-blad2.js`.
- [ ] **Utan figur (info):** kvadraten har figur, men "två lika vinklar, den tredje 40°" (bok 9 5 a) har ingen triangel,
  eftersom hörnen inte har namn (som den likbenta triangeln på vinkelbladet). Djurpark, procent och tal som följer varandra
  har ingen figur på bladen.
- [x] ~~**Nya elevtexter (2026-12-16):** delarnas namn i modellen (`namn`: Elsa, Hugo, Kortsidan, talet …), 34 mallar i låset,
  inte godkända. De är facits etiketter utan kolon och syns inte för eleven; rättaren läser dem för att knyta svarsradens tal
  till rätt del. "talet" (Följa instruktion i åk 7, där facit inte har någon etikett) är bladets eget namn för delen.~~
  **Godkänt 2026-12-16 (Joachim: "godkänn elevtexterna (delarnas namn i modellen)"):** `elevtext-grind.js --uppdatera`, de 34
  mallarna i låset; granskningslistan omskriven.
- [x] **"70°" godtas (Joachim 2026-12-16, beslut i ordern).** `ProbRattare.harEnhet`: ett tecken som enhet får stå direkt
  efter talet; gäller alla blad, också k3 d5. Förut krävdes ett mellanslag ("70 °") eller ordet grader.

## Terminsprov åk 8, Procent, efterarbete (order Joachim 2026-12-14)

- [x] **1. "Skriv uträkningen" i bok 4, 5 och 7.** `metodled: true` (metodledsregeln, = mellan lika värden och ≈ med
  avrundningsregeln) på de 48 delarna med ≈-led tillåtet, 24 i A och 24 i B (bok 4: 18, bok 5: 4, bok 7: 2 per variant), i
  innehållsfilerna och i deras rad om rättningen; datan omgenererad. Kärnan: med avrundningsregeln prövas leden som kedja i
  stället för mot slutsvarets värde (`ledenHarVardet`). Ett ensamt slutsvar är fel.
- [x] **2. Procentformen efter en kedja.** "42/75 = 14/25 = 56/100 = 56" och "23/41 ≈ 0,56 = 56" är fel med beskedet
  "Skriv svaret i procentform" (`formBesked` läser slutledet).
- [x] **3. Procentenheter i bok 6.** "5 % − 3 % = 2" godtas, "5 − 3 = 2" som förut, "2 %" och "5 % − 3 % = 2 %" är fel.
  Generatorn sätter `procentenheter` på delar med facits enhet procentenheter (10 per variant); kärnan läser procenttecknen
  på talen som talen (`procentenhetText`).
- [x] **4. Står kvar:** "Skriv mellanleden" i bok 1 uppgift 6 a och bok 3 uppgift 4, och ≈ där värdet är exakt.
- [ ] **Frågans uttryck med ≈ (info, byggt efter regeln).** Med metodledsregeln i bok 4 uppgift 1 är "23/41 ≈ 56 %" fel,
  eftersom 23/41 är frågans uttryck ("23 av 41") och inget led; "23/41 ≈ 0,56 = 56 %" är rätt. Samma för "19 % av 437 ≈ 83"
  i uppgift 2. Där frågan inte har ett uttryck (385 g av 2,4 kg, 23 % är 194 kr) är "385/2 400 ≈ 16 %" och
  "194/0,23 ≈ 843" rätt. Säg till om frågans uttryck med ≈ ska räknas som uträkning.

## Terminsprov åk 8, Procent, nio böcker i A och B (order Joachim 2026-12-14)

- [x] **Nio böcker.** `js/data/repprov/ak8-tp-proc-1.js` … `-9.js`, genererade ordagrant ur de 19 innehållsfilerna
  (`doc/innehall/plugg-slutprov-ak8-procent-*`, Hämtade filers kontrollerade filer utan "-kontrollerad"), A och B:
  1 Grunder, 2 Huvudräkningsmetoderna, 3 Lästal, 4 Miniräknare, 5 Problemlösning, 6 Procentenheter, 7 Ränta,
  8 Förändringsfaktor, 9 Procent och ekvationer. Rubriken utan variant. Miniräknaren, knappsatsens tangenter, x (bok 9) och
  potensknappen (bok 7) per bok enligt filerna. Generatorn räknar om varje facitkedja exakt (= exakt, ≈ mot
  avrundningsregeln, … som avkortning), markeringarna, ekvationsraderna och facit mot frågan. KONVENTIONER: TERMINSPROV
  ÅK 8 och PROCENT I FRIA RUTAN, ÅK 8.
- [x] **Analysens beslut 1–7.** Formen `procent` och "p %" i kedjan, med beskedet "Skriv svaret i procentform" i
  `FORMBESKED`; ≈ i kedjan med avrundningsregeln och "…" som avkortad visning; tangenterna % och ≈ per bok med
  `keypadOps` (bokstavsblocket, den gemensamma knappsatsen och π orörda); de fyra nya löven i K4 (åk 8); lästal i två led
  loggar ett försök per ruta (`forsokPerRuta`).
- [x] **Delarnas löv i olika moment (bok 4 uppgift 4 och 5).** Uppgifterna har löven andelen, delen och det hela, ett per
  bokstav, och momenten är Andelen, Delen och Det hela. Uppgiften står i boken under sitt avsnitt ("Lästal i ett steg",
  "Lästal i två steg", `avsnitt`), och varje del räknas i staplarna i momentet för sitt löv (`Repprov.delMoment`; gäller
  bara uppgifter med `avsnitt`). Grinden: delens löv står i exakt ett moment.
- [x] ~~**"Skriv mellanleden" men facit utan metodledsregel (info).** Bok 1 uppgift 6 a (22 % i decimalform, B: 56 %) och bok 3
  uppgift 4 första rutan (100 % − 35 % = 65 %, a–c, A och B): facit har bara formen, så ett ensamt rätt svar godtas. Byggt
  som facit (`mellanledValfritt`, som Algebras "mellanled valfritt"). Säg till om metodledsregeln ska gälla där.~~ **Beslutat 2026-12-14: står kvar** (Joachim, efterarbetet punkt 4).
- [x] ~~**"Skriv uträkningen" och ≈-led tillåtet (info).** På delarna med "n decimaler, avrundningsregeln; ≈-led tillåtet"
  (bok 4, 5, 7) har facit ingen metodledsregel: ett ensamt rätt avrundat svar godtas, och en kedja prövas med ≈-regeln.
  Byggt som facit. Säg till om uträkningen ska krävas där.~~ **Rättat 2026-12-14** (efterarbetet punkt 1): `metodled: true` på de 48 ≈-delarna (24 per variant) i innehållsfilerna, datan omgenererad; ett ensamt slutsvar är fel, och leden prövas som kedja (= lika, ≈ avrundat).
- [x] ~~**≈ utan avrundning (iakttagelse i innehållet).** Bok 4 B uppgift 3 c: 342/0,19 = 1 800,000… ≈ 1 800 (kvoten är exakt
  1 800). Bok 5 A uppgift 2 c: 3 130/1 250 ≈ 2,504 = 250,4 % (kvoten är exakt 2,504). Analysen säger att varje avrundat
  svar ändras av avrundningen; de två gör det inte. Kedjorna rättas rätt (≈ mellan lika värden godtas). Säg till om talen
  ska bytas.~~ **Beslutat 2026-12-14: står kvar** (Joachim, efterarbetet punkt 4).
- [x] ~~**"56" utan procenttecken (byggt så, info).** Ett ensamt 56 där svaret är 56 % räknas som rätt tal i fel form och får
  beskedet "Skriv svaret i procentform"; efter en kedja ("42/75 = 14/25 = 56/100 = 56") är kedjan falsk (56/100 ≠ 56) och
  får inget besked. Säg till om det ska vara annorlunda.~~ **Rättat 2026-12-14** (efterarbetet punkt 2): en kedja som är rätt men slutar utan procenttecknet får beskedet "Skriv svaret i procentform", som ett ensamt 56.
- [x] ~~**Procentenheter skrivna med procenttecken.** Där svaret är i procentenheter (bok 6) är "5 % − 3 % = 2" fel (kedjan
  0,02 = 2 håller inte), och "2 %" är fel (värdet 0,02). Facit skriver 5 − 3 = 2. Säg till om "5 % − 3 % = 2 procentenheter"
  ska godtas.~~ **Rättat 2026-12-14** (efterarbetet punkt 3): "5 % − 3 % = 2" godtas (`procentenheter` på delen, ur facits enhet), "5 − 3 = 2" som förut; svaret med procenttecken är fel.
- [ ] **Mina kunskaper, åk 7:s kunskapsläge.** De fyra nya löven har `arskursRelevans { ak8: 'mal' }`. Åk 8:s kunskapsläge
  (`ak8/k3/kunskapslage`) visar dem i kartan och i självskattningen; åk 7:s (`ak7/k4/kunskapslage`) visar dem grå i
  kartan (framtid, åk 8, `orsakFramtid`) och inte i självskattningen, som åttans löv i K1–K3 på åk 7:s sidor. Mätt i
  båda sidorna med kartan utfälld, inga JS-fel. Mätaren "0 av 0 färdigheter befästa" är oförändrad (den räknar bara löv
  med en övningskälla, och inget procentlöv har generator).
- [x] ~~**Nya elevtexter (2026-12-14):** bokens namn (Grunder, Huvudräkningsmetoderna, Procentenheter) och bokraderna (`sub`,
  "Bok 1 Grunder, variant A." …, 18 st), 24 i låset, inte godkända.~~ **Rättat 2026-12-14:** alla 24 godkända i låset
  (Joachim: "godkänn alla 24"), granskningslistan i Hämtade filer omskriven, urval sedan 2026-12-06, alla godkända. Övriga nya
  texter står ordagrant i innehållsfilerna och räknas som godkända.

## Kapitel 1 åk 7 i nytt format (Joachim 2026-12-06)

- [x] **Steg 1, förslaget `doc/k1-migrering-forslag.md`: besluten B1–B6 tagna (Joachim 2026-12-06)**, inskrivna i
  KONVENTIONER (stycket "KAPITEL 1 I NYTT FORMAT" under TEST och undantaget under METODTRÄNING).
- [x] **Steg 2, d1 Positionssystem som mall: flyttad 2026-12-06.** Momentsidan står på den gamla adressen
  (`ak7/k1/d1-positionssystem/`); uppgiftssidan är `uppgift.html` bredvid. Fyra moment (Tiosystemet, Storlek och
  ordning, Räkna i positionssystemet, Tals egenskaper), uppgifterna ordagrant. Nästa delkapitel flyttas på Joachims
  order.
- [ ] **B6, mellanläge:** blad med en enda uppgiftstyp flyttas ordagrant, utan titel. De ska bli metodträningens
  banker när blandade blad enligt stegringen är skrivna. **d1: stängt 2026-12-07** ("byt till de nya bladen"): Moment
  1–4 med Blad 1–4 i A och B ur `doc/innehall/k1-d1-positionssystem.md`; `blad-k1-d1.js` laddas inte längre av sidorna
  och står kvar för verktygen (`ova-koppling.js`, `test-tacker-ova.js`).
  **d3: stängt 2026-12-07** (nattens order punkt 4): Moment 1 Negativa tal (Blad 1–5) och Moment 2 Multiplikation och
  division med negativa tal, märkt F i åk 7 (Blad 1–4), i A och B ur `doc/innehall/k1-d3-negativa-tal.md` (v2;
  `blad-k1-d3-moment.js`). Reglerna som metodrubriker i den sorterade starten, decimalgruppen på `neg-rakna:multdiv`.
  `blad-k1-d3.js` laddas inte längre av sidorna och står kvar.
  **d4: stängt 2026-12-08** (nattens order punkt 5): Moment 1 Bråkform och decimalform och Moment 2 Tiondelar och
  hundradelar med Blad 1–4 i A och B ur `doc/innehall/k1-d4-brak-decimal.md` (`blad-k1-d4-moment.js`). Grundbladet
  delat på Blad 1A (nivå 1) och 2A (nivå 2). `blad-k1d4.js` laddas inte längre av sidorna och står kvar.
  **d5: stängt 2026-12-08** (order k1 d5): Moment 1 Multiplikation med 10, 100 och 1000 och Moment 2 Division med
  10, 100 och 1000 med Blad 1–4 i A och B och Test 1 per moment ur `doc/innehall/k1-d5-tiopotenser.md`
  (`blad-k1-d5-moment.js`). Divisionsgrundbladets grupp 4 på Blad 4A. `blad-k1-d5.js` laddas inte längre av sidorna;
  kopiorna av d6:s blad och de oanvända generatorerna är borttagna ur den, och den står kvar som de andra.
  **d7: stängt 2026-12-10** (order k1 d7): Stora tal, Små tal och Stora och små tal med Blad 1–4 i A och B och Test 1
  per moment ur `doc/innehall/k1-d7-division.md` (`blad-k1-d7-moment.js`). Förlängningsbladets nivåer är blad;
  `blad-k1-d7.js` laddas inte längre av sidorna, d5-kopian, generatorerna, introt och exemplet är borttagna.
  **d8: stängt 2026-12-10** (order 3, k1 d8): Avrundning och Överslagsräkning med Blad 1–4 i A och B och Test 1 per
  moment ur `doc/innehall/k1-d8-avrundning.md` (`blad-k1-d8-moment.js`). Den sista delen: B6 gäller inte längre något
  delkapitel i k1.
- [x] ~~**d8, fråga till Joachim (2026-12-10, före order 3): överslagsraden behöver två delar som inte finns.**
  Bladkärnans `overslag` ritar bara "uttryck ≈ ▢ = ▢". d8 har lästal med fråga ovanför raden och enhet efter svaret
  ("48,90 + 31,50 + 19,95 ≈ ▢ = ▢ kr", Överslag Blad 3 och 4, Test 1 uppgift 7) och blandade rader med egen
  instruktion ("Avrunda varje tal till tusental. 7 912 − 2 087 ≈ ▢ = ▢"). Förslag: `overslag` får `fraga` (på
  bokstavens rad, kedjan under) och `enhet` (efter svarsrutan), som formkedjan redan har dem. d8 byggs inte förrän svaret finns.~~
  **Besvarat och byggt 2026-12-10** (Joachim: "ja"): `overslag` har `fraga` och `enhet`; KONVENTIONER "ÖVERSLAGSRADEN".
- [x] **B3: d2 Addition och d8 Avrundning och Överslag flyttas sist**, först när deras blad är skrivna (inget fryses
  ur en generator). Den gamla sidan gäller för dem tills dess. **d2: stängt 2026-12-07** (nattens order punkt 3): de
  genererade bladen är ersatta av skrivna blad, Moment 1–4 (Addition och subtraktion, Multiplikation, Division,
  Prioriteringsregeln) med Blad 1–4 i A och B ur `doc/innehall/k1-d2-fyra-raknesatt.md` (`blad-k1-d2-moment.js`).
  **d8: stängt 2026-12-10** (order 3): de genererade bladen och provbyggartestet är ersatta av skrivna blad och Test 1.
- [ ] **B1, tillfälligt undantag:** varje löv utan bank öppnar dagens generatordrill. Löven får ingen
  färg av drillen, eftersom drillens försök inte bär något lov-fält; trädet står rött ("inga försök") tills banken
  finns. **d1: stängt 2026-12-07** — 18 löv har bank (`blad-k1-d1-metod.js`, källan `k1d1`; 11 löv med nya tal
  efter banken). Bygg faktorträd (`primtal:metod`) öppnar enligt v3 den befintliga drillen (metodträningens
  vägledande faktorträd i `ak7-k1-ram.html`, ko=primtal, formaga=metod) med filens åtta träd först (`&forst=`,
  `metod-faktortrad.js`; utan parametern som förut). Drillens försök bär inget lov-fält, så lövet får ingen färg av
  drillen. Momentsida-grindens `GENERATORDRILL` godtar länken. **d2 (2026-12-07, nattens order punkt 3):** Dela upp
  i faktorer (`mult-metoder:faktorer`) har bank (`blad-k1-d2-metod.js`, källan `k1d2`, 8 uppgifter och nya tal efter
  filens talregler); de andra 36 löven öppnar generatordrillen som förut (trädet byggs ur taxonomins `visning`).
  **d4: stängt 2026-12-08** (nattens order punkt 5): alla fyra löven (`bd-vaxla:rakna`, `bd-tillbrak:rakna`,
  `bd-hundra:rakna`, `bd-forlang:rakna`) har bank (`blad-k1-d4-metod.js`, källan `k1d4`, 8 uppgifter och nya tal
  efter filens talregler). **d5: stängt 2026-12-08** (order k1 d5): `mult-rakna:pow10` och `div-rakna:pow10` har
  bank (`blad-k1-d5-metod.js`, källan `k1d5`, 8 uppgifter var och nya tal efter filens talregler). **d6: stängt
  2026-12-09** (order k1 d6): `mult-rakna:stora`, `:sma` och `:storasma` har bank (`blad-k1-d6-metod.js`, källan
  `k1d6`, 8 uppgifter var och nya tal efter filens talregler); generatorerna i `blad-k1-d6.js` är borttagna.
  **d7: stängt 2026-12-10** (order k1 d7): `div-rakna:stora`, `:sma` och `:storasma` har bank (`blad-k1-d7-metod.js`,
  källan `k1d7`, 8 uppgifter var och nya tal efter filens talregler; provat 3000 dragningar per form, 0 fel).
  **d8: stängt 2026-12-10** (order 3): `avr-avrundning:begrepp` och `avr-overslag:rakna` har bank
  (`blad-k1-d8-metod.js`, källan `k1d8`, 8 uppgifter var och nya tal efter filens talregler; provat 3000 dragningar
  per form i alla 16 former, 0 fel; i drillen 20 varv per bank, facit allt rätt, ett försök per ruta på lövet).
  Överslagslövets `kommer` och stubbdrillen är borttagna. Lövet har ingen drill i ramen och bär `drillKommer` (Joachim
  2026-12-10, som k3): kortet i navet är dämpat, lövet räknas som byggt i kunskapsläget, banken nås från Metodträning.
- [x] **d4 flyttad till bladkärnan b (Joachim 2026-12-08, svar på morgonrapporten punkt 2).** Stängd här. Två nya
  former i formkedjan, byggda av de befintliga rutorna: blandad form (`{form:'blandad', svar:'1 3/4'}`, heltalsruta +
  bråk i enklaste form) och bråk med given nämnare (`{form:'taljare', namnare:100, svar:15}`); regeln står i
  KONVENTIONER ("Formkedjan: blandad form och bråk med given nämnare"). Alla 16 blad och de fyra löven i
  metodträningen ritas av `blad-karna-b.js`; `k1-d4-brak.css` är borttagen. Den äldre bråkkärnan och dess tillägg
  (`utanTitel`, `logg`, `onResultat`) står orörda och används bara av sidor som inte är flyttade. Bladets rubrik är
  momentets namn (kärnan b ritar alltid en rubrik).
- [x] **d4 v2: de strukna typerna tillbaka.** Stängd 2026-12-09 (order "k1 d4 version 2: godkänd", Joachim
  2026-12-09). Byggd ordagrant ur `doc/innehall/k1-d4-brak-decimal-v2.md` (v1 står kvar): tallinjen (M1 B1:4),
  teckenrutan och storleksordna (M1 B2:5–6), ja/nej (M1 B3:6a), flerval hitta felet (M1 B4:1, M2 B4:1), sant/falskt
  (M1 B4:2), välj två bråk (M1 B4:3), välj ur ruta (M2 B1:4). Uppgiftssidan laddar `tecken.css`. Klick-ordnan ritar
  ett tal utan nämnare som vanligt tal (Joachims ja 2026-12-08). **Facitraden i klick-ordnan** sätter "<" när ordningen
  är minst först och ">" när den är störst först (Joachims val 2026-12-09, förr alltid ">"); det rättar också k1 d5:s
  kvoter (Division Blad 4), där facit förut stod "30/100 > 30/10 > …". KONVENTIONER: "Klick-ordnan: ett tal utan
  nämnare och facitets tecken".
- [ ] **d4: de blandade uppgifterna står utan rubrik** (Moment 1 Blad 1 uppgift 3 och Blad 2 uppgift 4, bara "3." och
  "4."): ordern strök introts mening som rubrik. Moment 2 Blad 2 uppgift 4 behåller sin egen rubrik ("Skriv
  decimaltalet i bråkform och förläng bråket till hundradelar"), som inte är introts mening.
- [x] **d4: enhetsrutan jämför ordagrant.** Stängd 2026-12-08 (svar på morgonrapporten punkt 4): bladkärnan b godtar
  förkortning och hela ordet för samma enhet i alla sina enhetsrutor (KONVENTIONER "Enhetsrutan godtar förkortning
  och hela ordet för samma enhet"). Rök på d4: m, kg, h, dl, km i A och B.
- [ ] **Enhetsrutor utanför bladkärnan b jämför fortfarande ordagrant** (2026-12-08). Fyra egna kärnor i kapitel 2
  (`blad-k2-d2.js`, `-d3`, `-d5`, `-d6`: Byta form, Förlänga och förkorta, Addition och subtraktion, Multiplikation)
  och den äldre bråkkärnan `blad-karna.js` (åttans nio sidor i `ak8/k1/` och `ak7-k2-ram.html`) har var sin rad
  `value === data-enhet`. Ordern sa "i kärnan", och den äldre bråkkärnan rörs inte (punkt 2), så de är inte
  ändrade. Fråga till Joachim: ska regeln också gälla där (en rad per fil, samma tabell som kärnan b)?
- [x] **d6 i nytt format: byggd 2026-12-09 (order "k1 d6 Multiplikation i nytt format").** Underlag
  `doc/innehall/k1-d6-multiplikation.md` och `k1-d6-metodtraning.md` (kopior av de kontrollerade filerna, md5 lika).
  Tre moment, ett per löv: Stora tal, Små tal, Stora och små tal, Blad 1–4 i A och B (`blad-k1-d6-moment.js`), Test 1
  per moment, en film per moment (nycklarna `ak7-k1-d6-<moment>` i `forelasningar.js`). Avsnitt 4 punkt 1–8 byggda:
  mellanledet "7 · 1000 · 3 · 0,1" rättas på värde; Stora tals grupp 2 på Stora och små tal Blad 1; d5-raderna står i A;
  problemuppgifterna fördelade; bladet Decimaltal större än 1 är Små tal Blad 2 ordagrant (flyttat ur `blad-k1-d6.js`,
  JSON lika); den gamla adressen `?blad=decimal-a/-b` leder dit (med `?retur=`), och åttans länk (ak8/k3 d1 Blad 1)
  går direkt till `uppgift.html?moment=sma&blad=2A`; "Du vet att" på Blad 4; d5-kopian, generatorerna och "Knepet"
  borttagna ur `blad-k1-d6.js`. Luckmeningen "0,04 · 6:  4 · 6 = 24. Svaret har ▢ decimaler." har ett tabbtecken
  (talföljdens mellanrum, `karna-b-talfoljd.css` på uppgiftssidan). Facit omräknat ur uttrycken: 223 rader, 0 fel.
  Röktest: 24 blad och 3 test, tom Kontrollera markerar 0, facit allt rätt, fel 0; bankerna 8 uppgifter och nya tal,
  loggade på lövet. Grindar (`verktyg/grindlogg/d6-*-bfeaf4d.txt`, en i taget): gröna nämnare, flerruts, brytning,
  keypad, momentsida, kontroll, loggning, notation, mellanled, uppgift, minus, figur; smalruta röd, se nästa punkt.
- [x] **d6: lästalets svarsruta klipper 48 000 000 — rättat (Joachim 2026-12-10: "ja", K-E).** Lästalets svarsruta
  (`problem`) växer nu med innehållet i `blad-karna-b.js`: klassen `ovn-lastalsvar` står i VAXER, golvet är rutans eget
  mått (90 px). Gäller alla lästal i kärna b. `problemTid` (timmar och minuter, två siffror i 70 px) är som förut.
  Smalruta-svepet (`lastal-smalruta-<del>-fdb3d54.txt`): d6 alla blad grönt, lästalsrutan "växer" (44 provade);
  ett blad per delkapitel med lästal, d2 addsub 3, d3 negativa 4, d4 brakdec 3 (omkörd, `-d4-om-`), d5 mult 3,
  d7 och d10, gröna, rutan "ryms". 48 000 000 i Stora och små tal 3A: 90 → 109 px, inget klipp.
- [x] **d7 i nytt format: byggd 2026-12-10 (order "k1 d7 Division i nytt format").** Underlag
  `doc/innehall/k1-d7-division.md` och `k1-d7-metodtraning.md` (kopior av de kontrollerade filerna, md5 lika). Tre
  moment, ett per löv: Stora tal, Små tal, Stora och små tal, Blad 1–4 i A och B och Test 1 per moment
  (`blad-k1-d7-moment.js`). Filmerna: "Division med stora tal" på Stora tal, "Division med små tal" på Små tal, båda på
  Stora och små tal (`ak7-k1-d7-<moment>` i `forelasningar.js`). Avsnitt 4 punkt 1–12: förlängningsbladets nivåer är
  blad, låset och nyckeln `k1d7_naddNiva3_smaforl` borta; grupperna flyttade enligt punkt 6; d5-raderna i A; de två
  multiplikationslästalen strukna; "Vilket tal saknas?" i stället för "Hur mycket är x?" (också i Små tal, Test 1
  uppgift 4, som metodfilen skrev med den gamla frågan); 3,9 i stället för 3,90. **Punkt 4 i kärnan:** förlängningsraden
  rättas på värde, varje faktor som ger nämnaren ett heltal godtas, ledet efter ska vara bråket förlängt med den faktorn
  (`forlRad`, `blad-karna-b.js`; KONVENTIONER "Mellanled rättas på värde"). Prövat: 55,2/0,3 med 10, 30, 100 och
  100 · 55,2 rätt; olika faktorer, faktorn 5 och fel led efter fel; d5:s förlängning (Division 2A/2B) rättas som förut.
  `flerruts-grind.js` provar ett fel värde som inte längre kan vara en giltig faktor. Facit omräknat ur uttrycken: 233
  rader, 0 fel. Röktest efter rutändringen: 24 blad och 3 test, facit allt rätt, fel svar 0 rätt, tom Kontrollera
  markerar 0. Grindar (`verktyg/grindlogg/d7-*-620c72d.txt`, en i taget): gröna smalruta, brytning, keypad, notation,
  momentsida, loggning, mellanled (d7 och d5), uppgift, minus, figur; röda bara de kända (kontroll 20, flerruts 124,
  nämnare 6, koppling 1, sidlist 13).
- [x] **d7:s flerval visade kvoterna klippta, lagat 2026-12-10 (hittat under order 3).** Bladkärnans `brakUt` läste
  bara siffror utan mellanrum och komma som bråkets delar, så "1,8 / 0,06" blev "1," följt av bråket 8/0 och ",06", och
  "36 000 / 90" blev "36 " följt av 000/90. Det gällde valrutorna med `matte` (frågan och alternativen) i d7 Stora tal
  1A, 1B, 4B, Små tal 1A, 1B, 4A, 4B och Stora och små tal 1A, 1B, 2A, 2B, 4A, 4B — ungefär 40 texter, som byggdes
  i order 2 och inte syntes i röken. Nu läser `brakUt` ett helt tal (tusentalsgrupper och decimaler), som den delade
  punkten `AK8_UI.mattextUt` redan gjorde (K-H). Bara texter som förut klipptes ritas annorlunda. Grindar
  (`verktyg/grindlogg/brakut-*-c7b9ca4.txt`): notation i hela boken röd bara på nians fyra kända, minus i hela boken
  grön, brytning d7 grön.
- [x] **d8 i nytt format: byggd 2026-12-10 (order 3, "k1 d8 Avrundning och överslagsräkning i nytt format").**
  Underlag `doc/innehall/k1-d8-avrundning.md` och `k1-d8-metodtraning.md` (kopior av de kontrollerade filerna, md5
  lika). Avsnitt 4 punkt 1–8. Två moment, ett per löv: Avrundning (`avr-avrundning:begrepp`) och Överslagsräkning
  (`avr-overslag:rakna`), Blad 1–4 i A och B och Test 1 per moment (`blad-k1-d8-moment.js`). Miniräknarbladet är
  Avrundning Blad 2 ordagrant, med sitt intro; den gamla adressen (`index.html?blad=miniraknare-a|b`) leder dit och
  behåller `retur`, och åttans länk (`ak8/k3/d1-grundlaggande`) pekar dit. Föreläsningar och Dagens träning står som
  "Kommer senare"; platshållaren om division är borta med `blad-k1-d8.js` (borttagen, ingen sida eller verktyg laddade
  den). **Överslagsraden i kärnan** (svar Joachim "ja"): `fraga` på bokstavens rad och raden under, `enhet` efter
  svaret; ledet rättas mot facits led, där båda ordningarna står vid addition och multiplikation, och facitraden visar
  det första (`data-visa`). Raderna i d10 och k3 d7 har ett led och ritas som förut. Facit omräknat: 86 rader, 0 fel;
  309 textdelar jämförda med filen. Röktest: 16 blad och 2 test, facit allt rätt, fel svar 0 rätt, tom Kontrollera
  markerar 0; överslag med bara svaret: svaret rätt, ledet omarkerat; andra ordningen rätt; fel led rött med "rätt
  svar". Grindar (`verktyg/grindlogg/d8-*-b783496.txt`, en i taget): gröna smalruta, brytning, keypad, notation,
  momentsida, loggning (d8 mäts nu), mellanled (d8, d10, k3 d7), uppgift, minus, figur, synlig (båda löven); röda
  bara de kända (kontroll 20, flerruts 124, nämnare 5 i stället för 6, koppling 1, sidlist 13) — se punkterna nedan.
  Kopplings-låset: `avr-overslag` står i `ova-koppling.js` (tränas av d8:s blad), och DEEPLINK hoppar över dämpade kort
  (`kommer`/`drillKommer`), som synlig-grinden redan gör; prövat att ett odämpat löv utan drill fortfarande fäller.
- [x] **d8: elevernas resultat** (Joachim 2026-12-10, nattorder del 2 punkt 6: de gamla nycklarna får stå kvar orörda). Den gamla sidan hade nivåraden med prefixet `k1d8` (NavRamDelkapitel); de nya bladen
  använder NivaRad med samma prefix och momentets id (`k1d8_naddNiva<n>_avrundning|overslag`). Blad 1 och 2 är alltid
  öppna. De gamla nycklarna står kvar orörda.
- [x] ~~**Ny elevtext i d8 (2026-12-10), väntar tills beslutet om elevtextlåset är taget:** momentens namn, bladens och
  testens rubriker, intron och lästal ur filen och bankernas rubriker. Elevtext-låset: 2 760 nya och 268 borttagna
  (`verktyg/grindlogg/d8-elevtext-b783496.txt`); de 14 borttagna är d8:s gamla texter.~~ **Rättat 2026-12-11 (order Elevtextlåset):** alla nuvarande texter godkända som utgångsläge (`elevtext-grind.js --uppdatera`). Texter som står ordagrant i en innehållsfil räknas som godkända; Codes egna texter sedan 2026-12-06 står i granskningslistan (ÖPPEN PUNKT: granskningslistan).
- [x] ~~**d8: tre saker att se på (2026-12-10, inget ändrat).** (1) Summor med tre termer och "19 · 52 / 11" godtar bara
  facits ordning; ordern nämner addition och multiplikation med två tal. (2) Bankens tusendelar drar tal med fyra
  decimaler (0,0952), talregeln säger två till tre. (3) Formkedjans besked "Nästan – avrunda först i sista steget" kan
  visas också vid avrundning av hela tal.~~ **Byggt 2026-12-10 (nattorder del 2 punkt 1–3):** varje ordning där termer och
  faktorer kan byta plats godtas (kärnans `jamforMellan`); bankens åttonde form drar tal med tre decimaler (beslut N7);
  "Nästan" bara när talet har decimaler (beslut N8).
- [x] ~~**Mellanledsradens facit (`mellan`) visar hela listan** "a|b" i d2 (Addition och subtraktion) och d10. Förslag:
  visa det första ledet, som överslagsraden nu gör (`data-visa`). Inte ändrat; syns på sidor utanför ordern.~~ **Byggt
  2026-12-10 (nattorder del 2 punkt 4):** facit visar det första ledet (d2 Addition och subtraktion 1A: "rätt svar:
  500 + 110 + 13").
- [x] ~~**Nämnar-grinden fyller `data-svar` också i rutor med `decimaler`** (2026-12-10). En sådan ruta kräver nollorna
  ("3,0"), så d8 Avrundning 1A blir 14 av 16 med facit; samma orsak som de gamla 53/60 på miniräknarbladet. Röken fyller
  `data-visa` och får allt rätt. Grinden är inte ändrad.~~ **Rättat 2026-12-10 (nattorder del 2 punkt 5):** grinden
  fyller `data-visa` i en ruta med `decimaler`; d8 Avrundning 1A 16 av 16.
- [ ] **Flerruts-grinden öppnar bara uppgiftssidans första vy** (2026-12-10). Miniräknarbladets 24 flerrutsrader mättes
  förut på d8:s momentsida; nu ligger de på Avrundning Blad 2 och mäts inte där (röken: 60 av 60 med facit, fel 0).
- [ ] **d7: elevernas resultat.** Den gamla sidan hade nivåraden med prefixet `k1d7` och låset `k1d7_naddNiva3_smaforl`
  (borta, ordern); de nya bladen använder NivaRad med prefixet `k1d7` och momentets id
  (`k1d7_naddNiva<n>_stora|sma|storasma`). Blad 1 och 2 är alltid öppna. De gamla nycklarna står kvar orörda.
- [x] ~~**Ny elevtext i d7 (2026-12-10), väntar tills beslutet om elevtextlåset är taget:** momentens namn, bladens och
  testens rubriker och lästal ur filen, filmernas titlar och bankernas rubriker. Elevtext-låset: 2 739 nya och 254
  borttagna (`verktyg/grindlogg/d7-elevtext-620c72d.txt`).~~ **Rättat 2026-12-11 (order Elevtextlåset):** alla nuvarande texter godkända som utgångsläge (`elevtext-grind.js --uppdatera`). Texter som står ordagrant i en innehållsfil räknas som godkända; Codes egna texter sedan 2026-12-06 står i granskningslistan (ÖPPEN PUNKT: granskningslistan).
- [ ] **Förlängningens besked efter punkt 4 (2026-12-10), förslag på ny elevtext:** beskedet `faktor` säger "Multiplicera
  täljaren och nämnaren med samma tal — det minsta av 10, 100 och 1000 som gör nämnaren till ett heltal.", men nu godtas
  varje faktor som gör nämnaren till ett heltal. Förslag: "Multiplicera täljaren och nämnaren med samma tal, så att
  nämnaren blir ett heltal." Beskedet `storre` ("Förläng med det minsta talet …") används inte längre. Inget är ändrat.
- [ ] **d6: elevernas resultat.** Den gamla sidan hade nivåraden med prefixet `k1d6`; de nya bladen använder NivaRad
  med samma prefix och momentets id (`k1d6_naddNiva<n>_stora|sma|storasma`). Blad 1 och 2 är alltid öppna. Det
  gamla bladet Decimaltal större än 1 loggade redan på `mult-rakna:sma`, som Små tal Blad 2 gör.
- [x] ~~**Ny elevtext i d6 (2026-12-09), väntar tills beslutet om elevtextlåset är taget (Joachim 2026-12-10):** momentens namn (Stora tal, Små tal,
  Stora och små tal), bladens och testens rubriker och lästal ur filen, filmernas titlar (den gamla sidans) och
  bankernas rubriker (bladens rubrik för samma form). De fyra äldre titlarna i punkten "14 äldre elevtexter" står inte
  längre på `ak7/k1/d6-multiplikation/index.html` (sidan är momentsidan); tre av dem är nu momentens namn.~~ **Rättat 2026-12-11 (order Elevtextlåset):** alla nuvarande texter godkända som utgångsläge (`elevtext-grind.js --uppdatera`). Texter som står ordagrant i en innehållsfil räknas som godkända; Codes egna texter sedan 2026-12-06 står i granskningslistan (ÖPPEN PUNKT: granskningslistan).
- [ ] **d5: Division har ingen föreläsning.** Momentsidan visar "Föreläsningar — Kommer senare" för Division med 10,
  100 och 1000 (ordern); Multiplikation visar filmen. Filmen läggs in i `js/data/forelasningar.js` när den finns.
- [ ] **d5: den långa enheten "kartonger"** (Division Blad 3A uppgift 6) fick inte plats i enhetsrutan (90 px, sju
  bokstäver). Bladkärnan b ger nu en enhetsruta med längre enhet än sju bokstäver en bredd efter enheten; alla andra
  rutor är som förut, och ingen annan sida i kärnan b har en så lång enhet (2026-12-08). Inget att göra om Joachim
  inte vill ha det på annat sätt.
- [ ] **d4: teorikortet** (tallinjen med bråk och decimaltal på den gamla sidan) visas inte längre. Momentsidan länkar
  procentens stöddokument "Byta form" som första rad under Uppgifter i båda momenten (ordern: inget nytt
  stöddokument); Tillbaka leder till d4.
- [ ] **d4: elevernas resultat.** Den gamla sidan loggade inga försök och hade bara nycklarna `k1d4_besokt_*`,
  `k1d4_klar_*`, `k1d4_niva_*` och `k1d4_naddNiva2_*` (nivå 2 på Bråk ↔ decimal och Tiondelar & hundradelar). De nya
  bladen använder NivaRad med prefixet `k1d4` (`k1d4_naddNiva<n>_brakdec|hundra`); Blad 1 och 2 är alltid öppna, så
  ingen nivå går förlorad. De gamla nycklarna står kvar orörda.
- [x] ~~**Ny elevtext i d4 (2026-12-08), väntar på godkännande i elevtextlistan:** bladens rubriker och lästal ur
  filen, metodträningens namn (Bråk → decimal, Decimal → bråk, Tiondelar och hundradelar, Förläng till hundradelar)
  och bankernas rubriker (bladens rubrik för samma typ, eftersom filen bara har uppgiften). Efter flytten till bladkärnan b
  (2026-12-08) är bladets rubrik momentets namn (Bråkform och decimalform, Tiondelar och hundradelar).~~ **Rättat 2026-12-11 (order Elevtextlåset):** alla nuvarande texter godkända som utgångsläge (`elevtext-grind.js --uppdatera`). Texter som står ordagrant i en innehållsfil räknas som godkända; Codes egna texter sedan 2026-12-06 står i granskningslistan (ÖPPEN PUNKT: granskningslistan).
- [x] **d2, d3 och d4: de tunga grindarna**, körda 2026-12-08 efter kedjan, en i taget (`--sida`; loggarna
  `verktyg/grindlogg/d2-*-048db93.txt`, `d3-*-048db93.txt`, `d4-*-048db93.txt`). Gröna: flerruts, brytning, keypad,
  momentsida på alla tre; nämnare på d2 och d4; smalruta på d3; loggning på d2 (32 sidor, 606 försök) och d3 (18 sidor,
  286 försök). Kontroll-svepet är grönt men mäter 0 blad (det når inte uppgiftssidorna, se sidlist-grinden). Smalruta
  på d2: 1 (`ovn-in` "FAST 1": texten bredare än rutans inre bredd men under 1 px från klippning), samma antal och
  slag som i punkten "Smalruta-svepet, d2" nedan (0,1 px). Min mätning av Prioriteringsregeln 2A, Addition och
  subtraktion 1A och Division 4A (textbredd mot inre bredd) hittar ingen ruta i glappet, så rutan är inte utpekad.
  Röda i övrigt: de tre punkterna nedan.
- [x] **Nämnar-grinden räknar inte bladkärnans teckenruta.** Stängd 2026-12-08 (svar punkt 5): grinden räknar varje
  synlig teckenruta som en svarsenhet och fyller den med rätt tecken. d3 Blad 1A: 30/30, synliga 30 (varav 3
  teckenrutor). Hela grinden: 246 blad, röd 9, alla kända (`verktyg/grindlogg/namnare-be0e819.txt`).
- [x] **Loggningsgrindens prob kan inte fylla den äldre bråkkärnans bråksvar** (d4, 48 brott: `bd-tillbrak` och
  `bd-vaxla` får "fel" i stället för "rätt"). Bråkkärnans rutor har facit på raden (`data-hel`, `data-t`, `data-n`),
  inte i rutan, så proben skriver "undefined". Röken i punkt 5 fyllde ur raden: alla rätt, loggade rutor = nya försök.
  Grindens lucka; proben behöver lära sig bråkkärnans rader.
  **Efter flytten (2026-12-08):** d4 står på bladkärnan b, och loggningsproben fyller dess bråk: d4 16 sidor, 172 försök,
  0 brott. **Stängd 2026-12-08 (svar punkt 5):** alla uppgiftssidor i nytt format och kapitel 4:s drillar, 329 sidor,
  7 467 försök, 0 brott (`verktyg/grindlogg/loggning-be0e819.txt`).
- [x] **Smalruta-svepet på d4: 112** (`brak-cell` .brak-t/.brak-n 34 px, .brak-hel 32 px, provat med "1234"). Ärvt:
  samma rutor klippte på den gamla d4-sidan i kedjans mätning (c1ed1f4). d4:s facit har högst tre siffror i nämnaren
  (600), två i täljaren och en i heltalsdelen. **Stängd 2026-12-08 (svar punkt 5): omätt efter flytten till bladkärnan b:
  0.** Fem ruttyper på 9 sidor, alla 90 px (lucka 80 px) och ryms (`verktyg/grindlogg/d4-smalruta-be0e819.txt`).
- [ ] **`mult-begrepp:metod` "Faktorträd"** har inget delkapitel och gör samma sak som `primtal:metod`; ingen bank.
  Innehållschattens förslag (2026-12-07): dölj lövet. Lövet står inte i d1:s träd. Fråga till Joachim: dölja det i
  kartan och kunskapsläget?
- [ ] **Metodträningens rubriker där innehållet bara har talet** (d1, 2026-12-07): platsvärde "Vilket platsvärde har
  åttan i talet?", hoppen "Gör tre 10-hopp framåt" (och 100-hopp bakåt, 0,1-hopp framåt, 0,25-hopp bakåt), "Vilket
  tal ligger mitt emellan 3,6 och 3,7?", "Skriv hela primtalsfaktoriseringen" (lövets namn), och bladens rubriker för
  samma typ ("Vilket tal ska stå i rutan?", "Skriv i utvecklad form", "Sätt in <, > eller =" …). Räkneuppgifterna "2,08
  − 0,1 = ▢" har ingen rubrik. Väntar på Joachims godkännande i elevtextlistan.
- [ ] **"Vilka är talen? ▢ och ▢"** (Räkna i positionssystemet Blad 4A/4B uppgift 4) godtar bara 0,4 och 0,6 (0,8 och
  1,2) i den ordningen. Bladkärnans `tvatal` (valfri ordning) rättar varje ruta för sig och godtar "0,4 och 0,4", så
  den är inte bytt. Fråga till Joachim: valfri ordning med en rättning av paret?
- [ ] **d2: metodträningsfilen har banker för alla 37 löv** (`doc/innehall/k1-d2-metodtraning.md`), men ordern gav
  d2 bara bankerna för Dela upp i faktorer. De andra 36 är inte byggda. Väntar på order.
- [ ] **Ramens kort "Dela upp i faktorer"** (`ak7-k1-ram.html`, ko=mult-metoder, formaga=faktorer) öppnar
  kompensationsdrillen som förut. Drillen loggar nu till det nya lövet `mult-metoder:kompensation`, så kortet ger
  inte längre evidens på faktorer. Ramen har ingen drill för 25 · 16 = 25 · 4 · 4. Förslag: kortet öppnar lövets bank
  (drill.html?bank=k1d2:mult-metoder-faktorer) eller döljs. Ändringen syns i kartan och kunskapsläget (sidor utanför
  ordern), så den är inte gjord.
- [x] ~~**Ny och ändrad elevtext i d2 (2026-12-07), väntar på godkännande i elevtextlistan:** lövet
  `mult-metoder:kompensation` "Kompensationsmetoden" med begreppet "Räkna med ett runt tal och kompensera: 19·6 = 20·6
  − 1·6."; `mult-metoder:faktorer` fick begreppet "Dela upp en faktor i faktorer: 25·16 = 25·4·4 = 100·4." (förut
  "Dela upp en faktor: 19·8 = 20·8 − 1·8.", som beskrev kompensationen). Bankens rubrik "Beräkna genom att dela upp i
  faktorer" är bladens rubrik för samma typ (filen har bara uppgiften).~~ **Rättat 2026-12-11 (order Elevtextlåset):** alla nuvarande texter godkända som utgångsläge (`elevtext-grind.js --uppdatera`). Texter som står ordagrant i en innehållsfil räknas som godkända; Codes egna texter sedan 2026-12-06 står i granskningslistan (ÖPPEN PUNKT: granskningslistan).
- [x] ~~**Smalruta-svepet, d2 (2026-12-07): 1 rött på 0,1 px.** Avskriftsrutan "(4 + 6) · 3" (Prioriteringsregeln Blad 2,
  1536 × 864): tom ruta 96 px (inre 80 px), texten 80,1 px. Svepet avrundar texten uppåt till 81 px; rutan växer bara
  när texten går förbi kanten (scrollWidth), så den växer inte. Ingen synlig klippning. Grinden och kärnan är inte
  ändrade. Mellanleden i flerled och mellan växer (`BLAD_VAXER`).~~ **Löst 2026-12-10 (order Breda rutor):** växten
  mäter texten i rutans typsnitt (`AK8_UI.grow`, `textKrav`), så rutan växer också på bråkdelar av en pixel.
- [ ] **`js/motor/blad/blad-k1-d2.js` laddas inte längre av d2:s sidor** (som `blad-k1-d1.js`); filen står kvar.
  Den gamla sidans inbäddade lästal (Problemlösning, 24 lästal) och Öva-flikarna visas inte. d2:s 9 filmer står nu i
  `js/data/forelasningar.js` (`ak7-k1-d2`), ordagrant.
- [ ] **d3 metodträning (2026-12-07, nattens order punkt 4):** Begrepp och förståelse (`neg-begrepp:begrepp`) har den
  nya banken (8 uppgifter, nya tal efter filens fem former; källan `k1d3`). Räknelöven länkar k3 d3:s N1–N4
  (`neg-rakna:addsub`) och N5 (`neg-rakna:multdiv`, grenen märkt F), källan `k3d3` (B4). Drillens "till delkapitlet"
  i k3d3-källan pekar på k3 d3 Förenkla uttryck; Tillbaka (retur) leder till k1 d3. Bankens rubriker är bladens
  rubriker för samma typ (filen har bara uppgiften) — väntar på godkännande i elevtextlistan.
- [ ] **d3, omskrivningsrutan vid dubbelt minus** ("8 − (−6) = ▢", Moment 1 Blad 3 och 5): bladkärnan lägger en
  omskrivningsruta före svaret (FAS2, rättas på värde), som på den gamla d3-sidan. Källan har en ruta. Inte ändrat.
- [ ] **Lästal utan enhet** (d3 Moment 1 Blad 4 uppgift 4, hissen: facit −2): bladkärnans lästalsrad ritar ingen
  enhetsruta när radens enhet är tom (tillägg i `blad-karna-b.js`, 2026-12-07; ingen annan rad har tom enhet).
- [ ] **d3 "Sätt in < eller >"** (Blad 1 uppgift 6 och metodträningen) har två val, < och >; "Sätt in <, > eller ="
  (Blad 5) har tre. Enligt rubrikerna i filen.
- [ ] **B2: Test står som "Kommer senare"** tills "<momentet>, Test 1" är författat. Repetitionsprovet Taluppfattning
  täcker kapitlet under tiden.
- [x] **B5: lövtaggningen för d1 godkänd (Joachim 2026-12-06)** med en ändring: Tals egenskaper grupp 5 →
  primtal:kommunikation; Räkna i positionssystemet grupp 4 och 7 behåller rakneträning:rakna. Listan gäller hela d1,
  också Storlek och ordning Blad 1 (som saknade kryssrutan). Byggt samma dag: `LOGG` i `blad-k1-d1-moment.js`.
- [x] **d1:s loggning mäts inte av loggningsgrinden** (som k3:s nya format, se "Bladens loggning i k3:s nya format").
  Mätt i röken 2026-12-06. **Åtgärdat 2026-12-07 (nattens order 1c):** loggningsgrindens ben för uppgiftssidorna
  (`verktyg/loggning-k4.js`) mäter alla uppgiftssidor i nytt format i sin store (k1, k3, k4), med d1:s rutor
  (faktorpar, intervall, faktorträd) och radens egen nod. d1: 32 blad, 642 försök, grönt; sabotagen tyst, dubbel och
  nod fäller.
- [x] **d1, introtexten på Storlek och ordning Blad 1:** meningen "Klara minst 80 % för att låsa upp Stencil B." struken
  (Joachim 2026-12-06, ändrat samma dag).
- [x] **Talföljdsrutan växer förbi klippning (Joachim 2026-12-06: regeln från 2026-12-05 gäller den också, i k1 och i
  Mönster).** `.ovn-in.ovn-foljd-in` står i bladkärnans `BLAD_VAXER`; 60 px är golv. Smalruta-svepets mätning före och
  efter, d1:s åtta uppgiftsadresser och Mönsters trettio: 72 → 4 (talföljdsrutan 68 → 0; kvar är "1999,999" i den
  fasta ovn-in-rutan på Storlek och ordning Blad 2, samma som på den gamla sidan). Hela boken: 1810 → 1810 (bokens
  talföljdsrutor rymdes redan). Mönster steg 1–5, Blad 1–3 A och B, rökt vid 1366 × 768 och 1366 × 633.
- [x] **"1999,999" klipps i den fasta svarsrutan** på d1 Storlek och ordning Blad 2 — åtgärdat 2026-12-07: ett långt
  svar får den långa rutan (`rad.bred` → klassen `ovn-langsvar`, 160 px). Smalruta-svepets kopia på d1:s 32 blad,
  båda storlekarna: grönt. Nattens order 1d (2026-12-07): bredden följer facit (`--facit-ch`, facits antal tecken),
  ingen fast bredd och ingen regel för andra rutor; "1999,999" får 113 px och ryms (smalruta-svepet, d1, grönt).
- [x] ~~**AK8_UI tar bort `bred` från en ruta vars facit mäts smalare än golvet + 10 px** (`ak8-blad-ui.js`, vid
  bindningen). En fast ruta (data-svar) växer inte, så ett facit på 75–84 px klipps i 74 px. Mätningen görs när
  webbtypsnittet kanske inte är laddat: på d1 Storlek och ordning Blad 2 behöll B sin breda ruta och A tappade den.
  Gäller alla sidor med bladkärnan; inte ändrat (sidor utanför ordern). d1:s långa svar använder `ovn-langsvar`.~~
  **Löst 2026-12-10 (order Breda rutor):** varje svarsruta växer nu, så en ruta som tappat `bred` växer med facit i
  stället för att klippa. Själva borttagningen är kvar och ofarlig.
- [x] **Smalruta-svepet mäter inte uppgiftssidorna i nytt format.** Det öppnar `verktyg/sidor.js` `blad()`,
  delkapitlens index.html; sedan flytten är d1:s index.html en momentsida utan rutor (samma som k3:s och k4:s
  uppgiftssidor). Mätningen ovan gjordes med en kopia av svepet med d1:s och Mönsters uppgiftsadresser.
  Brytningsgrinden mäter uppgiftssidorna (mätt 2026-12-07). **Åtgärdat 2026-12-07 (nattens order 1c):** svepet mäter
  upptäckarens uppgiftssidor och drillar i nytt format (spärren upplåst), d1 med.
- [x] **Momentsidorna fälls av tre grindar och navram-beteende** (mätt 2026-12-07; d1 är den nya sidan, de andra var
  röda redan på 8785632). V14 "sida i listan gav NOLL mätpunkter" i kontroll-svep, flerruts- och nämnare-grinden för
  momentsidornas index.html (k1 d1, k3 d1/d2/d3/d5 i nytt format, k4 …), och navram-beteende "INGEN UPPGIFTER-RUBRIK
  att prova" för k1 d1 och k3 d1/d2/d3/d5 i nytt format. Brytningsgrinden har redan undantaget "inga uppgifter på
  momentsidan"; de andra saknar det. **Åtgärdat 2026-12-07 (nattens order 1a):** samma undantag som keypad-grinden
  (`verktyg/matpunkt.js` SKAL, `kalla` = skalet); navram-beteende hoppar över momentsidan med skälet utskrivet.
- [ ] **Tonad-svepet är rött på `ak7.html` (6) och `ak8/index.html` (5): animationsavläsning.** Kört ensamt 2026-12-07
  (nattens order 1e): kvar. Korten läses mitt i den förskjutna intoningen (opacitet 0,74 → 0,59 → 0,39 → 0,17 kort för
  kort, `.nav-card.is-soon` 0 och 0,02 i stället för 0,6 med `fill: both`). Svepet läser opaciteten innan animationen
  är slut på kapitelkorten; ingen ändring gjord.
- [ ] **`js/motor/blad/blad-k1-d1.js` laddas av ingen bladsida** (sidlist-grinden, "död kod", 2026-12-07 efter de nya
  bladen). Filen läses bara av verktygen (`ova-koppling.js`, `test-tacker-ova.js`). Förslag: ta bort filen och byt
  verktygens etiketter till `blad-k1-d1-moment.js`. Väntar på order.
  **Svar (Joachim 2026-12-24):** filen tas inte bort nu; `ARKIV_MOTOR` i `verktyg/sidor.js` räcker (sidlist-grinden
  prövar att ingen räknad sida laddar den och att momentfilen som ersatt den laddas).
- [ ] **Delkapitel-grindens kända skulder: 13 på d232f87 (11 på f7639eb).** Samma 4 fel och 16 varningar; skillnaden är
  drillarnas slumpade upprepningskontroll (`div-rakna/sma`, `mult-rakna/storasma`), som tidigare (9, 10, 11).
  `verktyg/grindlogg/delkapitel-d232f87.txt`.
- [ ] **Beställningar till en innehållschatt, per delkapitel**, står i förslaget under "Det som saknas". Ingen är
  skickad.

## Sidorna

- [x] **Talföljder med kommatecken på andra sidor — BESLUT (Joachim 2026-11-30): byggs om när sidan uppdateras, inte
  nu (samma princip som valrutorna).** Regeln "Talföljder: utan kommatecken, med ett fast mellanrum" (KONVENTIONER §3)
  gäller Mönster i dag. Talföljdsraden med kommatecken står kvar med tal i `blad-k1-d1.js` och `blad-k1-d3.js` (med
  ", …"), och med uttryck i k3 d1 i nytt format (`blad-k3-d1-tolka.js`, `-typer.js`, `-test.js`, `-metod.js`:
  "x, x + 1, x + 2"); de följer regeln när sidan uppdateras. Stängd som beslut.
- [ ] **Bladens loggning i k3:s nya format mäts inte av loggningsgrinden.** `loggnings-grind.js` mäter Plugg till prov
  k1 d10, balansmetodens kedja och kapitel 4; k3 d1, d3 och d2 i nytt format (k3-storen) mäts inte. Mönster Blad 1–3 är
  mätta i röken 2026-11-29 (varje ruta och val ger ett försök på alg-talfoljd:resonera, bråket ett).
- [ ] **MOMENT OCH BLAD (KONVENTIONER, Joachim 2026-11-28): lästal med rubriker som avslöjar typen.** Procent moment
  2, 3 och 4 är omsorterade (Delen version 2 2026-11-28, Andelen och Det hela version 3 2026-11-29), och moment 1 Blad
  5A/5B har inga typrubriker på lästalen sedan 2026-11-29. Övriga blad i nytt
  format, mätta 2026-11-28 (bladens rubrik och uppgifternas rubriker, uppgiftssidan vid 1366 × 768):
  - k3 d1 Tolka och teckna uttryck: Blad 1A/1B "Per styck och per gång" och Blad 2A/2B "Mer, mindre och delar" (bladets
    rubrik; uppgifterna är lästal). Blad 3 "Blandade uppgifter" namnger ingen typ.
  - k3 d3 Parenteser Blad 6 och Negativa termer och tillämpning Blad 3–4: bladets rubrik "Tillämpning" säger att det
    är lästal men inte vilken sort. Fråga till Joachim: räknas den?
- [ ] **MOMENT OCH BLAD: bladtitlar på momentsidan.** Bladen ska heta bara "Blad 1", "Blad 2" … Titlar står i dag på
  k3 d1 Tolka och teckna uttryck (Blad 1–3); k3 d5 Problemlösning är godkänt undantag (Joachim 2026-11-30, KONVENTIONER
  MOMENT OCH BLAD). Procent har inga sedan 2026-11-29
  (Delen sedan 2026-11-28). k3 d1
  Prioriteringsregeln och Räkna med uttryck och k3 d3 har inga titlar. Mätt 2026-11-28.
- [ ] **MOMENT OCH BLAD: blad med en enda uppgiftstyp.** Regeln "inget blad har en enda uppgiftstyp" gäller
  stegringens blad; k3 d5 Blad 1–5 (ett blad per sort) är godkänt undantag (Joachim 2026-11-30); procent moment 2, 3 och 4 är omsorterade (2026-11-28 och
  2026-11-29). Inte mätt blad för
  blad i k3 d1 och d3. 2026-11-28.
- [ ] **Spärren öppnade en gång Det hela 3B utan 80 % på Blad 2 (2026-11-29), gick inte att återskapa.** Undersök om
  sparat resultat från en tidigare körning kan släppa igenom spärren.

- [ ] **87 bokstäver ovanför rutor och 22 ovanför figurer.** 87 deluppgiftsbokstäver står ensamma ovanför en rad som
  börjar med en ruta, mest på sjuans k1-sidor; 22 står ovanför en figur i andra radtyper än K-C. Joachims beslut:
  kvar, fälls inte. (Uppgift-grindens EGEN RAD.)
- [ ] **d5-triangelns figurbrott.** Etiketten "a" ligger på "Omkrets 29 cm" i en triangel på den gamla d5-sidan
  (`ak7/k3/d5-problemlosning/index.html`). Sidan är olänkad och mäts inte av grindarna sedan 2026-11-26 (KONVENTIONER:
  olänkade gamla sidor). Mätt 2026-11-26: figurgrinden hittar inga figurer på d5-sidorna i nytt format.
- [x] **4 brott i k1 d1** — raderna finns inte längre (de nya bladen 2026-12-07: "45 = ▢ · ▢ · 5" med rutor i
  meningen). Brytningsgrinden, K-K RITAT STRECK I STÄLLET FÖR RUTA, på `ak7/k1/d1-positionssystem`,
  Tals egenskaper Blad A c och d ("45 = ___ · ___ · 5 (skriv båda)", "90 = 2 · ___ · ___ · 5 (skriv båda)") och Blad B
  c och d ("63 = ___ · ___ · 7", "150 = 2 · 3 · ___ · ___"): likheten pekar på strecken, men rutan står efter
  meningen. Mätt 2026-11-26. Sedan flytten 2026-12-06 står raderna ordagrant på `uppgift.html?moment=egen&blad=1A`
  och `1B`; brytningsgrinden mäter dem där (samma fyra brott, båda storlekarna, 2026-12-07).

## Procent åk 8 (2026-12-04)

- [x] **Åttans startsida** säger "Kapitel 1, 2 och 3 är öppna; resten byggs under läsåret." (BESLUT Joachim 2026-12-05,
  ändrat samma dag.)
- [x] **Moment 2 Blad 4 nr 3:** rutan står i likheten under rubriken, "20 % av 120 = ▢ % av 80", inte på egen rad
  (BESLUT Joachim 2026-12-05, ändrat samma dag).
- [x] **Åttans kunskapsläge** har överraden "Kapitel 3 · Procent" (BESLUT Joachim 2026-12-05, ändrat samma dag).
- [x] **Moment 2 version 2 (order Joachim 2026-12-08).** Stängd samma dag: `ak8/k3/d2-repetition` repeterar sjuans
  innehåll, Blad 1 Byta form, 2 Andelen, 3 Delen och 4 Det hela i A och B, och "Repetition från åk 7, Test 1" med 14
  uppgifter, ordagrant ur `doc/innehall/ak8-procent-moment2-v2.md` och `…-v2-test1.md` (v1:s filer ligger kvar). Inget
  typval; sjuans svarsrader oförändrade (formkedjorna, ≈-raden, andelens rad, stegraden, bråkraden, den spegelvända
  stegraden med Resten-raden tom under lästalen). Tredjedelens parentes "(avrunda decimaltalet till två decimaler)" står
  på bokstavens rad och kedjan under (Joachim 2026-12-08: "ovanför raden"). Förlänga till hundradelar: mellanledet på
  värde (avsnitt 4 punkt 1), hundradelsrutan som sjuans bråkruta 'brak'. Metodträningen: sjuans grenar B, A, D och H.
  Loggning på sjuans löv; ingen loggning till Välja metod. Planen (`procent-ak8-plan-v2.md`, Moment 2) beskriver v2.
  Rubriken "Moment 2 Blad 4 nr 3" ovan gällde v1.
- [ ] **Kunskapslägets mätare visar "0 av 0"** i både sjuans och åttans procentkarta (inte nytt 2026-12-04; mätt med
  sådd evidens 2026-12-04: kartan färgas, mätaren räknar inte).
- [x] **Moment 1 Grundläggande färdigheter** har sjuans gren Byta form (B1–B7) som Metodträning, länkad som i moment 2
  (BESLUT Joachim 2026-12-05, byggt samma dag; undantaget i momentsida-grindens UTAN_METOD är borttaget).
- [x] **Blad 1.1:s löv** `mult-rakna:sma` "Små tal" är rätt, ingen ny nod (BESLUT Joachim 2026-12-05).
- [x] **Blad 1.2 loggar ett försök per procentrad**, rätt bara om både decimalrutan och procentrutan är rätt (BESLUT
  Joachim 2026-12-05, byggt samma dag: `rad.loggRad` i bladkärnan).
- [ ] **Loggningen i k1 d6 och d8 mäts inte av loggningsgrinden** (**d8 mäts sedan 2026-12-10**, `d8-loggning-b783496.txt`) (`loggnings-grind.js` mäter k1 d10, balansmetoden och
  kapitel 4). Mätt i röken: blad 1.1 39 försök per blad (2026-12-04); blad 1.2 31 försök från rutorna per blad, ett per
  procentrad (24) och ett per avrundningsruta (7), plus flervalen (2026-12-05).
- [x] **Vänsterspalten på k1 d6 och d8** med rubrik och rad med samma namn ("Avrundning" / "Avrundning"): godkänt
  (Joachim 2026-12-05).
- [x] ~~**Stora tal på k1 d6: facit "48000000" klipps** (smalruta-svep, 84 px text i 74 px ruta). Rutan är en fast
  svarsruta (data-svar), som hålls i sitt mått med avsikt; samma på HEAD a82ed3c. Mätt 2026-12-05.~~ **Löst
  2026-12-10:** alla svarsrutor växer (order Breda rutor); smalruta-svepet grönt.
- [ ] **14 äldre elevtexter i k1 d6 och d8 väntar på Joachims läsning** (Joachim 2026-12-05). De godkändes 2026-12-04 av
  misstag, eftersom godkännandet görs per fil, och är tillbaka som ogodkända i elevtext-låset (1219 → 1233). {} står för
  tal och ord som sätts in.
  - `ak7/k1/d6-multiplikation/index.html`, bladens titlar (bladfliken och vänsterspalten):
    1. "Stora tal"
    2. "Små tal"
    3. "Stora och små tal"
    4. "Problemuppgifter"
  - **d8: texterna 5–14 finns inte längre** (d8 i nytt format 2026-12-10); de står kvar här tills d6-delen är läst.
  - `ak7/k1/d8-avrundning/index.html`, bladens titlar:
    5. "Avrundning"
    6. "Överslagsräkning"
    7. "Problemlösning" (bladet är grått, inte byggt)
  - d8, bladet Avrundning:
    8. intro: "Avrunda talet till den plats som står i uppgiften. Fyll i svaret och tryck på Kontrollera. Bladet är
       blandat – hela tal och decimaltal om vartannat."
    9. rubrik: "Avrunda talet"
    10. raden: "Avrunda {} till närmaste {}:" (t.ex. "Avrunda 105 till närmaste tiotal:")
  - d8, bladet Överslagsräkning:
    11. intro: "Gör ett överslag: avrunda först talen, räkna sedan i huvudet. Fyll i ditt överslag och tryck på Kontrollera."
    12. rubrik: "Gör ett överslag"
    13. raden: "Avrunda {} till närmaste {} och räkna: {} · {} ≈"
    14. raden: "Avrunda båda till närmaste {} och räkna: {} {} {} ≈"

## Procent: Andel, del och hela med miniräknare (order 2026-12-05)

- [x] **Delen och Det hela med miniräknare.** Stängd 2026-12-05 (kväll): byggda efter ordrarna med
  `ak8-procent-moment3-delen-kontrollerad.md` och `ak8-procent-moment3-hela-kontrollerad.md`. Planen är
  `procent-ak8-plan-v2-moment3-c.md`. Åttans moment 3 visar alla tre områdena.
- [x] **Åttans eget blandade blad i moment 3** med typvalet "Vad söks?". Stängd 2026-12-08 (nattens order punkt 6):
  ett blad i A och B ur `ak8-procent-moment3-blandat-kontrollerad.md`, på `ak8/k3/d3-miniraknare/uppgift.html`
  (`js/motor/blad/blad-ak8-k3-d3-blandat.js`), raden "Blad 1 Blandat" efter Andelen, Delen och Det hela. Planen är
  `procent-ak8-plan-v2-moment3-d-kontrollerad.md`.
- [x] ~~**Nya elevtexter på det blandade bladet väntar på godkännande:** de 24 uppgifterna, introt, etiketterna "Buss:",
  "Byter:", "Idrott:", "Simmar:" och typvalets texter (samma som moment 2). Radnamnet **"Blandat"** är godkänt
  (Joachim 2026-12-08, svar på morgonrapporten punkt 3).~~ **Rättat 2026-12-11 (order Elevtextlåset):** alla nuvarande texter godkända som utgångsläge (`elevtext-grind.js --uppdatera`). Texter som står ordagrant i en innehållsfil räknas som godkända; Codes egna texter sedan 2026-12-06 står i granskningslistan (ÖPPEN PUNKT: granskningslistan).
- [x] **Det blandade bladet har ingen spärr.** Stängd: BESLUT Joachim 2026-12-08 (punkt 3), ingen spärr. Det är ett enda blad och alltid öppet. Rätta rutor sparas inte som
  nivå (NivaRad skriver bara när det finns ett blad efter).
- [ ] **F-momentet har ingen metodträning** ("Kommer senare" på avsnittens sidor och på åttans moment 3).
- [x] **Raden loggar ett försök** (`loggRad`). BESLUT Joachim 2026-12-05: redan beslutat för blad 1.2, och det gäller
  här. Raden loggas rätt bara om alla rutor är rätt. Stängd. En Resten-rad som får stå tom och står tom räknas inte
  (Det hela).
- [ ] **Raden bryts när två besked står i den.** Joachim: ändra inget än. Mätt vid 1366×768: Andelens rad och blad 1.2
  bryts likadant (procentrutan på nästa rad). Bilderna ligger i Hämtade filer: `besked-fore.png` (så ser det ut nu) och
  `besked-forslag.png` (beskeden under raden, vart och ett under sin ruta; bara i bilden, inte i koden). Joachim väljer.
- [ ] **`brakUt` läser bara heltal.** "289 / 0,34" blir bråket 289/0 följt av ",34". I Delen och Det hela med
  miniräknare skrivs de bråken därför i datan (`delat()`, KONVENTIONER). Andra texter i boken har samma mönster, till
  exempel "8/0,1" i `blad-ak8-d1.js` och "8 / 0,5" i `blad-k1-d10.js`. Det är inte undersökt om de går genom
  `brakUt`. En rättelse av `brakUt` kan synas på fler sidor, så den kräver en egen order. **2026-12-10 (b783496):**
  `brakUt` läser nu ett helt tal på var sida, tusentalsgrupper och decimaler (K-H, punkten "d7:s flerval" ovan); notation
  i hela boken är grön utom nians kända. `delat()` i Delen och Det hela står kvar.

## Äldre kö (Joachim 2026-11-10/11: "Behåll i kön och gör inte nu")

Flyttad hit ur chattens minne 2026-11-26. Inte ommätt sedan dess.

- [ ] Nämnar-grindens Nytt blad-ben för åttans kvadratrot (PROBE8 mäter åttan i två pass men saknar benet).
- [ ] `GRUND_BL_N1`/`GRUND_BL_N2` saknas i d2:s talbank (`blad-k2-d2.js`, `BLAD_K2_D2` — namnen heter `GRUND_BLANDAD_N*`).
- [ ] `radBlandadBada` i `blad-k2-d2.js` är död kod.
- [ ] AUTOSPACE i ledrutorna i k2 d2 (friv-t), d3 (ml-t) och d6 (kors-cell) — yt-kontrakt rött sedan före v3. 2026-12-10:
  47 brott, de enda röda i yt-kontraktet (`verktyg/grindlogg/vaxer-ytkontrakt-32b3cd8.txt`).
- [ ] Luckan i kontroll-svep på k2 d3: grinden fyller bara svaret i en mellanledsrad, raden blir fel och facit räknas
  som "på tom ruta".
- [ ] De 21 ogranskade elevtexterna i `js/motor/blad/gen-ak8-alg1.js` — aldrig godkända i elevtext-låset; bara "alla
  tre" och "hon får … så många" är godkända där.
