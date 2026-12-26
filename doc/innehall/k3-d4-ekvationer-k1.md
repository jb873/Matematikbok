<!--
KÄLLA: innehållschatten 2026-12-26 (k3-d4-ekvationer-k1-v3.md). Facit kontrollräknat av ramverkschatten 2026-12-26: 525 kedjerader (varje rad har samma lösning som uppgiftens ekvation, sympy, exakta bråk) och 8 pröva-uppgifter genom insättning (4 Ja, 4 Nej). Fel: inga.
ÄNDRINGAR: inga.
PLACERING: doc/innehall/k3-d4-ekvationer-k1.md
-->

# Kapitel 3 åk 7 – d4 Ekvationer, nytt format (k1-format, version 3)

Version 3, efter svaren på avvikelserna i v1 och v2 (Joachim 2026-12-26). Order 2026-12-26 (Joachim). Delkapitlet får k1:s momentsida. Tre moment, ett per löv. Ekvationssidans tre steg (`ekvationer-balans.js`, STEG) följer med ordagrant, märkta [Steg 1a ordagrant] osv.: Steg 1 och Steg 2 i Moment 1, Steg 3 i Moment 2.

- **Variabel i nämnaren** (alg-ekv-namnare:rakna) ingår inte. Lövet är mål först i åk 8 (taxonomin: ak8 mal, ingen ak7) och står kvar orört, som Låna i bråket. Inga uppgifter flyttas: sjuans steg har inga.
- **Moment 3 Parentes i ekvation** (F i åk 7): Blad 1 och Test 1 med sjuans förlagor (PP 5319c–d), Blad 2 och 3 med åttans böcker som förlaga (beslut 2026-12-26).
- **Metodträning:** d4 har ingen drill. Ingen metodträning tills vidare.

## Beteckningar

- [förlaga] = bokuppgift som uppgiften följer, med bokstäverna som i bråkanalyserna: GG Modul 7, HH Matematik X 7, II Matte Direkt 7, JJ Prio 7, KK Mondo 7, PP Vektor 7, QQ Matte Direkt år 7 (Bonniers). MM Scala Matematik 7 (som i k1). II är Matte Direkt 7 med måttbandsomslaget, mittenupplagan (bekräftat 2026-12-26); QQ är den äldsta, OO den nyaste. Åttans böcker skrivs "åk8:" före bokstaven, med raden i uppgiftsanalysens blad Åk 8. I II och QQ står kursen före numret: G grundkurs, B blå kurs, R röd kurs.
- Uppgifterna står i datans skrivsätt, som åttans Ekvationer steg 1 (`ak8-ekv1.js`): 'VL = HL', minus som −, staplade bråk som [täljare|nämnare]. [x|2] är alltså x över 2.
- Rader: balanskedjan som finns i dag (`ekv-kedja`), läge 'utskriven': först operationen i båda leden, sedan resultatet, sista raden variabeln ensam i vänsterledet. Uppgiftens ekvation står tryckt som första rad. Inga nya radtyper. `ekvationer-balans.js` och `ekv-parser.js` ändras inte.
- Facit: kedjans rader i ordning, åtskilda med ' | '. Uppgiften (första raden) står först. Andra rätta vägar godtas av rättaren (omkastning tillåten men inte krävd).

## Regler

- Metodens namn står i uppgiftstexten på Blad 1 ("Lös ekvationen med balansmetoden …").
- Stegringen: grund, provnivå, högst en svårare. Högst ca 10 deluppgifter per blad.
- Lösningarna är heltal i grund. Bråk och decimaltal bara i Blad 3, där böckerna har dem (MM 19d, 23, 32; KK 97, 102, 130), bråken i enklaste form. Inga negativa lösningar: sjuans böcker har inga.
- Lästalen i Blad 2: ekvationen står tryckt i texten och eleven löser den i kedjan (beslut 2026-12-26). Att ställa upp ekvationen hör till d5 Problemlösning. Sammanhanget är sådant att lösningen kan inträffa (antal, längd, vikt, minuter, pris).
- Minus framför parentes: raden utan parentes krävs (beslut 2026-12-26). Märkningen är åttans befintliga: "parentesraden: 25 − x − 6 = 12" i hakparentesen, krävs och rättas strikt (samma termer, tecknen inuti bytta, ingen hopslagning), som i Terminsprov åk 8 bok 7 (`ak8-tp-alg-7.js`, `parentesrad`).
- Pröva lösningen: knappraden Ja / Nej, som finns ("Är x = 4 en lösning till 3x + 2 = 14?"). Sist i Blad 1 i Moment 1 och 2. Ingen ny radtyp.
- Rutvalet: ingen ruta godtar ett svar utan balansstegen. Kedjan kräver raderna och sista raden x = …; lästalen har ingen separat svarsruta, svaret med enhet står bara i facit.
- Krocksök mot repetitionsprovet, plugg och Terminsprov algebra åk 7 och 8 (avsnittet Krocksök).
- Facit är kontrollräknat: varje rad insatt mot uppgiftens lösning (sympy, exakta bråk).

## 1 Analys av böckerna

Underlag: ekvationsavsnitten i åtta böcker för åk 7, inscannade 2026-12-10: MM Scala 7, 3.2 (s. 148–153), II G s. 106–109 och B s. 118–119, QQ s. 179, 188–189, 196–197, PP 5.3 (s. 204–208), KK 2.6 (s. 65–67), JJ 5.5–5.6 (s. 246–253), HH 3.4 (s. 147–152), GG kap. 6 (6101–6136). LL Formula 7 har ingen fotad ekvationssida.

| Uppgiftstyp | Förlagor | Antal | Format |
|---|---|---|---|
| **A. Förstå ekvationen** | | | |
| Likhet med ruta (□ + 40 = 68) | II G1–3, B1–4; GG 6129 | 8 | lucka |
| Vilket tal ska stå i stället för x (huvudräkning) | II B5–7; JJ 107, 111, 115 | 6 | skriv tal |
| Pröva: vilka ekvationer har lösningen x = … | II G9, G10, G16, G21; QQ 28–29 (s. 179); PP 5308, 5312; KK 100, 107; JJ 108, 113, 116, 133, 140, starter 5.5; GG 6101, 6102, 6108; HH 93, 111 | 21 | flerval, flera rätta |
| Para ihop ekvation och lösning, välj lösning A–D | JJ 128; QQ B32; KK 113, 124, 125, 129; GG 6130 | 7 | para ihop, flerval |
| Välj det första steget | JJ starter 5.6 | 1 | flerval |
| Balansvåg med påse och mynt (ett led) | II G4; JJ 110, 112 | 3 | figur → skriv tal |
| Bildekvation (askar, påsar och föremål) | JJ 117; HH 92, 96, 101 | 4 | figur → ekvation |
| Skilja uttryck från ekvation | HH 95, 116; JJ 142 | 3 | fritext |
| **B. Ett steg** | | | |
| x ± a = b (även x i HL) | MM 18, 23; II G5, G7, B8–10; QQ 30, 32 (s. 179), B23–26; PP 5304, 5309; KK 94, 95, 101; JJ 124, 125; GG 6103a–c, 6131a–b | 22 | ekvation |
| a − x = b | II B11; GG 6103d | 2 | ekvation |
| ax = b | MM 19; II G6, B12–13; QQ 31 (s. 179), B27–28; PP 5305, 5310; KK 96, 97, 103, 104; JJ 126; GG 6104a–b, 6131c | 17 | ekvation |
| x/a = b | MM 20; II G8, B14; QQ 33 (s. 179), B29–30; PP 5305, 5310; KK 98, 105, 106; JJ 127; GG 6104c, 6131d | 15 | ekvation |
| a/x = b (x i nämnaren) | II B15; JJ 107d; GG 6104d | 3 | ekvation |
| Decimaltal eller bråk i ekvationen eller lösningen | MM 23, 25; QQ R30–33; KK 97, 104, 106, 114, 115 | 9 | ekvation |
| **C. Två steg** | | | |
| ax ± b = c (även x i HL) | MM 27, 32; II G11–15; PP 5306, 5311; KK 99, 108–110, 116–119; JJ 129, 131, 134c; GG 6110, 6132; HH 88, 89, 94a, 98, 100a, 108 | 28 | ekvation |
| a − bx = c | II G14b, G20a; PP 5319a; HH 114b, Tillsammans A | 5 | ekvation |
| x/a ± b = c | MM 28, 32e; II G17–20; PP 5307; KK 99c, 111, 112, 120a; JJ 130, 134, 137b–c; GG 6111, 6133; HH 90, 91, 94b, 99, 100b, 109, 114a | 24 | ekvation |
| ax/b ± c = d | MM 31, 32f; II G21, G22; KK 120b, 121; JJ 137d | 7 | ekvation |
| Andra bokstäver än x (y, z) | JJ 111, 125, 132, 134, 137; HH 89, 91, 94b, 98–100, 105, 109 | 12 | ekvation |
| Räkna först ut det ena ledet (y + 295 = 728 + 42) | JJ 115, 124c, 125d, 132a | 4 | ekvation |
| Fyll i rutorna i en färdig lösning | MM 30 | 1 | lucka |
| Hitta felet i någons lösning | JJ 135, 144; HH 104 | 3 | fritext |
| **D. Förenkla först** | | | |
| Bara x-termer (x + 2x = 30) | MM 38, 42a; QQ R41–44; KK 113; GG 6112 | 8 | ekvation |
| x-termer och siffertermer | MM 40, 42b–c, 46; PP 5301b, 5313; JJ 132b, 138; GG 6113; HH 105, 106, 110 | 11 | ekvation |
| **E. Variabeln i båda leden** | | | |
| ax + b = cx + d (även decimaltal och förenkling) | PP 5303, 5314, 5315, 5320; KK 122, 123, 126–128, 130–132; JJ 139, 143 | 14 | ekvation |
| Balansvåg med x på båda sidor | JJ 120, 141 | 2 | figur → ekvation |
| Lästal med x i båda leden (lådor med skruvar, gånger så många och fler) | PP 5322, 5323 | 2 | ställ upp och lös |
| **F. Parentes** | | | |
| Tal framför parentes, linjär | PP 5319d (Öka) | 1 | ekvation |
| Uttryck med minus i täljaren, (20 − x)/3 = 5 | PP 5319c (Öka) | 1 | ekvation |
| Produkt = 0, x(x − 4) = 0 och (x − 5)(x + 1) = 0 | JJ 119; HH 115 | 2 | ekvation |
| **G. Ekvationer i sammanhang** | | | |
| Välj ekvation till en text (A–D, ibland flera rätt) | MM 21, 24, 29, 33, 39; JJ 114; GG 6105; HH 102 | 8 | flerval |
| Para ihop mening och ekvation | QQ B31, R34–38 | 6 | para ihop |
| Talgåtor och taltext ("x adderas med 7 och summan blir 15") | QQ B33–37; MM 26, 37, 48; GG 6107 | 9 | ställ upp och lös |
| Ställ upp och lös ett lästal (fast pris + antal · x, start + ökning per minut) | MM 34–36, 44, 45, 47; HH 107, 112, 117 | 9 | ställ upp och lös |
| Sträckmodell eller omkrets som ger en ekvation | MM 43; JJ 109, 118; QQ R45; GG 6106, 6109, 6134–6136 | 9 | figur → ställ upp och lös |
| Talföljd ger en ekvation (5n + 3 = 63) | HH 113 | 1 | ställ upp och lös |
| Skriv en egen ekvation med given lösning | PP 5316–5318; JJ 123, 136, 146; HH 103 | 7 | fritext |
| Begrepp (saknar lösning, alltid, ibland, aldrig) | JJ 122, Resonera mera | 2 | fritext |
| Två variabler | QQ R39–40; JJ 121; HH 97 | 4 | fritext |

Åk 8-förlagor för Moment 3 (beslut 2026-12-26, momentet är F i åk 7): uppgiftsanalysen uttryck, bladet Åk 8, rad 24 (minus framför parentes), 25 (tal framför parentes), 26 (blandade parenteser) och K1 (teckna med parentes: U 4310, 4315, V 1022), och ekvationerna i R 64–74 och U 4301–4364. Ekvationerna står inte uppgift för uppgift i analysen (avvikelse 1).

## 2 Täckning

| Typ | Moment | Blad 1 | Blad 2 | Blad 3 | Test 1 |
|---|---|---|---|---|---|
| x ± a = b | 1 | uppg 1a, 1b | – | – | uppg 1a |
| ax = b | 1 | uppg 1c | – | uppg 1b (lösning i bråkform) | – |
| x/a = b | 1 | uppg 1d | – | – | – |
| ax ± b = c (x i HL i Blad 3) | 1 | uppg 2a, 2b, 2d | – | uppg 1a | uppg 1b |
| x/a ± b = c, även med y | 1 | uppg 2c | – | – | uppg 1c |
| Decimaltal i ekvationen och lösningen | 1 | – | – | uppg 1c | – |
| x-termer och siffertermer, förenkla först | 1 | – | – | uppg 1d | – |
| ax/b = c | 1 | – | – | uppg 1e | – |
| a − bx = c | 1 | – | – | uppg 1f (svårare) | – |
| Pröva: är x = … en lösning? (Ja / Nej) | 1 | uppg 3a–b | – | – | – |
| Sträckmodell (i text) | 1 | – | uppg 1 | – | – |
| Taltext | 1 | – | uppg 2 | – | – |
| Lästal fast pris + antal · x, start + ökning | 1 | – | uppg 3, 4 | – | – |
| ax + b = cx + d, även större x-term i HL och minus framför x | 2 | uppg 1a–e | – | uppg 1a, 1d | uppg 1a–c |
| Decimaltal, x i båda leden | 2 | – | – | uppg 1b | – |
| Förenkla först, x i båda leden | 2 | – | – | uppg 1c, 1e (lösning i bråkform) | – |
| Pröva: är x = … en lösning? (Ja / Nej) | 2 | uppg 2a–b | – | – | – |
| Balansvåg med x på båda sidor (i text) | 2 | – | uppg 1 | – | – |
| Gånger så många och fler (PP 5323) | 2 | – | uppg 2 | – | – |
| Lådor och lösa (PP 5322) | 2 | – | uppg 3 | – | – |
| Tal framför parentes | 3 | uppg 1a–c | – | – | uppg 1a |
| Minus i täljaren, (20 − x)/3 = 5 | 3 | uppg 2a | – | – | uppg 1b |
| Lästal med tal framför parentes (åk 8-förlaga) | 3 | – | uppg 1, 2 | – | – |
| Parentes och x i båda leden, minus framför parentes, parentes i båda leden (åk 8-förlaga) | 3 | – | – | uppg 1a–d | – |

Struket, med skäl:

- **Para ihop och välj lösning** (7), **välj första steget** (1), **välj ekvation till en text** (8), **para ihop mening och ekvation** (6): flerval och para ihop är ingen rad i kedjan, och inga nya radtyper införs. Flerval med flera rätta görs om till sant/falskt enligt beslutet 2026-12-22. Pröva lösningen ingår som knappraden Ja / Nej (beslut 2026-12-26).
- **Ställ upp en ekvation ur en text:** hör till d5 Problemlösning (beslut 2026-12-26). I Blad 2 står ekvationen tryckt i lästalet och eleven löser den.
- **Likhet med ruta, fyll i rutorna i en lösning:** luckrutor finns inte i kedjan.
- **x i högerledet, ett steg (35 = x + 14):** stryks ur Blad 1 för att bladet ska hålla ca 10 deluppgifter med pröva-raden; x i högerledet tränas i Blad 3, uppg 1a.
- **Vilket tal ska stå i stället för x:** huvudräkning utan balanssteg; samma ekvationer löses med balansmetoden i Blad 1, uppg 1.
- **a − x = b:** täcks av a − bx = c (Moment 1, Blad 3, uppg 1f) och minus framför x i Moment 2.
- **a/x = b:** variabel i nämnaren, mål först i åk 8 (alg-ekv-namnare).
- **Räkna först ut det ena ledet:** räkning i ett led, inget balanssteg; förenkla först (Blad 3, uppg 1d) täcker att leden skrivs om före balansstegen.
- **Balansvåg och bildekvation med figur:** kräver en figur som d4 inte har. Balansvågen står som text i Moment 2, Blad 2, uppg 1.
- **Sträckmodell som figur och talföljd:** sträckan står som text i Moment 1, Blad 2, uppg 1. Talföljden hör till d2 Mönster. Omkrets med ekvationen given står i Moment 3, Blad 2, uppg 2.
- **Skilja uttryck från ekvation, hitta felet, skriv en egen ekvation, begrepp:** fritext.
- **Två variabler:** åk 8.
- **Produkt = 0** (JJ 119, HH 115): inte linjär; parsern avvisar den. Nians stoff.

## 3 Moment

| Moment | Löv | Märke | Steg ordagrant | Metodträning |
|---|---|---|---|---|
| Lösa ekvationer med balansmetoden | alg-ekv-ensidig:rakna | 7 (kärna, taxonomin ak7 mal) | Steg 1 (En operation) och Steg 2 (Två operationer) | ingen drill |
| Variabel i båda leden | alg-ekv-badaled:rakna | 7 (kärna, taxonomin ak7 mal) | Steg 3 | ingen drill |
| Parentes i ekvation | alg-ekv-parentes:resonera | F (taxonomin ak7 fordjupning) | – | ingen drill |


# Moment 1 Lösa ekvationer med balansmetoden

Löv: alg-ekv-ensidig:rakna. Märke: 7 (kärna), ur taxonomin. Metod: Balansmetoden: gör samma sak i båda leden tills x står ensamt. Skriv först operationen i båda leden, sedan resultatet. Ta först bort talet som läggs till eller dras bort, dela eller multiplicera sedan.

## Blad 1A

**1.** Lös ekvationen med balansmetoden. Gör samma sak i båda leden.
- a) x + 5 = 12   [Steg 1a ordagrant; MM 18a, II G5a, PP 5304a]
- b) x − 5 = 12   [Steg 1b ordagrant; MM 18e, KK 94b]
- c) 4x = 32   [Steg 1f ordagrant; MM 19a, II G6a]
- d) [x|2] = 12   [Steg 1d ordagrant; MM 20a, II G8a, KK 98]

**2.** Lös ekvationen med balansmetoden. Ta först bort talet som läggs till eller dras bort.
- a) 2x + 4 = 12   [Steg 2a ordagrant; MM 27a, II G11a]
- b) 2x − 4 = 12   [Steg 2b ordagrant; MM 27b, II G13a]
- c) [y|2] − 3 = 12   [Steg 2c ordagrant; MM 28b, II G19, HH 91b]
- d) 5x + 3 = 18   [Steg 2e ordagrant; KK 108, GG 6110]

**3.** Pröva lösningen: byt ut x mot talet. Har vänster led och höger led samma värde?
- a) Är x = 4 en lösning till 3x + 2 = 14?   Ja / Nej   [PP 5308, 5312; HH 93, 111; II G9; KK 100; JJ 113]
- b) Är x = 6 en lösning till 5x − 3 = 25?   Ja / Nej   [PP 5308, 5312; HH 93, 111; II G9; KK 100; JJ 113]

(Rader: balanskedjan, läge utskriven. Uppgiftens ekvation är första raden. Pröva-uppgiften: knappraden Ja / Nej.)

## Blad 1B

**1.** Lös ekvationen med balansmetoden. Gör samma sak i båda leden.
- a) x + 8 = 27   [MM 18a, II G5b, PP 5304a]
- b) x − 12 = 5   [Steg 1e ordagrant; MM 18f, II G7c]
- c) 9x = 63   [MM 19b, II G6b, JJ 126]
- d) [x|3] = 9   [MM 20b, II G8b, JJ 127]

**2.** Lös ekvationen med balansmetoden. Ta först bort talet som läggs till eller dras bort.
- a) 3x + 2 = 23   [MM 27a, II G11b, GG 6132]
- b) 6x − 4 = 32   [Steg 2f ordagrant; MM 27b, II G13a]
- c) [y|3] + 4 = 12   [Steg 2d ordagrant; MM 28a, II G17, JJ 134]
- d) 4x + 5 = 37   [KK 108, GG 6110, HH 88a]

**3.** Pröva lösningen: byt ut x mot talet. Har vänster led och höger led samma värde?
- a) Är x = 7 en lösning till 4x − 5 = 23?   Ja / Nej   [PP 5308, 5312; HH 93, 111; II G9; KK 100; JJ 113]
- b) Är x = 20 en lösning till [x|5] + 3 = 9?   Ja / Nej   [PP 5308, 5312; HH 93, 111; II G9; KK 100; JJ 113]

(Rader: balanskedjan, läge utskriven. Uppgiftens ekvation är första raden. Pröva-uppgiften: knappraden Ja / Nej.)

### Facit Blad 1

**Blad 1A**

**1.**
- a) x + 5 = 12 | x + 5 − 5 = 12 − 5 | x = 7
- b) x − 5 = 12 | x − 5 + 5 = 12 + 5 | x = 17
- c) 4x = 32 | [4x|4] = [32|4] | x = 8
- d) [x|2] = 12 | [x|2] · 2 = 12 · 2 | x = 24

**2.**
- a) 2x + 4 = 12 | 2x + 4 − 4 = 12 − 4 | 2x = 8 | [2x|2] = [8|2] | x = 4
- b) 2x − 4 = 12 | 2x − 4 + 4 = 12 + 4 | 2x = 16 | [2x|2] = [16|2] | x = 8
- c) [y|2] − 3 = 12 | [y|2] − 3 + 3 = 12 + 3 | [y|2] = 15 | [y|2] · 2 = 15 · 2 | y = 30
- d) 5x + 3 = 18 | 5x + 3 − 3 = 18 − 3 | 5x = 15 | [5x|5] = [15|5] | x = 3

**3.**
- a) 3x + 2 = 14, x = 4: VL = 3 · 4 + 2 = 14, HL = 14. VL = HL. Ja.
- b) 5x − 3 = 25, x = 6: VL = 5 · 6 − 3 = 27, HL = 25. VL ≠ HL. Nej.

**Blad 1B**

**1.**
- a) x + 8 = 27 | x + 8 − 8 = 27 − 8 | x = 19
- b) x − 12 = 5 | x − 12 + 12 = 5 + 12 | x = 17
- c) 9x = 63 | [9x|9] = [63|9] | x = 7
- d) [x|3] = 9 | [x|3] · 3 = 9 · 3 | x = 27

**2.**
- a) 3x + 2 = 23 | 3x + 2 − 2 = 23 − 2 | 3x = 21 | [3x|3] = [21|3] | x = 7
- b) 6x − 4 = 32 | 6x − 4 + 4 = 32 + 4 | 6x = 36 | [6x|6] = [36|6] | x = 6
- c) [y|3] + 4 = 12 | [y|3] + 4 − 4 = 12 − 4 | [y|3] = 8 | [y|3] · 3 = 8 · 3 | y = 24
- d) 4x + 5 = 37 | 4x + 5 − 5 = 37 − 5 | 4x = 32 | [4x|4] = [32|4] | x = 8

**3.**
- a) 4x − 5 = 23, x = 7: VL = 4 · 7 − 5 = 23, HL = 23. VL = HL. Ja.
- b) [x|5] + 3 = 9, x = 20: VL = [20|5] + 3 = 7, HL = 9. VL ≠ HL. Nej.

## Blad 2A

**1.** Ett snöre är 90 cm långt. Lisa klipper av en bit. Kvar är 62 cm. Ekvationen x + 62 = 90 beskriver snöret, där x är bitens längd i cm. Lös den med balansmetoden. Hur lång är biten? [GG 6106, JJ 109, MM 43]

**2.** Ett tal multipliceras med 4. Sedan adderas 9. Resultatet blir 45. Ekvationen 4x + 9 = 45 beskriver talgåtan. Lös den med balansmetoden. Vilket är talet? [GG 6107, QQ B33, MM 37]

**3.** Mira köper en tröja för 240 kr och några par strumpor för 35 kr paret. Hon betalar 380 kr. Ekvationen 240 + 35x = 380 beskriver köpet, där x är antalet par. Lös den med balansmetoden. Hur många par strumpor köper hon? [MM 29, MM 34]

**4.** En ugn håller 20 °C. När den sätts på blir den 15 °C varmare varje minut. Ekvationen 20 + 15x = 200 beskriver ugnen, där x är antalet minuter. Lös den med balansmetoden. Efter hur många minuter är ugnen 200 °C? [MM 36]

(Rader: balanskedjan, läge utskriven. Ekvationen i texten är första raden. Ingen svarsruta: svaret står i facit.)

## Blad 2B

**1.** En planka är 120 cm lång. Elin sågar av en bit. Kvar är 85 cm. Ekvationen x + 85 = 120 beskriver plankan, där x är bitens längd i cm. Lös den med balansmetoden. Hur lång är biten? [GG 6106, JJ 109, MM 43]

**2.** Ett tal divideras med 3. Sedan subtraheras 5. Resultatet blir 7. Ekvationen [x|3] − 5 = 7 beskriver talgåtan. Lös den med balansmetoden. Vilket är talet? [GG 6107, QQ B33, MM 37]

**3.** Omar köper en keps för 180 kr och några vattenflaskor för 25 kr styck. Han betalar 330 kr. Ekvationen 180 + 25x = 330 beskriver köpet, där x är antalet flaskor. Lös den med balansmetoden. Hur många vattenflaskor köper han? [MM 29, MM 34]

**4.** Ett badkar innehåller 30 liter vatten. Kranen fyller på 12 liter varje minut. Ekvationen 30 + 12x = 150 beskriver badkaret, där x är antalet minuter. Lös den med balansmetoden. Efter hur många minuter innehåller badkaret 150 liter? [MM 36]

(Rader: balanskedjan, läge utskriven. Ekvationen i texten är första raden. Ingen svarsruta: svaret står i facit.)

### Facit Blad 2

**Blad 2A**

**1.** Ekvation: x + 62 = 90 | x + 62 − 62 = 90 − 62 | x = 28. Biten är 28 cm.

**2.** Ekvation: 4x + 9 = 45 | 4x + 9 − 9 = 45 − 9 | 4x = 36 | [4x|4] = [36|4] | x = 9. Talet är 9.

**3.** Ekvation: 240 + 35x = 380 | 240 + 35x − 240 = 380 − 240 | 35x = 140 | [35x|35] = [140|35] | x = 4. Hon köper 4 par.

**4.** Ekvation: 20 + 15x = 200 | 20 + 15x − 20 = 200 − 20 | 15x = 180 | [15x|15] = [180|15] | x = 12. Efter 12 minuter.

**Blad 2B**

**1.** Ekvation: x + 85 = 120 | x + 85 − 85 = 120 − 85 | x = 35. Biten är 35 cm.

**2.** Ekvation: [x|3] − 5 = 7 | [x|3] − 5 + 5 = 7 + 5 | [x|3] = 12 | [x|3] · 3 = 12 · 3 | x = 36. Talet är 36.

**3.** Ekvation: 180 + 25x = 330 | 180 + 25x − 180 = 330 − 180 | 25x = 150 | [25x|25] = [150|25] | x = 6. Han köper 6 flaskor.

**4.** Ekvation: 30 + 12x = 150 | 30 + 12x − 30 = 150 − 30 | 12x = 120 | [12x|12] = [120|12] | x = 10. Efter 10 minuter.

## Blad 3A

**1.** Lös ekvationen med balansmetoden.
- a) 27 = 5x − 8   [II G13c, KK 110a]
- b) 2x = 5   [Steg 1c ordagrant; MM 19d, KK 97b]
- c) 3x + 2,5 = 10,6   [MM 32a, KK 102b]
- d) 2x + 3x + 4 = 29   [MM 40, GG 6113, HH 106a]
- e) [3x|4] = 9   [MM 31, II G21, JJ 137d]
- f) 20 − 3x = 8   [II G14b, PP 5319a, HH 114b]

(Rader: balanskedjan, läge utskriven. Uppgiftens ekvation är första raden.)

## Blad 3B

**1.** Lös ekvationen med balansmetoden.
- a) 39 = 6x − 9   [II G13c, KK 110a]
- b) 4x = 6   [MM 19d, KK 97b]
- c) 5x + 1,5 = 9,5   [MM 32a, KK 102b]
- d) 3x + x + 7 = 31   [MM 40, GG 6113, HH 106a]
- e) [2x|5] = 6   [MM 31, II G21, JJ 137d]
- f) 25 − 2x = 9   [II G14b, PP 5319a, HH 114b]

(Rader: balanskedjan, läge utskriven. Uppgiftens ekvation är första raden.)

### Facit Blad 3

**Blad 3A**

**1.**
- a) 27 = 5x − 8 | 27 + 8 = 5x − 8 + 8 | 35 = 5x | [35|5] = [5x|5] | 7 = x | x = 7
- b) 2x = 5 | [2x|2] = [5|2] | x = [5|2] (2,5)
- c) 3x + 2,5 = 10,6 | 3x + 2,5 − 2,5 = 10,6 − 2,5 | 3x = 8,1 | [3x|3] = [8,1|3] | x = 2,7
- d) 2x + 3x + 4 = 29 | 5x + 4 = 29 | 5x + 4 − 4 = 29 − 4 | 5x = 25 | [5x|5] = [25|5] | x = 5
- e) [3x|4] = 9 | [3x|4] · 4 = 9 · 4 | 3x = 36 | [3x|3] = [36|3] | x = 12
- f) 20 − 3x = 8 | 20 − 3x + 3x = 8 + 3x | 20 = 8 + 3x | 20 − 8 = 8 + 3x − 8 | 12 = 3x | [12|3] = [3x|3] | 4 = x | x = 4

**Blad 3B**

**1.**
- a) 39 = 6x − 9 | 39 + 9 = 6x − 9 + 9 | 48 = 6x | [48|6] = [6x|6] | 8 = x | x = 8
- b) 4x = 6 | [4x|4] = [6|4] | x = [3|2] (1,5)
- c) 5x + 1,5 = 9,5 | 5x + 1,5 − 1,5 = 9,5 − 1,5 | 5x = 8 | [5x|5] = [8|5] | x = 1,6
- d) 3x + x + 7 = 31 | 4x + 7 = 31 | 4x + 7 − 7 = 31 − 7 | 4x = 24 | [4x|4] = [24|4] | x = 6
- e) [2x|5] = 6 | [2x|5] · 5 = 6 · 5 | 2x = 30 | [2x|2] = [30|2] | x = 15
- f) 25 − 2x = 9 | 25 − 2x + 2x = 9 + 2x | 25 = 9 + 2x | 25 − 9 = 9 + 2x − 9 | 16 = 2x | [16|2] = [2x|2] | 8 = x | x = 8

## Lösa ekvationer med balansmetoden, Test 1

**1.** Lös ekvationen med balansmetoden.
- a) x − 7 = 18   [MM 18e, II G5c]
- b) 3x + 8 = 29   [MM 27a, II G11]
- c) [x|5] − 2 = 6   [MM 28b, II G19, KK 111]

(Rader: balanskedjan, läge utskriven.)

### Facit Test 1

**1.**
- a) x − 7 = 18 | x − 7 + 7 = 18 + 7 | x = 25
- b) 3x + 8 = 29 | 3x + 8 − 8 = 29 − 8 | 3x = 21 | [3x|3] = [21|3] | x = 7
- c) [x|5] − 2 = 6 | [x|5] − 2 + 2 = 6 + 2 | [x|5] = 8 | [x|5] · 5 = 8 · 5 | x = 40

## Metodträning

Ingen. d4 har ingen drill för lövet; ingen ny föreslås.

# Moment 2 Variabel i båda leden

Löv: alg-ekv-badaled:rakna. Märke: 7 (kärna), ur taxonomin. Metod: Samla x i ett led först: ta bort den minsta x-termen från båda leden. Lös sedan som förut.

## Blad 1A

**1.** Lös ekvationen med balansmetoden. Samla x i ett led först.
- a) 4x = x + 12   [PP 5314, KK 124]
- b) 3x + 5 = x + 11   [Steg 3b ordagrant; KK 123a, PP 5303]
- c) 5x − 3 = 3x + 11   [Steg 3c ordagrant; KK 122b, JJ 139a]
- d) 5x + 4 = 7x − 8   [Steg 3a ordagrant; KK 123b, JJ 139b]
- e) 5 + x = 17 − 3x   [Steg 3e ordagrant; KK 127a, PP 5315b]

**2.** Pröva lösningen: byt ut x mot talet. Har vänster led och höger led samma värde?
- a) Är x = 3 en lösning till 5x + 2 = 2x + 11?   Ja / Nej   [PP 5308, 5312; KK 107, 133; JJ 116]
- b) Är x = 4 en lösning till 6x − 5 = 3x + 9?   Ja / Nej   [PP 5308, 5312; KK 107, 133; JJ 116]

(Rader: balanskedjan, läge utskriven. Uppgiftens ekvation är första raden. Pröva-uppgiften: knappraden Ja / Nej.)

## Blad 1B

**1.** Lös ekvationen med balansmetoden. Samla x i ett led först.
- a) 6x = 2x + 20   [PP 5314, KK 124]
- b) 7x + 12 = 3x + 24   [Steg 3d ordagrant; KK 123a, PP 5303]
- c) 8x − 5 = 3x + 25   [KK 122b, JJ 139a]
- d) 4x + 3 = 7x − 9   [KK 123b, JJ 139b]
- e) 30 − 4x = 15 − x   [Steg 3f ordagrant; KK 127a, PP 5315b]

**2.** Pröva lösningen: byt ut x mot talet. Har vänster led och höger led samma värde?
- a) Är x = 2 en lösning till 7x + 1 = 3x + 9?   Ja / Nej   [PP 5308, 5312; KK 107, 133; JJ 116]
- b) Är x = 5 en lösning till 4x + 6 = x + 20?   Ja / Nej   [PP 5308, 5312; KK 107, 133; JJ 116]

(Rader: balanskedjan, läge utskriven. Uppgiftens ekvation är första raden. Pröva-uppgiften: knappraden Ja / Nej.)

### Facit Blad 1

**Blad 1A**

**1.**
- a) 4x = x + 12 | 4x − x = x + 12 − x | 3x = 12 | [3x|3] = [12|3] | x = 4
- b) 3x + 5 = x + 11 | 3x + 5 − x = x + 11 − x | 2x + 5 = 11 | 2x + 5 − 5 = 11 − 5 | 2x = 6 | [2x|2] = [6|2] | x = 3
- c) 5x − 3 = 3x + 11 | 5x − 3 − 3x = 3x + 11 − 3x | 2x − 3 = 11 | 2x − 3 + 3 = 11 + 3 | 2x = 14 | [2x|2] = [14|2] | x = 7
- d) 5x + 4 = 7x − 8 | 5x + 4 − 5x = 7x − 8 − 5x | 4 = 2x − 8 | 4 + 8 = 2x − 8 + 8 | 12 = 2x | [12|2] = [2x|2] | 6 = x | x = 6
- e) 5 + x = 17 − 3x | 5 + x + 3x = 17 − 3x + 3x | 5 + 4x = 17 | 5 + 4x − 5 = 17 − 5 | 4x = 12 | [4x|4] = [12|4] | x = 3

**2.**
- a) 5x + 2 = 2x + 11, x = 3: VL = 5 · 3 + 2 = 17, HL = 2 · 3 + 11 = 17. VL = HL. Ja.
- b) 6x − 5 = 3x + 9, x = 4: VL = 6 · 4 − 5 = 19, HL = 3 · 4 + 9 = 21. VL ≠ HL. Nej.

**Blad 1B**

**1.**
- a) 6x = 2x + 20 | 6x − 2x = 2x + 20 − 2x | 4x = 20 | [4x|4] = [20|4] | x = 5
- b) 7x + 12 = 3x + 24 | 7x + 12 − 3x = 3x + 24 − 3x | 4x + 12 = 24 | 4x + 12 − 12 = 24 − 12 | 4x = 12 | [4x|4] = [12|4] | x = 3
- c) 8x − 5 = 3x + 25 | 8x − 5 − 3x = 3x + 25 − 3x | 5x − 5 = 25 | 5x − 5 + 5 = 25 + 5 | 5x = 30 | [5x|5] = [30|5] | x = 6
- d) 4x + 3 = 7x − 9 | 4x + 3 − 4x = 7x − 9 − 4x | 3 = 3x − 9 | 3 + 9 = 3x − 9 + 9 | 12 = 3x | [12|3] = [3x|3] | 4 = x | x = 4
- e) 30 − 4x = 15 − x | 30 − 4x + 4x = 15 − x + 4x | 30 = 15 + 3x | 30 − 15 = 15 + 3x − 15 | 15 = 3x | [15|3] = [3x|3] | 5 = x | x = 5

**2.**
- a) 7x + 1 = 3x + 9, x = 2: VL = 7 · 2 + 1 = 15, HL = 3 · 2 + 9 = 15. VL = HL. Ja.
- b) 4x + 6 = x + 20, x = 5: VL = 4 · 5 + 6 = 26, HL = 5 + 20 = 25. VL ≠ HL. Nej.

## Blad 2A

**1.** På en balansvåg ligger 3 likadana påsar och en vikt på 20 g i den vänstra skålen. I den högra skålen ligger 1 påse av samma sort och en vikt på 60 g. Vågen väger jämnt. Ekvationen 3x + 20 = x + 60 beskriver vågen, där x är en påses vikt i gram. Lös den med balansmetoden. Hur mycket väger en påse? [JJ 120, JJ 141]

**2.** Ett stort paket innehåller 4 gånger så många kex som ett litet paket. Det stora paketet innehåller 36 kex fler än det lilla. Ekvationen 4x = x + 36 beskriver paketen, där x är antalet kex i det lilla paketet. Lös den med balansmetoden. Hur många kex finns i det lilla paketet? [PP 5323]

**3.** Ali köper 3 lådor skruvar och 40 lösa skruvar. Bea köper 5 lådor skruvar och 8 lösa skruvar. Alla lådor innehåller lika många skruvar, och Ali och Bea får lika många skruvar. Ekvationen 3x + 40 = 5x + 8 beskriver skruvarna, där x är antalet skruvar i en låda. Lös den med balansmetoden. Hur många skruvar finns i en låda? [PP 5322]

(Rader: balanskedjan, läge utskriven. Ekvationen i texten är första raden. Ingen svarsruta: svaret står i facit.)

## Blad 2B

**1.** På en balansvåg ligger 4 likadana påsar och en vikt på 15 g i den vänstra skålen. I den högra skålen ligger 2 påsar av samma sort och en vikt på 65 g. Vågen väger jämnt. Ekvationen 4x + 15 = 2x + 65 beskriver vågen, där x är en påses vikt i gram. Lös den med balansmetoden. Hur mycket väger en påse? [JJ 120, JJ 141]

**2.** En stor burk innehåller 3 gånger så många knappar som en liten burk. Den stora burken innehåller 28 knappar fler än den lilla. Ekvationen 3x = x + 28 beskriver burkarna, där x är antalet knappar i den lilla burken. Lös den med balansmetoden. Hur många knappar finns i den lilla burken? [PP 5323]

**3.** Cleo köper 2 lådor spikar och 45 lösa spikar. Dan köper 5 lådor spikar och 9 lösa spikar. Alla lådor innehåller lika många spikar, och Cleo och Dan får lika många spikar. Ekvationen 2x + 45 = 5x + 9 beskriver spikarna, där x är antalet spikar i en låda. Lös den med balansmetoden. Hur många spikar finns i en låda? [PP 5322]

(Rader: balanskedjan, läge utskriven. Ekvationen i texten är första raden. Ingen svarsruta: svaret står i facit.)

### Facit Blad 2

**Blad 2A**

**1.** Ekvation: 3x + 20 = x + 60 | 3x + 20 − x = x + 60 − x | 2x + 20 = 60 | 2x + 20 − 20 = 60 − 20 | 2x = 40 | [2x|2] = [40|2] | x = 20. En påse väger 20 g.

**2.** Ekvation: 4x = x + 36 | 4x − x = x + 36 − x | 3x = 36 | [3x|3] = [36|3] | x = 12. Det lilla paketet innehåller 12 kex.

**3.** Ekvation: 3x + 40 = 5x + 8 | 3x + 40 − 3x = 5x + 8 − 3x | 40 = 2x + 8 | 40 − 8 = 2x + 8 − 8 | 32 = 2x | [32|2] = [2x|2] | 16 = x | x = 16. En låda innehåller 16 skruvar.

**Blad 2B**

**1.** Ekvation: 4x + 15 = 2x + 65 | 4x + 15 − 2x = 2x + 65 − 2x | 2x + 15 = 65 | 2x + 15 − 15 = 65 − 15 | 2x = 50 | [2x|2] = [50|2] | x = 25. En påse väger 25 g.

**2.** Ekvation: 3x = x + 28 | 3x − x = x + 28 − x | 2x = 28 | [2x|2] = [28|2] | x = 14. Den lilla burken innehåller 14 knappar.

**3.** Ekvation: 2x + 45 = 5x + 9 | 2x + 45 − 2x = 5x + 9 − 2x | 45 = 3x + 9 | 45 − 9 = 3x + 9 − 9 | 36 = 3x | [36|3] = [3x|3] | 12 = x | x = 12. En låda innehåller 12 spikar.

## Blad 3A

**1.** Lös ekvationen med balansmetoden.
- a) 9x − 7 = 4x + 18   [KK 126a, PP 5315a]
- b) 5x + 3,2 = 2x + 8,9   [KK 130b, PP 5320d]
- c) 2x + 9 + 3x = 2x + 30   [PP 5315d, KK 128b, JJ 143b]
- d) 18 − 2x = 3 + x   [PP 5315b, KK 127b]
- e) 7x − 3 = 4x + 6 + x   [KK 131b, JJ 143b]

(Rader: balanskedjan, läge utskriven. Uppgiftens ekvation är första raden.)

## Blad 3B

**1.** Lös ekvationen med balansmetoden.
- a) 8x − 6 = 3x + 24   [KK 126a, PP 5315a]
- b) 4x + 2,6 = x + 7,1   [KK 130b, PP 5320d]
- c) 3x + 7 + x = x + 28   [PP 5315d, KK 128b, JJ 143b]
- d) 22 − 3x = 2 + 2x   [PP 5315b, KK 127b]
- e) 6x − 2 = 2x + 9 + 2x   [KK 131b, JJ 143b]

(Rader: balanskedjan, läge utskriven. Uppgiftens ekvation är första raden.)

### Facit Blad 3

**Blad 3A**

**1.**
- a) 9x − 7 = 4x + 18 | 9x − 7 − 4x = 4x + 18 − 4x | 5x − 7 = 18 | 5x − 7 + 7 = 18 + 7 | 5x = 25 | [5x|5] = [25|5] | x = 5
- b) 5x + 3,2 = 2x + 8,9 | 5x + 3,2 − 2x = 2x + 8,9 − 2x | 3x + 3,2 = 8,9 | 3x + 3,2 − 3,2 = 8,9 − 3,2 | 3x = 5,7 | [3x|3] = [5,7|3] | x = 1,9
- c) 2x + 9 + 3x = 2x + 30 | 5x + 9 = 2x + 30 | 5x + 9 − 2x = 2x + 30 − 2x | 3x + 9 = 30 | 3x + 9 − 9 = 30 − 9 | 3x = 21 | [3x|3] = [21|3] | x = 7
- d) 18 − 2x = 3 + x | 18 − 2x + 2x = 3 + x + 2x | 18 = 3 + 3x | 18 − 3 = 3 + 3x − 3 | 15 = 3x | [15|3] = [3x|3] | 5 = x | x = 5
- e) 7x − 3 = 4x + 6 + x | 7x − 3 = 5x + 6 | 7x − 3 − 5x = 5x + 6 − 5x | 2x − 3 = 6 | 2x − 3 + 3 = 6 + 3 | 2x = 9 | [2x|2] = [9|2] | x = [9|2] (4,5)

**Blad 3B**

**1.**
- a) 8x − 6 = 3x + 24 | 8x − 6 − 3x = 3x + 24 − 3x | 5x − 6 = 24 | 5x − 6 + 6 = 24 + 6 | 5x = 30 | [5x|5] = [30|5] | x = 6
- b) 4x + 2,6 = x + 7,1 | 4x + 2,6 − x = x + 7,1 − x | 3x + 2,6 = 7,1 | 3x + 2,6 − 2,6 = 7,1 − 2,6 | 3x = 4,5 | [3x|3] = [4,5|3] | x = 1,5
- c) 3x + 7 + x = x + 28 | 4x + 7 = x + 28 | 4x + 7 − x = x + 28 − x | 3x + 7 = 28 | 3x + 7 − 7 = 28 − 7 | 3x = 21 | [3x|3] = [21|3] | x = 7
- d) 22 − 3x = 2 + 2x | 22 − 3x + 3x = 2 + 2x + 3x | 22 = 2 + 5x | 22 − 2 = 2 + 5x − 2 | 20 = 5x | [20|5] = [5x|5] | 4 = x | x = 4
- e) 6x − 2 = 2x + 9 + 2x | 6x − 2 = 4x + 9 | 6x − 2 − 4x = 4x + 9 − 4x | 2x − 2 = 9 | 2x − 2 + 2 = 9 + 2 | 2x = 11 | [2x|2] = [11|2] | x = [11|2] (5,5)

## Variabel i båda leden, Test 1

**1.** Lös ekvationen med balansmetoden. Samla x i ett led först.
- a) 5x = 2x + 18   [PP 5314, KK 124]
- b) 6x + 4 = 2x + 32   [KK 123a, PP 5303]
- c) 7x − 5 = 3x + 31   [KK 122b, JJ 139a]

(Rader: balanskedjan, läge utskriven.)

### Facit Test 1

**1.**
- a) 5x = 2x + 18 | 5x − 2x = 2x + 18 − 2x | 3x = 18 | [3x|3] = [18|3] | x = 6
- b) 6x + 4 = 2x + 32 | 6x + 4 − 2x = 2x + 32 − 2x | 4x + 4 = 32 | 4x + 4 − 4 = 32 − 4 | 4x = 28 | [4x|4] = [28|4] | x = 7
- c) 7x − 5 = 3x + 31 | 7x − 5 − 3x = 3x + 31 − 3x | 4x − 5 = 31 | 4x − 5 + 5 = 31 + 5 | 4x = 36 | [4x|4] = [36|4] | x = 9

## Metodträning

Ingen. d4 har ingen drill för lövet; ingen ny föreslås.

# Moment 3 Parentes i ekvation

Löv: alg-ekv-parentes:resonera. Märke: F (åk 7), ur taxonomin. Metod: Multiplicera först in talet framför parentesen. Lös sedan med balansmetoden.

## Blad 1A

**1.** Lös ekvationen med balansmetoden. Multiplicera först in talet framför parentesen.
- a) 3(x + 4) = 21   [PP 5319d]
- b) 2(5 + x) = 18   [PP 5319d]
- c) 5(x − 1) = 30   [PP 5319d]

**2.** Lös ekvationen med balansmetoden. Multiplicera först båda leden med nämnaren.
- a) [18 − x|2] = 6   [PP 5319c]

(Rader: balanskedjan, läge utskriven. Uppgiftens ekvation är första raden.)

## Blad 1B

**1.** Lös ekvationen med balansmetoden. Multiplicera först in talet framför parentesen.
- a) 4(x + 2) = 28   [PP 5319d]
- b) 3(6 + x) = 27   [PP 5319d]
- c) 2(x − 3) = 14   [PP 5319d]

**2.** Lös ekvationen med balansmetoden. Multiplicera först båda leden med nämnaren.
- a) [24 − x|4] = 5   [PP 5319c]

(Rader: balanskedjan, läge utskriven. Uppgiftens ekvation är första raden.)

### Facit Blad 1

**Blad 1A**

**1.**
- a) 3(x + 4) = 21 | 3x + 12 = 21 | 3x + 12 − 12 = 21 − 12 | 3x = 9 | [3x|3] = [9|3] | x = 3
- b) 2(5 + x) = 18 | 10 + 2x = 18 | 10 + 2x − 10 = 18 − 10 | 2x = 8 | [2x|2] = [8|2] | x = 4
- c) 5(x − 1) = 30 | 5x − 5 = 30 | 5x − 5 + 5 = 30 + 5 | 5x = 35 | [5x|5] = [35|5] | x = 7

**2.**
- a) [18 − x|2] = 6 | [18 − x|2] · 2 = 6 · 2 | 18 − x = 12 | 18 − x + x = 12 + x | 18 = 12 + x | 18 − 12 = 12 + x − 12 | 6 = x | x = 6

**Blad 1B**

**1.**
- a) 4(x + 2) = 28 | 4x + 8 = 28 | 4x + 8 − 8 = 28 − 8 | 4x = 20 | [4x|4] = [20|4] | x = 5
- b) 3(6 + x) = 27 | 18 + 3x = 27 | 18 + 3x − 18 = 27 − 18 | 3x = 9 | [3x|3] = [9|3] | x = 3
- c) 2(x − 3) = 14 | 2x − 6 = 14 | 2x − 6 + 6 = 14 + 6 | 2x = 20 | [2x|2] = [20|2] | x = 10

**2.**
- a) [24 − x|4] = 5 | [24 − x|4] · 4 = 5 · 4 | 24 − x = 20 | 24 − x + x = 20 + x | 24 = 20 + x | 24 − 20 = 20 + x − 20 | 4 = x | x = 4

## Blad 2A

**1.** Tre kompisar köper var sin biobiljett och var sin dryck för 25 kr. Tillsammans betalar de 330 kr. Ekvationen 3(x + 25) = 330 beskriver köpet, där x är priset för en biljett i kr. Lös den med balansmetoden. Vad kostar en biljett? [åk8: R 64–74, U 4301–4364; åk8 rad K1: U 4310, 4315, V 1022]

**2.** En kvadrat har sidan x + 3 cm. Omkretsen är 36 cm. Ekvationen 4(x + 3) = 36 beskriver omkretsen. Lös den med balansmetoden. Vilket värde har x? Hur lång är sidan? [åk8: R 64–74, U 4301–4364; GG 6135, 6136]

(Rader: balanskedjan, läge utskriven. Ekvationen i texten är första raden. Ingen svarsruta: svaret står i facit.)

## Blad 2B

**1.** Fyra vänner köper var sin konsertbiljett och var sitt program för 15 kr. Tillsammans betalar de 540 kr. Ekvationen 4(x + 15) = 540 beskriver köpet, där x är priset för en biljett i kr. Lös den med balansmetoden. Vad kostar en biljett? [åk8: R 64–74, U 4301–4364; åk8 rad K1: U 4310, 4315, V 1022]

**2.** En kvadrat har sidan x + 5 cm. Omkretsen är 52 cm. Ekvationen 4(x + 5) = 52 beskriver omkretsen. Lös den med balansmetoden. Vilket värde har x? Hur lång är sidan? [åk8: R 64–74, U 4301–4364; GG 6135, 6136]

(Rader: balanskedjan, läge utskriven. Ekvationen i texten är första raden. Ingen svarsruta: svaret står i facit.)

### Facit Blad 2

**Blad 2A**

**1.** Ekvation: 3(x + 25) = 330 | 3x + 75 = 330 | 3x + 75 − 75 = 330 − 75 | 3x = 255 | [3x|3] = [255|3] | x = 85. En biljett kostar 85 kr.

**2.** Ekvation: 4(x + 3) = 36 | 4x + 12 = 36 | 4x + 12 − 12 = 36 − 12 | 4x = 24 | [4x|4] = [24|4] | x = 6. Sidan är 6 + 3 = 9 cm.

**Blad 2B**

**1.** Ekvation: 4(x + 15) = 540 | 4x + 60 = 540 | 4x + 60 − 60 = 540 − 60 | 4x = 480 | [4x|4] = [480|4] | x = 120. En biljett kostar 120 kr.

**2.** Ekvation: 4(x + 5) = 52 | 4x + 20 = 52 | 4x + 20 − 20 = 52 − 20 | 4x = 32 | [4x|4] = [32|4] | x = 8. Sidan är 8 + 5 = 13 cm.

## Blad 3A

**1.** Lös ekvationen med balansmetoden. Står det minus framför parentesen byter talen i parentesen tecken. Skriv raden utan parentes.
- a) 2(x + 3) = x + 11   [åk8: R 64–74, U 4301–4364; åk8 rad 25]
- b) 25 − (x + 6) = 12   [åk8: R 64–74, U 4301–4364; åk8 rad 24. parentesraden: 25 − x − 6 = 12]
- c) 3(x + 2) = 2(x + 5)   [åk8: R 64–74, U 4301–4364; åk8 rad 25–26]
- d) 5(x − 2) = 2(x + 4) + 3   [åk8: R 64–74, U 4301–4364; åk8 rad 26]

(Rader: balanskedjan, läge utskriven. Uppgiftens ekvation är första raden.)

## Blad 3B

**1.** Lös ekvationen med balansmetoden. Står det minus framför parentesen byter talen i parentesen tecken. Skriv raden utan parentes.
- a) 3(x + 2) = x + 16   [åk8: R 64–74, U 4301–4364; åk8 rad 25]
- b) 30 − (x + 8) = 13   [åk8: R 64–74, U 4301–4364; åk8 rad 24. parentesraden: 30 − x − 8 = 13]
- c) 4(x + 1) = 3(x + 3)   [åk8: R 64–74, U 4301–4364; åk8 rad 25–26]
- d) 6(x − 1) = 3(x + 2) + 6   [åk8: R 64–74, U 4301–4364; åk8 rad 26]

(Rader: balanskedjan, läge utskriven. Uppgiftens ekvation är första raden.)

### Facit Blad 3

**Blad 3A**

**1.**
- a) 2(x + 3) = x + 11 | 2x + 6 = x + 11 | 2x + 6 − x = x + 11 − x | x + 6 = 11 | x + 6 − 6 = 11 − 6 | x = 5
- b) 25 − (x + 6) = 12 | 25 − x − 6 = 12 | 19 − x = 12 | 19 − x + x = 12 + x | 19 = 12 + x | 19 − 12 = 12 + x − 12 | 7 = x | x = 7
- c) 3(x + 2) = 2(x + 5) | 3x + 6 = 2x + 10 | 3x + 6 − 2x = 2x + 10 − 2x | x + 6 = 10 | x + 6 − 6 = 10 − 6 | x = 4
- d) 5(x − 2) = 2(x + 4) + 3 | 5x − 10 = 2x + 8 + 3 | 5x − 10 = 2x + 11 | 5x − 10 − 2x = 2x + 11 − 2x | 3x − 10 = 11 | 3x − 10 + 10 = 11 + 10 | 3x = 21 | [3x|3] = [21|3] | x = 7

**Blad 3B**

**1.**
- a) 3(x + 2) = x + 16 | 3x + 6 = x + 16 | 3x + 6 − x = x + 16 − x | 2x + 6 = 16 | 2x + 6 − 6 = 16 − 6 | 2x = 10 | [2x|2] = [10|2] | x = 5
- b) 30 − (x + 8) = 13 | 30 − x − 8 = 13 | 22 − x = 13 | 22 − x + x = 13 + x | 22 = 13 + x | 22 − 13 = 13 + x − 13 | 9 = x | x = 9
- c) 4(x + 1) = 3(x + 3) | 4x + 4 = 3x + 9 | 4x + 4 − 3x = 3x + 9 − 3x | x + 4 = 9 | x + 4 − 4 = 9 − 4 | x = 5
- d) 6(x − 1) = 3(x + 2) + 6 | 6x − 6 = 3x + 6 + 6 | 6x − 6 = 3x + 12 | 6x − 6 − 3x = 3x + 12 − 3x | 3x − 6 = 12 | 3x − 6 + 6 = 12 + 6 | 3x = 18 | [3x|3] = [18|3] | x = 6

## Parentes i ekvation, Test 1

**1.** Lös ekvationen med balansmetoden.
- a) 6(x + 1) = 42   [PP 5319d]
- b) [15 − x|2] = 4   [PP 5319c]

(Rader: balanskedjan, läge utskriven.)

### Facit Test 1

**1.**
- a) 6(x + 1) = 42 | 6x + 6 = 42 | 6x + 6 − 6 = 42 − 6 | 6x = 36 | [6x|6] = [36|6] | x = 6
- b) [15 − x|2] = 4 | [15 − x|2] · 2 = 4 · 2 | 15 − x = 8 | 15 − x + x = 8 + x | 15 = 8 + x | 15 − 8 = 8 + x − 8 | 7 = x | x = 7

## Metodträning

Ingen. d4 har ingen drill för lövet; ingen ny föreslås.

---

## Flyttat (ordagrant ur ekvationssidan)

| Var nu | Uppgift | Därifrån |
|---|---|---|
| Lösa ekvationer med balansmetoden, Blad 1A uppg 1a | x + 5 = 12 | Ekvationssidan Steg 1a |
| Lösa ekvationer med balansmetoden, Blad 1A uppg 1b | x − 5 = 12 | Ekvationssidan Steg 1b |
| Lösa ekvationer med balansmetoden, Blad 1A uppg 1c | 4x = 32 | Ekvationssidan Steg 1f |
| Lösa ekvationer med balansmetoden, Blad 1A uppg 1d | [x|2] = 12 | Ekvationssidan Steg 1d |
| Lösa ekvationer med balansmetoden, Blad 1A uppg 2a | 2x + 4 = 12 | Ekvationssidan Steg 2a |
| Lösa ekvationer med balansmetoden, Blad 1A uppg 2b | 2x − 4 = 12 | Ekvationssidan Steg 2b |
| Lösa ekvationer med balansmetoden, Blad 1A uppg 2c | [y|2] − 3 = 12 | Ekvationssidan Steg 2c |
| Lösa ekvationer med balansmetoden, Blad 1A uppg 2d | 5x + 3 = 18 | Ekvationssidan Steg 2e |
| Lösa ekvationer med balansmetoden, Blad 1B uppg 1b | x − 12 = 5 | Ekvationssidan Steg 1e |
| Lösa ekvationer med balansmetoden, Blad 1B uppg 2b | 6x − 4 = 32 | Ekvationssidan Steg 2f |
| Lösa ekvationer med balansmetoden, Blad 1B uppg 2c | [y|3] + 4 = 12 | Ekvationssidan Steg 2d |
| Lösa ekvationer med balansmetoden, Blad 3A uppg 1b | 2x = 5 | Ekvationssidan Steg 1c |
| Variabel i båda leden, Blad 1A uppg 1b | 3x + 5 = x + 11 | Ekvationssidan Steg 3b |
| Variabel i båda leden, Blad 1A uppg 1c | 5x − 3 = 3x + 11 | Ekvationssidan Steg 3c |
| Variabel i båda leden, Blad 1A uppg 1d | 5x + 4 = 7x − 8 | Ekvationssidan Steg 3a |
| Variabel i båda leden, Blad 1A uppg 1e | 5 + x = 17 − 3x | Ekvationssidan Steg 3e |
| Variabel i båda leden, Blad 1B uppg 1b | 7x + 12 = 3x + 24 | Ekvationssidan Steg 3d |
| Variabel i båda leden, Blad 1B uppg 1e | 30 − 4x = 15 − x | Ekvationssidan Steg 3f |

Flyttade deluppgifter: 18. Alla 18 ekvationer från Steg 1–3 är med, med dagens tal och variabel (y i Steg 2c och 2d). Ändrat: inget. Steg 1c (2x = 5) står i Blad 3A (beslut 2026-12-26).

## Nytt

Nya deluppgifter: 80 av 98 (varav 8 pröva-uppgifter). Alla har förlaga i hakparentes. Inget är [författad].
## Krocksök

Varje ny ekvation (80 st, pröva-uppgifterna medräknade) söktes ordagrant utan mellanslag, och med leden bytta, mot alla ekvationer och kedjerader i:

- Terminsprov algebra åk 7: `js/data/repprov/ak7-tp-alg-1.js`–`ak7-tp-alg-5.js` (repetitionsprovets bokskal), med innehållsfilerna `plugg-slutprov-algebra-4-ekvationer.md` och `-B.md`.
- Terminsprov algebra åk 8: `ak8-tp-alg-1.js`–`ak8-tp-alg-10.js`, med `plugg-slutprov-ak8-algebra-6-ekvationer`, `-7-ekvationer-parentes`, `-8-ekvationer-blandade` (A och B) och `plugg-slutprov-ak8-procent-9-ekvationer` (A och B).
- Plugg till prov: `blad-k3-d7.js` (k3 d7), de färdiga testen `k3-fardiga-test.js`.
- Åttans Ekvationer steg 1 (`ak8-ekv1.js`) och ekvationssidans STEG (de 18 ordagranna undantagna).

Totalt 1 153 ekvationer och kedjerader. En träff i v2: 3(x + 2) = x + 14 stod i `ak8-tp-alg-7.js`; den är bytt mot 3(x + 2) = x + 16 (Moment 3, Blad 3B uppg 1a). Därefter inga träffar. Inom filen: inga dubbletter. Inga ekvationer är kopior av böckernas.

## Kontroll

98 deluppgifter: 90 ekvationer med kedja och 8 pröva-uppgifter. 443 kedjerader. Varje rad insatt mot uppgiftens lösning med exakta bråk (sympy): varje rad har samma lösning som uppgiften, och sista raden är variabeln ensam i vänsterledet. Pröva-uppgifterna: VL och HL räknade med det givna talet; fyra Ja och fyra Nej, en av varje i varje blad. Fel: inga. Lösningarna är heltal utom i Blad 3 i Moment 1 och 2 (5/2, 27/10, 3/2, 8/5, 19/10, 9/2, 11/2), där facit skriver kedjans sista rad och decimalformen inom parentes. Lästalens lösningar är positiva och möjliga. A mot B: samma typer, samma ordning, samma antal deluppgifter.

## Beslutat 2026-12-26 (avvikelserna i v1)

1. Lästalen i Blad 2: ekvationen står tryckt i texten, eleven löser den i kedjan. "Ställ upp en ekvation" är struket; att ställa upp hör till d5 Problemlösning. Ingen svarsruta, svaret står i facit.
2. 2x = 5 står i Blad 3A.
3. Moment 3: Blad 2 och Blad 3 har åttans böcker som förlaga. Momentet är F i åk 7.
4. Pröva lösningen: knappraden Ja / Nej, sist i Blad 1 i Moment 1 och 2.
5. Scala 7 = MM.
6. Övriga avvikelser i v1: godkända som noteringar.

## Ändrat i v2

- **Blad 2 i Moment 1 och 2:** texten säger "Ekvationen … beskriver …, där x är …. Lös den med balansmetoden." och slutar med frågan. Talen är oförändrade.
- **Pröva:** ny uppgift sist i Blad 1A och 1B i Moment 1 (uppg 3) och Moment 2 (uppg 2), två deluppgifter vardera, en Ja och en Nej.
- **Blad 1A och 1B i Moment 1:** uppg 1e (35 = x + 14 och 31 = x − 9) är struken, så att bladet håller 10 deluppgifter med pröva-raden. x i högerledet tränas i Blad 3, uppg 1a.
- **Moment 3:** nya Blad 2A, 2B (lästal med tal framför parentes, ekvationen given) och 3A, 3B (parentes och x i båda leden, minus framför parentes, parentes i båda leden, högst en svårare).
- **Bokstäver:** SC är bytt mot MM i hela filen.

## Beslutat 2026-12-26 (avvikelserna i v2)

1. Åttans förlagor anges som avsnitt (R 64–74, U 4301–4364) med raden i bladet Åk 8. Notering, godkänd.
2. Minus framför parentes: raden utan parentes krävs. Moment 3, Blad 3A och 3B uppg 1b har åttans märkning "parentesraden" (25 − x − 6 = 12 och 30 − x − 8 = 13), och uppgiftstexten säger "Skriv raden utan parentes."
3. Knappraden Ja / Nej godtar ett svar utan insättning. Notering, godkänd.
4. Matte Direkt 7 med måttbandsomslaget är mittenupplagan = II. Bokstaven står kvar.

## Ändrat i v3

- Moment 3, Blad 3A och 3B: uppgiftstexten har fått "Skriv raden utan parentes.", och uppg 1b har parentesraden. Inga tal ändrade.
- Beteckningar och Regler: II bekräftad, regeln om parentesraden tillagd.

## Till Code (inför bygget)

Parentesraden finns redan som regel i rättningen av ekvationsrader: Terminsprov åk 8 bok 7 (`ak8-tp-alg-7.js`, fältet `parentesrad`, EkvRattare i läget utskriven). Moment 3, Blad 3A och 3B uppg 1b ska använda samma regel i d4. Ingen ny radtyp; om d4:s kedja behöver koppla in regeln är det Joachims beslut 2026-12-26 som gäller före orderns "ändras inte".

## Avvikelser (väntar på ja)

Inga.
