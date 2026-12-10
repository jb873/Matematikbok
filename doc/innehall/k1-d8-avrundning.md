<!--
KÄLLA: taluppfattningschatten 2026-12-10, k1-d8-avrundning.md. Facit kontrollräknat av ramverkschatten 2026-12-10: alla avrundningar (antal decimaler och avslutande nolla), alla överslagsled (varje tal avrundat enligt uppgiftens regel, närmaste jämna täljare vid division), flerval, valrutor, sant/falskt, teckenrutor, minsta/största tal och lästal, i A och B, bankerna och de två testen. Fel: inga.
ÄNDRINGAR (ramverkschatten): inga.
PLACERING: doc/innehall/k1-d8-avrundning.md
-->

# Kapitel 1 åk 7 – d8 Avrundning och överslagsräkning, nytt format

Underlag: Codes inventering (`doc/k1-migrering-forslag.md`, d8), löven, bladet `doc/innehall/k1-d8-blad-avrunda-miniraknarens-svar.md` och analyserna av de fotade sjuanböckerna. d8 har inga gamla blad; sidans två blad genereras vid varje laddning och flyttas inte (B3). Typerna finns i alla tolv böckerna, flest i NN Matematikboken X, OO Matte Direkt, JJ Prio, HH Matematik X och GG Modul.

Bokkoder som i d1–d7. Beteckningar: ‹avr-avrundning:begrepp› = lövet. "≈ ____" är avrundningsregelns ruta: bara det korrekt avrundade värdet med det antal decimaler uppgiften anger godkänns (3,0 när uppgiften säger tiondelar). "uttryck ≈ ____ = ____" är överslagsraden (`overslag`): det avrundade ledet först, sedan svaret. Hakparentesen och lövet visas inte för eleven.

---

## 1 Analys

### 1.1 Böckerna

**Avrundning**

| Nr | Uppgiftstyp | Förlagor | Antal | Format |
|---|---|---|---|---|
| A1 | Avrunda hela tal till tiotal, hundratal, tusental (också tiotusental, miljontal) | NN 202, 203, 204, 205, 206, 207, 209, 210, 212, 214; II G56, G58, D11, B49, B50; OO G91, D15, B69, B70; KK 122, 123, 124, 125, 132; GG 1181, 1182, 1183; PP 1204, 1205, 1212; MM 60, 62, 64; LL 2155; QQ 15 | 35 | skriv tal |
| A2 | Avrunda decimaltal till heltal, tiondelar, hundradelar, tusendelar | II G60, G61, G62, D12, B51, B52; OO G97, G98, G100, D16, B72, B73; NN 211, 213, 258, 259, 260; JJ 205, 206, 208, 214; HH 217, 224; PP 1207, 1216; LL 2156, 2157; QQ 76, 77 | 29 | skriv tal |
| A3 | Avrunda med hjälp av tallinjen | MM 56, 57, 58; JJ 203, 204 | 5 | skriv tal |
| A4 | Exakt värde eller närmevärde | HH 235; QQ R5, R6, R7, R8 | 5 | välj |
| A5 | Avrunda i kontext (maraton, invånare, kilopris, löptid, bensin per mil) | OO G92, G93, G94; II G57, G59; QQ 13, 14, 16, 17; HH 208, 209, 210, 211, 219; JJ 211, 215, 217; NN 208, 218, 220, 289; MM 65, 72 | 23 | skriv tal |
| A6 | Beräkna med räknare och avrunda (miniräknarens visning) | II G63, G64, B53; NN 215, 217, 263, 264; PP 1206, 1215; JJ 209; HH 218; LL 2158; MM 71; QQ 78 | 14 | skriv tal – räknare |
| A7 | Hitta felet: avrundat i två steg (63,48 ≈ 63,5 ≈ 64; 34,9 ≈ 35 ≈ 40) | HH 234; OO B71, B74a; LL T2:2-3; PP 1208 | 5 | fritext |
| A8 | Minsta och största tal som avrundas till ett tal | OO G95, G104; LL 2207, 2208; PP 1226; KK 126, TM35, B8; GG 1189, 1190; JJ 216, 219, 221; MM 74, 75; QQ R11 | 16 | skriv tal |
| A9 | Vilka tal har närmevärdet … | OO G101; QQ R9; KK 141; GG 1195, 1259 | 5 | välj ur ruta / ringa in |
| A10 | Avrunda uppåt i lästal (bilar, glasslådor, tiokronor i torn) | GG 1177, 1180; OO G115, B77; QQ 81 | 5 | skriv tal |
| A11 | Vem har avrundat rätt, vems närmevärde är bäst | JJ S2.8; HH 215, 216, 226, 236 | 5 | flerval / välj + fritext |
| A12 | Öresavrundning till 50-öring, avrunda slutsumman i kronor | NN 281, 282, 283, 284, 285, 286; QQ 79, 80, D11; OO B74b; PP 1211 | 11 | skriv tal |
| A13 | Enhetsbyte och genomsnitt med avrundning (knop, yard, invånare per km²) | HH 229, 230, 231, 237, 238, 239, 241, 242, 243; NN 275, 278, 279, 280, 292, 294 | 15 | skriv tal – räknare |
| A14 | Förklara, varför, bör mätvärdet avrundas | MM 70; JJ RM2.8, 263; OO B74b; PP 1211 | 5 | fritext |

**Överslagsräkning**

| Nr | Uppgiftstyp | Förlagor | Antal | Format |
|---|---|---|---|---|
| O1 | Överslag i addition och subtraktion | NN 222, 223, 224, 225; HH 212, 222; OO G107; KK 127, 128; GG 1185; LL 2161, 2162; PP 1209 | 13 | skriv uttryck med ≈ |
| O2 | Överslag i multiplikation (en siffra och nollor) | NN 226, 228, 229, 230, 231; HH 213, 222, 232, 233; GG 1186; MM 27, 30; OO G110; KK 129, 130 | 15 | skriv uttryck med ≈ |
| O3 | Överslag i division (nämnaren först, täljaren så att det går jämnt upp) | HH 214, 225, 232, 233; NN 242, 243, 244, 245, 246, 247, 249, 250, 251; LL 2163, 2164; OO G111, G112; GG 1187 | 18 | skriv uttryck med ≈ |
| O4 | Överslag med tal mellan 0 och 1 (0,29 · 593) | NN 237, 238, 239 | 3 | skriv uttryck med ≈ |
| O5 | Överslag när nämnaren är mindre än 1 (förläng först) | NN 252, 253, 254 | 3 | skriv uttryck med ≈ |
| O6 | Välj det bästa eller lättaste överslaget, ungefär hur mycket – välj ur ruta | JJ S2.9, 222, 223, 225, 228, 231, 232; MM 25, 26, 29, 36, 37; QQ R1, R2, R3, R4; LL 2166; NN 255; HH 216 | 19 | välj ur ruta / flerval |
| O7 | Sätt ut decimaltecknet med överslag | JJ 235, KT24; OO G108, G109, B78; MM 41; NN 256 | 7 | skriv tal |
| O8 | Är svaret rimligt, vilken överslagsräkning är orimlig | HH 227; OO B79, B80; KK 136b | 4 | flerval / fritext |
| O9 | Välj tecken med hjälp av överslag | MM 35, 47 | 2 | välj tecken |
| O10 | Lästal med överslag (kvitto, räcker pengarna, kilopris, resa, dela lika) | OO G105, G106, G113, G114, B75, B76; PP 1218, 1219, 1220, 1221, 1222; KK 131, 140, 145, 146, 147; MM 28, 31, 32; JJ 233, 234, 237; NN 236, 240, 241; GG 1196, 1197 | 27 | skriv tal / ja-nej |
| O11 | Större eller mindre än det exakta värdet, avrunda åt samma eller olika håll | JJ 227, 230; OO R28, R29, R30, R32; PP U1.2 | 7 | skriv tal + motivera |
| O12 | Rimlighet med stora tal (timmar per år, dagar levt, hjärtslag) | GG 1204, 1205, 1206; MM 44, 46; JJ 239, 240; PP 1203; OO R35, R36, R37 | 11 | välj / skriv tal |
| O13 | Lästal i flera steg med överslag | GG 1198, 1199, 1200; PP 1224; KK 148, 149 | 6 | skriv tal |
| O14 | Modellering och egna rimliga värden (fyren, droppande kran, fake news) | JJ PRK-M1, PRK-M4, PRK-F; PP 1429 | 4 | öppen |

### 1.2 Bladet "Avrunda miniräknarens svar"

Bladet (A och B, 5 uppgifter och 31 rader per variant, godkänt 2026-12-04) avrundar miniräknarens visning till hundradelar och tusendelar och skriver i procent, avrundar till hela enheter, läser instruktionen när samma visning ska avrundas olika, och har hitta felet. Det loggar på ‹avr-avrundning:begrepp›, ett försök per procentrad, och åttan länkar till det.

Det förutsätter att eleven redan kan avrunda till tiondelar och hundradelar (bladets egen hänvisning T9 pekar på det här delkapitlet). Därför kommer det efter metodbladet om avrundning: **Avrundning Blad 2**, ordagrant.

## 2 Täckning

**Avrundning**

| Nr | Uppgiftstyp | Hamnar i, eller stryks med skäl |
|---|---|---|
| A1 | Avrunda hela tal till tiotal, hundratal, tusental (också tiotusental, miljontal) | M1 B1:1, B1:4 |
| A2 | Avrunda decimaltal till heltal, tiondelar, hundradelar, tusendelar | M1 B1:2, B1:4 (också när en nia slår om: 2,96 ≈ 3,0) |
| A3 | Avrunda med hjälp av tallinjen | stryks som egen typ: tallinjen är stöd, inte uppgift. Eleven avrundar samma tal på M1 B1:1–2. |
| A4 | Exakt värde eller närmevärde | M1 B1:3 |
| A5 | Avrunda i kontext (maraton, invånare, kilopris, löptid, bensin per mil) | M1 B3:1–5 |
| A6 | Beräkna med räknare och avrunda (miniräknarens visning) | M1 B2 (bladet Avrunda miniräknarens svar) och M1 B3:4–5 (visningen är given) |
| A7 | Hitta felet: avrundat i två steg (63,48 ≈ 63,5 ≈ 64; 34,9 ≈ 35 ≈ 40) | M1 B4:1 som flerval |
| A8 | Minsta och största tal som avrundas till ett tal | M1 B4:2 |
| A9 | Vilka tal har närmevärdet … | M1 B1:4, B4:3 som flerval |
| A10 | Avrunda uppåt i lästal (bilar, glasslådor, tiokronor i torn) | M1 B4:4 |
| A11 | Vem har avrundat rätt, vems närmevärde är bäst | M1 B4:1 (flerval). Fritexten stryks. |
| A12 | Öresavrundning till 50-öring, avrunda slutsumman i kronor | stryks: 50-öringen är avskaffad. Hela kronor finns i M1 B3:3. |
| A13 | Enhetsbyte och genomsnitt med avrundning (knop, yard, invånare per km²) | stryks: enhetsbyte har inget delkapitel (beslut 2026-12-08), och genomsnitt hör till statistiken. |
| A14 | Förklara, varför, bör mätvärdet avrundas | stryks: fritext. |

**Överslagsräkning**

| Nr | Uppgiftstyp | Hamnar i, eller stryks med skäl |
|---|---|---|
| O1 | Överslag i addition och subtraktion | M2 B1:1, B1:4, B2:4 |
| O2 | Överslag i multiplikation (en siffra och nollor) | M2 B1:2 |
| O3 | Överslag i division (nämnaren först, täljaren så att det går jämnt upp) | M2 B1:3, B3:5 |
| O4 | Överslag med tal mellan 0 och 1 (0,29 · 593) | M2 B2:2 |
| O5 | Överslag när nämnaren är mindre än 1 (förläng först) | M2 B2:3 (rimlighet: 16 / 0,51) som valruta. Som överslagsrad stryks den: förlängningen hör till d7. |
| O6 | Välj det bästa eller lättaste överslaget, ungefär hur mycket – välj ur ruta | M2 B2:1, B4:2 (flerval) |
| O7 | Sätt ut decimaltecknet med överslag | M2 B1:4 som flerval |
| O8 | Är svaret rimligt, vilken överslagsräkning är orimlig | M2 B2:3 (valruta), B4:1 (hitta felet som flerval) |
| O9 | Välj tecken med hjälp av överslag | M2 B2:4 |
| O10 | Lästal med överslag (kvitto, räcker pengarna, kilopris, resa, dela lika) | M2 B3:1–5 |
| O11 | Större eller mindre än det exakta värdet, avrunda åt samma eller olika håll | M2 B4:2, B4:3. Motiveringen stryks. |
| O12 | Rimlighet med stora tal (timmar per år, dagar levt, hjärtslag) | M2 B4:4 som flerval |
| O13 | Lästal i flera steg med överslag | M2 B4:5 |
| O14 | Modellering och egna rimliga värden (fyren, droppande kran, fake news) | stryks: öppna svar. |

**Märkning:** [bokkod nr] = ny uppgift efter bokens typ. [författad] används inte: alla typer har förlaga.

## 3 Moment, stegring och format

**Förslag: två moment, Avrundning och Överslagsräkning.** Skälen:
- Två löv, ett per moment (`avr-avrundning:begrepp`, `avr-overslag:rakna`).
- Böckerna har två avsnitt i den ordningen (NN, OO, GG, HH, JJ, MM, PP, LL). Överslaget bygger på att eleven kan avrunda.
- Bladet Avrunda miniräknarens svar får en plats i Avrundning (Blad 2) utan att ändras.

Alternativet är Codes förslag, ett moment med fyra blad: Avrundning, miniräknarbladet, Överslag och Lästal. Då får varken avrundning eller överslag ett eget blad med ökad svårighet.

**Stegring:**
- **Avrundning:** Blad 1 metod: avrunda hela tal till tiotal, hundratal och tusental, avrunda decimaltal till heltal, tiondelar och hundradelar (också när en nia slår om), närmevärde eller exakt värde, blandat sist → Blad 2 metod: Avrunda miniräknarens svar (det befintliga bladet ordagrant, A och B) → Blad 3 lästal → Blad 4 ökad svårighet (hitta felet som flerval, minsta och största tal som avrundas till ett tal, vilket tal har närmevärdet, avrunda uppåt i ett lästal).
- **Överslagsräkning:** Blad 1 metod: överslag i addition och subtraktion (avrunda till hundratal), i multiplikation (avrunda till en siffra och nollor), i division (nämnaren först, täljaren så att det går jämnt upp), blandat sist → Blad 2 metod: välj överslaget som går jämnt upp, överslag med tal mellan 0 och 1, är svaret rimligt, blandat → Blad 3 lästal → Blad 4 ökad svårighet (hitta felet som flerval, vilket överslag ligger närmast, större eller mindre än det exakta, rimlighet med stora tal, lästal i flera steg).

Rubrik står bara i metodbladens sorterade start. Blandat och lästal har ingen rubrik; varje lästal och varje blandad rad säger själv hur talet ska avrundas. På Blad 4 står ingen rubrik.

**Svarsformat**, alla ur `blad-karna-b.js`: avrundningsregelns ruta (formrutan med `decimaler` och `enhet`, som i miniräknarbladet), överslagsraden (`overslag`), flerval, valruta med egna alternativ (exakt värde eller närmevärde, rimligt eller inte, ja eller nej), sant/falskt, teckenrutan, lucka och lästal (`problem`). Inget nytt format behövs.

**Regler:** varje uppgift säger hur svaret ska avrundas, och facit skrivs med rätt antal decimaler (avrundningsregeln). Överslagsraden har det avrundade ledet före svaret, och varje tal i ledet är avrundat (överslagsregeln). Svar som är närmevärden skrivs med ≈.

| Moment | Föreläsning | Blad |
|---|---|---|
| Avrundning | saknas | 4 × A/B (Blad 2 = Avrunda miniräknarens svar) |
| Överslagsräkning | saknas | 4 × A/B |

---

# Moment 1 Avrundning

## Blad 1A

**1** Avrunda hela tal till tiotal, hundratal och tusental [NN 202, NN 203, II G56, OO G91, KK 122] ‹avr-avrundning:begrepp›

a) Avrunda 4 872 till tiotal.   4 872 ≈ ____

b) Avrunda 4 872 till hundratal.   4 872 ≈ ____

c) Avrunda 4 872 till tusental.   4 872 ≈ ____

d) Avrunda 3 685 till tiotal.   3 685 ≈ ____

e) Avrunda 12 950 till hundratal.   12 950 ≈ ____

**2** Avrunda decimaltal till heltal, tiondelar och hundradelar [II G60, OO G97, NN 211, JJ 205, MM 71] ‹avr-avrundning:begrepp›

a) Avrunda 7,483 till heltal.   7,483 ≈ ____

b) Avrunda 7,483 till tiondelar.   7,483 ≈ ____

c) Avrunda 7,483 till hundradelar.   7,483 ≈ ____

d) Avrunda 2,96 till tiondelar.   2,96 ≈ ____

e) Avrunda 0,995 till hundradelar.   0,995 ≈ ____

**3** Är talet ett exakt värde eller ett närmevärde? [HH 235, QQ R5, QQ R6] ‹avr-avrundning:begrepp›

a) Maratonloppet är 42,195 km.   [exakt värde | närmevärde]

b) Jordens diameter är 12 742 km.   [exakt värde | närmevärde]

c) Biljetten kostar 85 kr.   [exakt värde | närmevärde]

**4** [OO G101, KK 141, II G58 (blandat)] ‹avr-avrundning:begrepp›

a) Vilket tal blir 6,0 när det avrundas till en decimal?

A) 6,04   B) 5,94   C) 6,08   D) 5,9

b) Avrunda 38 455 till tusental.   38 455 ≈ ____

c) Avrunda 0,0849 till hundradelar.   0,0849 ≈ ____

## Blad 1B

**1** Avrunda hela tal till tiotal, hundratal och tusental [NN 202, NN 203, II G56, OO G91, KK 122] ‹avr-avrundning:begrepp›

a) Avrunda 6 347 till tiotal.   6 347 ≈ ____

b) Avrunda 6 347 till hundratal.   6 347 ≈ ____

c) Avrunda 6 347 till tusental.   6 347 ≈ ____

d) Avrunda 5 215 till tiotal.   5 215 ≈ ____

e) Avrunda 23 960 till hundratal.   23 960 ≈ ____

**2** Avrunda decimaltal till heltal, tiondelar och hundradelar [II G60, OO G97, NN 211, JJ 205, MM 71] ‹avr-avrundning:begrepp›

a) Avrunda 5,617 till heltal.   5,617 ≈ ____

b) Avrunda 5,617 till tiondelar.   5,617 ≈ ____

c) Avrunda 5,617 till hundradelar.   5,617 ≈ ____

d) Avrunda 4,97 till tiondelar.   4,97 ≈ ____

e) Avrunda 1,996 till hundradelar.   1,996 ≈ ____

**3** Är talet ett exakt värde eller ett närmevärde? [HH 235, QQ R5, QQ R6] ‹avr-avrundning:begrepp›

a) Klassen har 27 elever.   [exakt värde | närmevärde]

b) Tomas väger 64 kg.   [exakt värde | närmevärde]

c) Avståndet till månen är 384 400 km.   [exakt värde | närmevärde]

**4** [OO G101, KK 141, II G58 (blandat)] ‹avr-avrundning:begrepp›

a) Vilket tal blir 2,0 när det avrundas till en decimal?

A) 2,05   B) 1,92   C) 2,13   D) 1,96

b) Avrunda 74 512 till tusental.   74 512 ≈ ____

c) Avrunda 0,0361 till hundradelar.   0,0361 ≈ ____

### Facit Blad 1

**Blad 1A**

**1** a) ≈ 4870   b) ≈ 4900   c) ≈ 5000   d) ≈ 3690   e) ≈ 13 000

**2** a) ≈ 7   b) ≈ 7,5   c) ≈ 7,48   d) ≈ 3,0   e) ≈ 1,00

**3** a) exakt värde   b) närmevärde   c) exakt värde

**4** a) A   b) ≈ 38 000   c) ≈ 0,08

**Blad 1B**

**1** a) ≈ 6350   b) ≈ 6300   c) ≈ 6000   d) ≈ 5220   e) ≈ 24 000

**2** a) ≈ 6   b) ≈ 5,6   c) ≈ 5,62   d) ≈ 5,0   e) ≈ 2,00

**3** a) exakt värde   b) närmevärde   c) närmevärde

**4** a) D   b) ≈ 75 000   c) ≈ 0,04

## Blad 2A och 2B

Bladet **Avrunda miniräknarens svar** ordagrant, variant A och B, ur `doc/innehall/k1-d8-blad-avrunda-miniraknarens-svar.md` (facit där). Det loggar redan på ‹avr-avrundning:begrepp›. Den gamla adressen `?blad=miniraknare-a` och `-b` leder hit, och åttans länk följer med.

## Blad 3A

**1** [OO G92, II G57, JJ 215] ‹avr-avrundning:begrepp›

Ett maratonlopp är 42,195 km. Avrunda till hela kilometer.   ≈ ____ km

**2** [QQ 13, OO G93, NN 208] ‹avr-avrundning:begrepp›

Staden har 74 836 invånare. Avrunda till tusental.   ≈ ____ invånare

**3** [HH 219, II G65] ‹avr-avrundning:begrepp›

Ost kostar 129 kr per kg. Mia köper 0,46 kg. Det kostar 59,34 kr. Avrunda till hela kronor.   ≈ ____ kr

**4** [NN 218, JJ 211] ‹avr-avrundning:begrepp›

Leo springer 3 km på 17 minuter. Miniräknaren visar att en kilometer tar 5,666666667 minuter. Avrunda till en decimal.   ≈ ____ min

**5** [NN 220, NN 289] ‹avr-avrundning:begrepp›

En bil körde 37 mil på 25 liter bensin. Miniräknaren visar 0,675675676 liter per mil. Avrunda till två decimaler.   ≈ ____ liter

## Blad 3B

**1** [OO G92, II G57, JJ 215] ‹avr-avrundning:begrepp›

Ett halvmaraton är 21,098 km. Avrunda till hela kilometer.   ≈ ____ km

**2** [QQ 13, OO G93, NN 208] ‹avr-avrundning:begrepp›

Arenan tog emot 38 271 besökare under en vecka. Avrunda till tusental.   ≈ ____ besökare

**3** [HH 219, II G65] ‹avr-avrundning:begrepp›

Skinka kostar 189 kr per kg. Ali köper 0,35 kg. Det kostar 66,15 kr. Avrunda till hela kronor.   ≈ ____ kr

**4** [NN 218, JJ 211] ‹avr-avrundning:begrepp›

Sara springer 3 km på 19 minuter. Miniräknaren visar att en kilometer tar 6,333333333 minuter. Avrunda till en decimal.   ≈ ____ min

**5** [NN 220, NN 289] ‹avr-avrundning:begrepp›

En bil körde 46 mil på 29 liter bensin. Miniräknaren visar 0,630434783 liter per mil. Avrunda till två decimaler.   ≈ ____ liter

### Facit Blad 3

**Blad 3A**

**1** ≈ 42 km

**2** ≈ 75 000 invånare

**3** ≈ 59 kr

**4** ≈ 5,7 min

**5** ≈ 0,68 liter

**Blad 3B**

**1** ≈ 21 km

**2** ≈ 38 000 besökare

**3** ≈ 66 kr

**4** ≈ 6,3 min

**5** ≈ 0,63 liter

## Blad 4A

**1** [HH 234, OO B74a, LL T2:2-3] ‹avr-avrundning:begrepp›

Amanda avrundar 63,48 till heltal så här: 63,48 ≈ 63,5 ≈ 64. Vilket är rätt?

A) Amanda har rätt   B) 63,48 ≈ 63   C) 63,48 ≈ 63,4   D) 63,48 ≈ 60

**2** [OO G95, LL 2207, PP 1226, KK 126] ‹avr-avrundning:begrepp›

a) Det minsta heltal som blir 70 när det avrundas till tiotal är __.

b) Det största heltal som blir 70 när det avrundas till tiotal är __.

**3** [OO G101, QQ R9, KK 141] ‹avr-avrundning:begrepp›

Vilket tal har närmevärdet 8,7 när det avrundas till en decimal?

A) 8,64   B) 8,76   C) 8,649   D) 8,705

**4** [GG 1177, OO G115, QQ 81] ‹avr-avrundning:begrepp›

29 elever ska åka till en tävling. Varje bil har plats för 4 elever. Hur många bilar behövs? Svara i hela bilar.   ____ bilar

## Blad 4B

**1** [HH 234, OO B74a, LL T2:2-3] ‹avr-avrundning:begrepp›

Emil avrundar 3 448 till tusental så här: 3 448 ≈ 3 450 ≈ 3 500 ≈ 4 000. Vilket är rätt?

A) 3 448 ≈ 3 400   B) Emil har rätt   C) 3 448 ≈ 3 000   D) 3 448 ≈ 3 500

**2** [OO G95, LL 2207, PP 1226, KK 126] ‹avr-avrundning:begrepp›

a) Det minsta heltal som blir 400 när det avrundas till hundratal är __.

b) Det största heltal som blir 400 när det avrundas till hundratal är __.

**3** [OO G101, QQ R9, KK 141] ‹avr-avrundning:begrepp›

Vilket tal har närmevärdet 3,4 när det avrundas till en decimal?

A) 3,45   B) 3,349   C) 3,351   D) 3,46

**4** [GG 1177, OO G115, QQ 81] ‹avr-avrundning:begrepp›

34 personer ska paddla. Varje kanot har plats för 3 personer. Hur många kanoter behövs? Svara i hela kanoter.   ____ kanoter

### Facit Blad 4

**Blad 4A**

**1** B

**2** a) 65   b) 74

**3** D

**4** 8 bilar

**Blad 4B**

**1** C

**2** a) 350   b) 449

**3** C

**4** 12 kanoter

---

# Moment 2 Överslagsräkning

## Blad 1A

**1** Gör en överslagsräkning. Avrunda varje tal till hundratal. [NN 222, HH 212, OO G107, KK 127, GG 1185] ‹avr-overslag:rakna›

a) 387 + 512 ≈ ____ = ____

b) 1 238 + 671 ≈ ____ = ____

c) 846 − 291 ≈ ____ = ____

**2** Gör en överslagsräkning. Avrunda varje tal till en siffra och nollor. [NN 222, NN 228, HH 213, MM 27, GG 1186] ‹avr-overslag:rakna›

a) 38 · 52 ≈ ____ = ____

b) 6,8 · 31 ≈ ____ = ____

c) 412 · 19 ≈ ____ = ____

**3** Gör en överslagsräkning. Avrunda nämnaren till en siffra och nollor. Avrunda sedan täljaren till det närmaste tal som nämnaren går jämnt upp i. [HH 214, NN 242, NN 243, LL 2163, OO G111] ‹avr-overslag:rakna›

a) 418 / 6,9 ≈ ____ = ____

b) 2 520 / 51 ≈ ____ = ____

c) 358 / 5,9 ≈ ____ = ____

**4** [JJ 235, OO G108, MM 41, NN 256 (blandat)] ‹avr-overslag:rakna›

a) Miniräknaren visar svaret på 38,6 · 4,9 utan decimaltecken: 18914. Vilket svar är rätt?

A) 1,8914   B) 18,914   C) 189,14   D) 1891,4

b) Avrunda varje tal till tusental.   7 912 − 2 087 ≈ ____ = ____

c) När man avrundar varje tal till en siffra och nollor blir överslaget för 28 · 43 lika med 30 · 40.   Sant / Falskt

## Blad 1B

**1** Gör en överslagsräkning. Avrunda varje tal till hundratal. [NN 222, HH 212, OO G107, KK 127, GG 1185] ‹avr-overslag:rakna›

a) 419 + 284 ≈ ____ = ____

b) 2 352 + 438 ≈ ____ = ____

c) 973 − 618 ≈ ____ = ____

**2** Gör en överslagsräkning. Avrunda varje tal till en siffra och nollor. [NN 222, NN 228, HH 213, MM 27, GG 1186] ‹avr-overslag:rakna›

a) 47 · 61 ≈ ____ = ____

b) 8,9 · 22 ≈ ____ = ____

c) 583 · 29 ≈ ____ = ____

**3** Gör en överslagsräkning. Avrunda nämnaren till en siffra och nollor. Avrunda sedan täljaren till det närmaste tal som nämnaren går jämnt upp i. [HH 214, NN 242, NN 243, LL 2163, OO G111] ‹avr-overslag:rakna›

a) 637 / 7,9 ≈ ____ = ____

b) 3 580 / 89 ≈ ____ = ____

c) 281 / 6,8 ≈ ____ = ____

**4** [JJ 235, OO G108, MM 41, NN 256 (blandat)] ‹avr-overslag:rakna›

a) Miniräknaren visar svaret på 7,2 · 28,4 utan decimaltecken: 20448. Vilket svar är rätt?

A) 2044,8   B) 204,48   C) 20,448   D) 2,0448

b) Avrunda varje tal till tusental.   9 136 − 3 921 ≈ ____ = ____

c) När man avrundar varje tal till en siffra och nollor blir överslaget för 46 · 57 lika med 50 · 50.   Sant / Falskt

### Facit Blad 1

**Blad 1A**

**1** a) 387 + 512 ≈ 400 + 500 = 900  (mellanledet godtas som 400+500 eller 500+400)   b) 1 238 + 671 ≈ 1200 + 700 = 1900  (mellanledet godtas som 1200+700 eller 700+1200)   c) 846 − 291 ≈ 800 − 300 = 500

**2** a) 38 · 52 ≈ 40 · 50 = 2000  (mellanledet godtas som 40·50 eller 50·40)   b) 6,8 · 31 ≈ 7 · 30 = 210  (mellanledet godtas som 7·30 eller 30·7)   c) 412 · 19 ≈ 400 · 20 = 8000  (mellanledet godtas som 400·20 eller 20·400)

**3** a) 418 / 6,9 ≈ 420 / 7 = 60   b) 2 520 / 51 ≈ 2500 / 50 = 50   c) 358 / 5,9 ≈ 360 / 6 = 60

**4** a) C   b) 7 912 − 2 087 ≈ 8000 − 2000 = 6000   c) Sant

**Blad 1B**

**1** a) 419 + 284 ≈ 400 + 300 = 700  (mellanledet godtas som 400+300 eller 300+400)   b) 2 352 + 438 ≈ 2400 + 400 = 2800  (mellanledet godtas som 2400+400 eller 400+2400)   c) 973 − 618 ≈ 1000 − 600 = 400

**2** a) 47 · 61 ≈ 50 · 60 = 3000  (mellanledet godtas som 50·60 eller 60·50)   b) 8,9 · 22 ≈ 9 · 20 = 180  (mellanledet godtas som 9·20 eller 20·9)   c) 583 · 29 ≈ 600 · 30 = 18 000  (mellanledet godtas som 600·30 eller 30·600)

**3** a) 637 / 7,9 ≈ 640 / 8 = 80   b) 3 580 / 89 ≈ 3600 / 90 = 40   c) 281 / 6,8 ≈ 280 / 7 = 40

**4** a) B   b) 9 136 − 3 921 ≈ 9000 − 4000 = 5000   c) Falskt

## Blad 2A

**1** Vilket överslag går jämnt upp? [HH 216, JJ S2.9, LL 2164] ‹avr-overslag:rakna›

Vilket överslag går jämnt upp för 543 / 8,7?

A) 500 / 9   B) 543 / 9   C) 540 / 9   D) 550 / 8,7

**2** Gör en överslagsräkning. Avrunda varje tal till en siffra och nollor. [NN 237, NN 238, NN 239] ‹avr-overslag:rakna›

a) 0,29 · 593 ≈ ____ = ____

b) 0,48 · 812 ≈ ____ = ____

**3** Gör en överslagsräkning i huvudet. Är svaret rimligt? [HH 227, OO B79, OO B80] ‹avr-overslag:rakna›

a) Simon räknar 16 / 0,51 ≈ 3,1.   [rimligt | inte rimligt]

b) Ali räknar 4,8 · 21 ≈ 100.   [rimligt | inte rimligt]

**4** [GG 1193, MM 35 (blandat)] ‹avr-overslag:rakna›

a) Avrunda varje tal till hundratal.   1 847 + 3 162 + 915 ≈ ____ = ____

b) 49 · 21  ▢  1200

## Blad 2B

**1** Vilket överslag går jämnt upp? [HH 216, JJ S2.9, LL 2164] ‹avr-overslag:rakna›

Vilket överslag går jämnt upp för 4 210 / 69?

A) 4 200 / 70   B) 4 000 / 69   C) 4 210 / 70   D) 4 300 / 70

**2** Gör en överslagsräkning. Avrunda varje tal till en siffra och nollor. [NN 237, NN 238, NN 239] ‹avr-overslag:rakna›

a) 0,19 · 412 ≈ ____ = ____

b) 0,71 · 297 ≈ ____ = ____

**3** Gör en överslagsräkning i huvudet. Är svaret rimligt? [HH 227, OO B79, OO B80] ‹avr-overslag:rakna›

a) Lisa räknar 25 / 0,48 ≈ 5,2.   [rimligt | inte rimligt]

b) Omar räknar 6,1 · 39 ≈ 240.   [rimligt | inte rimligt]

**4** [GG 1193, MM 35 (blandat)] ‹avr-overslag:rakna›

a) Avrunda varje tal till hundratal.   2 634 + 1 271 + 862 ≈ ____ = ____

b) 31 · 39  ▢  1000

### Facit Blad 2

**Blad 2A**

**1** C

**2** a) 0,29 · 593 ≈ 0,3 · 600 = 180  (mellanledet godtas som 0,3·600 eller 600·0,3)   b) 0,48 · 812 ≈ 0,5 · 800 = 400  (mellanledet godtas som 0,5·800 eller 800·0,5)

**3** a) inte rimligt   b) rimligt

**4** a) 1 847 + 3 162 + 915 ≈ 1800 + 3200 + 900 = 5900   b) <

**Blad 2B**

**1** A

**2** a) 0,19 · 412 ≈ 0,2 · 400 = 80  (mellanledet godtas som 0,2·400 eller 400·0,2)   b) 0,71 · 297 ≈ 0,7 · 300 = 210  (mellanledet godtas som 0,7·300 eller 300·0,7)

**3** a) inte rimligt   b) rimligt

**4** a) 2 634 + 1 271 + 862 ≈ 2600 + 1300 + 900 = 4800   b) >

## Blad 3A

**1** [OO G105, PP 1218, KK 131] ‹avr-overslag:rakna›

Elin köper tre varor för 48,90 kr, 31,50 kr och 19,95 kr. Ungefär hur mycket kostar de? Avrunda varje pris till tiotal.   48,90 + 31,50 + 19,95 ≈ ____ = ____ kr

**2** [MM 28, JJ 237, OO G106] ‹avr-overslag:rakna›

Sara har 200 kr. Hon vill köpa 4 böcker som kostar 41 kr styck. Räcker pengarna? Gör en överslagsräkning i huvudet.   [ja | nej]

**3** [NN 236, PP 1218] ‹avr-overslag:rakna›

Ett kilo äpplen kostar 28,90 kr. Ungefär vad kostar 3,1 kg? Avrunda varje tal till en siffra och nollor.   28,90 · 3,1 ≈ ____ = ____ kr

**4** [PP 1221, KK 140] ‹avr-overslag:rakna›

En bil kör 92 km i timmen. Ungefär hur långt kör den på 3,8 timmar? Avrunda varje tal till en siffra och nollor.   92 · 3,8 ≈ ____ = ____ km

**5** [OO G113, GG 1197] ‹avr-overslag:rakna›

29 elever delar lika på 612 kr. Ungefär hur mycket får var och en? Avrunda nämnaren till en siffra och nollor och täljaren till det närmaste tal som nämnaren går jämnt upp i.   612 / 29 ≈ ____ = ____ kr

## Blad 3B

**1** [OO G105, PP 1218, KK 131] ‹avr-overslag:rakna›

Omar köper tre varor för 59,90 kr, 22,50 kr och 38,95 kr. Ungefär hur mycket kostar de? Avrunda varje pris till tiotal.   59,90 + 22,50 + 38,95 ≈ ____ = ____ kr

**2** [MM 28, JJ 237, OO G106] ‹avr-overslag:rakna›

Nils har 150 kr. Han vill köpa 3 tröjor som kostar 59 kr styck. Räcker pengarna? Gör en överslagsräkning i huvudet.   [ja | nej]

**3** [NN 236, PP 1218] ‹avr-overslag:rakna›

Ett kilo bananer kostar 21,50 kr. Ungefär vad kostar 4,2 kg? Avrunda varje tal till en siffra och nollor.   21,50 · 4,2 ≈ ____ = ____ kr

**4** [PP 1221, KK 140] ‹avr-overslag:rakna›

Ett tåg kör 187 km i timmen. Ungefär hur långt kör det på 2,9 timmar? Avrunda varje tal till en siffra och nollor.   187 · 2,9 ≈ ____ = ____ km

**5** [OO G113, GG 1197] ‹avr-overslag:rakna›

38 elever delar lika på 815 kr. Ungefär hur mycket får var och en? Avrunda nämnaren till en siffra och nollor och täljaren till det närmaste tal som nämnaren går jämnt upp i.   815 / 38 ≈ ____ = ____ kr

### Facit Blad 3

**Blad 3A**

**1** 48,90 + 31,50 + 19,95 ≈ 50 + 30 + 20 = 100 kr

**2** ja

**3** 28,90 · 3,1 ≈ 30 · 3 = 90 kr  (mellanledet godtas som 30·3 eller 3·30)

**4** 92 · 3,8 ≈ 90 · 4 = 360 km  (mellanledet godtas som 90·4 eller 4·90)

**5** 612 / 29 ≈ 600 / 30 = 20 kr

**Blad 3B**

**1** 59,90 + 22,50 + 38,95 ≈ 60 + 20 + 40 = 120 kr

**2** nej

**3** 21,50 · 4,2 ≈ 20 · 4 = 80 kr  (mellanledet godtas som 20·4 eller 4·20)

**4** 187 · 2,9 ≈ 200 · 3 = 600 km  (mellanledet godtas som 200·3 eller 3·200)

**5** 815 / 38 ≈ 800 / 40 = 20 kr

## Blad 4A

**1** [HH 227, OO B79] ‹avr-overslag:rakna›

Jonas gör överslaget 4,92 · 31 ≈ 5 · 3 = 15. Vilket är rätt?

A) Jonas har rätt   B) 4,92 · 31 ≈ 5 · 30 = 150   C) 4,92 · 31 ≈ 4 · 30 = 120   D) 4,92 · 31 ≈ 5 · 31 = 155

**2** [OO R28, OO R32, LL 2161, PP U1.2] ‹avr-overslag:rakna›

Vilket överslag ligger närmast det exakta värdet av 46 · 35?

A) 50 · 40 = 2000   B) 40 · 30 = 1200   C) 50 · 30 = 1500   D) 40 · 40 = 1600

**3** [JJ 227, JJ 230] ‹avr-overslag:rakna›

Överslaget 400 + 300 för 386 + 271 är större än det exakta svaret.   Sant / Falskt

**4** [GG 1204, MM 44, JJ 239] ‹avr-overslag:rakna›

Ungefär hur många timmar har ett år?

A) 90   B) 900   C) 9 000   D) 90 000

**5** [GG 1198, PP 1224] ‹avr-overslag:rakna›

En skola köper 19 lådor med 52 pennor i varje. Pennorna delas lika mellan 11 klasser. Ungefär hur många pennor får varje klass? Avrunda varje tal till en siffra och nollor.   19 · 52 / 11 ≈ ____ = ____ pennor

## Blad 4B

**1** [HH 227, OO B79] ‹avr-overslag:rakna›

Moa gör överslaget 812 / 3,9 ≈ 800 / 4 = 2. Vilket är rätt?

A) 812 / 3,9 ≈ 800 / 4 = 20   B) 812 / 3,9 ≈ 812 / 4 = 203   C) Moa har rätt   D) 812 / 3,9 ≈ 800 / 4 = 200

**2** [OO R28, OO R32, LL 2161, PP U1.2] ‹avr-overslag:rakna›

Vilket överslag ligger närmast det exakta värdet av 58 · 74?

A) 60 · 70 = 4200   B) 60 · 80 = 4800   C) 70 · 70 = 4900   D) 90 · 70 = 6300

**3** [JJ 227, JJ 230] ‹avr-overslag:rakna›

Överslaget 50 · 40 för 52 · 43 är större än det exakta svaret.   Sant / Falskt

**4** [GG 1204, MM 44, JJ 239] ‹avr-overslag:rakna›

Ungefär hur många minuter har en vecka?

A) 100   B) 1 000   C) 10 000   D) 100 000

**5** [GG 1198, PP 1224] ‹avr-overslag:rakna›

En skola köper 38 lådor med 21 böcker i varje. Böckerna delas lika mellan 5 klasser. Ungefär hur många böcker får varje klass? Avrunda varje tal till en siffra och nollor.   38 · 21 / 5 ≈ ____ = ____ böcker

### Facit Blad 4

**Blad 4A**

**1** B

**2** D

**3** Sant

**4** C

**5** 19 · 52 / 11 ≈ 20 · 50 / 10 = 100 pennor

**Blad 4B**

**1** D

**2** A

**3** Falskt

**4** C

**5** 38 · 21 / 5 ≈ 40 · 20 / 5 = 160 böcker

---

## Kontroll med skript

- Avrundningar: alla 48 avrundningar på bladen, i banken och i testet är gjorda två gånger, med Decimal och med exakta bråk, och har det antal decimaler uppgiften anger (2,96 ≈ 3,0, 0,995 ≈ 1,00, 9 995 ≈ 10 000).
- Överslag: varje led är räknat fram ur uppgiftens regel. Divisionen har ett entydigt närmaste tal som nämnaren går jämnt upp i, och svaret är räknat. Varje tal i ledet är avrundat enligt överslagsregeln.
- Flerval: alla 18 är räknade, och varje fråga har exakt ett rätt alternativ. Rätt bokstav i A: {'A': 1, 'B': 2, 'C': 3, 'D': 2}, i B: {'A': 2, 'B': 1, 'C': 3, 'D': 2}, i testen: {'A': 1, 'C': 1}.
- Valrutor, sant/falskt, teckenrutor, luckorna (minsta och största heltal) och lästalen där man avrundar uppåt är räknade.
- Fel: inga.
- A mot B: samma antal deluppgifter och samma typer i varje uppgift. Inga tal är gemensamma mellan A och B i samma uppgift utöver 0–12 och tiopotenserna. Rest: inga.
- Uttrycken: inget överslag finns två gånger i d8, och inget finns i d1–d7 eller i miniräknarbladet (inga; 2085 uttryck i de andra filerna).
- Löven: båda d8-löven har uppgifter på bladen och en bank.

## 4 Avvikelser och förslag (byggs inte innan du godkänt)

1. **Två moment** i stället för Codes ett (skälen i avsnitt 3).
2. **Överslagsraden på bladen rättar ledet mot en lista**, inte mot överslagsregeln som repetitionsprovet gör. Därför säger varje överslagsuppgift exakt hur talen ska avrundas (till hundratal, till en siffra och nollor, nämnaren först), och talen är valda så att det finns ett enda rätt led. Vid addition och multiplikation godtas båda ordningarna (400 + 500 och 500 + 400). Förslag: behåll så. Alternativet är att bladets överslagsrad rättas med överslagsregeln och ett intervall, som i provet; då kan eleven välja avrundning själv, men det kräver en ändring i bladkärnan.
3. **"Välj avrundning så att överslaget blir lätt"** tränas med flerval (M2 B2:1 och B4:2): eleven väljer överslaget som går jämnt upp eller ligger närmast. En egen överslagsrad där eleven väljer fritt kräver punkt 2:s alternativ.
4. **Avrunda uppåt** (bilar, kanoter, bussar) följer inte avrundningsregeln, utan situationen. Uppgiften säger "Svara i hela bilar", och svaret är exakt. Förslag: behåll i Blad 4 (ökad svårighet).
5. **Miniräknarbladet blir Avrundning Blad 2**, ordagrant. Det har rubriker utanför den sorterade starten ("Hitta felet. Vad har eleven gjort? …") och en hjälptext under två rubriker ("Titta på tusendelssiffran …"). Förslag: behåll, som för Decimaltal större än 1 i d6.
6. **Exakt värde eller närmevärde** (M1 B1:3) använder valrutan med två egna alternativ. Maratonloppets 42,195 km räknas som exakt, eftersom sträckan är bestämd.
7. **Filmer saknas** för båda momenten. Raderna står "Kommer senare". Codes platshållare talar om division och tas bort.
8. **De genererade bladen** (Avrundning och Överslagsräkning, utan mellanled) och provbyggartestet ersätts av bladen och de två Test 1. Överslagslövets `kommer:true` och stubbdrillen tas bort när banken är byggd.
