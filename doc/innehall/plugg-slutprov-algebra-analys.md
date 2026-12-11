# Plugg till slutprov, del 3 Algebra – analys och plan

Joachim 2026-12-10. Underlag till böckerna 1–5 (A och B).

## 1. Underlag och vad som saknas

**Saknas (inscannade bokanalyser):**
- Tolka, teckna och räkna med uttryck (k3 d1): ingen analys av de inscannade böckerna i tabellform. Förlagorna finns bara som hakparenteser i bladen (GG, HH, II, CC, mall 1–12) och som typerna i metodträningens banker (T1–T6, K1–K7, R1–R6).
- Förenkla uttryck (k3 d3): ingen bokanalys. Förlagorna finns som hakparenteser i steg 1–8 (E, A, kap 3.3, 2.4 teori) och som bankernas typer (F1–F6, N1–N5, S1–S6, M1–M5).
- Ekvationer (k3 d4): ingen innehållsfil och ingen bokanalys. Underlaget är ekvationssidans tre steg (`ekvationer-balans.js`, STEG) och balansmetodens radkrav (`ekv-parser.js`).
- Problemlösning (k3 d5): ingen bokanalys. Underlaget är bankens fem typer och deras sex varianter (`prob-bank-ak7.js`).
- Mönster (k3 d2): bokanalyser finns överst i steg 1–5 (GG, HH, II, JJ, KK, LL). De används nedan.

Jag har fortsatt med det som finns. Typerna nedan kommer från bladen och bankerna; förlagorna i böckerna står där filerna anger dem.

## 2. Uppgiftstyper per område

Kolumnen Plugg anger bok och uppgift, eller varför typen stryks.

### Tolka, teckna och räkna med uttryck (k3 d1)

Källa: k3-d1-tolka-och-teckna.md, k3-d1-rakna-med-uttryck.md, k3-d1-metodtraning.md. Antal = uppgifter i banken.

| Typ | Uppgiftstyp | Antal | Format | Plugg |
|---|---|---|---|---|
| T1 | Tolka en beräkning med tal | 10 | välj (A, B, C) | bok 1 nr 3 |
| T2 | Tolka ett uttryck med en variabel | 10 | välj (A, B, C) | bok 1 nr 3 |
| T3 | Tolka ett uttryck med två variabler och "lika många" | 10 | välj (A, B, C) | stryks: flerval |
| T4 | Tolka jämförelser | 10 | välj (A, B, C) | bok 1 nr 3 |
| T5 | Para ihop flera uttryck med meningar | 8 | para ihop | stryks: para ihop |
| T6 | Vilka värden kan x ha? | 10 | ringa in | stryks: ringa in |
| K1 | Mer, mindre, gånger och delar | 12 | fyll i uttryck | bok 1 nr 1 |
| K2 | Per styck och växel | 11 | fyll i uttryck | bok 1 nr 2 |
| K3 | Start plus förändring | 10 | fyll i uttryck | bok 1 nr 2, 7 |
| K4 | Ålder i flera led | 10 | fyll i uttryck | bok 1 nr 1c |
| K5 | Sträckor och tallinje | 10 | fyll i uttryck | stryks: tallinjens rutor med uttryck |
| K6 | Tal i följd, jämna och udda | 10 | fyll i uttryck | bok 5 nr 3 |
| K7 | Omkrets | 10 | fyll i uttryck | bok 3 nr 6 |
| R1 | Prioriteringsregeln med tal | 14 | fyll i, räkna i flera led | stryks: del 1 Taluppfattning bok 4 |
| R2 | Saknat tal eller tecken | 12 | fyll i, räkna i flera led | stryks: del 1 Taluppfattning bok 4 |
| R3 | Sätt in en variabel | 12 | fyll i, räkna i flera led | bok 1 nr 4, 7b |
| R4 | Sätt in med bråk och parentes | 12 | fyll i, räkna i flera led | bok 1 nr 4c, 5 |
| R5 | Sätt in två variabler och decimaltal | 12 | fyll i, räkna i flera led | bok 1 nr 5a, 6 |
| R6 | Vilket x ger värdet? | 10 | välj | bok 4 (som ekvation) |

### Förenkla uttryck (k3 d3)

Källa: k3-d3-forenkla-steg1–8.md, k3-d3-metodtraning.md. Antal = uppgifter i banken.

| Typ | Uppgiftstyp | Antal | Format | Plugg |
|---|---|---|---|---|
| F1 | Addera termer av samma sort | 10 | fyll i | bok 3 nr 1 |
| F2 | Subtrahera termer av samma sort | 10 | fyll i | bok 3 nr 1 |
| F3 | Tre eller fler termer | 10 | fyll i | bok 3 nr 1 |
| F4 | Multiplicera en term | 10 | fyll i | bok 3 nr 2 |
| F5 | Dividera en term | 10 | fyll i | bok 3 nr 2 |
| F6 | Förenkla först och beräkna sedan | 10 | fyll i | bok 3 nr 5 |
| N1 | Addition och subtraktion med negativt svar | 10 | fyll i | stryks: del 1 Taluppfattning bok 4 |
| N2 | Tre eller fyra tal i följd | 10 | fyll i | stryks: del 1 Taluppfattning bok 4 |
| N3 | Saknat tal | 10 | fyll i | stryks: del 1 Taluppfattning bok 4 |
| N4 | Addera och subtrahera ett negativt tal | 10 | fyll i | stryks: del 1 Taluppfattning bok 4 |
| N5 | Multiplicera och dividera med negativa tal | 10 | fyll i | stryks: del 1 Taluppfattning bok 4 |
| S1 | Skilja variabeltermer från siffertermer | 8 | ringa in | stryks: ringa in |
| S2 | Variabeltermer och siffertermer, positiva | 10 | fyll i | bok 3 nr 3 |
| S3 | Negativa siffertermer | 10 | fyll i | bok 3 nr 3 |
| S4 | Två variabler, positiva | 10 | fyll i | bok 3 nr 3 |
| S5 | Två variabler där y-termen blir negativ | 10 | fyll i | bok 3 nr 3 |
| S6 | Två variabler och siffertermer | 10 | fyll i | bok 3 nr 3 |
| M1 | Negativa x-termer | 10 | fyll i | bok 3 nr 4 |
| M2 | Decimaltal som koefficienter | 10 | fyll i | bok 3 nr 4 |
| M3 | Teckna och förenkla en omkrets | 11 | fyll i | bok 3 nr 6 |
| M4 | Teckna och förenkla vikt och pris | 11 | fyll i | stryks: samma metod som bok 3 nr 6 |
| M5 | Förenkla först och beräkna sedan | 10 | fyll i | bok 3 nr 5 |

### Mönster (k3 d2) – läroböckernas analys ur steg 1–5

| Steg | Uppgiftstyp | Förlagor | Antal | Format | Plugg |
|---|---|---|---|---|---|
| 1 | Talföljd som ökar | GG 2151a, 2155a, 2156a; JJ 75a, 75b, 80a; KK 77a; LL C1–C3, 1003, 1012, 1013, 1016, 1017, T3 | 27 | skriv tal | bok 2 nr 1 |
| 1 | Talföljd som minskar, med negativa tal | GG 2151b, 2155b, 2156b, 2161c; JJ 75c; KK 77b | 6 | skriv tal | bok 2 nr 1 |
| 1 | Talföljd med decimaltal | GG 2171a, 2171c; KK 89a | 3 | skriv tal | bok 2 nr 1 |
| 1 | Gånger och delat | GG 2161b; KK 83b, 90b | 3 | skriv tal | bok 2 nr 1 |
| 1 | Ökningen växer | KK 90a; LL 1018a–c | 4 | skriv tal | bok 2 nr 1 |
| 1 | Talföljd med bråk | JJ 85a, 85b | 2 | skriv tal | bok 2 nr 1 |
| 1 | Tal som saknas | GG 2161a, 2171b; JJ 76a–c; KK 83a, 88a, 88b, 89b; LL P5a–c | 12 | fyll i luckor | bok 2 nr 1 |
| 1 | Hitta ett tidigare tal (baklänges) | GG 2168a; HH 38 | 2 | skriv tal | bok 2 nr 1 |
| 1 | Talföljd ur en regel i ord eller en vardagssituation | GG 2158, 2159; LL 1021a, 1022a, 1024a | 7 | skriv tal | bok 2 nr 1 |
| 1 | Para ihop talföljd med regel | GG 2160, 2162 | 2 | para ihop | stryks: inget fritt svar (para ihop) |
| 1 | Välja talföljd som passar en figurserie | LL 1004a, 1005a | 2 | flerval | stryks: inget fritt svar (flerval) |
| 1 | Hitta felet | GG 2163; KK 85 | 2 | flerval + motivera | stryks: inget fritt svar (flerval + motivera) |
| 1 | Figurserie: rita nästa figur | GG 2152a, 2153a m.fl.; II 13, 18; JJ 73a, 74a; KK 79a m.fl. | 15 | rita | stryks: inget fritt svar (rita) |
| 1 | Figurserie: antal i figur k (k ≤ 10) | alla sex böcker, t.ex. GG 2152b, HH 36, JJ 73b, KK 79b, LL 1004b | 44 | skriv tal | bok 2 nr 1 |
| 1 | Figurserie: skriv talföljden eller fyll i tabell för figur 1–n | GG 2178a; JJ 74d, 79b; KK 93a; LL A1, B1, 1001a, 1002a, 1010a, 1011a, 1015a, D1a, D2a | 13 | fyll i tabell, skriv tal | bok 2 nr 1 |
| 1 | Summan av de två föregående, flera möjliga fortsättningar, summor i sifferruta, summan av talföljd | LL 1019, 1020, 1023, 1022b–c, 1024b–c, 1025 | 16 | skriv tal, fritext | stryks: utanför åk 7 / fördjupning |
| 1 | Kvadrattal | GG 2177; HH 48, 57; KK 91; LL P1d–f, P3 | 17 | skriv tal | stryks: utanför åk 7 / fördjupning |
| 2 | Differensen i en talföljd | HH 34b, 40a, 41a, 42b, 45a, 46a; GG 2169b, 2170b | 8 | skriv tal | stryks som egen typ (inte i ordern) |
| 2 | Differensen mellan figurer | GG 2167b, 2168b; HH 39a; JJ 77b | 4 | skriv tal | stryks som egen typ (inte i ordern) |
| 2 | Tabell med differensrad | GG Exempel 19, 20; KK Exempel 1, 2; JJ Exempel 1 | 0 (bara exempel) | fyll i tabell | stryks: ingen förlaga |
| 2 | Saknade tal mitt i en följd | JJ 76a, 76c; KK 83a, 88a, 89b; GG 2161a, 2171b; LL P5 | 9 (i steg 1, utan differens) | fyll i luckor | stryks som egen typ (inte i ordern) |
| 2 | Beskriva mönstret med ord | GG 2153c, 2154c; JJ 73c, 74c, 80b, 83a, 83b; KK 78a, 78b, 79d, 80d, 84a–c, 92a, 92b; LL A2, B2 | 18 | fritext | stryks: inget fritt svar (fritext) |
| 2 | Välja rätt beskrivning | II 15 | 1 | flerval | stryks: inget fritt svar (flerval) |
| 2 | Konstant differens eller inte (aritmetisk talföljd) | JJ Starter; HH s. 135 | 1 | flerval | stryks: inget fritt svar (flerval) |
| 2 | Hitta ett tal med hjälp av differensen | HH 38; HH 56 (fördjupning) | 2 | skriv tal | stryks som egen typ (inte i ordern) |
| 2 | Hitta felet | GG 2163; KK 85 | 2 | flerval + motivera | stryks: inget fritt svar (flerval + motivera) |
| 2 | Vilket tal hör inte hemma | finns inte | 0 | – | stryks: ingen förlaga |
| 2 | Jämföra två följder | finns inte | 0 | – | stryks: ingen förlaga |
| 2 | Rita figurer till en talföljd | GG 2164, 2175; HH Tillsammans B; JJ 80c, 82b, 84a, 84b; LL 1009a, 1009b | 9 | rita | stryks: inget fritt svar (rita) |
| 3 | Välja uttryck för en figurserie bland felsvar | HH 35b, 36c, 39b, 43c, 50a, Tillsammans A; II 20, 21; JJ 79c; Mönster N1 8c, 9b, 10b | 9 (+3 i dokumentet) | flerval (HH: + motivera) | stryks: inget fritt svar (flerval (HH: + motivera)) |
| 3 | Välja uttryck för en talföljd bland felsvar | HH 45b; II 16; JJ 80d | 3 | flerval | stryks: inget fritt svar (flerval) |
| 3 | Räkna ut talföljden ur ett uttryck (n = 1, 2, 3) | GG 2157a–c, 2169a, 2170a; HH 34a, 42a; JJ 82a | 8 | skriv tal | bok 2 nr 2 |
| 3 | Kontrollera ett uttryck genom att sätta in n | JJ Exempel 2; HH Exempel 1, 3 (kontroll i marginalen) | 0 (bara exempel) | – | stryks: ingen förlaga |
| 3 | Talet framför n är differensen | HH 40b, 41b, 46b; HH Exempel 2b | 3 | skriv term | bok 2 nr 2 |
| 3 | Konstanten (talet som läggs till eller dras bort) | HH 40c, 41c, 46c; GG och KK Exempel B (starttal) | 3 | skriv tal | bok 2 nr 2 |
| 3 | Para ihop talföljd och uttryck | finns inte (formen finns i GG 2160, 2162 med regel i ord) | 0 | – | stryks: ingen förlaga |
| 3 | Flera uttryck för samma figur | HH Tillsammans A (2n − 1, 3n − 2, 4n − 3, −2 + 3n); Mönster N1 9b, 10b ("vilket eller vilka") | 1 (+2) | flerval | stryks: inget fritt svar (flerval) |
| 3 | Hitta felet i ett uttryck | finns inte | 0 | – | stryks: ingen förlaga |
| 4 | Skapa uttryck ur en figurserie | GG 2166c, 2167c, 2168c, 2174c, 2176c, 2178d; HH 47a, 49a, 51a; II 11c, 12c, 23c, 24; JJ 83c, 84d; KK 86d, 87d, 93d | 18 | uttryck (formel) | bok 2 nr 3, 4 |
| 4 | Skapa uttryck ur en växande talföljd | GG 2180a; HH 40d, 41d, 46d, 52, 53a, 55a | 7 | uttryck | bok 2 nr 3, 4 |
| 4 | Skapa uttryck ur en minskande talföljd (negativt tal framför n) | HH 55b; HH Exempel 3 (9 − 4n) | 1 (+ exempel) | uttryck | bok 2 nr 3, 4 |
| 4 | Variabelterm och konstantterm som steg på vägen | HH 40b, 40c, 41b, 41c, 46b, 46c | 6 | skriv term | bok 2 nr 3, 4 |
| 4 | Figur 0 eller starttal (gå ett steg bakåt) | GG Exempel B, KK Exempel 2 (starttal = första talet − differensen); JJ s. 239 (figur 0 skulle ha 1 prick) | 0 (bara exempel) | – | stryks: ingen förlaga |
| 4 | Jämföra differensen · 1 med det första talet | HH Exempel 1 (3 · 1 = 3, första talet 2, så −1); JJ Exempel 2 | 0 (bara exempel) | – | stryks: ingen förlaga |
| 4 | Uttryck ur en beskrivning i ord | GG 2180a (ökar med 3, första talet 1); HH 52 (andra talet 3, differensen 4) | 2 | uttryck | bok 2 nr 3, 4 |
| 4 | Uttryck för delmönster | GG 2167c (blå kvadrater); II 11c, 12c (gula och blå plattor); LL 1006, 1007 (blå och röda) | 4 | uttryck | bok 2 nr 3, 4 |
| 4 | Flera uttryck för samma figur | HH Tillsammans A (3n − 2 och −2 + 3n) | 1 | flerval | stryks: inget fritt svar (flerval) |
| 4 | Hitta felet i en elevs uttryck | finns inte | 0 | – | stryks: ingen förlaga |
| 4 | Omvänd fråga, stora n | GG 2173c, 2174b m.fl. | 50 | skriv tal | bok 2 nr 3, 4 |
| 5 | Tal nummer n eller figur n med stora n, uttrycket givet | GG 2165a–c, 2172a–c, 2173a, 2173b, 2179a; HH 37, 44; JJ 84c | 12 | skriv tal | bok 2 nr 5, 6, 7 |
| 5 | Tal nummer n eller figur n med stora n, uttrycket tas fram först | HH 40e, 41e, 45c, 46e, 47b, 49b, 50b, 53b; JJ 79d; LL A3, B3, 1001b–c, 1002b–c, 1010b, 1011b, 1014b, 1015b, P1b–c, P2c, T1b, T2b, D1b, D2b | 27 | skriv tal | bok 2 nr 5, 6, 7 |
| 5 | Omvänd fråga: vilken figur eller vilket nummer | GG 2154b, 2173c, 2174b, 2176b, 2178c, 2179b; HH 51b; II 12a, 12b; JJ 81b; KK 79c, 80c, 86c, 87c, 93c; LL A4, B4, 1001d, 1002d, 1008b, 1010c, 1011c, 1014c, 1015c, T1c, T2c, D1c, D2c | 28 | skriv tal | bok 2 nr 5, 6, 7 |
| 5 | Finns det en figur med exakt … | LL 1001e, 1002e, 1008c; HH 49c, 53c | 5 | skriv svar + motivera | bok 2 nr 5, 6, 7 |
| 5 | Sammanhang: bord och platser, staket, mynt | GG 2178b–c; KK 93b–c; HH 43a–b; II 23a–b; LL 1008; HH 48b (potens) | 11 | skriv tal | bok 2 nr 5, 6, 7 |
| 5 | Delmönster (en del av figuren) | GG 2167; II 11a–b, 14, 19, 22; LL 1006, 1007, P1a–c | 14 | skriv tal | bok 2 nr 5, 6, 7 |
| 5 | Talföljd ur en beskrivning i ord, räkna långt fram | GG 2180; HH 52, 56 | 3 | skriv tal | bok 2 nr 5, 6, 7 |
| 5 | Minskande talföljd, räkna fram eller baklänges | finns inte (GG 2155b frågar bara efter nästa tal) | 0 | – | stryks: ingen förlaga |
| 5 | Hitta felet i en uträkning | finns inte | 0 | – | stryks: ingen förlaga |
| 5 | Jämföra två mönster | finns inte | 0 | – | stryks: ingen förlaga |
| 5 | Lösa med ekvation (98 = 10n − 2) | HH Exempel 21c; HH 47–49 (L) | 1 (+ exempel) | ekvation | bok 2 nr 5, 6, 7 |

### Ekvationer (k3 d4) – ekvationssidans steg

| Steg | Typ | Uppgifter på sidan | Format | Plugg |
|---|---|---|---|---|
| 1 | En operation (x + 5 = 12, x − 5 = 12, 2x = 5, x/2 = 12 …) | 6 | balansmetoden, läget utskriven | bok 4 nr 1 |
| 2 | Två operationer (2x + 4 = 12, y/2 − 3 = 12 …) | 6 | balansmetoden, läget utskriven | bok 4 nr 2 |
| 3 | Variabel i båda leden (5x + 4 = 7x − 8, 3x + 5 = x + 11 …) | 6 | balansmetoden, läget utskriven | bok 4 nr 3 |

### Problemlösning (k3 d5) – bankens typer och varianter

| Typ | Varianter | Plugg |
|---|---|---|
| Följa instruktion | 1 Multiplicera och addera, 2 Multiplicera och subtrahera, 3 Dividera och addera, 4 Dividera och subtrahera, 5 Instruktion i vardagen, 6 Tre räknesätt efter varandra | bok 5 nr 1 (variant 1), nr 2 (variant 4); övriga varianter stryks (en uppgift per sort räcker i pluggprovet) |
| Tal som följer varandra | 1 Två heltal, 2 Tre heltal, 3 Jämna tal, 4 Udda tal, 5 Fyra eller fem tal, 6 Tal som följer varandra i vardagen | bok 5 nr 3 (variant 2); övriga varianter stryks (en uppgift per sort räcker i pluggprovet) |
| Flera personer och saker (2–3 personer) | 1 Två personer, skillnad i år, 2 Två personer, längd och vikt, 3 Gånger så mycket, 4 Lika delar och några till, 5 Tre personer, mer och mindre, 6 Tre personer, gånger och mer | bok 5 nr 4 (variant 1), nr 5 (variant 3); övriga varianter stryks (en uppgift per sort räcker i pluggprovet) |
| Omkrets | 1 Rektangel och kvadrat med uttryck, 2 Triangel med uttryck, 3 Rektangel där en sida är längre, 4 Gånger så lång eller likbent, 5 Tre sidor med samband, 6 Fler steg: area eller fyrhörning | bok 5 nr 6 (variant 3); övriga varianter stryks (en uppgift per sort räcker i pluggprovet) |
| Vinklar | 1 Två lika stora vinklar, 2 Rätvinklig triangel, 3 Triangel: gånger så stor, 4 Triangel: större och mindre, 5 Fyrhörning: alla vinklar beror på en vinkel, 6 Fyrhörning: en vinkel är känd | bok 5 nr 7 (variant 3); övriga varianter stryks (en uppgift per sort räcker i pluggprovet) |

## 3. Plan per bok

| Bok | Uppgifter | Innehåll |
|---|---|---|
| 1 Tolka, teckna och räkna med uttryck | 7 | teckna (1–2), tolka med talsvar (3), insättning med en och två variabler (4–6), teckna och beräkna (7) |
| 2 Mönster | 7 | fortsätta talföljd (1), välja uttryck (2), skapa uttryck ur talföljd och figur (3–4), räkna med uttryck: stora n, omvänd fråga, sammanhang (5–7) |
| 3 Förenkla uttryck | 6 | samma variabel (1), multiplicera och dividera en term (2), siffertermer och två variabler (3), negativa termer och decimaltal (4), förenkla och beräkna (5), omkrets (6) |
| 4 Balansmetoden | 3 (10 ekvationer) | ett steg (1), två steg (2), variabel i båda leden (3) |
| 5 Problemlösning | 7 | följa instruktion (1–2), tal som följer varandra (3), flera personer och saker (4–5), omkrets (6), vinklar (7) |

Täckningen per metod står överst i varje bokfil.

## 4. Vad fria rutan behöver kunna för algebra (gäller alla fem böcker)

Code bygger ut rutan med det som redan finns i plattformen, ingen ny rättare:
   - **Bokstäver:** x, y och n på knappsatsen enligt uppgiftens `keypadBokstaver` (regeln om bladets bokstäver).
   - **Uttryck som svar (teckna, välja, skapa):** rättas som `data-uttryck` i `blad-karna-b.js`. Facit med bokstäver: likvärdiga uttryck godtas, ett ensamt tal underkänns.
   - **Förenkla:** rättas med `alg-brak.js` (`gradePoly`). Svaret skrivs i bokstavsordning med siffertermen sist; rätt värde i annan ordning ger beskedet om ordningen.
   - **Insättning (Beräkna … när x = …):** rättas som prioKedjan: avskriften med talet insatt på form, leden på värde. Mellanledsregeln som i del 1.
   - **Ekvationer:** en ruta med flera rader. Varje rad är en likhet (likhetstecknet på knappsatsen), division skrivs med bråkknappen. Raderna rättas av `ekv-rattare.js` i läget `utskriven`: varje rad har samma lösning, minst 1 + 2n rader (n = antalet operationer), och sista raden är variabeln ensam (x = 5). `ekvationer-balans.js` och `ekv-parser.js` rörs inte.
   - **Minustecknet:** samma knapp som Code lägger till för del 1.
