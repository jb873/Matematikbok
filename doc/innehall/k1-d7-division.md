<!--
KÄLLA: taluppfattningschatten 2026-12-10, k1-d7-division.md. Facit kontrollräknat av ramverkschatten 2026-12-10: alla blad i A och B (tre moment) med skript och för hand (förlängningsled, mellanled, staplade bråk, luckor, flerval, sant/falskt, teckenruta, ordna, lästal), bankerna och de tre testen. Fel: inga.
ÄNDRINGAR (ramverkschatten): inga.
PLACERING: doc/innehall/k1-d7-division.md
-->

# Kapitel 1 åk 7 – d7 Division med stora och små tal, nytt format

Underlag: Codes inventering (`doc/k1-migrering-forslag.md`, d7), de gamla bladen i `js/motor/blad/blad-k1-d7.js` och analyserna av de fotade sjuanböckerna. Typerna finns främst i NN Matematikboken X kapitel 2 (Division med stora tal, Division med nämnaren i decimalform), HH Matematik X 1.6, PP Vektor 1.5, GG Modul 1.6, LL Formula (Räknemetoder för division), JJ Prio 2.5 och KK Mondo 1.5.

Bokkoder som i d1–d6. Beteckningar: [k1 Stora g1] = dagens grundblad Division med stora tal, grupp 1; [k1 Förl N1 g1] = dagens förlängningsblad, nivå 1, grupp 1; [k1 Lästal 1] = dagens lästal, uppgift 1; ‹div-rakna:stora› = lövet. "____" är en ruta, "__" en lucka. "(staplat bråk, förläng)" är förlängningsraden: bråket, sedan förlängningen med en ruta i täljaren och en i nämnaren, sedan det förlängda bråket och svaret. Hakparentesen och lövet visas inte för eleven.

---

## 1 Analys

### 1.1 Böckerna

**Stora tal**

| Nr | Uppgiftstyp | Förlagor | Antal | Format |
|---|---|---|---|---|
| S1 | Förkorta med 10, 100, 1000 och dividera (800 / 40, 2450 / 700, 126 / 20) | HH 170, 175, 176, 181, 183, 188; NN 179, 180, 182, 183, 184, 185; GG 1113, 1118 | 14 | skriv tal |
| S2 | Serie som flyttar nollorna (360 / 2, 360 / 20, 360 / 200) | LL 2095, 2096, 2097 | 3 | skriv tal |
| S3 | "Du vet att … – vad är då …" (division) | KK 64; NN 199, 200; LL D2:1-2; HH 191 | 5 | skriv tal |
| S4 | Vilket tal saknas i division, kvot och ena talet givna | NN 186, 187, 198; PP 1506, 1514, 1734; LL 2086, 2087 | 8 | lucka / skriv tal |
| S5 | Vilken kvot har värdet | GG 1117 | 1 | flerval |
| S6 | Halvera täljare och nämnare (112 / 16 = 56 / 8) – förklara | HH T1.6A; LL 2066 | 2 | fritext + skriv tal |
| S7 | Hitta felet (Felix: 72 / 600 = 12 / 100) | HH 189 | 1 | välj + fritext |
| S8 | Lästal (pris per styck, dela lika, varv, tid att fylla) | NN 178, 181; LL 2068, 2069; HH 192, 193; GG 1110 | 7 | skriv tal + enhet / tid |
| S9 | Lästal i flera steg | NN 188; GG 1088, 1089 | 3 | skriv tal + enhet |
| S10 | Kort division, ensiffrig och tvåsiffrig nämnare | MM 56, 57, 60, 61, 64, 65; JJ 83, 84, 97 | 9 | skriv tal |

**Små tal**

| Nr | Uppgiftstyp | Förlagor | Antal | Format |
|---|---|---|---|---|
| T1 | Decimaltal delat med ental (0,4 / 2, 4,2 / 6), serie 24 / 6, 2,4 / 6, 0,24 / 6 | HH 171; LL 2064, 2065; MM 64 | 4 | skriv tal |
| T2 | Heltal och decimaltal delat med 0,5, 0,25, 0,2 (4 / 0,5, 6 / 0,2) | PP 1504, 1512, 1732; JJ 109, 112, 113, 114, 115; KK 105, 106; GG 1158 | 11 | skriv tal |
| T3 | Förläng så att nämnaren blir ett heltal (6 / 0,3, 1,5 / 0,03, 0,06 / 0,03) | NN 190, 191, 192, 193, 194, 195; HH 172, 175, 176, 181; LL 2067 | 11 | skriv tal |
| T4 | Vilket tal saknas (x / 0,3 = 16) | GG 1165, 1166, 1172; JJ 123; KK 114 | 5 | skriv tal |
| T5 | Bråkuttryck med produkter i täljare och nämnare (0,6 · 0,4 / 0,2) | HH 198; GG 1171, 1173 | 3 | skriv tal |
| T6 | Ordna kvoter utan att räkna (8 / 9,9, 8 / 0,9 …) | LL T2:1-4; PP 1525; JJ RM2.5 | 3 | skriv |
| T7 | Blir kvoten större eller mindre (uppskatta) | JJ S2.5, 111; KK 107; PP U1.5b | 4 | flerval / välj |
| T8 | Hitta felet (Adam och Theo: 1,2 / 0,04) | HH 177; PP 1523 | 2 | välj + fritext |
| T9 | Lästal (påsar, flaskor, bitar à 0,8 m, glas, pris per liter) | PP 1507, 1510, 1515, 1518, 1520, 1521, 1522; GG 1159, 1167, 1169, 1170; LL 2070, 2071, 2104; JJ 116; KK 110, 115 | 17 | skriv tal + enhet |
| T10 | Para ihop och samband (/ 0,5 = · 2, · 0,2 = / 5) | GG 1168, G1.6; PP 1526, 1529; HH 204 | 5 | para ihop / fritext |
| T11 | Lästal med avrundning uppåt (flaskor, tiokronor i torn) | GG 1177, 1180 | 2 | skriv tal |

**Stora och små tal**

| Nr | Uppgiftstyp | Förlagor | Antal | Format |
|---|---|---|---|---|
| U1 | Stort tal delat med decimaltal (60 000 / 0,3, 4,2 / 0,06, 87,5 / 700) | HH 181, 183, 194; NN 193, 194, 195, 196, 197 | 8 | skriv tal |
| U2 | Bråkuttryck med stora och små tal (300 · 100 / 0,5) | HH 198; GG 1111 | 2 | skriv tal |
| U3 | Lästal (vikt per frimärke och blomblad, mynt i en stapel, valuta, sektioner) | LL 2072, 2074, 2104; GG 1120, 1159; HH 174; NN 167, 173 | 8 | skriv tal + enhet |
| U4 | Hitta felet (Fredrik multiplicerade i stället för att dividera, Lukas och en tiondel) | PP 1523; HH 196 | 2 | skriv tal / ja-nej + fritext |
| U5 | Bakåträkning (dividerat med 0,2 blev 180) | GG 1174, 1175 | 2 | skriv tal |
| U6 | Lästal i flera steg (tusenlappar i en väska) | HH 197 | 1 | skriv tal |
| U7 | Ljusets hastighet (minuter och sekunder, miljoner km) | NN 201 | 1 | skriv tal |

### 1.2 De gamla bladen

Sidan visar i dag fyra blad: Stora tal och Små tal (grundbladet vid första besöket, sedan generatorn), Med förlängning (ett låst nivåblad, nivå 1–3, som loggar) och Lästal (fast). Bara förlängningsbladet loggar.

- **Stora tal (11 rader).** Grupp 1 och 2 fungerar: nollor i täljare och nämnare, först med en siffra skild från noll, sedan med flera. Båda följer med ordagrant. Det som saknas är mellanledet där nollorna förkortas bort; det läggs till som en egen metodgrupp. Grupp 3 är staplade bråk med produkter av stora och små tal och följer med till Stora och små tal.
- **Små tal (17 rader).** Grupp 1–3 delar heltal och decimaltal med 0,1, 0,5, 0,25, 0,2, 0,02 och 0,001. De följer med ordagrant. Steget före, decimaltal delat med ett heltal (0,84 / 4), saknas och läggs till. Grupp 4 blandar 1,5 / 50 (stora och små tal) med två staplade bråk (små tal).
- **Med förlängning (nivå 1–3).** Det mest genomarbetade bladet: förlängningen skrivs ut i ett eget led och rättas, och nivå 3 räknar först ut en produkt. Allt följer med ordagrant, men nivåerna blir blad (avsnitt 4). Introt och exemplet följer inte med (B6).
- **Lästal (6).** Fyra är division och följer med i variant A. Två är multiplikation (chokladbitarna och sjön) och stryks.
- **Division med 10, 100 och 1000.** Kopia av d5 och död kod. Följer inte med.
- **Generatorerna** flyttas inte (B3). B-varianterna är författade.

## 2 Täckning

### 2.1 Böckernas typer

**Stora tal**

| Nr | Uppgiftstyp | Hamnar i, eller stryks med skäl |
|---|---|---|
| S1 | Förkorta med 10, 100, 1000 och dividera (800 / 40, 2450 / 700, 126 / 20) | M1 B1:1–3 (grundbladets grupp 1 och 2, förkorta med mellanled) |
| S2 | Serie som flyttar nollorna (360 / 2, 360 / 20, 360 / 200) | M1 B1:2 (förkorta), B4:2 (ordna) |
| S3 | "Du vet att … – vad är då …" (division) | M1 B2:1, M3 B2:1 |
| S4 | Vilket tal saknas i division, kvot och ena talet givna | M1 B1:4, B2:2, B4:4 |
| S5 | Vilken kvot har värdet | M1 B1:4 |
| S6 | Halvera täljare och nämnare (112 / 16 = 56 / 8) – förklara | M1 B4:3 som sant/falskt. Halveringen själv hör till d2 (divisionsmetoder). |
| S7 | Hitta felet (Felix: 72 / 600 = 12 / 100) | M1 B4:1 som flerval |
| S8 | Lästal (pris per styck, dela lika, varv, tid att fylla) | M1 B3:1–5 |
| S9 | Lästal i flera steg | M1 B3:2, B4:5 |
| S10 | Kort division, ensiffrig och tvåsiffrig nämnare | stryks: uppställning hör till d2. |

**Små tal**

| Nr | Uppgiftstyp | Hamnar i, eller stryks med skäl |
|---|---|---|
| T1 | Decimaltal delat med ental (0,4 / 2, 4,2 / 6), serie 24 / 6, 2,4 / 6, 0,24 / 6 | M2 B1:1 (räkna utan decimaltecken) |
| T2 | Heltal och decimaltal delat med 0,5, 0,25, 0,2 (4 / 0,5, 6 / 0,2) | M2 B1:2–4 (grundbladet Små tal) |
| T3 | Förläng så att nämnaren blir ett heltal (6 / 0,3, 1,5 / 0,03, 0,06 / 0,03) | M2 B2:1–4 (förlängningsbladet nivå 1–2, staplat med förlängningsled) |
| T4 | Vilket tal saknas (x / 0,3 = 16) | M2 B2:5 (förlängningsbladet nivå 2) |
| T5 | Bråkuttryck med produkter i täljare och nämnare (0,6 · 0,4 / 0,2) | M2 B4:1–2 (förlängningsbladet nivå 3, Små tal grupp 4) |
| T6 | Ordna kvoter utan att räkna (8 / 9,9, 8 / 0,9 …) | M2 B4:3 (förlängningsbladet nivå 3) |
| T7 | Blir kvoten större eller mindre (uppskatta) | M2 B1:5, B4:5 |
| T8 | Hitta felet (Adam och Theo: 1,2 / 0,04) | M2 B4:4 som flerval |
| T9 | Lästal (påsar, flaskor, bitar à 0,8 m, glas, pris per liter) | M2 B3:1–5, B4:6 |
| T10 | Para ihop och samband (/ 0,5 = · 2, · 0,2 = / 5) | stryks i d7: sambanden med 0,1 och 0,01 finns i d5; med 0,2 och 0,25 blir de en ny typ (avsnitt 4). |
| T11 | Lästal med avrundning uppåt (flaskor, tiokronor i torn) | stryks: avrundning hör till d8. |

**Stora och små tal**

| Nr | Uppgiftstyp | Hamnar i, eller stryks med skäl |
|---|---|---|
| U1 | Stort tal delat med decimaltal (60 000 / 0,3, 4,2 / 0,06, 87,5 / 700) | M3 B1:1 (förläng), B1:2 (förkorta), B2:2 (blandat) |
| U2 | Bråkuttryck med stora och små tal (300 · 100 / 0,5) | M3 B1:3 (dagens Stora tal grupp 3) |
| U3 | Lästal (vikt per frimärke och blomblad, mynt i en stapel, valuta, sektioner) | M3 B3:1–5 |
| U4 | Hitta felet (Fredrik multiplicerade i stället för att dividera, Lukas och en tiondel) | M3 B4:1 som flerval |
| U5 | Bakåträkning (dividerat med 0,2 blev 180) | M3 B4:4 |
| U6 | Lästal i flera steg (tusenlappar i en väska) | M3 B4:5 |
| U7 | Ljusets hastighet (minuter och sekunder, miljoner km) | stryks: kräver tidsomvandling i två steg och avrundning (d8). |

### 2.2 De gamla bladens uppgifter

**Division med 10, 100 och 1000 (GRUND_BLAD_TIOPOTENSER)**

| Grupp | Hamnar i |
|---|---|
| hela bladet | följer inte med: kopia av d5 (din order). Död kod, tas bort ur blad-k1-d7.js när d7 flyttas. |

**Division med stora tal (GRUND_BLAD_STORA, 11 rader)**

| Grupp | Hamnar i |
|---|---|
| g1 Beräkna: 90 000 / 300, 600 000 / 200, 120 000 000 / 40 000 | M1 B1:1 A |
| g2 Beräkna: 750 000 / 300, 72 000 / 900, 33 000 000 / 11 000, 1 208 000 / 200 | M1 B1:3 A |
| g3 Beräkna: 0,5 · 8 / 0,25, 300 · 100 / 0,5, 90 000 · 0,05 / 45, 30 · 1000 / 20 | M3 B1:3 A (stora och små tal i samma uttryck) |

**Division med små tal (GRUND_BLAD_SMA, 17 rader)**

| Grupp | Hamnar i |
|---|---|
| g1 Beräkna: 12 / 0,1, 7 / 0,5, 19,76 / 0,1, 34 / 0,5, 43 / 0,01 | M2 B1:2 A |
| g2 Beräkna: 6 / 0,2, 4 / 0,25, 9 / 0,2, 7 / 0,25, 3 / 0,02 | M2 B1:3 A |
| g3 Beräkna: 7 / 0,2, 7,6 / 0,1, 0,6 / 0,1, 0,08 / 0,001 | M2 B1:4 A |
| g4 1,5 / 50 | M3 B1:2 A, nu med mellanled (förkorta) |
| g4 staplat: 0,8 · 0,4 / 0,2, 0,8 · 0,3 / 0,1 | M2 B4:2 A |

**Division med små tal – med förlängning (GRUND_BLAD_SMAFORL, nivå 1–3, loggar)**

| Grupp | Hamnar i |
|---|---|
| nivå 1, tre grupper om fyra | M2 B2:1–3 A |
| nivå 2 grupp 2, tvåsiffriga nämnare | M2 B2:4 A |
| nivå 2 grupp 1, Hur mycket är x? | M2 B2:5 A |
| nivå 3 grupp 1, produkt i täljaren eller nämnaren | M2 B4:1 A |
| nivå 3 grupp 2, ordna x / n | M2 B4:3 A (loggar inte, som i dag) |
| intro och exempel (4,2 · 10 / 0,6 · 10 = 42 / 6 = 7) | följer inte med (B6, inga hjälptexter). Exemplet hör till filmen. |

**Lästal – division (GRUND_BLAD_LASTAL, 6 lästal)**

| Grupp | Hamnar i |
|---|---|
| poolen (35 000 liter, timmar och minuter) | M1 B3:1 A |
| Algot och lingonen | M2 B3:1 A |
| Josefine och saften | M2 B3:2 A |
| Kristoffers chokladbitar och kolor | stryks: multiplikation, hör till d5 och d6 (din order). |
| cykelturen till sjön | stryks: multiplikation, hör till d6. |
| gymkortet | M1 B3:2 A |

**Generatorerna (sma, stora)**

| Grupp | Hamnar i |
|---|---|
| generatorlägena A och B | flyttas inte (B3). B-varianterna är författade. |

### 2.3 Märkning

- **[k1 …]** = dagens uppgift, ordagrant i variant A. Bok-förlagor efter visar att typen också finns i böckerna.
- **[bokkod nr]** = ny uppgift efter bokens typ.
- **[författad]** används inte. Alla typer har förlaga.

## 3 Moment, filmer, stegring och format

**Förslag: tre moment, ett per löv, som i d6.** Skälen:
- Tre löv (`div-rakna:stora`, `:sma`, `:storasma`) i samma ordning som multiplikationens. Eleven möter samma tre steg i d6 och d7.
- Metoderna skiljer sig: stora tal förkortar bort nollor, små tal förlänger bort decimaler, och stora och små tal gör det ena eller det andra.
- Förlängningsbladet är så stort (32 rader) att det behöver ett eget moment för att få plats i stegringen.

Alternativet är Codes förslag, ett moment med fem blad. Det blir för långt med stegringen metod, lästal, ökad svårighet, eftersom metodbladen redan är tre.

**Filmerna (två på tre löv):**
- "Division med stora tal" står på Stora tal.
- "Division med små tal" står på Små tal.
- Stora och små tal får båda filmerna, i den ordningen: förkortningen kommer från den första och förlängningen från den andra.

**Metodorden speglar d6:** stora tal "förkorta bort nollorna" (d6: "räkna utan nollorna"), små tal "räkna utan decimaltecken, svaret får lika många decimaler som täljaren" (d6: "räkna decimalerna i faktorerna"), och stora och små tal med mellanled som har samma värde som uttrycket.

**Stegring:**
- **Stora tal:** Blad 1 metod: dela tiotal och tusental med en siffra skild från noll (dagens grundblad grupp 1 i A), förkorta bort nollorna med mellanled, flera siffror skilda från noll (grupp 2 i A), blandat sist → Blad 2 metod: "du vet att", vilket tal saknas, blandat → Blad 3 lästal (dagens lästal om poolen och gymkortet i A) → Blad 4 ökad svårighet (hitta felet som flerval, ordna kvoter, sant/falskt om förkortning, täljaren ur kvoten, lästal i flera steg).
- **Små tal:** Blad 1 metod: decimaltal delat med heltal, räkna utan decimaltecken och räkna decimalerna; heltal och decimaltal delat med 0,5, 0,25, 0,2 och 0,02 (dagens grundblad Små tal i A), blandat sist → Blad 2 metod: förläng så att nämnaren blir ett heltal (dagens förlängningsblad nivå 1 och 2 i A) → Blad 3 lästal (dagens lästal om Algot och Josefine i A) → Blad 4 ökad svårighet (dagens förlängningsblad nivå 3 och Små tal grupp 4 i A, hitta felet som flerval, jämföra, lästal i flera steg).
- **Stora och små tal:** Blad 1 metod: stort tal delat med decimaltal, förläng (600 / 0,03 = 60 000 / 3); decimaltal delat med stort tal, förkorta (dagens Små tal 1,5 / 50 i A); staplade bråk med produkter (dagens Stora tal grupp 3 i A), blandat sist → Blad 2 metod: "du vet att", förkorta eller förläng (blandat), sant/falskt → Blad 3 lästal → Blad 4 ökad svårighet (hitta felet som flerval, jämföra, ordna, bakåträkning, lästal i flera steg).

Rubrik står bara i metodbladens sorterade start. Blandat och lästal har ingen rubrik. På Blad 4 står bara formatets instruktion ("Skriv <, > eller =", "Ordna …") eller dagens rubrik på en grupp som följer med ordagrant.

**Svarsformat**, alla ur `blad-karna-b.js`: ruta (`enkel`), lucka (också två luckor i samma mening), flerval, sant/falskt (`val`), teckenrutan, ordna (`ordna`, `ordnaKlick`), mellanled rättat på värde (`prioKedja`), förlängningsraden (`brakForl`, med produktled), staplat bråk och staplat bråk med lucka (`brak`, `brakLucka`), lästal (`problem`) och lästal med timmar och minuter (`problemTid`). Inget nytt format behövs.

**Kompletteras:** variant B (Codes punkt 1), lästal som bara är division (punkt 2), blandade typer på metodbladen (punkt 3), Test 1 per moment (punkt 4) och banker (punkt 5, i metodträningen).

**Breddas:** förkorta bort nollorna med mellanled, decimaltal delat med ental, stort tal delat med decimaltal och decimaltal delat med stort tal med mellanled, "du vet att".

**Fördjupas (Blad 4):** hitta felet som flerval, ordna kvoter, jämföra, täljaren ur kvoten, bakåträkning, lästal i flera steg.

Alla kvoter går jämnt ut eller är ändliga decimaltal. Ingen avrundas (d8).

| Moment | Föreläsning | Blad |
|---|---|---|
| Stora tal | Division med stora tal | 4 × A/B |
| Små tal | Division med små tal | 4 × A/B |
| Stora och små tal | båda | 4 × A/B |

---

# Moment 1 Stora tal

## Blad 1A

**1** Beräkna [k1 Stora g1 · HH 170, NN 179] ‹div-rakna:stora›

a) 90 000 / 300 = ____

b) 600 000 / 200 = ____

c) 120 000 000 / 40 000 = ____

**2** Förkorta bort nollorna. Skriv mellanledet. [NN 179, NN 180, HH 175, LL 2095] ‹div-rakna:stora›

a) 48 000 / 120 = ____ = ____

b) 7200 / 240 = ____ = ____

c) 84 000 / 2100 = ____ = ____

d) 15 000 / 250 = ____ = ____

**3** Beräkna [k1 Stora g2 · NN 182, HH 176, GG 1118] ‹div-rakna:stora›

a) 750 000 / 300 = ____

b) 72 000 / 900 = ____

c) 33 000 000 / 11 000 = ____

d) 1 208 000 / 200 = ____

**4** [GG 1117, PP 1514, HH T1.6A (blandat)] ‹div-rakna:stora›

a) Vilken kvot är lika med 40?

A) 3600 / 90   B) 360 / 90   C) 36 000 / 90   D) 3600 / 9

b) __ / 60 = 400

c) 5600 / 80 = 7   Sant / Falskt

## Blad 1B

**1** Beräkna [k1 Stora g1 · HH 170, NN 179] ‹div-rakna:stora›

a) 80 000 / 400 = ____

b) 800 000 / 500 = ____

c) 160 000 000 / 80 000 = ____

**2** Förkorta bort nollorna. Skriv mellanledet. [NN 179, NN 180, HH 175, LL 2095] ‹div-rakna:stora›

a) 36 000 / 180 = ____ = ____

b) 9600 / 320 = ____ = ____

c) 65 000 / 1300 = ____ = ____

d) 22 000 / 550 = ____ = ____

**3** Beräkna [k1 Stora g2 · NN 182, HH 176, GG 1118] ‹div-rakna:stora›

a) 840 000 / 400 = ____

b) 56 000 / 700 = ____

c) 26 000 000 / 13 000 = ____

d) 1 506 000 / 500 = ____

**4** [GG 1117, PP 1514, HH T1.6A (blandat)] ‹div-rakna:stora›

a) Vilken kvot är lika med 30?

A) 2100 / 7   B) 210 / 70   C) 21 000 / 7   D) 2100 / 70

b) __ / 70 = 300

c) 3500 / 50 = 70   Sant / Falskt

### Facit Blad 1

**Blad 1A**

**1** a) 300   b) 3000   c) 3000

**2** a) 4800 / 12 = 400   b) 720 / 24 = 30   c) 840 / 21 = 40   d) 1500 / 25 = 60

**3** a) 2500   b) 80   c) 3000   d) 6040

**4** a) A   b) 24 000   c) Falskt

**Blad 1B**

**1** a) 200   b) 1600   c) 2000

**2** a) 3600 / 18 = 200   b) 960 / 32 = 30   c) 650 / 13 = 50   d) 2200 / 55 = 40

**3** a) 2100   b) 80   c) 2000   d) 3012

**4** a) D   b) 21 000   c) Sant

## Blad 2A

**1** Du vet att 84 / 12 = 7. Beräkna. [KK 64, NN 199, LL D2:1-2] ‹div-rakna:stora›

a) 840 / 12 = ____

b) 8400 / 120 = ____

c) 84 000 / 12 = ____

d) 840 / 120 = ____

**2** Vilket tal saknas? [NN 186, NN 187, PP 1514] ‹div-rakna:stora›

a) 36 000 / __ = 120

b) __ / 250 = 40

**3** [LL T2:1-4, HH 186 (blandat)] ‹div-rakna:stora›

a) 4800 / 30  ▢  480 / 3

b) 8000 / 40  ▢  8000 / 400

c) 25 000 / 125 = ____

## Blad 2B

**1** Du vet att 96 / 16 = 6. Beräkna. [KK 64, NN 199, LL D2:1-2] ‹div-rakna:stora›

a) 960 / 16 = ____

b) 9600 / 160 = ____

c) 96 000 / 16 = ____

d) 960 / 160 = ____

**2** Vilket tal saknas? [NN 186, NN 187, PP 1514] ‹div-rakna:stora›

a) 56 000 / __ = 140

b) __ / 150 = 60

**3** [LL T2:1-4, HH 186 (blandat)] ‹div-rakna:stora›

a) 9000 / 60  ▢  900 / 6

b) 5000 / 250  ▢  50 000 / 250

c) 45 000 / 150 = ____

### Facit Blad 2

**Blad 2A**

**1** a) 70   b) 70   c) 7000   d) 7

**2** a) 300   b) 10 000

**3** a) =   b) >   c) 200

**Blad 2B**

**1** a) 60   b) 60   c) 6000   d) 6

**2** a) 400   b) 9000

**3** a) =   b) <   c) 300

## Blad 3A

**1** [k1 Lästal 1 · GG 1110] ‹div-rakna:stora›

Hur lång tid tar det att fylla en pool på 35 000 liter om den fylls med 100 liter per minut? Svara i timmar och minuter.

**2** [k1 Lästal 6 · NN 188] ‹div-rakna:stora›

Ett kort på gymmet kostar 570 kronor i månaden. Under två månader tränar du 30 gånger. Vad blir kostnaden per träningspass? Svara i kronor (kr).

**3** [NN 178, NN 181] ‹div-rakna:stora›

En skola betalar 18 000 kr för 120 ordböcker. Vad kostar en ordbok?

**4** [LL 2068] ‹div-rakna:stora›

En vinst på 96 000 kr delas lika mellan 160 personer. Hur mycket får var och en?

**5** [HH 192, HH 193] ‹div-rakna:stora›

En löparbana är 400 m. Hur många varv är 12 000 m?

## Blad 3B

**1** [k1 Lästal 1 · GG 1110] ‹div-rakna:stora›

Hur lång tid tar det att fylla en damm på 27 000 liter om den fylls med 100 liter per minut? Svara i timmar och minuter.

**2** [k1 Lästal 6 · NN 188] ‹div-rakna:stora›

Ett kort till simhallen kostar 480 kronor i månaden. Under tre månader simmar du 40 gånger. Vad blir kostnaden per simtur? Svara i kronor (kr).

**3** [NN 178, NN 181] ‹div-rakna:stora›

En klubb betalar 24 500 kr för 350 tröjor. Vad kostar en tröja?

**4** [LL 2068] ‹div-rakna:stora›

En vinst på 81 000 kr delas lika mellan 270 personer. Hur mycket får var och en?

**5** [HH 192, HH 193] ‹div-rakna:stora›

En simbassäng är 25 m lång. Hur många längder är 1 500 m?

### Facit Blad 3

**Blad 3A**

**1** 5 h 50 min

**2** 38 kr

**3** 150 kr

**4** 600 kr

**5** 30 varv

**Blad 3B**

**1** 4 h 30 min

**2** 36 kr

**3** 70 kr

**4** 300 kr

**5** 60 längder

## Blad 4A

**1** [HH 189] ‹div-rakna:stora›

Felix räknar 4800 / 60 = 8. Vilket är rätt?

A) Felix har rätt   B) 4800 / 60 = 800   C) 4800 / 60 = 80   D) 4800 / 60 = 0,8

**2** Ordna kvoterna efter storlek. Börja med den minsta. [LL T2:1-4, KK A7] ‹div-rakna:stora›

24 000 / 80   2400 / 80   24 000 / 8   240 / 80

**3** [HH T1.6A, HH 189] ‹div-rakna:stora›

Om täljaren och nämnaren delas med samma tal ändras inte kvoten.   Sant / Falskt

**4** [NN 186, NN 198] ‹div-rakna:stora›

Kvoten av två tal är 40. Nämnaren är 350. Vilken är täljaren? ____

**5** [NN 188, GG 1088] ‹div-rakna:stora›

En skola har 1 200 elever. Varje elev får 3 böcker. Böckerna packas i lådor med 40 böcker i varje. Hur många lådor behövs?

## Blad 4B

**1** [HH 189] ‹div-rakna:stora›

Elsa räknar 36 000 / 900 = 400. Vilket är rätt?

A) 36 000 / 900 = 40   B) Elsa har rätt   C) 36 000 / 900 = 4   D) 36 000 / 900 = 4000

**2** Ordna kvoterna efter storlek. Börja med den minsta. [LL T2:1-4, KK A7] ‹div-rakna:stora›

35 000 / 70   3500 / 70   35 000 / 7   350 / 70

**3** [HH T1.6A, HH 189] ‹div-rakna:stora›

Om man stryker en nolla bara i täljaren ändras inte kvoten.   Sant / Falskt

**4** [NN 186, NN 198] ‹div-rakna:stora›

Kvoten av två tal är 60. Nämnaren är 250. Vilken är täljaren? ____

**5** [NN 188, GG 1088] ‹div-rakna:stora›

En festival har 2 400 besökare. Varje besökare får 2 armband. Armbanden säljs i påsar med 150 i varje. Hur många påsar behövs?

### Facit Blad 4

**Blad 4A**

**1** C

**2** 240 / 80   2400 / 80   24 000 / 80   24 000 / 8

**3** Sant

**4** 14 000

**5** 90 lådor

**Blad 4B**

**1** A

**2** 350 / 70   3500 / 70   35 000 / 70   35 000 / 7

**3** Falskt

**4** 15 000

**5** 32 påsar

---

# Moment 2 Små tal

## Blad 1A

**1** Räkna utan decimaltecken. Svaret får lika många decimaler som täljaren. [LL 2064, MM 64, HH 171] ‹div-rakna:sma›

a) 0,84 / 4:  84 / 4 = 21. Svaret har __ decimaler. 0,84 / 4 = __

b) 0,36 / 6:  36 / 6 = 6. Svaret har __ decimaler. 0,36 / 6 = __

c) 2,8 / 7:  28 / 7 = 4. Svaret har __ decimaler. 2,8 / 7 = __

**2** Beräkna [k1 Små g1 · NN 190, PP 1504, LL 2067] ‹div-rakna:sma›

a) 12 / 0,1 = ____

b) 7 / 0,5 = ____

c) 19,76 / 0,1 = ____

d) 34 / 0,5 = ____

e) 43 / 0,01 = ____

**3** Beräkna [k1 Små g2 · PP 1512, JJ 109, LL 2067] ‹div-rakna:sma›

a) 6 / 0,2 = ____

b) 4 / 0,25 = ____

c) 9 / 0,2 = ____

d) 7 / 0,25 = ____

e) 3 / 0,02 = ____

**4** Beräkna [k1 Små g3 · NN 191, NN 192] ‹div-rakna:sma›

a) 7 / 0,2 = ____

b) 7,6 / 0,1 = ____

c) 0,6 / 0,1 = ____

d) 0,08 / 0,001 = ____

**5** [JJ 111, KK 107 (blandat)] ‹div-rakna:sma›

a) Vilken kvot är lika med 8?

A) 0,4 / 0,5   B) 4 / 0,5   C) 40 / 0,5   D) 4 / 5

b) 1,2 / 4 = ____

## Blad 1B

**1** Räkna utan decimaltecken. Svaret får lika många decimaler som täljaren. [LL 2064, MM 64, HH 171] ‹div-rakna:sma›

a) 0,96 / 3:  96 / 3 = 32. Svaret har __ decimaler. 0,96 / 3 = __

b) 0,45 / 5:  45 / 5 = 9. Svaret har __ decimaler. 0,45 / 5 = __

c) 4,9 / 7:  49 / 7 = 7. Svaret har __ decimaler. 4,9 / 7 = __

**2** Beräkna [k1 Små g1 · NN 190, PP 1504, LL 2067] ‹div-rakna:sma›

a) 15 / 0,1 = ____

b) 9 / 0,5 = ____

c) 28,45 / 0,1 = ____

d) 26 / 0,5 = ____

e) 57 / 0,01 = ____

**3** Beräkna [k1 Små g2 · PP 1512, JJ 109, LL 2067] ‹div-rakna:sma›

a) 13 / 0,4 = ____

b) 6 / 0,75 = ____

c) 11 / 0,4 = ____

d) 9 / 0,75 = ____

e) 7 / 0,04 = ____

**4** Beräkna [k1 Små g3 · NN 191, NN 192] ‹div-rakna:sma›

a) 9 / 0,4 = ____

b) 8,3 / 0,1 = ____

c) 0,9 / 0,1 = ____

d) 0,05 / 0,001 = ____

**5** [JJ 111, KK 107 (blandat)] ‹div-rakna:sma›

a) Vilken kvot är lika med 30?

A) 0,9 / 0,3   B) 9 / 0,3   C) 90 / 0,3   D) 9 / 3

b) 3,5 / 7 = ____

### Facit Blad 1

**Blad 1A**

**1** a) 2   0,21   b) 2   0,06   c) 1   0,4

**2** a) 120   b) 14   c) 197,6   d) 68   e) 4300

**3** a) 30   b) 16   c) 45   d) 28   e) 150

**4** a) 35   b) 76   c) 6   d) 80

**5** a) B   b) 0,3

**Blad 1B**

**1** a) 2   0,32   b) 2   0,09   c) 1   0,7

**2** a) 150   b) 18   c) 284,5   d) 52   e) 5700

**3** a) 32,5   b) 8   c) 27,5   d) 12   e) 175

**4** a) 22,5   b) 83   c) 9   d) 50

**5** a) B   b) 0,5

## Blad 2A

**1** Beräkna med förlängning [k1 Förl N1 g1 · NN 190, NN 191, LL 2067] ‹div-rakna:sma›

a) 55,2 / 0,3 = (____) / (____) = ____ / ____ = ____  (staplat bråk, förläng)

b) 328 / 0,4 = (____) / (____) = ____ / ____ = ____  (staplat bråk, förläng)

c) 44,1 / 0,03 = (____) / (____) = ____ / ____ = ____  (staplat bråk, förläng)

d) 52,4 / 0,04 = (____) / (____) = ____ / ____ = ____  (staplat bråk, förläng)

**2** Beräkna med förlängning [k1 Förl N1 g2 · NN 193, NN 194] ‹div-rakna:sma›

a) 8,75 / 0,7 = (____) / (____) = ____ / ____ = ____  (staplat bråk, förläng)

b) 2,268 / 0,09 = (____) / (____) = ____ / ____ = ____  (staplat bråk, förläng)

c) 72,6 / 0,06 = (____) / (____) = ____ / ____ = ____  (staplat bråk, förläng)

d) 5,04 / 0,08 = (____) / (____) = ____ / ____ = ____  (staplat bråk, förläng)

**3** Beräkna med förlängning [k1 Förl N1 g3 · NN 195, HH 172] ‹div-rakna:sma›

a) 20 / 0,8 = (____) / (____) = ____ / ____ = ____  (staplat bråk, förläng)

b) 24,56 / 0,4 = (____) / (____) = ____ / ____ = ____  (staplat bråk, förläng)

c) 3,15 / 0,003 = (____) / (____) = ____ / ____ = ____  (staplat bråk, förläng)

d) 0,63 / 0,7 = (____) / (____) = ____ / ____ = ____  (staplat bråk, förläng)

**4** Beräkna med förlängning [k1 Förl N2 g2 · HH 175, HH 181] ‹div-rakna:sma›

a) 3,90 / 0,13 = (____) / (____) = ____ / ____ = ____  (staplat bråk, förläng)

b) 0,64 / 0,016 = (____) / (____) = ____ / ____ = ____  (staplat bråk, förläng)

c) 480 / 0,12 = (____) / (____) = ____ / ____ = ____  (staplat bråk, förläng)

d) 90 / 0,15 = (____) / (____) = ____ / ____ = ____  (staplat bråk, förläng)

**5** Hur mycket är x? [k1 Förl N2 g1 · NN 198, PP 1506] ‹div-rakna:sma›

a) __ / 0,1 = 19  (staplat bråk, lucka)

b) __ / 0,5 = 2  (staplat bråk, lucka)

c) 10 / __ = 50  (staplat bråk, lucka)

d) __ / 0,3 = 16  (staplat bråk, lucka)

## Blad 2B

**1** Beräkna med förlängning [k1 Förl N1 g1 · NN 190, NN 191, LL 2067] ‹div-rakna:sma›

a) 73,8 / 0,6 = (____) / (____) = ____ / ____ = ____  (staplat bråk, förläng)

b) 245 / 0,5 = (____) / (____) = ____ / ____ = ____  (staplat bråk, förläng)

c) 25,2 / 0,07 = (____) / (____) = ____ / ____ = ____  (staplat bråk, förläng)

d) 61,6 / 0,08 = (____) / (____) = ____ / ____ = ____  (staplat bråk, förläng)

**2** Beräkna med förlängning [k1 Förl N1 g2 · NN 193, NN 194] ‹div-rakna:sma›

a) 9,45 / 0,3 = (____) / (____) = ____ / ____ = ____  (staplat bråk, förläng)

b) 3,276 / 0,07 = (____) / (____) = ____ / ____ = ____  (staplat bråk, förläng)

c) 84,6 / 0,02 = (____) / (____) = ____ / ____ = ____  (staplat bråk, förläng)

d) 5,22 / 0,03 = (____) / (____) = ____ / ____ = ____  (staplat bråk, förläng)

**3** Beräkna med förlängning [k1 Förl N1 g3 · NN 195, HH 172] ‹div-rakna:sma›

a) 30 / 0,6 = (____) / (____) = ____ / ____ = ____  (staplat bråk, förläng)

b) 18,48 / 0,3 = (____) / (____) = ____ / ____ = ____  (staplat bråk, förläng)

c) 4,25 / 0,005 = (____) / (____) = ____ / ____ = ____  (staplat bråk, förläng)

d) 0,72 / 0,9 = (____) / (____) = ____ / ____ = ____  (staplat bråk, förläng)

**4** Beräkna med förlängning [k1 Förl N2 g2 · HH 175, HH 181] ‹div-rakna:sma›

a) 4,8 / 0,16 = (____) / (____) = ____ / ____ = ____  (staplat bråk, förläng)

b) 0,72 / 0,018 = (____) / (____) = ____ / ____ = ____  (staplat bråk, förläng)

c) 560 / 0,14 = (____) / (____) = ____ / ____ = ____  (staplat bråk, förläng)

d) 75 / 0,25 = (____) / (____) = ____ / ____ = ____  (staplat bråk, förläng)

**5** Hur mycket är x? [k1 Förl N2 g1 · NN 198, PP 1506] ‹div-rakna:sma›

a) __ / 0,1 = 27  (staplat bråk, lucka)

b) __ / 0,2 = 6  (staplat bråk, lucka)

c) 12 / __ = 60  (staplat bråk, lucka)

d) __ / 0,4 = 15  (staplat bråk, lucka)

### Facit Blad 2

**Blad 2A**

**1** a) (55,2 · 10) / (0,3 · 10) = 552 / 3 = 184   b) (328 · 10) / (0,4 · 10) = 3280 / 4 = 820   c) (44,1 · 100) / (0,03 · 100) = 4410 / 3 = 1470   d) (52,4 · 100) / (0,04 · 100) = 5240 / 4 = 1310

**2** a) (8,75 · 10) / (0,7 · 10) = 87,5 / 7 = 12,5   b) (2,268 · 100) / (0,09 · 100) = 226,8 / 9 = 25,2   c) (72,6 · 100) / (0,06 · 100) = 7260 / 6 = 1210   d) (5,04 · 100) / (0,08 · 100) = 504 / 8 = 63

**3** a) (20 · 10) / (0,8 · 10) = 200 / 8 = 25   b) (24,56 · 10) / (0,4 · 10) = 245,6 / 4 = 61,4   c) (3,15 · 1000) / (0,003 · 1000) = 3150 / 3 = 1050   d) (0,63 · 10) / (0,7 · 10) = 6,3 / 7 = 0,9

**4** a) (3,9 · 100) / (0,13 · 100) = 390 / 13 = 30   b) (0,64 · 1000) / (0,016 · 1000) = 640 / 16 = 40   c) (480 · 100) / (0,12 · 100) = 48 000 / 12 = 4000   d) (90 · 100) / (0,15 · 100) = 9000 / 15 = 600

**5** a) 1,9   b) 1   c) 0,2   d) 4,8

**Blad 2B**

**1** a) (73,8 · 10) / (0,6 · 10) = 738 / 6 = 123   b) (245 · 10) / (0,5 · 10) = 2450 / 5 = 490   c) (25,2 · 100) / (0,07 · 100) = 2520 / 7 = 360   d) (61,6 · 100) / (0,08 · 100) = 6160 / 8 = 770

**2** a) (9,45 · 10) / (0,3 · 10) = 94,5 / 3 = 31,5   b) (3,276 · 100) / (0,07 · 100) = 327,6 / 7 = 46,8   c) (84,6 · 100) / (0,02 · 100) = 8460 / 2 = 4230   d) (5,22 · 100) / (0,03 · 100) = 522 / 3 = 174

**3** a) (30 · 10) / (0,6 · 10) = 300 / 6 = 50   b) (18,48 · 10) / (0,3 · 10) = 184,8 / 3 = 61,6   c) (4,25 · 1000) / (0,005 · 1000) = 4250 / 5 = 850   d) (0,72 · 10) / (0,9 · 10) = 7,2 / 9 = 0,8

**4** a) (4,8 · 100) / (0,16 · 100) = 480 / 16 = 30   b) (0,72 · 1000) / (0,018 · 1000) = 720 / 18 = 40   c) (560 · 100) / (0,14 · 100) = 56 000 / 14 = 4000   d) (75 · 100) / (0,25 · 100) = 7500 / 25 = 300

**5** a) 2,7   b) 1,2   c) 0,2   d) 6

## Blad 3A

**1** [k1 Lästal 2 · PP 1515, GG 1167] ‹div-rakna:sma›

Algot har plockat 9 liter lingon. Han vill lägga bären i påsar som rymmer 0,5 liter. Hur många påsar behöver Algot? Svara i antal påsar.

**2** [k1 Lästal 3 · LL 2071] ‹div-rakna:sma›

Josefine ska hälla upp 18 liter saft i flaskor som rymmer 0,3 liter. Hur många flaskor behöver hon? Svara i antal flaskor.

**3** [PP 1518, LL 2104] ‹div-rakna:sma›

4 liter mjölk kostar 51,60 kr. Vad kostar en liter?

**4** [PP 1510, PP 1520] ‹div-rakna:sma›

En ståltråd är 7,2 m lång. Den klipps i bitar som är 0,8 m långa. Hur många bitar blir det?

**5** [GG 1169, PP 1521] ‹div-rakna:sma›

En flaska rymmer 1,5 liter saft. Hur många glas på 0,25 liter kan man hälla upp?

## Blad 3B

**1** [k1 Lästal 2 · PP 1515, GG 1167] ‹div-rakna:sma›

Sara har plockat 6 liter blåbär. Hon vill lägga bären i burkar som rymmer 0,4 liter. Hur många burkar behöver Sara? Svara i antal burkar.

**2** [k1 Lästal 3 · LL 2071] ‹div-rakna:sma›

Omar ska hälla upp 14 liter juice i glas som rymmer 0,2 liter. Hur många glas behöver han? Svara i antal glas.

**3** [PP 1518, LL 2104] ‹div-rakna:sma›

6 meter tyg kostar 88,20 kr. Vad kostar en meter?

**4** [PP 1510, PP 1520] ‹div-rakna:sma›

Ett rep är 8,4 m långt. Det klipps i bitar som är 0,6 m långa. Hur många bitar blir det?

**5** [GG 1169, PP 1521] ‹div-rakna:sma›

En kanna rymmer 2,4 liter. Hur många glas på 0,3 liter kan man hälla upp?

### Facit Blad 3

**Blad 3A**

**1** 18 påsar

**2** 60 flaskor

**3** 12,9 kr

**4** 9 bitar

**5** 6 glas

**Blad 3B**

**1** 15 burkar

**2** 70 glas

**3** 14,7 kr

**4** 14 bitar

**5** 8 glas

## Blad 4A

**1** Beräkna med förlängning [k1 Förl N3 g1 · HH 198] ‹div-rakna:sma›

a) 900 · 0,4 / 0,03 = ____ / ____ = (____) / (____) = ____ / ____ = ____  (staplat bråk, förläng)

b) 0,04 · 0,4 / 0,02 = ____ / ____ = (____) / (____) = ____ / ____ = ____  (staplat bråk, förläng)

c) 0,1 · 6,3 / 0,3 · 0,3 = ____ / ____ = (____) / (____) = ____ / ____ = ____  (staplat bråk, förläng)

d) 0,0001 / 0,5 · 0,05 = ____ / ____ = (____) / (____) = ____ / ____ = ____  (staplat bråk, förläng)

**2** Beräkna [k1 Små g4 · HH 198] ‹div-rakna:sma›

a) 0,8 · 0,4 / 0,2 = ____  (staplat bråk)

b) 0,8 · 0,3 / 0,1 = ____  (staplat bråk)

**3** Talet x är större än 1. Ordna uttrycken i storleksordning, börja med det största. [k1 Förl N3 g2 · PP 1525, LL T2:1-4] ‹div-rakna:sma›

x / 0,5   x / 10   x / 0,25   x / 0,02

**4** [HH 177, PP 1523] ‹div-rakna:sma›

Adam räknar 1,8 / 0,06 = 3. Vilket är rätt?

A) 1,8 / 0,06 = 0,3   B) 1,8 / 0,06 = 30   C) Adam har rätt   D) 1,8 / 0,06 = 300

**5** Skriv <, > eller = [JJ 111, PP 1525] ‹div-rakna:sma›

a) 12 / 0,5  ▢  12

b) 3,6 / 0,9  ▢  0,36 / 0,09

c) 8 / 4  ▢  8 / 0,4

**6** [GG 1170, PP 1522] ‹div-rakna:sma›

En påse ris väger 2 kg. En portion är 0,08 kg. Hur många portioner räcker 3 påsar till?

## Blad 4B

**1** Beräkna med förlängning [k1 Förl N3 g1 · HH 198] ‹div-rakna:sma›

a) 700 · 0,6 / 0,07 = ____ / ____ = (____) / (____) = ____ / ____ = ____  (staplat bråk, förläng)

b) 0,06 · 0,9 / 0,09 = ____ / ____ = (____) / (____) = ____ / ____ = ____  (staplat bråk, förläng)

c) 0,2 · 5,4 / 0,6 · 0,6 = ____ / ____ = (____) / (____) = ____ / ____ = ____  (staplat bråk, förläng)

d) 0,0003 / 0,6 · 0,025 = ____ / ____ = (____) / (____) = ____ / ____ = ____  (staplat bråk, förläng)

**2** Beräkna [k1 Små g4 · HH 198] ‹div-rakna:sma›

a) 0,6 · 0,7 / 0,5 = ____  (staplat bråk)

b) 0,9 · 0,6 / 0,1 = ____  (staplat bråk)

**3** Talet x är större än 1. Ordna uttrycken i storleksordning, börja med det största. [k1 Förl N3 g2 · PP 1525, LL T2:1-4] ‹div-rakna:sma›

x / 0,4   x / 5   x / 0,04   x / 0,8

**4** [HH 177, PP 1523] ‹div-rakna:sma›

Theo räknar 2,8 / 0,07 = 400. Vilket är rätt?

A) Theo har rätt   B) 2,8 / 0,07 = 4   C) 2,8 / 0,07 = 40   D) 2,8 / 0,07 = 0,4

**5** Skriv <, > eller = [JJ 111, PP 1525] ‹div-rakna:sma›

a) 2,8 / 0,7  ▢  0,28 / 0,07

b) 16 / 0,8  ▢  16

c) 6 / 3  ▢  6 / 0,3

**6** [GG 1170, PP 1522] ‹div-rakna:sma›

En säck mjöl väger 5 kg. En limpa behöver 0,4 kg mjöl. Hur många limpor räcker 2 säckar till?

### Facit Blad 4

**Blad 4A**

**1** a) 360 / 0,03 = (360 · 100) / (0,03 · 100) = 36 000 / 3 = 12 000   b) 0,016 / 0,02 = (0,016 · 100) / (0,02 · 100) = 1,6 / 2 = 0,8   c) 0,63 / 0,09 = (0,63 · 100) / (0,09 · 100) = 63 / 9 = 7   d) 0,0001 / 0,025 = (0,0001 · 1000) / (0,025 · 1000) = 0,1 / 25 = 0,004

**2** a) 1,6   b) 2,4

**3** x / 0,02   x / 0,25   x / 0,5   x / 10

**4** B

**5** a) >   b) =   c) <

**6** 75 portioner

**Blad 4B**

**1** a) 420 / 0,07 = (420 · 100) / (0,07 · 100) = 42 000 / 7 = 6000   b) 0,054 / 0,09 = (0,054 · 100) / (0,09 · 100) = 5,4 / 9 = 0,6   c) 1,08 / 0,36 = (1,08 · 100) / (0,36 · 100) = 108 / 36 = 3   d) 0,0003 / 0,015 = (0,0003 · 1000) / (0,015 · 1000) = 0,3 / 15 = 0,02

**2** a) 0,84   b) 5,4

**3** x / 0,04   x / 0,4   x / 0,8   x / 5

**4** C

**5** a) =   b) >   c) <

**6** 25 limpor

---

# Moment 3 Stora och små tal

## Blad 1A

**1** Förläng så att nämnaren blir ett heltal. Skriv mellanleden. [NN 193, NN 194, NN 195, HH 181] ‹div-rakna:storasma›

a) 600 / 0,03 = (____) / (____) = ____ / ____ = ____  (staplat bråk, förläng)

b) 4500 / 0,9 = (____) / (____) = ____ / ____ = ____  (staplat bråk, förläng)

c) 1200 / 0,04 = (____) / (____) = ____ / ____ = ____  (staplat bråk, förläng)

d) 360 / 0,12 = (____) / (____) = ____ / ____ = ____  (staplat bråk, förläng)

**2** Förkorta så att nämnaren blir ett ental. Skriv mellanledet. [k1 Små g4 · NN 180, NN 196] ‹div-rakna:storasma›

a) 1,5 / 50 = ____ = ____

b) 2,4 / 60 = ____ = ____

c) 4,5 / 500 = ____ = ____

d) 0,36 / 300 = ____ = ____

**3** Beräkna [k1 Stora g3 · HH 198, GG 1111] ‹div-rakna:storasma›

a) 0,5 · 8 / 0,25 = ____  (staplat bråk)

b) 300 · 100 / 0,5 = ____  (staplat bråk)

c) 90 000 · 0,05 / 45 = ____  (staplat bråk)

d) 30 · 1000 / 20 = ____  (staplat bråk)

**4** [NN 196, NN 198 (blandat)] ‹div-rakna:storasma›

a) Vilket mellanled passar till 900 / 0,03?

A) 9000 / 3   B) 90 000 / 3   C) 900 / 3   D) 90 / 3

b) 2000 / 0,4 = ____

c) __ / 0,04 = 500

## Blad 1B

**1** Förläng så att nämnaren blir ett heltal. Skriv mellanleden. [NN 193, NN 194, NN 195, HH 181] ‹div-rakna:storasma›

a) 800 / 0,02 = (____) / (____) = ____ / ____ = ____  (staplat bråk, förläng)

b) 5600 / 0,7 = (____) / (____) = ____ / ____ = ____  (staplat bråk, förläng)

c) 2700 / 0,09 = (____) / (____) = ____ / ____ = ____  (staplat bråk, förläng)

d) 480 / 0,16 = (____) / (____) = ____ / ____ = ____  (staplat bråk, förläng)

**2** Förkorta så att nämnaren blir ett ental. Skriv mellanledet. [k1 Små g4 · NN 180, NN 196] ‹div-rakna:storasma›

a) 2,1 / 70 = ____ = ____

b) 3,6 / 400 = ____ = ____

c) 5,6 / 80 = ____ = ____

d) 0,48 / 200 = ____ = ____

**3** Beräkna [k1 Stora g3 · HH 198, GG 1111] ‹div-rakna:storasma›

a) 0,4 · 9 / 0,12 = ____  (staplat bråk)

b) 200 · 100 / 0,4 = ____  (staplat bråk)

c) 80 000 · 0,03 / 40 = ____  (staplat bråk)

d) 40 · 1000 / 25 = ____  (staplat bråk)

**4** [NN 196, NN 198 (blandat)] ‹div-rakna:storasma›

a) Vilket mellanled passar till 700 / 0,02?

A) 7000 / 2   B) 70 000 / 2   C) 700 / 2   D) 70 / 2

b) 3000 / 0,6 = ____

c) __ / 0,05 = 600

### Facit Blad 1

**Blad 1A**

**1** a) (600 · 100) / (0,03 · 100) = 60 000 / 3 = 20 000   b) (4500 · 10) / (0,9 · 10) = 45 000 / 9 = 5000   c) (1200 · 100) / (0,04 · 100) = 120 000 / 4 = 30 000   d) (360 · 100) / (0,12 · 100) = 36 000 / 12 = 3000

**2** a) 0,15 / 5 = 0,03   b) 0,24 / 6 = 0,04   c) 0,045 / 5 = 0,009   d) 0,0036 / 3 = 0,0012

**3** a) 16   b) 60 000   c) 100   d) 1500

**4** a) B   b) 5000   c) 20

**Blad 1B**

**1** a) (800 · 100) / (0,02 · 100) = 80 000 / 2 = 40 000   b) (5600 · 10) / (0,7 · 10) = 56 000 / 7 = 8000   c) (2700 · 100) / (0,09 · 100) = 270 000 / 9 = 30 000   d) (480 · 100) / (0,16 · 100) = 48 000 / 16 = 3000

**2** a) 0,21 / 7 = 0,03   b) 0,036 / 4 = 0,009   c) 0,56 / 8 = 0,07   d) 0,0048 / 2 = 0,0024

**3** a) 30   b) 50 000   c) 60   d) 1600

**4** a) B   b) 5000   c) 30

## Blad 2A

**1** Du vet att 72 / 8 = 9. Beräkna. [NN 199, NN 200, HH 191] ‹div-rakna:storasma›

a) 7200 / 0,8 = ____

b) 0,72 / 80 = ____

c) 720 / 0,08 = ____

d) 7,2 / 800 = ____

**2** [NN 196, NN 197 (blandat)] ‹div-rakna:storasma›

a) 65 000 / 0,5 = ____ = ____

b) 3,2 / 400 = ____ = ____

c) 840 / 0,7 = ____ = ____

**3** [HH 204] ‹div-rakna:storasma›

600 / 0,2 = 120   Sant / Falskt

## Blad 2B

**1** Du vet att 63 / 7 = 9. Beräkna. [NN 199, NN 200, HH 191] ‹div-rakna:storasma›

a) 6300 / 0,7 = ____

b) 0,63 / 70 = ____

c) 630 / 0,07 = ____

d) 6,3 / 700 = ____

**2** [NN 196, NN 197 (blandat)] ‹div-rakna:storasma›

a) 45 000 / 0,9 = ____ = ____

b) 2,8 / 700 = ____ = ____

c) 960 / 0,8 = ____ = ____

**3** [HH 204] ‹div-rakna:storasma›

800 / 0,4 = 2000   Sant / Falskt

### Facit Blad 2

**Blad 2A**

**1** a) 9000   b) 0,009   c) 9000   d) 0,009

**2** a) 650 000 / 5 = 130 000   b) 0,032 / 4 = 0,008   c) 8400 / 7 = 1200

**3** Falskt

**Blad 2B**

**1** a) 9000   b) 0,009   c) 9000   d) 0,009

**2** a) 450 000 / 9 = 50 000   b) 0,028 / 7 = 0,004   c) 9600 / 8 = 1200

**3** Sant

## Blad 3A

**1** [LL 2072] ‹div-rakna:storasma›

Ett frimärke väger 0,04 g. Hur många frimärken väger tillsammans 200 g?

**2** [GG 1159] ‹div-rakna:storasma›

En enkrona är 1,8 mm tjock. Hur många enkronor ligger i en stapel som är 900 mm hög?

**3** [HH 174, LL 2074] ‹div-rakna:storasma›

Ett staket är 1 500 m långt. Det byggs av sektioner som är 2,5 m långa. Hur många sektioner behövs?

**4** [LL 2104, NN 167] ‹div-rakna:storasma›

En euro kostar 11,5 kr. Hur många euro får man för 4 600 kr?

**5** [NN 173, GG 1120] ‹div-rakna:storasma›

Ett band tjänar 0,05 kr varje gång deras låt spelas. Bandet har tjänat 400 000 kr på låten. Hur många gånger har den spelats?

## Blad 3B

**1** [LL 2072] ‹div-rakna:storasma›

Ett blomblad väger 0,02 g. Hur många blomblad väger tillsammans 150 g?

**2** [GG 1159] ‹div-rakna:storasma›

En tiokrona är 2,5 mm tjock. Hur många tiokronor ligger i en stapel som är 600 mm hög?

**3** [HH 174, LL 2074] ‹div-rakna:storasma›

En mur är 900 m lång. Den byggs av block som är 1,2 m långa. Hur många block behövs?

**4** [LL 2104, NN 167] ‹div-rakna:storasma›

En dollar kostar 10,4 kr. Hur många dollar får man för 5 200 kr?

**5** [NN 173, GG 1120] ‹div-rakna:storasma›

En artist tjänar 0,03 kr varje gång hennes låt spelas. Hon har tjänat 600 000 kr på låten. Hur många gånger har den spelats?

### Facit Blad 3

**Blad 3A**

**1** 5000 frimärken

**2** 500 enkronor

**3** 600 sektioner

**4** 400 euro

**5** 8 000 000 gånger

**Blad 3B**

**1** 7500 blomblad

**2** 240 tiokronor

**3** 750 block

**4** 500 dollar

**5** 20 000 000 gånger

## Blad 4A

**1** [PP 1523, HH 196] ‹div-rakna:storasma›

Nora räknar 300 / 0,06 = 18. Vilket är rätt?

A) 300 / 0,06 = 50   B) Nora har rätt   C) 300 / 0,06 = 5000   D) 300 / 0,06 = 500

**2** Skriv <, > eller = [HH 186, LL T2:1-4] ‹div-rakna:storasma›

a) 400 / 0,8  ▢  4000 / 8

b) 60 / 0,3  ▢  6000 / 300

c) 2,4 / 600  ▢  0,24 / 6

**3** Ordna kvoterna efter storlek. Börja med den minsta. [KK A7, LL T2:1-4] ‹div-rakna:storasma›

600 / 0,2   600 / 20   6 / 200   60 / 0,002

**4** [GG 1174, GG 1175] ‹div-rakna:storasma›

Ett tal dividerades med 0,04 och svaret blev 2 500. Vilket var talet? ____

**5** [HH 197] ‹div-rakna:storasma›

En tusenlapp väger 0,8 g. En väska med tusenlappar väger 2 400 g. Väskan väger 400 g när den är tom. Hur många tusenlappar ligger i väskan?

## Blad 4B

**1** [PP 1523, HH 196] ‹div-rakna:storasma›

Vide räknar 700 / 0,04 = 28. Vilket är rätt?

A) 700 / 0,04 = 17 500   B) 700 / 0,04 = 1750   C) Vide har rätt   D) 700 / 0,04 = 175

**2** Skriv <, > eller = [HH 186, LL T2:1-4] ‹div-rakna:storasma›

a) 900 / 0,9  ▢  9000 / 9

b) 3,6 / 900  ▢  0,36 / 9

c) 80 / 0,2  ▢  8000 / 200

**3** Ordna kvoterna efter storlek. Börja med den minsta. [KK A7, LL T2:1-4] ‹div-rakna:storasma›

800 / 0,4   800 / 40   8 / 400   80 / 0,004

**4** [GG 1174, GG 1175] ‹div-rakna:storasma›

Ett tal dividerades med 0,05 och svaret blev 1 800. Vilket var talet? ____

**5** [HH 197] ‹div-rakna:storasma›

Ett mynt väger 2,5 g. En påse med mynt väger 1 600 g. Påsen väger 100 g när den är tom. Hur många mynt ligger i påsen?

### Facit Blad 4

**Blad 4A**

**1** C

**2** a) =   b) >   c) <

**3** 6 / 200   600 / 20   600 / 0,2   60 / 0,002

**4** 100

**5** 2500 tusenlappar

**Blad 4B**

**1** A

**2** a) =   b) <   c) >

**3** 8 / 400   800 / 40   800 / 0,4   80 / 0,004

**4** 90

**5** 600 mynt

---

## Kontroll med skript

- Facit: alla 248 deluppgifter på bladen, bankernas 24 och testens rader är räknade med exakta bråk. Mellanleden och förlängningsleden har samma värde som uttrycket. Luckorna är kontrollerade genom insättning, och flervalens och sant/falsk-radernas påståenden är räknade. Fel: inga.
- Kvoterna: alla 221 kvoter går jämnt ut eller är ändliga decimaltal (nämnaren i det förkortade bråket har bara faktorerna 2 och 5). Ingen avrundas.
- Inga nollor efter decimaltecknet i facit. "3,90" står kvar i en uppgiftstext, ordagrant ur förlängningsbladet (avsnitt 4).
- Flerval: varje fråga har exakt ett rätt alternativ. Rätt bokstav i A: {'A': 1, 'B': 3, 'C': 2}, i B: {'A': 2, 'B': 2, 'C': 1, 'D': 1}, i testen: {'B': 1, 'C': 1, 'D': 1}.
- A mot B: samma antal deluppgifter och samma typer i varje uppgift. Inga tal är gemensamma mellan A och B i samma uppgift utöver 0–12, tiopotenserna och 0,5 (metoden i Små tal B1:2). Rest: inga.
- Uttrycken: ingen kvot eller produkt finns två gånger i d7, och ingen finns på d5:s eller d6:s blad, i deras banker och test eller i bladet Decimaltal större än 1 (inga; 543 uttryck i de andra filerna). Alternativen i flerval och ordna räknas inte som uttryck.
- Löven: alla tre d7-löv har uppgifter på bladen och en bank, och alla finns i K1_TAXONOMI.

## 4 Avvikelser och förslag (byggs inte innan du godkänt)

1. **Tre moment**, ett per löv, som i d6 (skälen i avsnitt 3). Codes förslag var ett moment.
2. **Filmerna:** "Division med stora tal" på Stora tal, "Division med små tal" på Små tal, båda på Stora och små tal.
3. **Förlängningsbladets nivåer blir blad.** Nivå 1 och 2 blir Små tal Blad 2A, nivå 3 blir Blad 4A. Låset på nivå 3 och nyckeln `k1d7_naddNiva3_smaforl` försvinner; bladen är öppna som alla andra.
4. **Förlängningsraden rättas i dag mot den minsta faktorn**, inte på värde: en elev som förlänger 55,2 / 0,3 med 100 i stället för 10 får fel, fast ledet har samma värde. Förslag: rätta ledet på värde och godta varje faktor som ger ett heltal i nämnaren. Raden används för all förlängning i d7, också i Stora och små tal. Alternativet är mellanledet "5 / 0,1 = 50 / 1" som i d5, som redan rättas på värde men inte visar förlängningen.
5. **Blandat i Stora och små tal Blad 2** använder mellanledet rättat på värde (inte förlängningsraden), så att eleven själv väljer att förkorta eller förlänga.
6. **Stora tals grupp 3** (staplade bråk med produkter) flyttas till Stora och små tal Blad 1A, och **Små tals 1,5 / 50** flyttas till Stora och små tal Blad 1A med ett mellanled (0,15 / 5). Små tals två staplade bråk följer med till Små tal Blad 4A.
7. **Rader av d5:s typ** står ordagrant i variant A som en brygga från d5: 90 000 / 300, 600 000 / 200, 12 / 0,1, 19,76 / 0,1, 43 / 0,01, 7,6 / 0,1, 0,6 / 0,1 och poolen (35 000 / 100). Förslag: behåll, som i d6.
8. **Två lästal stryks** (chokladbitarna och sjön), eftersom de är multiplikation.
9. **Rubriken "Hur mycket är x?"** står över rader som har en lucka, inte ett x. Förslag: "Vilket tal saknas?", som i d5 och d6. Rubriken "Talet x är större än 1. Ordna uttrycken …" behåller sitt x, eftersom raderna har det.
10. **"3,90 / 0,13"** i förlängningsbladet har en nolla efter decimaltecknet i uppgiftstexten. Förslag: skriv 3,9.
11. **Små tal Blad 2** har ingen blandad uppgift sist: förlängningsbladets fem grupper fyller bladet (20 rader). Förslag: behåll.
12. **Kopian av d5**, generatorerna, introt och exemplet tas bort ur `blad-k1-d7.js` när d7 flyttas. Provbyggartestet ersätts av de tre Test 1; `div-rakna:storasma` får sitt första test.
