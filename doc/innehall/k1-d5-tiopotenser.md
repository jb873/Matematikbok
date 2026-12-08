<!--
KÄLLA: taluppfattningschatten 2026-12-08, k1-d5-tiopotenser.md. Facit kontrollräknat av ramverkschatten 2026-12-08: alla blad, A och B (grundbladen jämförda ordagrant mot blad-k1-d5.js). Fel: inga.
ÄNDRINGAR: avsnitt 4 punkt 8 (Byta enhet) struken enligt Joachims beslut 2026-12-08. I övrigt oförändrad.
PLACERING: doc/innehall/k1-d5-tiopotenser.md
-->

# Kapitel 1 åk 7 – d5 Multiplikation och division med 10, 100 och 1000, nytt format

Underlag: Codes inventering (`doc/k1-migrering-forslag.md`, d5), de gamla bladen i `js/motor/blad/blad-k1-d5.js` och analyserna av de fotade sjuanböckerna. Alla tolv analyserade böcker har typen. Flest uppgifter har II och OO Matte Direkt, PP Vektor, NN Matematikboken X, LL Formula och GG Modul.

Bokkoder som i d1–d4. Beteckningar: [k1 Mult grund g1] = dagens grundblad Multiplikation med 10, 100 och 1000, grupp 1; ‹mult-rakna:pow10› = lövet. "____" är en ruta, "__" en lucka. Hakparentesen och lövet visas inte för eleven.

---

## 1 Analys

### 1.1 Böckerna

**Multiplikation med 10, 100 och 1000**

| Nr | Uppgiftstyp | Förlagor | Antal | Format |
|---|---|---|---|---|
| M1 | Beräkna · 10, 100, 1000 (heltal och decimaltal) | GG 1091, 1092, 1101, 1102; HH 127, 128, 139, 140; II G40, G41, G42, D9, B40–B43; JJ 22, 23, 24; KK 92, 93, 99; LL 2119, 2120, 2128; MM 20, 27; NN 87, 90, 94, 96–99; OO G73, G74, D13, B59, B60, B61; PP 1305, 1307, 1313, 1719; QQ 46, 47, 48, D9, B31–B37 | 55 | skriv tal |
| M2 | Vilket tal saknas (__ · 4,5 = 45, 6,9 · __ = 6 900) | QQ 49, 50; PP 1309, 1315, 1721, 1505, 1513, 1733; MM 21, M3:20; HH 265 | 11 | lucka / välj |
| M3 | Vad blir siffrans värde när talet multipliceras med 10, 100, 1000 | II G39; OO G72; PP 1302, 1303, 1311, 1312; HH 156 | 7 | skriv tal (+ fritext) |
| M4 | Tiotal gånger hundratal eller tusental (30 · 50, 80 · 70 = 56 · 10 · 10) | HH 166; MM 32, M4:9; GG 1113, 1114 | 5 | skriv tal |
| M5 | Multiplicera med 0,1 och 0,01 | JJ 26, 35; LL 2125, 2178, 2179, 2180, 2181, 2182; KK 104 | 9 | skriv tal |
| M6 | Negativa tal gånger 10, 100, 1000 | – | 0 | – |
| M7 | Påståenden: · 0,1 är samma som / 10, · 0,01 = / 100 | JJ S2.2, KT2, KT6 | 3 | flerval |
| M8 | Lästal ett steg (cykla 10 dagar, häften, steg, bensin per mil, en tiondel av priset) | II G45, G46, B48; OO G77, G78, B63; JJ 27, 28, 29, 33, 34; MM 23, 24, 25, 26, 30; NN 89, 103, 104, 105; GG 1288; LL 2124; PP 1413 | 23 | skriv tal + enhet |
| M9 | Hitta felet (Stella: 5,3 · 10 = 5,30) | PP 1320; GG CM | 2 | ja/nej + fritext |
| M10 | Jämför uttryck, samma värde | KK 113; JJ KT2 | 2 | para ihop / flerval |
| M11 | Flera steg i följd (· 10 och sedan · 100) | LL 2167, 2168, 2169, 2170, 2171, 2172, 2175, 2187 | 8 | skriv tal |
| M12 | Bakåträkning (multiplicerade med 0,1 och fick …) | JJ KT16; KK TM30 | 2 | skriv tal |
| M13 | Lästal i två steg | GG 1085, 1086; JJ 42, 43 | 4 | skriv tal + enhet |
| M14 | Fyll i tabell · 10 … · 0,01 | KK 90, TM23, 104, TM24; GG 1155, 1156 | 6 | fyll i tabell |
| M15 | · 5 som · 10 och halvera | II G47; OO G79, R25, R27; MM 33; QQ 53 | 6 | skriv tal |
| M16 | Byt enhet (km → m, g → kg, cl → l), prefix | GG 1121–1125, 1131–1133, 1137, 1138, 1141–1146; KK 76, 77, 78, 82–88; PP 1403–1409, 1412, 1414–1420, 1423–1427; QQ 61, 62, 63, 67, 71, 72; LL 2132–2142, 2188–2195 | 71 | lucka / skriv tal |
| M17 | Prioriteringsregeln med · 10 (0,4 · 100 − 225 / 10) | HH 132, 143, 154 | 3 | skriv tal |
| M18 | Talföljd · 10 och / 10 | LL 1090, 1104 | 2 | skriv tal |

**Division med 10, 100 och 1000**

| Nr | Uppgiftstyp | Förlagor | Antal | Format |
|---|---|---|---|---|
| D1 | Beräkna / 10, 100, 1000 (heltal och decimaltal) | GG 1096, 1097, 1098, 1103, 1104; II G49, G50, G51, D10, B44–B47; JJ 25; LL 2121, 2122, 2126; MM 22, 27; NN 88, 91, 92, 95–99; OO G83, G84, D14, B64, B65; PP 1306, 1308, 1314, 1720; QQ 54, 55, D10 | 39 | skriv tal |
| D2 | Vilket tal saknas i division (__ / 1000 = 1,7; 1 / __ = 100) | PP 1506, 1514, 1734; HH 321 | 4 | lucka |
| D3 | Vad blir siffrans värde när talet divideras med 10, 100, 1000 | II G48; OO G82 | 2 | skriv |
| D4 | Förkorta med 10 och 100 (800 / 40, 60 000 / 400) | HH 170, 175, 176, 181, 183, 188; GG 1113, 1118 | 8 | skriv tal |
| D5 | Dividera med 0,1 och 0,01 (förläng) | JJ 25, 26; LL 2127; NN 196, 197 | 5 | skriv tal |
| D6 | Negativa tal delat med 10, 100, 1000 | – | 0 | – |
| D7 | Lästal division (tiopack, 1000 pennor, bitar à 0,1 m, bensin per mil, dela lika) | II G54; OO G87, B66, B68; PP 1507, 1510, 1515, 1518, 1520, 1521, 1522; QQ 59; NN 93; MM 25 | 14 | skriv tal + enhet |
| D8 | Kombinerat · och / (0,508 · 100 / 10) | GG 1111; NN 100; LL 2175, 2187 | 4 | skriv tal |
| D9 | Hitta felet (Lukas: en tiondel av 50 som 50 / 0,1) | HH 196; PP 1523 | 2 | ja/nej + fritext |
| D10 | Ordna kvoter (30 / 10, 30 / 0,1 …) | GG 1157 | 1 | skriv |
| D11 | Bakåträkning (dividerade med 0,01 och fick …) | LL 2186; GG 1256 | 2 | skriv tal |
| D12 | Fel räknesätt: · 10 i stället för / 10, hur många gånger för stort | JJ BL51 | 1 | skriv tal |
| D13 | Para ihop uttryck med samma värde (4 · 0,1 = 4 / 10, 5 / 0,1 = 5 · 10) | KK 113; PP 1526 | 2 | para ihop (+ fritext) |
| D14 | / 5 som / 10 och dubbla | II G55; OO G88; QQ 60 | 3 | skriv tal |
| D15 | A · 1000 = B, A / 1000 = C: är B en miljon gånger C | HH 201 | 1 | ja/nej + motivera |
| D16 | Saffran 0,5 g med kilopris 36 000 kr; myra 0,1 m/s | PP 1524, 1527, 1528 | 3 | skriv tal |

### 1.2 De gamla bladen

Sidan visar i dag tre blad: Multiplikation med 10, 100 och 1000, Division med 10, 100 och 1000 och Test. Båda räknebladen visar grundbladet vid första besöket och sedan generatorn. Inget blad loggar.

- **Multiplikation (11 rader).** Grupp 1 och 2 är heltal och decimaltal gånger 10, 100 och 1000, med tiopotensen först eller sist. Grupp 3 är vilket tal som saknas, med luckan på fyra platser. Det fungerar: stegringen från heltal till decimaltal till lucka är bokens, och luckorna tränar sambandet åt båda hållen. Allt följer med ordagrant.
- **Division (16 rader).** Grupp 1–3 som multiplikationen. Grupp 4 blandar · och / i staplade bråk och har luckor i täljare och nämnare. Det är kapitlets svåraste grupp och står i dag först efter tre lätta grupper. Allt följer med ordagrant; grupp 4 flyttas till Blad 4 (ökad svårighet).
- **Test (12 rader).** Blandar · och / med 10, 100 och 1000. Tio rader följer med till de nya testen; två stryks för att de står ordagrant på Blad 1A.
- **Stora tal, Små tal, Stora och små tal med mellanled, Problemuppgifter.** Kopior av d6:s blad. d5-sidan ritar dem aldrig. Originalen finns i d6 och följer med där; de flyttas inte hit. Två idéer tas ändå till d5: luckan "200 · __ = 60 000" (M1 B2:4) och mellanledet utan nollor, "60 · 0,3: 6 · 3" (M1 B2:1 skriver nollorna som en tiopotens, 3 · 4 · 1000).
- **Generatorerna** (A = lugn, B = bred) flyttas inte (B3). B-varianterna på bladen är författade.

## 2 Täckning

### 2.1 Böckernas typer

**Multiplikation med 10, 100 och 1000**

| Nr | Uppgiftstyp | Hamnar i, eller stryks med skäl |
|---|---|---|
| M1 | Beräkna · 10, 100, 1000 (heltal och decimaltal) | M1 B1:1, B1:2, B1:4b |
| M2 | Vilket tal saknas (__ · 4,5 = 45, 6,9 · __ = 6 900) | M1 B1:3, B1:4c, B2:4, B4:5 |
| M3 | Vad blir siffrans värde när talet multipliceras med 10, 100, 1000 | M1 B1:4a, som flerval. Fritexten (förklara) stryks. |
| M4 | Tiotal gånger hundratal eller tusental (30 · 50, 80 · 70 = 56 · 10 · 10) | M1 B2:1, med mellanled. Faktorer med två siffror skilda från noll (23 · 2000) och decimaltal (400 · 0,6, HH 180, NN 112–117) hör till d6. |
| M5 | Multiplicera med 0,1 och 0,01 | M1 B2:2 |
| M6 | Negativa tal gånger 10, 100, 1000 | [författad] M1 B2:3. Skäl: din beställning; ingen av böckerna har typen i sjuans kapitel. Negativa tal är d3, före d5. |
| M7 | Påståenden: · 0,1 är samma som / 10, · 0,01 = / 100 | M1 B2:4c och M2 B2:4c som sant/falskt |
| M8 | Lästal ett steg (cykla 10 dagar, häften, steg, bensin per mil, en tiondel av priset) | M1 B3:1–6 |
| M9 | Hitta felet (Stella: 5,3 · 10 = 5,30) | M1 B4:1 som flerval |
| M10 | Jämför uttryck, samma värde | M1 B4:2 (teckenrutan), M2 B4:6 (para ihop) |
| M11 | Flera steg i följd (· 10 och sedan · 100) | M1 B4:3 |
| M12 | Bakåträkning (multiplicerade med 0,1 och fick …) | M1 B4:4 |
| M13 | Lästal i två steg | M1 B4:6, M2 B4:7 |
| M14 | Fyll i tabell · 10 … · 0,01 | stryks: samma räkningar som M1 B1:1 och B2:2. Tabellen ger ingen ny typ. |
| M15 | · 5 som · 10 och halvera | stryks: multiplikationsmetod, hör till d2 (dubbla och halvera). |
| M16 | Byt enhet (km → m, g → kg, cl → l), prefix | stryks: Joachim vill inte ha enhetsbyte i d5 (beslut 2026-12-08). |
| M17 | Prioriteringsregeln med · 10 (0,4 · 100 − 225 / 10) | stryks: hör till d2 Prioriteringsregeln. |
| M18 | Talföljd · 10 och / 10 | stryks: talföljder hör till d1. |

**Division med 10, 100 och 1000**

| Nr | Uppgiftstyp | Hamnar i, eller stryks med skäl |
|---|---|---|
| D1 | Beräkna / 10, 100, 1000 (heltal och decimaltal) | M2 B1:1, B1:2, B1:4b |
| D2 | Vilket tal saknas i division (__ / 1000 = 1,7; 1 / __ = 100) | M2 B1:3, B1:4c, B2:4 |
| D3 | Vad blir siffrans värde när talet divideras med 10, 100, 1000 | M2 B1:4a, som flerval |
| D4 | Förkorta med 10 och 100 (800 / 40, 60 000 / 400) | M2 B2:1, med mellanled. Decimaltal i täljaren (18,6 / 30) hör till d7. |
| D5 | Dividera med 0,1 och 0,01 (förläng) | M2 B2:2, med mellanled |
| D6 | Negativa tal delat med 10, 100, 1000 | [författad] M2 B2:3. Skäl: som M6. |
| D7 | Lästal division (tiopack, 1000 pennor, bitar à 0,1 m, bensin per mil, dela lika) | M2 B3:1–6 |
| D8 | Kombinerat · och / (0,508 · 100 / 10) | M2 B4:1 (dagens grundblad grupp 4, staplat bråk) |
| D9 | Hitta felet (Lukas: en tiondel av 50 som 50 / 0,1) | M2 B4:2 som flerval |
| D10 | Ordna kvoter (30 / 10, 30 / 0,1 …) | M2 B4:3 |
| D11 | Bakåträkning (dividerade med 0,01 och fick …) | M2 B4:4 |
| D12 | Fel räknesätt: · 10 i stället för / 10, hur många gånger för stort | M2 B4:5 |
| D13 | Para ihop uttryck med samma värde (4 · 0,1 = 4 / 10, 5 / 0,1 = 5 · 10) | M2 B4:6. Fritexten stryks. |
| D14 | / 5 som / 10 och dubbla | stryks: hör till d2. |
| D15 | A · 1000 = B, A / 1000 = C: är B en miljon gånger C | stryks: motiveringen är fritext, och frågan kräver potenser (åk 8). |
| D16 | Saffran 0,5 g med kilopris 36 000 kr; myra 0,1 m/s | stryks: enhetsbyte (se M16). |

### 2.2 De gamla bladens uppgifter

**Grundblad Multiplikation med 10, 100 och 1000 (GRUND_BLAD_TIOPOTENSER, 11 rader)**

| Grupp | Hamnar i |
|---|---|
| g1 Beräkna: 10 · 5, 10 · 6,75, 100 · 4,5, 100 · 7,75 | M1 B1:1 A |
| g2 Beräkna: 4,05 · 1000, 5,75 · 10, 1000 · 45,123 | M1 B1:2 A |
| g3 Beräkna – vilket tal saknas?: 4 luckor | M1 B1:3 A |

**Grundblad Division med 10, 100 och 1000 (GRUND_BLAD_DIV10, 16 rader)**

| Grupp | Hamnar i |
|---|---|
| g1 Beräkna: 40 / 10, 45 / 10, 750 / 100, 83 / 100 | M2 B1:1 A |
| g2 Beräkna: 0,5 / 10, 5,5 / 100, 703,8 / 1000, 67 / 1000 | M2 B1:2 A |
| g3 Beräkna – vilket tal saknas?: 4 luckor | M2 B1:3 A |
| g4 Beräkna: staplade bråk och bråk med lucka | M2 B4:1 A (ökad svårighet, inte Blad 2 som i Codes förslag) |

**Test (GRUND_BLAD_TEST, 12 rader)**

| Grupp | Hamnar i |
|---|---|
| Multiplikation: 7,2 · 1000, 10 · 6,38, 0,25 · 100 | Multiplikation … Test 1, uppgift 1 |
| 100 · 4,5 | stryks ur testet: samma uppgift som M1 B1:1 A |
| Division: 450 / 10, 6,7 / 100, 1200 / 1000 | Division … Test 1, uppgift 1 |
| 83 / 100 | stryks ur testet: samma uppgift som M2 B1:1 A |
| Vilket tal saknas?: __ · 3,4 = 340, 8,1 · __ = 8100 | Multiplikation … Test 1, uppgift 2 |
| Vilket tal saknas?: 56 / __ = 0,56, 250 / __ = 25 | Division … Test 1, uppgift 2 |

**Stora tal, Små tal, Stora och små tal, Problemuppgifter (GRUND_BLAD_STORA, _SMA, _STORASMA, _PROBLEM)**

| Grupp | Hamnar i |
|---|---|
| alla grupper | flyttas inte till d5: kopior av d6:s blad som d5-sidan aldrig visar. Originalen står kvar i d6. Kopiorna tas bort ur blad-k1-d5.js när d5 flyttas. |

**Generatorerna (generera_BLAD_TIOPOTENSER, _DIV10 och kopiorna av d6:s)**

| Grupp | Hamnar i |
|---|---|
| generatorlägena A och B | flyttas inte (B3). Bladens B-varianter är författade. |

### 2.3 Märkning

- **[k1 …]** = dagens uppgift, ordagrant i variant A. Bok-förlagor efter visar att typen också finns i böckerna.
- **[bokkod nr]** = ny uppgift efter bokens typ.
- **[författad]** = negativa tal gånger och delat med 10, 100 och 1000 (M1 B2:3, M2 B2:3). Skäl: din beställning; böckerna har inte typen.

## 3 Moment, stegring och format

**Förslag: två moment, Multiplikation och Division.** Skälen:
- Två löv, ett per räknesätt (`mult-rakna:pow10`, `div-rakna:pow10`), och två gamla grundblad.
- Böckerna tar · och / i var sitt pass (II G40–G42 och G49–G51, OO G73 och G83, PP 1305 och 1306) och blandar dem först i fördjupningen.
- Division med 0,1 och 0,01 bygger på att eleven redan kan multiplicera med 10 och 100 (5 / 0,1 = 50 / 1). Division kommer därför efter.
- Filmen finns bara för multiplikation, så momenten får var sin rad för föreläsningar.

Alternativet är ett moment med fyra blad där · och / blandas från Blad 1. Det halverar antalet blad, men varje blad får två metoder i den sorterade starten. Du beslutar.

**Stegring i båda momenten:**
- **Multiplikation med 10, 100 och 1000:** Blad 1 metod: heltal och decimaltal gånger 10, 100 och 1000, vilket tal saknas (dagens grundblad ordagrant i A), blandat sist → Blad 2 metod: tiotal gånger hundratal (30 · 400) med mellanled, gånger 0,1 och 0,01, negativa tal, blandat sist → Blad 3 lästal → Blad 4 ökad svårighet (hitta felet som flerval, jämföra, flera steg, bakåträkning, lästal i två steg).
- **Division med 10, 100 och 1000:** Blad 1 metod: heltal och decimaltal delat med 10, 100 och 1000, vilket tal saknas (dagens grundblad grupp 1–3 ordagrant i A), blandat sist → Blad 2 metod: förkorta (6000 / 30 = 600 / 3), förläng vid division med 0,1 och 0,01 (5 / 0,1 = 50 / 1), negativa tal, blandat sist → Blad 3 lästal → Blad 4 ökad svårighet (dagens grundblad grupp 4, hitta felet som flerval, ordna kvoter, bakåträkning, fel räknesätt, para ihop, lästal i två steg).

Rubrik står bara i metodbladens sorterade start (Blad 1–2). De blandade uppgifterna och lästalen har ingen rubrik. På Blad 4 står bara formatets instruktion ("Skriv <, > eller =", "Ordna …", "Para ihop …", "Vilket tal saknas?"), inte typens namn.

**Svarsformat**, alla ur `blad-karna-b.js`: ruta (`enkel`), lucka, flerval, sant/falskt (`val`), teckenrutan, ordna, para ihop, mellanled (`flerled`), staplat bråk och staplat bråk med lucka (`brak`, `brakLucka`), lästal med uträkning, svar och enhet (`problem`). Inget nytt format behövs.

**Kompletteras:** variant B till alla blad (Codes punkt 1), svårare blad och lästal (punkt 2), Test 1 per moment (punkt 4) och banker (punkt 5, i metodträningen).

**Breddas:** tiotal gånger hundratal (30 · 400), · 0,1 och · 0,01, förkorta (6000 / 30), förläng vid / 0,1 och / 0,01, negativa tal.

**Fördjupas (Blad 4):** hitta felet som flerval, jämföra med <, > och =, två steg i följd, bakåträkning, fel räknesätt, ordna kvoter, para ihop, lästal i två steg.

| Moment | Föreläsningar | Blad |
|---|---|---|
| Multiplikation med 10, 100 och 1000 | Multiplikation med 10, 100 och 1000 | 4 × A/B |
| Division med 10, 100 och 1000 | saknas (Codes punkt 3) | 4 × A/B |

---

# Moment 1 Multiplikation med 10, 100 och 1000

## Blad 1A

**1** Beräkna [k1 Mult grund g1 · II G40, OO G73, NN 87] ‹mult-rakna:pow10›

a) 10 · 5 = ____

b) 10 · 6,75 = ____

c) 100 · 4,5 = ____

d) 100 · 7,75 = ____

**2** Beräkna [k1 Mult grund g2 · II G42, PP 1305, QQ 47] ‹mult-rakna:pow10›

a) 4,05 · 1000 = ____

b) 5,75 · 10 = ____

c) 1000 · 45,123 = ____

**3** Beräkna – vilket tal saknas? [k1 Mult grund g3 · QQ 49, QQ 50, PP 1309] ‹mult-rakna:pow10›

a) __ · 4,5 = 45

b) 23,5 · __ = 2350

c) 543 = __ · 54,3

d) 1023 = 100 · __

**4** [II G39, OO G72, MM 21 (blandat)] ‹mult-rakna:pow10›

a) Talet 2,74 multipliceras med 100. Vad är siffran 7 värd i svaret?

A) 7 tiondelar   B) 7 ental   C) 7 tiotal   D) 7 hundratal

b) 1000 · 3 = ____

c) 0,8 · __ = 80

## Blad 1B

**1** Beräkna [k1 Mult grund g1 · II G40, OO G73, NN 87] ‹mult-rakna:pow10›

a) 10 · 8 = ____

b) 10 · 3,25 = ____

c) 100 · 2,7 = ____

d) 100 · 9,15 = ____

**2** Beräkna [k1 Mult grund g2 · II G42, PP 1305, QQ 47] ‹mult-rakna:pow10›

a) 6,08 · 1000 = ____

b) 7,35 · 10 = ____

c) 1000 · 62,417 = ____

**3** Beräkna – vilket tal saknas? [k1 Mult grund g3 · QQ 49, QQ 50, PP 1309] ‹mult-rakna:pow10›

a) __ · 6,2 = 62

b) 31,7 · __ = 3170

c) 876 = __ · 87,6

d) 2048 = 100 · __

**4** [II G39, OO G72, MM 21 (blandat)] ‹mult-rakna:pow10›

a) Talet 0,375 multipliceras med 100. Vad är siffran 7 värd i svaret?

A) 7 tiondelar   B) 7 ental   C) 7 tiotal   D) 7 hundratal

b) 1000 · 6 = ____

c) 0,9 · __ = 900

### Facit Blad 1

**Blad 1A**

**1** a) 50   b) 67,5   c) 450   d) 775

**2** a) 4050   b) 57,5   c) 45 123

**3** a) 10   b) 100   c) 10   d) 10,23

**4** a) C   b) 3000   c) 100

**Blad 1B**

**1** a) 80   b) 32,5   c) 270   d) 915

**2** a) 6080   b) 73,5   c) 62 417

**3** a) 10   b) 100   c) 10   d) 20,48

**4** a) B   b) 6000   c) 1000

## Blad 2A

**1** Multiplicera med tiotal, hundratal och tusental. Skriv mellanledet. [HH 166, MM 32, MM M4:9, GG 1113] ‹mult-rakna:pow10›

a) 30 · 400 = ____ = ____

b) 60 · 700 = ____ = ____

c) 500 · 8000 = ____ = ____

d) 90 · 50 = ____ = ____

**2** Multiplicera med 0,1 och 0,01 [JJ 26, JJ 35, LL 2125, KK 104] ‹mult-rakna:pow10›

a) 45 · 0,1 = ____

b) 0,1 · 7,2 = ____

c) 360 · 0,01 = ____

d) 0,01 · 58 = ____

**3** Multiplicera negativa tal med 10, 100 och 1000 [författad] ‹mult-rakna:pow10›

a) −3,8 · 10 = ____

b) 100 · (−0,45) = ____

c) −2,075 · 1000 = ____

**4** [PP 1505, MM 21, JJ S2.2 (blandat)] ‹mult-rakna:pow10›

a) __ · 0,1 = 9

b) 40 · __ = 2800

c) Att multiplicera med 0,1 ger samma svar som att dividera med 10.   Sant / Falskt

## Blad 2B

**1** Multiplicera med tiotal, hundratal och tusental. Skriv mellanledet. [HH 166, MM 32, MM M4:9, GG 1113] ‹mult-rakna:pow10›

a) 40 · 300 = ____ = ____

b) 70 · 200 = ____ = ____

c) 600 · 9000 = ____ = ____

d) 80 · 20 = ____ = ____

**2** Multiplicera med 0,1 och 0,01 [JJ 26, JJ 35, LL 2125, KK 104] ‹mult-rakna:pow10›

a) 83 · 0,1 = ____

b) 0,1 · 6,4 = ____

c) 270 · 0,01 = ____

d) 0,01 · 91 = ____

**3** Multiplicera negativa tal med 10, 100 och 1000 [författad] ‹mult-rakna:pow10›

a) −5,6 · 10 = ____

b) 100 · (−0,62) = ____

c) −4,038 · 1000 = ____

**4** [PP 1505, MM 21, JJ S2.2 (blandat)] ‹mult-rakna:pow10›

a) __ · 0,01 = 3

b) 300 · __ = 24 000

c) Att multiplicera med 0,01 ger samma svar som att dividera med 10.   Sant / Falskt

### Facit Blad 2

**Blad 2A**

**1** a) 3 · 4 · 1000 = 12 000   b) 6 · 7 · 1000 = 42 000   c) 5 · 8 · 100 000 = 4 000 000   d) 9 · 5 · 100 = 4500

**2** a) 4,5   b) 0,72   c) 3,6   d) 0,58

**3** a) −38   b) −45   c) −2075

**4** a) 90   b) 70   c) Sant

**Blad 2B**

**1** a) 4 · 3 · 1000 = 12 000   b) 7 · 2 · 1000 = 14 000   c) 6 · 9 · 100 000 = 5 400 000   d) 8 · 2 · 100 = 1600

**2** a) 8,3   b) 0,64   c) 2,7   d) 0,91

**3** a) −56   b) −62   c) −4038

**4** a) 300   b) 80   c) Falskt

## Blad 3A

**1** [II G45, OO G77] ‹mult-rakna:pow10›

Elin cyklar 4,7 km till skolan varje dag. Hur långt cyklar hon på 10 dagar?

**2** [JJ 27, MM 23] ‹mult-rakna:pow10›

Ett räknehäfte kostar 12,50 kr. Skolan köper 100 häften. Vad kostar de?

**3** [PP 1413] ‹mult-rakna:pow10›

Ett häfte är 2,4 mm tjockt. Hur hög blir en stapel med 1000 häften? Svara i mm.

**4** [GG 1288, LL 2124] ‹mult-rakna:pow10›

En bil drar 0,65 liter bensin per mil. Hur mycket drar den på 100 mil?

**5** [LL 1059, JJ 35] ‹mult-rakna:pow10›

En jacka kostar 900 kr. På rean dras en tiondel av priset av. Hur många kronor dras av?

**6** [MM 24, MM 26, JJ 34] ‹mult-rakna:pow10›

En skola har 30 klasser. Varje klass får 400 kr till en utflykt. Hur mycket pengar är det sammanlagt?

## Blad 3B

**1** [II G45, OO G77] ‹mult-rakna:pow10›

Omar går 2,35 km till träningen varje gång. Hur långt går han på 10 gånger?

**2** [JJ 27, MM 23] ‹mult-rakna:pow10›

En penna kostar 8,90 kr. Hur mycket kostar 100 pennor?

**3** [PP 1413] ‹mult-rakna:pow10›

En spelplatta är 1,8 mm tjock. Hur hög blir en stapel med 1000 plattor? Svara i mm.

**4** [GG 1288, LL 2124] ‹mult-rakna:pow10›

En moped drar 0,28 liter bensin per mil. Hur mycket drar den på 100 mil?

**5** [LL 1059, JJ 35] ‹mult-rakna:pow10›

En tv kostar 6 500 kr. På rean dras en tiondel av priset av. Hur många kronor dras av?

**6** [MM 24, MM 26, JJ 34] ‹mult-rakna:pow10›

En arena har 60 sektioner med 700 platser i varje. Hur många platser finns det?

### Facit Blad 3

**Blad 3A**

**1** 47 km

**2** 1250 kr

**3** 2400 mm

**4** 65 liter

**5** 90 kr

**6** 12 000 kr

**Blad 3B**

**1** 23,5 km

**2** 890 kr

**3** 1800 mm

**4** 28 liter

**5** 650 kr

**6** 42 000 platser

## Blad 4A

**1** [PP 1320, GG CM] ‹mult-rakna:pow10›

Stella räknar 5,3 · 10 = 5,30. Vilket är rätt?

A) Stella har rätt   B) 5,3 · 10 = 53   C) 5,3 · 10 = 530   D) 5,3 · 10 = 50,3

**2** Skriv <, > eller = [MM 79, KK 113] ‹mult-rakna:pow10›

a) 3,4 · 100  ___  34 · 10

b) 0,1 · 80  ___  0,01 · 900

c) 70 · 300  ___  2 000 · 10

**3** [LL 2167, LL 2175] ‹mult-rakna:pow10›

Ett tal multipliceras med 10 och sedan med 100. Svaret blir 3 700. Vilket var talet? ____

**4** [JJ KT16, KK TM30] ‹mult-rakna:pow10›

Amir multiplicerade ett tal med 0,1 och fick 8,6. Vilket var talet? ____

**5** Vilket tal saknas? [MM M3:20, HH 265] ‹mult-rakna:pow10›

10 · __ · 100 = 4 500

**6** [GG 1085, JJ 42] ‹mult-rakna:pow10›

En bok väger 0,35 kg. En kartong rymmer 10 böcker. Hur mycket väger 100 kartonger med böcker?

## Blad 4B

**1** [PP 1320, GG CM] ‹mult-rakna:pow10›

Leo räknar 0,47 · 100 = 0,4700. Vilket är rätt?

A) 0,47 · 100 = 4,7   B) 0,47 · 100 = 470   C) Leo har rätt   D) 0,47 · 100 = 47

**2** Skriv <, > eller = [MM 79, KK 113] ‹mult-rakna:pow10›

a) 5,8 · 1000  ___  580 · 10

b) 0,01 · 700  ___  0,1 · 60

c) 40 · 500  ___  3 000 · 10

**3** [LL 2167, LL 2175] ‹mult-rakna:pow10›

Ett tal multipliceras med 100 och sedan med 10. Svaret blir 5 900. Vilket var talet? ____

**4** [JJ KT16, KK TM30] ‹mult-rakna:pow10›

Saga multiplicerade ett tal med 0,01 och fick 0,45. Vilket var talet? ____

**5** Vilket tal saknas? [MM M3:20, HH 265] ‹mult-rakna:pow10›

100 · __ · 10 = 7 200

**6** [GG 1085, JJ 42] ‹mult-rakna:pow10›

En burk väger 0,48 kg. En back rymmer 10 burkar. Hur mycket väger 100 backar med burkar?

### Facit Blad 4

**Blad 4A**

**1** B

**2** a) =   b) <   c) >

**3** 3,7

**4** 86

**5** 4,5

**6** 350 kg

**Blad 4B**

**1** D

**2** a) =   b) >   c) <

**3** 5,9

**4** 45

**5** 7,2

**6** 480 kg

---

# Moment 2 Division med 10, 100 och 1000

## Blad 1A

**1** Beräkna [k1 Div grund g1 · II G49, OO G83, NN 88] ‹div-rakna:pow10›

a) 40 / 10 = ____

b) 45 / 10 = ____

c) 750 / 100 = ____

d) 83 / 100 = ____

**2** Beräkna [k1 Div grund g2 · II G51, PP 1306, QQ 54] ‹div-rakna:pow10›

a) 0,5 / 10 = ____

b) 5,5 / 100 = ____

c) 703,8 / 1000 = ____

d) 67 / 1000 = ____

**3** Beräkna – vilket tal saknas? [k1 Div grund g3 · PP 1309, HH 265] ‹div-rakna:pow10›

a) 450 / __ = 45

b) 550 / __ = 55

c) 25 / __ = 0,25

d) 250 / __ = 2,5

**4** [II G48, OO G82, PP 1309 (blandat)] ‹div-rakna:pow10›

a) Talet 76 divideras med 100. Vad är siffran 7 värd i svaret?

A) 7 hundradelar   B) 7 tiondelar   C) 7 ental   D) 7 tiotal

b) 3000 / 1000 = ____

c) __ / 10 = 0,9

## Blad 1B

**1** Beräkna [k1 Div grund g1 · II G49, OO G83, NN 88] ‹div-rakna:pow10›

a) 60 / 10 = ____

b) 37 / 10 = ____

c) 920 / 100 = ____

d) 64 / 100 = ____

**2** Beräkna [k1 Div grund g2 · II G51, PP 1306, QQ 54] ‹div-rakna:pow10›

a) 0,8 / 10 = ____

b) 3,9 / 100 = ____

c) 512,6 / 1000 = ____

d) 29 / 1000 = ____

**3** Beräkna – vilket tal saknas? [k1 Div grund g3 · PP 1309, HH 265] ‹div-rakna:pow10›

a) 380 / __ = 38

b) 670 / __ = 67

c) 19 / __ = 0,19

d) 840 / __ = 8,4

**4** [II G48, OO G82, PP 1309 (blandat)] ‹div-rakna:pow10›

a) Talet 4700 divideras med 1000. Vad är siffran 7 värd i svaret?

A) 7 tiondelar   B) 7 hundradelar   C) 7 ental   D) 7 tiotal

b) 8000 / 100 = ____

c) __ / 100 = 0,3

### Facit Blad 1

**Blad 1A**

**1** a) 4   b) 4,5   c) 7,5   d) 0,83

**2** a) 0,05   b) 0,055   c) 0,7038   d) 0,067

**3** a) 10   b) 10   c) 100   d) 100

**4** a) B   b) 3   c) 9

**Blad 1B**

**1** a) 6   b) 3,7   c) 9,2   d) 0,64

**2** a) 0,08   b) 0,039   c) 0,5126   d) 0,029

**3** a) 10   b) 10   c) 100   d) 100

**4** a) A   b) 80   c) 30

## Blad 2A

**1** Förkorta och beräkna. Skriv mellanledet. [HH 170, HH 181, GG 1113, GG 1118] ‹div-rakna:pow10›

a) 6000 / 30 = ____ = ____

b) 800 / 40 = ____ = ____

c) 4500 / 500 = ____ = ____

d) 60 000 / 400 = ____ = ____

**2** Dividera med 0,1 och 0,01. Förläng och skriv mellanledet. [JJ 25, LL 2127, NN 197] ‹div-rakna:pow10›

a) 5 / 0,1 = ____ = ____

b) 3,2 / 0,1 = ____ = ____

c) 7 / 0,01 = ____ = ____

d) 0,48 / 0,01 = ____ = ____

**3** Dividera negativa tal med 10, 100 och 1000 [författad] ‹div-rakna:pow10›

a) −36 / 10 = ____

b) −4,5 / 100 = ____

c) −820 / 1000 = ____

**4** [PP 1506, PP 1526 (blandat)] ‹div-rakna:pow10›

a) __ / 0,1 = 50

b) 70 / __ = 700

c) Att dividera med 0,1 ger samma svar som att multiplicera med 10.   Sant / Falskt

## Blad 2B

**1** Förkorta och beräkna. Skriv mellanledet. [HH 170, HH 181, GG 1113, GG 1118] ‹div-rakna:pow10›

a) 2400 / 60 = ____ = ____

b) 600 / 20 = ____ = ____

c) 3500 / 700 = ____ = ____

d) 80 000 / 200 = ____ = ____

**2** Dividera med 0,1 och 0,01. Förläng och skriv mellanledet. [JJ 25, LL 2127, NN 197] ‹div-rakna:pow10›

a) 9 / 0,1 = ____ = ____

b) 6,5 / 0,1 = ____ = ____

c) 4 / 0,01 = ____ = ____

d) 0,83 / 0,01 = ____ = ____

**3** Dividera negativa tal med 10, 100 och 1000 [författad] ‹div-rakna:pow10›

a) −58 / 10 = ____

b) −7,2 / 100 = ____

c) −640 / 1000 = ____

**4** [PP 1506, PP 1526 (blandat)] ‹div-rakna:pow10›

a) __ / 0,1 = 80

b) 40 / __ = 4 000

c) Att dividera med 0,01 ger samma svar som att multiplicera med 10.   Sant / Falskt

### Facit Blad 2

**Blad 2A**

**1** a) 600 / 3 = 200   b) 80 / 4 = 20   c) 45 / 5 = 9   d) 600 / 4 = 150

**2** a) 50 / 1 = 50   b) 32 / 1 = 32   c) 700 / 1 = 700   d) 48 / 1 = 48

**3** a) −3,6   b) −0,045   c) −0,82

**4** a) 5   b) 0,1   c) Sant

**Blad 2B**

**1** a) 240 / 6 = 40   b) 60 / 2 = 30   c) 35 / 7 = 5   d) 800 / 2 = 400

**2** a) 90 / 1 = 90   b) 65 / 1 = 65   c) 400 / 1 = 400   d) 83 / 1 = 83

**3** a) −5,8   b) −0,072   c) −0,64

**4** a) 8   b) 0,01   c) Falskt

## Blad 3A

**1** [II G54, OO G87] ‹div-rakna:pow10›

Ett tiopack glassar kostar 129 kr. Vad kostar en glass?

**2** [QQ 59] ‹div-rakna:pow10›

1000 pennor kostar 2 350 kr. Vad kostar en penna?

**3** [PP 1510] ‹div-rakna:pow10›

En bräda är 2,4 m lång. Den sågas i bitar som är 0,1 m långa. Hur många bitar blir det?

**4** [PP 1507, LL 2124] ‹div-rakna:pow10›

En moped körde 100 mil och drog 23 liter bensin. Hur mycket drog den per mil?

**5** [MM 25, NN 93] ‹div-rakna:pow10›

Tio vänner delar lika på 4 750 kr. Hur mycket får var och en?

**6** [GG 1118, HH 170] ‹div-rakna:pow10›

En fabrik packar 6 000 ägg i kartonger med 30 ägg i varje. Hur många kartonger blir det?

## Blad 3B

**1** [II G54, OO G87] ‹div-rakna:pow10›

Ett tiopack batterier kostar 79 kr. Vad kostar ett batteri?

**2** [QQ 59] ‹div-rakna:pow10›

1000 suddgummin kostar 1 870 kr. Vad kostar ett suddgummi?

**3** [PP 1510] ‹div-rakna:pow10›

Ett rep är 3,6 m långt. Det klipps i bitar som är 0,1 m långa. Hur många bitar blir det?

**4** [PP 1507, LL 2124] ‹div-rakna:pow10›

En bil körde 100 mil och drog 58 liter bensin. Hur mycket drog den per mil?

**5** [MM 25, NN 93] ‹div-rakna:pow10›

Hundra elever delar lika på 3 900 kr. Hur mycket får var och en?

**6** [GG 1118, HH 170] ‹div-rakna:pow10›

Ett lager har 8 000 skruvar i påsar med 40 skruvar i varje. Hur många påsar blir det?

### Facit Blad 3

**Blad 3A**

**1** 12,9 kr

**2** 2,35 kr

**3** 24 bitar

**4** 0,23 liter

**5** 475 kr

**6** 200 kartonger

**Blad 3B**

**1** 7,9 kr

**2** 1,87 kr

**3** 36 bitar

**4** 0,58 liter

**5** 39 kr

**6** 200 påsar

## Blad 4A

**1** Beräkna [k1 Div grund g4 · GG 1111, NN 100] ‹div-rakna:pow10›

a) 2,7 · 10 / 1000 = ____  (staplat bråk)

b) 0,607 · 100 / 10 = ____  (staplat bråk)

c) 706 · __ / 100 000 = 0,0706  (staplat bråk, lucka)

d) 78 · 100 / __ = 7,8  (staplat bråk, lucka)

**2** [HH 196] ‹div-rakna:pow10›

Lukas ska räkna ut en tiondel av 50. Han skriver 50 / 0,1 = 500. Vilket är rätt?

A) Lukas har rätt   B) 50 / 0,1 = 5   C) 50 · 0,1 = 5   D) 50 / 0,1 = 0,5

**3** Ordna kvoterna efter storlek. Börja med den minsta. [GG 1157] ‹div-rakna:pow10›

30 / 10   30 / 0,1   30 / 100   30 / 0,01

**4** [LL 2186, GG 1256] ‹div-rakna:pow10›

Ebba dividerade ett tal med 100 och fick 0,64. Vilket var talet? ____

**5** [JJ BL51] ‹div-rakna:pow10›

Kim skulle dividera ett tal med 10 men multiplicerade med 10 i stället. Hur många gånger för stort blev svaret? ____

**6** Para ihop uttrycken som har samma värde [KK 113, PP 1526] ‹div-rakna:pow10›

1) 4 · 0,1   2) 4 / 0,1   3) 4 / 100   4) 4 · 100

A) 4 / 0,01   B) 4 / 10   C) 4 · 0,01   D) 4 · 10

**7** [GG 1086, NN 105] ‹div-rakna:pow10›

Ett paket med 100 servetter kostar 45 kr. Vad kostar 10 servetter?

## Blad 4B

**1** Beräkna [k1 Div grund g4 · GG 1111, NN 100] ‹div-rakna:pow10›

a) 3,9 · 10 / 1000 = ____  (staplat bråk)

b) 0,508 · 100 / 10 = ____  (staplat bråk)

c) 804 · __ / 100 000 = 0,0804  (staplat bråk, lucka)

d) 65 · 100 / __ = 6,5  (staplat bråk, lucka)

**2** [HH 196] ‹div-rakna:pow10›

Mia ska räkna ut en hundradel av 300. Hon skriver 300 / 0,01 = 30 000. Vilket är rätt?

A) Mia har rätt   B) 300 / 0,01 = 3   C) 300 · 0,01 = 30   D) 300 · 0,01 = 3

**3** Ordna kvoterna efter storlek. Börja med den minsta. [GG 1157] ‹div-rakna:pow10›

70 / 1000   70 / 0,1   70 / 10   70 / 0,01

**4** [LL 2186, GG 1256] ‹div-rakna:pow10›

Noah dividerade ett tal med 1000 och fick 0,0352. Vilket var talet? ____

**5** [JJ BL51] ‹div-rakna:pow10›

Alva skulle dividera ett tal med 100 men multiplicerade med 100 i stället. Hur många gånger för stort blev svaret? ____

**6** Para ihop uttrycken som har samma värde [KK 113, PP 1526] ‹div-rakna:pow10›

1) 7 / 0,01   2) 7 · 0,1   3) 7 / 0,1   4) 7 / 100

A) 7 · 0,01   B) 7 · 100   C) 7 / 10   D) 7 · 10

**7** [GG 1086, NN 105] ‹div-rakna:pow10›

En ask med 1000 gem kostar 62 kr. Vad kostar 100 gem?

### Facit Blad 4

**Blad 4A**

**1** a) 0,027   b) 6,07   c) 10   d) 1000

**2** C

**3** 30 / 100   30 / 10   30 / 0,1   30 / 0,01

**4** 64

**5** 100

**6** 1B 2D 3C 4A

**7** 4,5 kr

**Blad 4B**

**1** a) 0,039   b) 5,08   c) 10   d) 1000

**2** D

**3** 70 / 1000   70 / 10   70 / 0,1   70 / 0,01

**4** 35,2

**5** 10 000

**6** 1B 2C 3D 4A

**7** 6,2 kr

---

## Kontroll med skript

- Facit: alla 174 deluppgifter på bladen, bankernas 16 och testens rader är räknade med exakt decimalräkning. Rutorna är räknade en gång till, oberoende av bladdatan. Mellanleden har samma värde som uttrycket. Luckorna är kontrollerade genom insättning, och flervalens påståenden är räknade. Fel: inga.
- Inga nollor efter decimaltecknet i facit (12,50 kr står bara i en uppgiftstext, som pris).
- Flerval: varje fråga har exakt ett rätt alternativ. Rätt bokstav i A: {'B': 2, 'C': 2}, i B: {'A': 1, 'B': 1, 'D': 2}.
- A mot B: samma antal deluppgifter och samma typer i varje uppgift. Inga tal är gemensamma mellan A och B i samma uppgift utöver 0–12 och tiopotenserna. Rest: inga.
- Bladen mot banker och test: ingen uppgift i banken eller testet har samma uttryck som en på bladen, och ingen förekommer två gånger (0 krockar).
- Löven: alla som används finns i K1_TAXONOMI, och båda d5-löven har uppgifter på bladen och en bank.

## 4 Avvikelser och förslag (byggs inte innan du godkänt)

1. **Två moment** i stället för ett (skälen i avsnitt 3). Codes förslag har också två.
2. **Divisionsgrundbladets grupp 4** blir Blad 4A (ökad svårighet), inte Blad 2 som i Codes förslag. Skäl: stegringen. Grupp 4 blandar · och / i staplade bråk med luckor.
3. **Titlar och intron** följer inte med (B6). Grundbladens gruppnamn "Beräkna" och "Beräkna – vilket tal saknas?" står kvar i variant A och B.
4. **Gränsen mot d6 och d7.** Din order lägger stora tal (30 · 400, 6000 / 30) och små tal (· 0,1, 5 / 0,1) i d5. d6 och d7 har egna löv för det (`mult-rakna:stora`, `:sma`, `div-rakna:stora`, `:sma`). Förslag: d5 tar bara faktorer och nämnare med en siffra skild från noll (30 · 400, 6000 / 30) och bara 0,1 och 0,01, taggat `pow10`. d6 och d7 behåller 23 · 2000, 0,3 · 0,4, 18,6 / 30 och förlängning med andra tal än 10 och 100.
5. **Kopiorna av d6:s blad** i `blad-k1-d5.js` (Stora tal, Små tal, Stora och små tal, Problemuppgifter) och de oanvända generatorerna tas bort när d5 flyttas. Originalen i d6 rörs inte.
6. **Mellanledet** i M1 B2:1 skrivs "3 · 4 · 1000", med nollorna som en tiopotens. Det gamla d6-bladet skrev bara "6 · 3". Rutan rättas på värde (KONVENTIONER), så "12 · 1000" godtas också.
7. **Testet:** 100 · 4,5 och 83 / 100 stryks ur det gamla testet, eftersom de står ordagrant på Blad 1A. Övriga tio rader finns i de nya testen.
8. **Enhetsbyte:** ~~ett tredje moment "Byta enhet"~~. Beslut (Joachim 2026-12-08): nej. Enhetsbyte byggs inte i d5.
9. **En film om division** saknas (Codes punkt 3). Raden står som "Kommer senare" tills filmen finns.
