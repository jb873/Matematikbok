<!--
KÄLLA: procentchatten 2026-12-14, Plugg till slutprov åk 8, del 3 Procent (plugg-slutprov-ak8-procent-analys-v2.md). Facit kontrollräknat av ramverkschatten 2026-12-14: 681 led i kedjorna med exakta bråk (= exakt, ≈ mot avrundningsregeln, … som avkortning), 64 ekvationsrader i bok 9 med sympy, talen i varje kedja mot uppgiftstexten, och lästalens uppställning i bok 3–9 för hand (A och B i bok 9). Fel: inga.
ÄNDRINGAR: inga (filnamnet utan -v2).
PLACERING: doc/innehall/plugg-slutprov-ak8-procent-analys.md
-->

# Plugg till slutprov åk 8 · Procent · analys och täckning

Det här är underlaget för de nio böckerna i Plugg till slutprov åk 8, del 3 Procent (Joachims order 2026-12-14). Formen och arbetsgången är desamma som i del 1 Taluppfattning och del 2 Algebra:

- repetitionsprovets bok och fria ruta
- en täckningstabell per bok
- stegringsregeln (grund, provnivå, högst en svårare uppgift per avsnitt)
- nya tal
- A och B med samma typer och ordning
- facit kontrollräknat med skript
- svarsform och märkning per deluppgift

Byta form och huvudräkningsmetoderna följer sjuans metoder exakt.

**Leveransen:** bok 1–5 i A och B (2026-12-14, förmiddag) och bok 6–9 i A och B efter Joachims beslut samma dag (avsnitt 4), med den här analysen (version 2).

## Underlaget

| Underlag | Vad | Använt till |
|---|---|---|
| Sjuans procentplugg (`k4-d3-procent-plugg-*`, analysen och fem dokument i A och B) | typerna i böckernas repetition och diagnoser (F, G, H) och förlagorna | bok 1–3 |
| Sjuans procent (`k4-d1-procent-moment1–4`, `-B`, test och metodträning B1–B7, A1–A7, D1–D7, H1–H7) | metoderna, talreglerna och kedjorna | bok 1–3 |
| Åttans moment 2 Repetition v2b (`ak8-procent-moment2-v2-v2b.md`) | de godkända talreglerna när sjuans tal är slut (Joachim 2026-12-08) | bok 1–2 |
| Åttans moment 3 (`k4-d1-procent-moment*-miniraknare.md`, `ak8-procent-moment3-blandat.md`) och KONVENTIONER (Andelens, Delens och Det helas rader med miniräknare, AVRUNDADE SVAR) | miniräknarmetoderna och avrundningen | bok 4 |
| `procent-ak8-plan-v2.md`, moment 4–8 och deras boksidor (A–L) | förändring, procentenheter, förändringsfaktor, ränta och ekvationer | bok 3, 5–9 |
| Del 2 Algebra, bok 6 (`plugg-slutprov-ak8-algebra-6-ekvationer.md`) och ALGEBRA I FRIA RUTAN, ÅK 8 | balansmetoden i radform ekvation | bok 9 |

**Underlag som saknas**

- Åttans böcker har inga analyserade repetitions- eller diagnossidor för procent. Typerna i bok 3–9 bygger därför på planens moment och boksidorna där, inte på en diagnos.
- Moment 4–8 är inte byggda som blad. Bok 5–9 har därför inga åttablad att jämföra talen med. Talen är kontrollerade mot allt som finns i repot.

## 1 Typerna per bok

Bok 1–5 har sina typer per avsnitt i bokfilens Täckning, med förlagor i varje uppgifts hakparentes. Här står bokens typer och de strukna typerna samlat.

### 1 Grunder (miniräknare av)

| Uppgiftstyp | Förlagor | Antal | Format |
|---|---|---|---|
| Decimalform till procentform (också över 100 % och tusendelar) | sjuans plugg Byta form nr 1; F 994–997, 1023–1026; G B4; H K2 | 4 | ruta, procent |
| Standardbråk till procentform (också tredjedelar, avrundade) | sjuans Byta form Blad 2; G 4249, A2 | 4 | ruta, procent |
| Förlänga till hundradelar | sjuans Byta form Blad 4:1–3; v2b Blad 1:3 | 4 | ruta, procent, metodled |
| Förkorta till hundradelar | sjuans Byta form Blad 4:4–5, 4:7; v2b Blad 1:4 | 3 | ruta, procent, metodled |
| Förenkla först | sjuans Byta form Blad 3; v2b Blad 1:2 | 3 | ruta, procent, metodled |
| Procentform till bråkform och decimalform | sjuans Byta form Blad 5; G 4249–4250 | 4 | ruta, enklaste form eller decimalform |
| Det hela är 100 % | k4-d3 byta form; G 4268, 4289; F 1000 | 3 | ruta, procent, metodled |
| Jämföra tal i olika former | H 5093–5095; G 4250, 4267 | 2 | markera |
| Andel av en figur | – | – | stryks: figurerna finns inte som bild i fria rutan |
| Para ihop och tabell | – | – | stryks: finns inte i fria rutan (markera i stället) |

### 2 Huvudräkningsmetoderna (miniräknare av)

| Uppgiftstyp | Förlagor | Antal | Format |
|---|---|---|---|
| Andelen: förlänga, förkorta, förenkla först | sjuans Andelen Blad 1:1–3; k4-d3 andelen nr 1–2; F 999, 1010, 1031–1032; G A5; H K1 | 10 | ruta, procent, metodled |
| Delen: via 1 %, via 10 %, procent som bråk | sjuans Delen Blad 1:1–3; k4-d3 delen nr 1–2; F 998, 1008, 1027–1030; G 4253, 4271; H K3 | 11 | ruta, tal (kr), metodled |
| Det hela: via 1 %, via 10 %, procent som bråk | sjuans Det hela Blad 1:1–3; k4-d3 hela nr 1; G A7, B7, 4255, 4273; H K6 | 10 | ruta, tal (kr), metodled |
| Typvalet "Vad söks?" | – | – | stryks: metoden står i avsnittets rubrik, och typvalet hör till bok 4–5 och moment 3 |

### 3 Lästal (miniräknare av)

| Uppgiftstyp | Förlagor | Antal | Format |
|---|---|---|---|
| Andelen: det hela ges, det hela räknas först, delen som skillnad | k4-d3 andelen nr 3–4; F 1001, 1012; G 4282; H K4, 5098 | 3 | rutor per led, metodled |
| Procentuell förändring (skillnad / ursprungliga) | planens moment 4 Blad 1: L s. 109, blå 17–23; J 838–848; G B5, 4252; H K5 | 4 | rutor per led, metodled |
| Nytt värde i två steg | planens moment 4 Blad 2: L blå 7–11; J 801–808; G A8, 4254; H K8 | 4 | rutor per led, metodled |
| Det som är kvar (100 % − p %) | k4-d3 delen nr 5; G 4277, 4280, 4298 | 3 | rutor per led |
| Det hela, sedan delen eller resten | k4-d3 hela nr 3–5; G 4258, 4274, 4294, 4297; H 5096 | 3 | rutor per led, metodled |
| Jämföra, överlappande grupper, fyra för tre | – | – | stryks (bokfilen anger skälen) |

### 4 Andel, del och hela med miniräknare (miniräknare på)

| Uppgiftstyp | Förlagor | Antal | Format |
|---|---|---|---|
| Andelen, hela procent och en decimal, byta enhet | moment 3 Andelen Blad 1; J 852–857; L blå 14–16; 7:H 5049–5056 | 4 | ruta, procent, ≈-led, avrundning |
| Delen, decimalform · det hela | moment 3 Delen Blad 1; 7:G 4161–4162, 4171; 7:H 5110; L 7–12 | 4 | ruta, tal, ≈-led, avrundning |
| Det hela, delen / decimalform | moment 3 Det hela Blad 1; 7:G 4201–4203; J 887–889; K 4507–4514 | 4 | ruta, tal, ≈-led, avrundning |
| Lästal i ett steg (andelen, delen, det hela) | moment 3 Blad 2; 7:G 4136, 4156; K 4521 | 3 | ruta, ≈-led, avrundning |
| Lästal i två steg (det som är kvar, via det som är kvar, det hela först) | moment 3 Blad 3; J 810, 845; K 4518–4519 | 3 | rutor per led, exakt led och sedan ≈ |
| Hitta felet, vem har räknat rätt, procentuell fördelning | – | – | stryks: flerval finns inte i fria rutan |

### 5 Problemlösning med miniräknare (miniräknare på)

| Uppgiftstyp | Förlagor | Antal | Format |
|---|---|---|---|
| Mer än 100 % som andel och "x % mer" | planens moment 4 Blad 3: L blå 27–32; K 4307–4321 | 4 | ruta eller rutor per led |
| Förändring över 100 % (tre gånger så mycket = +200 %) | planens moment 4 Blad 4: L 26–29; G 108–116; K 4325–4331 | 3 | rutor per led |
| Upprepade förändringar steg för steg i kronor | planens moment 4 Blad 5: G 90–93; G spår 1 187; L röd 18 | 2 | rutor per led |
| Dyrare och billigare (25 % dyrare men 20 % billigare) | planens moment 5 Blad 2: H avs. 8; L Arbeta tillsammans A; J Problem 4; I 2169 | 3 | rutor per led |
| Procentuell förändring med miniräknare | 7:G 4291; H K7, 5160; F 1013–1014 | 2 | rutor per led, ≈-led, avrundning |
| Missuppfattningar och hitta felet (moment 4 Blad 6) | – | – | stryks: flerval och förklara finns inte i fria rutan |

### 6 Procentenheter (miniräknare av; beslut 4)

| Uppgiftstyp | Förlagor | Antal | Format |
|---|---|---|---|
| Förändringen i procentenheter (från 3 % till 5 %: 2 procentenheter) | planens moment 5 Blad 3: K 4101–4113; C 123, 126; F 2071–2074 | 4 | ruta, tal (procentenheter) |
| Den procentuella förändringen ur procentenheterna (2/10 = 20 %) | planens moment 5 Blad 3: K 4101–4113; C 123, 126 | 4 | rutor per led, metodled |
| Andelen räknas först, sedan procentenheterna, och baklänges (P4) | planens moment 5 Blad 5: F 2064, 2076–2077; B 63; C 133–135; K 4118, 4125–4126 | 3 | rutor per led, metodled |
| Jämföra med procent: skillnad / det vi jämför med, med tal som går att räkna i huvudet | planens moment 5 Blad 1: G 48–56; K 4302, 4327 | 3 | rutor per led, metodled |
| Skilja procent från procentenheter, slutna format (P3) | – | – | stryks: flerval och sant/falskt finns inte i fria rutan |

### 7 Ränta (miniräknare på)

| Uppgiftstyp | Förlagor | Antal | Format |
|---|---|---|---|
| Ränta för ett år | planens moment 7 Blad 1: B 49–54; J 821 | 3 | ruta, tal (kr), metodled |
| Kortare tid än ett år, tiden som bråk | moment 7 Blad 2: J 822, 826, 829; F 2034–2035 | 3 | ruta, tal, avrundning |
| Kapital + ränta | moment 7 Blad 3: B 51; J 823–828 | 3 | rutor per led |
| Baklänges: räntesats eller kapital söks | moment 7 Blad 4: F 2045–2050; J 834, 840, 847 | 3 | ruta, procent eller tal |
| Ränta på ränta med förändringsfaktor | moment 7 Blad 5: B ex. 2; J 832–833; K 4440 | 2 | ruta, tal, potens, avrundning |
| SMS-lån och välj rätt uttryck | – | – | stryks: flerval finns inte i fria rutan |
| Tiden söks | – | – | stryks: kräver ekvation eller prövning |

### 8 Förändringsfaktor (miniräknare på)

| Uppgiftstyp | Förlagor | Antal | Format |
|---|---|---|---|
| a) Förändringsfaktorn: 100 % + 20 % = 120 % = 1,2 och 100 % − 15 % = 85 % = 0,85 (avsnitt 1), och tillbaka: 0,8 = 80 %, så priset blir 80 % och sänkningen är 20 % (avsnitt 2) | planens moment 6 Blad 1: C 83–84, 87; F 2001–2003; K 4405–4407; B 34 | 7 | ruta, decimalform, metodled; rutor per led, procent |
| b) Upprepad förändringsfaktor | moment 6 Blad 5: A 29–35; L röd 16–20; K 4403, 4429–4433 | 3 | ruta, tal, metodled |
| c) Räkna med förändringsfaktor: nytt och gammalt värde | moment 6 Blad 2 och 4: A 20–26, 36–40, 69–80; K 4409, 4434; L röd 10–15; B 46–47 | 4 | ruta, tal, avrundning |
| d) Förändringsfaktorn ur nytt pris / gamla priset | moment 6 Blad 3: A 7–12; G 36–37; K 4402, 4411 | 3 | ruta, decimalform; ruta, procent |
| Potenser, index och KPI, procent och fast belopp (F inom momentet) | – | – | stryks: F |

### 9 Procent och ekvationer (miniräknare på; talen går jämnt ut, beslut 6)

| Uppgiftstyp | Förlagor | Antal | Format |
|---|---|---|---|
| Från metoden till ekvationen: det hela med ekvation (0,35x = 70) | moment 8 Blad 1: K 4501–4502; H avs. 9 | 3 | radform ekvation |
| Gamla värdet med ekvation (1,15x = 437) | planens moment 8 Blad 2: K 4507–4517; L röd 22–24 | 3 | radform ekvation |
| Procent och fast belopp, delar som blir en summa | moment 8 Blad 4: C ex. 2, 116–117; K 4620; L röd 25–28 | 3 | radform ekvation |

Talen skiljer sig från del 2 Algebras bok 10 kategori 10 (gamla värdet med ekvation), som har 1,2x = 480, 0,7x = 560, 1,32x = 330, 1,25x = 3 500, 0,6x = 690 och 1,5x = 600.
| Välj bland uttryck | – | – | stryks: flerval finns inte i fria rutan |

**Promille och ppm (moment 9, F)** stryks enligt ordern.

## 2 Täckning

Raden per avsnitt (grund – provnivå – svårare) och de strukna typerna står överst i varje bokfil.

| Bok | Fil (A; B har -B) | Miniräknare | Avsnitt | Deluppgifter | Rutor |
|---|---|---|---|---|---|
| 1 Grunder | `plugg-slutprov-ak8-procent-1-grunder.md` | av | 8 | 27 | 27 |
| 2 Huvudräkningsmetoderna | `plugg-slutprov-ak8-procent-2-huvudrakning.md` | av | 9 | 31 | 31 |
| 3 Lästal | `plugg-slutprov-ak8-procent-3-lastal.md` | av | 5 | 17 | 33 |
| 4 Andel, del och hela med miniräknare | `plugg-slutprov-ak8-procent-4-miniraknare.md` | på | 5 | 18 | 20 |
| 5 Problemlösning med miniräknare | `plugg-slutprov-ak8-procent-5-problemlosning.md` | på | 5 | 14 | 26 |
| 6 Procentenheter | `plugg-slutprov-ak8-procent-6-procentenheter.md` | av | 4 | 14 | 25 |
| 7 Ränta | `plugg-slutprov-ak8-procent-7-ranta.md` | på | 5 | 15 | 21 |
| 8 Förändringsfaktor | `plugg-slutprov-ak8-procent-8-forandringsfaktor.md` | på | 5 | 17 | 26 |
| 9 Procent och ekvationer | `plugg-slutprov-ak8-procent-9-ekvationer.md` | på | 3 | 9 | 9 (radrutor) |

## 3 Kontroll med skript

- **Facit:** 414 kedjor och 4 markeringar i bok 1–8 och 18 ekvationer med 64 rader i bok 9, A och B.
  - Kedjorna: varje led är räknat exakt mot det föregående. Varje ≈-led är kontrollerat mot avrundningsregeln och antalet decimaler som uppgiften anger. Potenser (1,04⁵) räknas.
  - Ekvationerna: varje rad har samma lösning, och sista raden är x = svaret.
  - Fel: inga.
- **Talen:** varje uttryck är jämfört med alla uttryck i sjuans procentplugg (k4-d3), sjuans procent (k4-d1, k4-d2, med B, test, metodträning och Problemlösning), åttans procentfiler (moment 1–3, v1, v2b och test) och åttans plugg del 1–2, totalt 82 filer. Jämförelsen gäller:
  - bråk och "x av y" (1 101 st)
  - "p % av x" (310 st)
  - "p % är x" (1 182 st)
  - procenttal att byta form på (41 st)
  - gamla värdet med ekvation i del 2 Algebras bok 10

  Inga träffar utom undantagen nedan. Inget uttryck förekommer två gånger i de nio böckerna, och inte heller mellan A och B (352 uttryck).
- **Stegringen:** varje avsnitt börjar med en grunduppgift, sedan kommer en eller två på provnivå och sist högst en svårare.
- **A mot B:** samma typer, ordning, stegring, svarsformer, märkning och etiketter.
- **Inga exakta halvor:** inget avrundat svar ligger exakt mitt emellan två värden, och varje svar som ska avrundas ändras av avrundningen.
- **Nämnaren är högst 96** i alla bråk som räknas i huvudet (beslut 3).

**Undantag (upprepar sjuans tal, som i repetitionen v2b, beslut 2026-12-08):**

| Bok och uppgift | Uttryck | Skäl |
|---|---|---|
| 1A 1b, 1B 1b | 0,07 och 0,03 | alla hundradelar 0,0x finns i sjuan |
| 1A 2a–d | 1/4, 3/10, 2/5, 2/3 | alla standardbråk finns i sjuan |
| 1B 2a–d | 3/4, 7/10, 4/5, 1/3 | samma skäl |

**Ändringar i bok 1–5 sedan förmiddagens leverans:**

| Bok | Ändring |
|---|---|
| 2A | 3b 66/110 → 17/68 och 3c 87/116 → 38/95 (beslut 3, nämnaren högst 96) |
| 2B | 3b 42/105 → 51/85 och 3c 26/104 → 24/48 (beslut 3) |
| 3B | 1b: 18 bananer och 72 äpplen (18/90 fanns redan i bok 1B 5b) → 62 deckare och 138 andra böcker (62/200) |
| 1–5 | Rubrikerna om formen procent, ≈ i kedjan och knappsatsen (keypadOps) skrivna efter besluten. Inga andra tal eller facit är ändrade. |

## 4 Beslut (Joachim 2026-12-14)

1. **Procent i fria rutan: ja.**
   - Formen `procent` är ett tal med procenttecken. Rätt värde i en annan form (0,28 eller 28/100) är fel och får beskedet "Skriv svaret i procentform".
   - Kärnan läser "p %" som p/100 i kedjan, så att 51/75 = 68/100 = 68 % prövas på värde med metodledsregeln.
   - %-tangenten tar inte π:s plats i den gemensamma knappsatsen. Den läggs till per bok med repprovets befintliga `keypadOps`, på samma sätt som a och b i Algebra bok 4. Den behövs i bok 1–8 (bokfilens rad "Knappsatsen").
2. **≈ i kedjan: ja.**
   - Kärnan godtar redan ≈ mellan olika värden (överslag). Avrundningsregeln (AVRUNDADE SVAR) och procentraden "≈ ▢ = ▢ %" finns i KONVENTIONER och återanvänds.
   - Ett led med "…" är miniräknarens visning, avkortad.
   - ≈-tangenten läggs till med `keypadOps` i bok 1, 4, 5 och 7.
   - Märkningen i facit är "n decimaler, avrundningsregeln; ≈-led tillåtet".
3. **Nämnaren högst 96**, som den godkända regeln från v2b. Fyra tal i bok 2 är bytta (avsnitt 3).
4. **Bok 6: tal som går att räkna i huvudet, och miniräknaren av.**
5. **Nya löv i åk 8:s procenttaxonomi** efter planens moment 5–8, namngivna som de befintliga:
   - `proc-procentenheter:rakna` Procentenheter och jämförelser (moment 5, bok 6)
   - `proc-forandringsfaktor:rakna` Förändringsfaktor (moment 6, bok 8)
   - `proc-ranta:rakna` Ränta (moment 7, bok 7)
   - `proc-ekvationer:rakna` Procent och ekvationer (moment 8, bok 9)

   Bok 1–5 loggar på de befintliga löven (till procentform, från procentform, andelen, delen och det hela). Procentuell förändring och mer än 100 % loggas på andelen, och nytt värde och upprepade förändringar på delen.
6. **Bok 9: tal som går jämnt ut.** Radformen ekvation avrundar inte i sista raden.
7. **Lästal i två led: två försök per uppgift**, som rutorna i Algebras problemlösning. Varje ruta har sin etikett och loggar på avsnittets löv.

**Att bygga (för Codes order):**
- formen `procent` och "p %" i kärnans kedja
- ≈-ledet med avrundningsregeln i fria rutan
- `keypadOps` med `%` och `≈` per bok
- de fyra nya löven i K4-taxonomin (åk 8)
- datafilerna för de nio böckerna i A och B, som i del 1 och 2
