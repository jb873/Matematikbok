<!--
KÄLLA: taluppfattningschatten 2026-12-09, k1-d6-multiplikation.md. Facit kontrollräknat av ramverkschatten 2026-12-09: alla blad i A och B (tre moment), bankerna och de tre testen, inklusive mellanled, flerval, sant/falskt, teckenruta och ordna. Fel: inga.
ÄNDRINGAR (ramverkschatten): inga.
PLACERING: doc/innehall/k1-d6-multiplikation.md
-->

# Kapitel 1 åk 7 – d6 Multiplikation med stora och små tal, nytt format

Underlag: Codes inventering (`doc/k1-migrering-forslag.md`, d6), de gamla bladen i `js/motor/blad/blad-k1-d6.js`, bladet `doc/innehall/k1-d6-blad-decimaltal-storre-an-1.md` och analyserna av de fotade sjuanböckerna. Typerna finns främst i GG Modul 1.3 och 1.6, HH Matematik X 1.6, NN Matematikboken X (Mer om multiplikation), PP Vektor 1.5, JJ Prio 2.4–2.5, KK Mondo 1.2 och 1.5 och LL Formula (Räknemetoder multiplikation).

Bokkoder som i d1–d5. Beteckningar: [k1 Stora g1] = dagens grundblad Multiplikation med stora tal, grupp 1; [k1 Problem 1] = dagens Problemuppgifter, uppgift 1; ‹mult-rakna:stora› = lövet. "____" är en ruta, "__" en lucka. Hakparentesen och lövet visas inte för eleven.

---

## 1 Analys

### 1.1 Böckerna

**Stora tal**

| Nr | Uppgiftstyp | Förlagor | Antal | Format |
|---|---|---|---|---|
| S1 | Välj metod och beräkna, heltal med nollor och flera siffror skilda från noll | GG 1061, 1062, 1063, 1071, 1072, 1081; KK 48, 49, 52, 53, 54, 57, 58; JJ 78, 92 | 15 | skriv tal |
| S2 | Serie som flyttar nollorna (3 · 40, 30 · 40, 30 · 400, 300 · 400) | LL 2052; HH 166; GG 1114 | 3 | skriv tal |
| S3 | Vilket tal saknas | NN 122; PP 1505, 1513; GG 1094, 1106 | 5 | lucka |
| S4 | Vilken produkt har värdet, vilken är störst | GG 1064, 1117; JJ 86 | 3 | flerval |
| S5 | Tre–fyra faktorer i smart ordning | GG 1082; NN 119 | 2 | skriv tal |
| S6 | "Du vet att … – vad är då …" | KK 51, 56; GG 1070; JJ 80, 94; NN 120, 121 | 7 | skriv tal |
| S7 | Lästal ett steg (per dag, per år, paket, sekunder i minuter) | GG 1065, 1069, 1076, 1077, 1078, 1079, 1080; KK 60, 61, TM14; JJ 85, 87, 88; MM 69, 70, 77; LL 2058 | 17 | skriv tal + enhet |
| S8 | Lästal i flera steg | GG 1085, 1086, 1088, 1089, 1090; JJ 101, 102; MM 74, 75, 76 | 10 | skriv tal + enhet |
| S9 | Den andra faktorn ur produkten | HH 195; RR 11:11 | 2 | skriv tal |
| S10 | Välj tecken mellan produkter | HH 186; MM 12; JJ 136 | 3 | välj tecken |
| S11 | Ordna uttryck efter storlek | JJ RM2.5; KK A7, B7; PP 1525 | 4 | skriv |
| S12 | Miljon och miljard i ord och siffror, skillnader | LL 1073–1080; GG 1020, 1026, 1120; NN 170, 173 | 13 | skriv tal |
| S13 | Multiplikation med uppställning | MM 48, 50, 51, 53; JJ 83, 84, 97 | 7 | skriv tal |
| S14 | Multiplicera med negativa tal | RR 11:3–11:20 | 1 | skriv tal |

**Små tal**

| Nr | Uppgiftstyp | Förlagor | Antal | Format |
|---|---|---|---|---|
| T1 | Heltal gånger decimaltal, gånger 0,5 (0,5 · 80, 0,7 · 4) | PP 1503, 1511, 1731; NN 108; JJ 109; LL 2053, 2054 | 7 | skriv tal |
| T2 | Serie heltal → decimaltal (3 · 7, 3 · 0,7, 0,3 · 0,7) | GG 1151, 1152; LL 2051, 2053 | 4 | skriv tal |
| T3 | Sätt ut decimaltecknet | JJ 100; KK 66 | 2 | skriv tal / lucka |
| T4 | Decimaltal gånger decimaltal (0,4 · 0,3, 0,2 · 0,4) | NN 106, 107, 111; HH 167, 168; GG 1158; KK 105, 106; JJ 112, 113 | 10 | skriv tal |
| T5 | Tre faktorer med decimaltal | NN 119; GG 1082 | 2 | skriv tal |
| T6 | Blir produkten större eller mindre (uppskatta, vilka är mindre än …) | JJ S2.5, 108, 111; KK 107; PP U1.5a; HH 169 | 6 | flerval / välj |
| T7 | Decimaltal större än 1 gånger decimaltal | finns inte i huvudräkning (se bladet) | 0 | skriv tal |
| T8 | Lästal (köttfärs, bensin per mil, kilopris, tuggummi) | PP 1508, 1509, 1516, 1517; NN 110; JJ 125; LL 2060 | 7 | skriv tal + enhet |
| T9 | Hitta felet (0,7 · 0,7, decimaltecknet i uppställning) | GG CM | 1 | fritext |
| T10 | Vilket tal saknas | NN 122; JJ 123, 132; KK 114 | 4 | skriv tal |
| T11 | Division med tal mellan 0 och 1, förläng | GG 1153, 1154, 1161–1164; PP 1504, 1512; KK 110, 115 | 10 | skriv tal |
| T12 | Para ihop och samband (· 0,25 = / 4, · 0,2 = / 5) | GG 1168; PP 1526, 1529; JJ 131 | 4 | para ihop |
| T13 | Potenser och två decimaler per faktor (1,05 · 1,05) | finns inte i sjuans böcker (bladet Decimaltal större än 1, T6 och T7, har förlagor i procentböckerna) | 0 | skriv tal – räknare |

**Stora och små tal**

| Nr | Uppgiftstyp | Förlagor | Antal | Format |
|---|---|---|---|---|
| U1 | Tiotal och hundratal gånger decimaltal (400 · 0,06, 0,3 · 50, 60 · 0,2) | NN 112, 113, 114, 116, 117; HH 180; PP 1503, 1511 | 8 | skriv tal |
| U2 | Metoden 30 · 0,6 = 3 · 6 och 0,04 · 7 000 = 4 · 70 | PP 1503; HH 185 | 2 | skriv tal / fritext |
| U3 | Decimaltal gånger tusental (2,5 · 3000, 30 · 0,27) | GG 1113; NN 109 | 2 | skriv tal |
| U4 | Vilket tal saknas (0,06 · x = 30) | NN 122 | 1 | skriv tal |
| U5 | Lästal (låt som spelats, potatis, frimärken, sedlar, el) | NN 115, 118, 140, 173, 175; HH 197; GG 1078, 1120, 1150 | 9 | skriv tal + enhet |
| U6 | Välj tecken mellan produkter (20 · 0,4 ? 100 · 0,075) | HH 186 | 1 | välj tecken |
| U7 | Saffran 0,5 g med kilopris 36 000 kr | PP 1524 | 1 | skriv tal |

### 1.2 De gamla bladen

Sidan visar i dag fem blad: Stora tal, Små tal och Stora och små tal (grundbladet vid första besöket, sedan generatorn), Problemuppgifter (fast) och Blad 1.1 Decimaltal större än 1 (A och B). Bara Blad 1.1 loggar.

- **Stora tal (10 rader).** Stegringen fungerar: ental och tiotal gånger tusental, sedan decimaltal gånger tusental, sedan vilket tal som saknas. Grupp 1 och 3 följer med ordagrant. Grupp 2 har två decimaltal av tre och följer med till Stora och små tal. Sex av raderna har bara en siffra skild från noll i varje faktor, alltså d5:s typ (avsnitt 4).
- **Små tal (12 rader).** Gånger 0,5 och 0,1, sedan decimaltal gånger decimaltal, sedan tre faktorer. Alla tre grupperna följer med ordagrant. Det som saknas är steget där eleven räknar decimalerna; det läggs till som en egen metodgrupp.
- **Stora och små tal (7 rader).** Uttrycken fungerar och följer med ordagrant. Mellanledet gör det inte: "7000 · 0,3 = 7 · 3" har inte samma värde som uttrycket, och mellanled rättas på värde (KONVENTIONER). Mellanledet skrivs om efter ditt exempel, 4 000 · 0,03 = 4 · 1000 · 3 · 0,01 (avsnitt 4). Introt med "Knepet" följer inte med (B6).
- **Problemuppgifter (4 lästal).** Alla följer med i variant A. Sekunderna och Pers steg är stora tal; potatisen och rockbandet är decimaltal gånger stora tal.
- **Blad 1.1 Decimaltal större än 1 (A och B).** Ett färdigt blad i nytt format med sorterad start, blandat, jämföra och hitta felet, godkänt 2026-12-04. Det följer med ordagrant som Små tal Blad 2.
- **Multiplikation med 10, 100 och 1000.** Kopia av d5. Följer inte med.
- **Generatorerna** flyttas inte (B3). B-varianterna är författade.

## 2 Täckning

### 2.1 Böckernas typer

**Stora tal**

| Nr | Uppgiftstyp | Hamnar i, eller stryks med skäl |
|---|---|---|
| S1 | Välj metod och beräkna, heltal med nollor och flera siffror skilda från noll | M1 B1:1. Grundbladets grupp 1. |
| S2 | Serie som flyttar nollorna (3 · 40, 30 · 40, 30 · 400, 300 · 400) | M1 B1:2 med mellanled (räkna utan nollorna och lägg till dem). |
| S3 | Vilket tal saknas | M1 B1:3 (grundbladets grupp 3), B2:3 |
| S4 | Vilken produkt har värdet, vilken är störst | M1 B1:4 |
| S5 | Tre–fyra faktorer i smart ordning | M1 B2:1, M3 B2:2 |
| S6 | "Du vet att … – vad är då …" | M1 B2:2, M2 B4:5 |
| S7 | Lästal ett steg (per dag, per år, paket, sekunder i minuter) | M1 B3:1–4 |
| S8 | Lästal i flera steg | M1 B4:4, M2 B4:6, M3 B4:5 |
| S9 | Den andra faktorn ur produkten | M1 B4:5, M3 B4:4 |
| S10 | Välj tecken mellan produkter | M1 B4:2, M2 B4:2, M3 B4:2 |
| S11 | Ordna uttryck efter storlek | M1 B4:3, M2 B4:3, M3 B4:3 |
| S12 | Miljon och miljard i ord och siffror, skillnader | stryks: hör till d1 (positionssystemet). Miljoner i lästal: M3 B3:1. |
| S13 | Multiplikation med uppställning | stryks: hör till d2 (uppställning). |
| S14 | Multiplicera med negativa tal | stryks: hör till d3. |

**Små tal**

| Nr | Uppgiftstyp | Hamnar i, eller stryks med skäl |
|---|---|---|
| T1 | Heltal gånger decimaltal, gånger 0,5 (0,5 · 80, 0,7 · 4) | M2 B1:1 (grundbladets grupp 1) |
| T2 | Serie heltal → decimaltal (3 · 7, 3 · 0,7, 0,3 · 0,7) | M2 B1:2 som "räkna utan decimaltecken och räkna decimalerna" |
| T3 | Sätt ut decimaltecknet | M2 B1:2, B1:5 |
| T4 | Decimaltal gånger decimaltal (0,4 · 0,3, 0,2 · 0,4) | M2 B1:3 (grundbladets grupp 2) |
| T5 | Tre faktorer med decimaltal | M2 B1:4 (grundbladets grupp 3) |
| T6 | Blir produkten större eller mindre (uppskatta, vilka är mindre än …) | M2 B2 (bladet Decimaltal större än 1, uppgift 4) |
| T7 | Decimaltal större än 1 gånger decimaltal | M2 B2: bladet Decimaltal större än 1 ordagrant. Det är [författat] (skäl i bladets egen täckning). |
| T8 | Lästal (köttfärs, bensin per mil, kilopris, tuggummi) | M2 B3:1–4 |
| T9 | Hitta felet (0,7 · 0,7, decimaltecknet i uppställning) | M2 B4:1 som flerval |
| T10 | Vilket tal saknas | M2 B4:4 |
| T11 | Division med tal mellan 0 och 1, förläng | stryks: division hör till d7. |
| T12 | Para ihop och samband (· 0,25 = / 4, · 0,2 = / 5) | stryks: blandar division, hör till d7. |
| T13 | Potenser och två decimaler per faktor (1,05 · 1,05) | stryks: som i bladet Decimaltal större än 1 (potenser är åttans, två decimaler per faktor går inte i huvudet). |

**Stora och små tal**

| Nr | Uppgiftstyp | Hamnar i, eller stryks med skäl |
|---|---|---|
| U1 | Tiotal och hundratal gånger decimaltal (400 · 0,06, 0,3 · 50, 60 · 0,2) | M3 B1:1, B1:2 (grundbladet) med mellanled |
| U2 | Metoden 30 · 0,6 = 3 · 6 och 0,04 · 7 000 = 4 · 70 | M3 B1:1–2 (mellanledet), B1:4 som flerval, B4:1 hitta felet |
| U3 | Decimaltal gånger tusental (2,5 · 3000, 30 · 0,27) | M3 B1:3 (Stora tals grupp 2), B2:1 |
| U4 | Vilket tal saknas (0,06 · x = 30) | M3 B1:4, B2:3 |
| U5 | Lästal (låt som spelats, potatis, frimärken, sedlar, el) | M3 B3:1–5 |
| U6 | Välj tecken mellan produkter (20 · 0,4 ? 100 · 0,075) | M3 B4:2 |
| U7 | Saffran 0,5 g med kilopris 36 000 kr | stryks: kräver enhetsbyte (g → kg), som inte har något delkapitel (beslut 2026-12-08). |

### 2.2 De gamla bladens uppgifter

**Multiplikation med 10, 100 och 1000 (GRUND_BLAD_TIOPOTENSER)**

| Grupp | Hamnar i |
|---|---|
| hela bladet | följer inte med: kopia av d5 (din order). Tas bort ur blad-k1-d6.js när d6 flyttas. |

**Multiplikation med stora tal (GRUND_BLAD_STORA, 10 rader)**

| Grupp | Hamnar i |
|---|---|
| g1 Beräkna: 800 · 6, 23 · 2000, 700 · 800, 220 · 5000 | M1 B1:1 A |
| g2 Beräkna: 6000 · 900, 4,5 · 20 000, 3000 · 7,2 | M3 B1:3 A (två av tre rader är stora och små tal) |
| g3 Vilket tal saknas?: 200 · __ = 60 000, __ · 5000 = 150 000, 4 000 000 = 800 · __ | M1 B1:3 A |

**Multiplikation med små tal (GRUND_BLAD_SMA, 12 rader)**

| Grupp | Hamnar i |
|---|---|
| g1 Beräkna: 0,5 · 12, 0,1 · 24, 0,5 · 36, 0,1 · 72, 0,5 · 17 | M2 B1:1 A |
| g2 Beräkna: 0,2 · 0,7, 0,3 · 0,4, 0,4 · 0,02, 6 · 0,007 | M2 B1:3 A |
| g3 Beräkna: 0,3 · 2 · 0,6, 7 · 0,4 · 0,2, 0,3 · 0,5 · 0,4 | M2 B1:4 A |

**Multiplikation med stora och små tal (GRUND_BLAD_STORASMA, 7 mellanledsrader)**

| Grupp | Hamnar i |
|---|---|
| g1 och g2: 60 · 0,3 … 17 000 · 0,02 | M3 B1:1 A och B1:2 A, uttrycken ordagrant. Mellanledet byts (avsnitt 4). |
| intro och exempel ("Knepet: flytta kommat …") | följer inte med (B6, inga hjälptexter). |

**Problemuppgifter (GRUND_BLAD_PROBLEM, 4 lästal)**

| Grupp | Hamnar i |
|---|---|
| 200 minuter i sekunder | M1 B3:1 A |
| Per, 129 cm och 8000 steg | M1 B3:2 A |
| potatisen | M3 B3:2 A (decimaltal gånger tiotal) |
| rockbandet | M3 B3:1 A |

**Blad 1.1 Decimaltal större än 1 (A och B, 34 rader)**

| Grupp | Hamnar i |
|---|---|
| hela bladet | M2 B2 A och B ordagrant. Åttans länk leder dit. |

**Generatorerna (stora, sma, storasma)**

| Grupp | Hamnar i |
|---|---|
| generatorlägena A och B | flyttas inte (B3). B-varianterna är författade. |

### 2.3 Märkning

- **[k1 …]** = dagens uppgift, ordagrant i variant A. Bok-förlagor efter visar att typen också finns i böckerna.
- **[bokkod nr]** = ny uppgift efter bokens typ.
- **[författad]** används inte i de nya uppgifterna. Bladet Decimaltal större än 1 har sin egen märkning.

## 3 Moment, stegring och format

**Förslag: tre moment, ett per löv.** Skälen:
- Tre löv (`mult-rakna:stora`, `:sma`, `:storasma`), tre filmer och tre gamla grundblad, i samma ordning.
- Metoderna skiljer sig: stora tal räknar nollorna, små tal räknar decimalerna, och stora och små tal gör båda i samma mellanled. Det tredje bygger på de två första.
- Bladet Decimaltal större än 1 får en plats i stegringen (Små tal Blad 2) utan att ändras.

Alternativet är två moment: Små tal och Stora och små tal, där stora tal blir Blad 1 i det andra (samma tanke: räkna utan nollorna och lägg tillbaka tiopotensen). Det ger 8 blad i stället för 12, men stora tal får inga egna lästal. Du beslutar.

**Stegring:**
- **Stora tal:** Blad 1 metod: tiotal och hundratal gånger ental och tiotal, räkna utan nollorna och lägg till dem (mellanled), vilket tal saknas (dagens grundblad i A), blandat sist → Blad 2 metod: tre faktorer i smart ordning, "du vet att", blandat → Blad 3 lästal (dagens Problemuppgifter 1 och 4 i A) → Blad 4 ökad svårighet (hitta felet som flerval, jämföra, ordna, lästal i flera steg, den andra faktorn).
- **Små tal:** Blad 1 metod: gånger 0,5 och 0,1, räkna utan decimaltecken och räkna decimalerna, decimaltal gånger decimaltal, tre faktorer (dagens grundblad i A), blandat sist → Blad 2 metod: Decimaltal större än 1 (det befintliga bladet ordagrant, A och B) → Blad 3 lästal → Blad 4 ökad svårighet (hitta felet som flerval, jämföra, ordna, vilket tal saknas, "du vet att", lästal i flera steg).
- **Stora och små tal:** Blad 1 metod: tiotal till miljoner gånger 0,1, 0,01 och 0,001 med mellanled (dagens grundblad i A, med nytt mellanled), decimaltal gånger tusental (dagens Stora tal grupp 2), blandat sist → Blad 2 metod: decimaltal med två siffror gånger tiotal och tusental med mellanled, tre faktorer, blandat → Blad 3 lästal (dagens Problemuppgifter 2 och 3 i A) → Blad 4 ökad svårighet (hitta felet som flerval, jämföra, ordna, den andra faktorn, lästal i flera steg).

Rubrik står bara i metodbladens sorterade start. Blandat och lästal har ingen rubrik. På Blad 4 står bara formatets instruktion ("Skriv <, > eller =", "Ordna …", "Vilket tal saknas?") eller det givna faktumet ("Du vet att 36 · 7 = 252. Beräkna.").

**Svarsformat**, alla ur `blad-karna-b.js`: ruta (`enkel`), lucka (också två luckor i samma mening), flerval, sant/falskt (`val`), teckenrutan, ordna, mellanled (`flerled`), stegradens kombinationsrad (bara i Blad 2 och testet) och lästal med uträkning, svar och enhet (`problem`). Inget nytt format behövs.

**Kompletteras:** variant B till alla blad (Codes punkt 1), svårare blad (punkt 2), lästal (punkt 3), Test 1 per moment (punkt 4) och banker (punkt 5, i metodträningen).

**Breddas:** flera siffror skilda från noll (300 · 2400, 50 · 160), tre faktorer i smart ordning, "du vet att", räkna decimalerna, decimaltal med två siffror gånger tusental (0,12 · 5000).

**Fördjupas (Blad 4):** hitta felet som flerval, jämföra, ordna produkter, vilket tal saknas, den andra faktorn, lästal i flera steg.

| Moment | Föreläsning | Blad |
|---|---|---|
| Stora tal | Multiplikation med stora tal | 4 × A/B |
| Små tal | Multiplikation med små tal | 4 × A/B (Blad 2 = Decimaltal större än 1) |
| Stora och små tal | Multiplikation med stora och små tal | 4 × A/B |

---

# Moment 1 Stora tal

## Blad 1A

**1** Beräkna [k1 Stora g1 · GG 1113, LL 2052, HH 166] ‹mult-rakna:stora›

a) 800 · 6 = ____

b) 23 · 2000 = ____

c) 700 · 800 = ____

d) 220 · 5000 = ____

**2** Räkna utan nollorna och lägg till dem sedan. Skriv mellanledet. [LL 2052, HH 166, GG 1114] ‹mult-rakna:stora›

a) 300 · 2400 = ____ = ____

b) 50 · 160 = ____ = ____

c) 120 · 3000 = ____ = ____

d) 40 · 1500 = ____ = ____

**3** Beräkna – vilket tal saknas? [k1 Stora g3 · NN 122, PP 1505] ‹mult-rakna:stora›

a) 200 · __ = 60 000

b) __ · 5000 = 150 000

c) 4 000 000 = 800 · __

**4** [GG 1117, JJ 86, MM 12 (blandat)] ‹mult-rakna:stora›

a) Vilken produkt är lika med 48 000?

A) 60 · 800   B) 6 · 800   C) 600 · 800   D) 16 · 300

b) 25 · 400 = ____

c) 45 · 200  ___  90 · 100

## Blad 1B

**1** Beräkna [k1 Stora g1 · GG 1113, LL 2052, HH 166] ‹mult-rakna:stora›

a) 900 · 7 = ____

b) 34 · 4000 = ____

c) 600 · 300 = ____

d) 340 · 3000 = ____

**2** Räkna utan nollorna och lägg till dem sedan. Skriv mellanledet. [LL 2052, HH 166, GG 1114] ‹mult-rakna:stora›

a) 200 · 3500 = ____ = ____

b) 60 · 140 = ____ = ____

c) 150 · 4000 = ____ = ____

d) 70 · 1300 = ____ = ____

**3** Beräkna – vilket tal saknas? [k1 Stora g3 · NN 122, PP 1505] ‹mult-rakna:stora›

a) 300 · __ = 120 000

b) __ · 6000 = 240 000

c) 3 000 000 = 600 · __

**4** [GG 1117, JJ 86, MM 12 (blandat)] ‹mult-rakna:stora›

a) Vilken produkt är lika med 35 000?

A) 7 · 500   B) 70 · 500   C) 14 · 250   D) 70 · 5000

b) 75 · 120 = ____

c) 55 · 20  ___  11 · 1000

### Facit Blad 1

**Blad 1A**

**1** a) 4800   b) 46 000   c) 560 000   d) 1 100 000

**2** a) 3 · 24 · 10 000 = 720 000   b) 5 · 16 · 100 = 8000   c) 12 · 3 · 10 000 = 360 000   d) 4 · 15 · 1000 = 60 000

**3** a) 300   b) 30   c) 5000

**4** a) A   b) 10 000   c) =

**Blad 1B**

**1** a) 6300   b) 136 000   c) 180 000   d) 1 020 000

**2** a) 2 · 35 · 10 000 = 700 000   b) 6 · 14 · 100 = 8400   c) 15 · 4 · 10 000 = 600 000   d) 7 · 13 · 1000 = 91 000

**3** a) 400   b) 40   c) 5000

**4** a) B   b) 9000   c) <

## Blad 2A

**1** Byt ordning på faktorerna så att det blir lätt att räkna [GG 1082, NN 119] ‹mult-rakna:stora›

a) 25 · 37 · 4 = ____

b) 5 · 86 · 20 = ____

c) 50 · 13 · 200 = ____

**2** Du vet att 24 · 35 = 840. Beräkna. [KK 51, GG 1070, NN 120] ‹mult-rakna:stora›

a) 240 · 35 = ____

b) 24 · 3500 = ____

c) 240 · 350 = ____

**3** [HH 185, NN 122 (blandat)] ‹mult-rakna:stora›

a) 500 · 400 = 20 000   Sant / Falskt

b) __ · 30 = 4 500

## Blad 2B

**1** Byt ordning på faktorerna så att det blir lätt att räkna [GG 1082, NN 119] ‹mult-rakna:stora›

a) 250 · 29 · 4 = ____

b) 2 · 47 · 500 = ____

c) 8 · 19 · 125 = ____

**2** Du vet att 18 · 45 = 810. Beräkna. [KK 51, GG 1070, NN 120] ‹mult-rakna:stora›

a) 180 · 45 = ____

b) 18 · 4500 = ____

c) 1800 · 450 = ____

**3** [HH 185, NN 122 (blandat)] ‹mult-rakna:stora›

a) 250 · 40 = 10 000   Sant / Falskt

b) __ · 40 = 5 600

### Facit Blad 2

**Blad 2A**

**1** a) 3700   b) 8600   c) 130 000

**2** a) 8400   b) 84 000   c) 84 000

**3** a) Falskt   b) 150

**Blad 2B**

**1** a) 29 000   b) 47 000   c) 19 000

**2** a) 8100   b) 81 000   c) 810 000

**3** a) Sant   b) 140

## Blad 3A

**1** [k1 Problem 1 · MM 69, MM 77] ‹mult-rakna:stora›

Hur många sekunder är 200 minuter? Svara i sekunder (s).

**2** [k1 Problem 4 · HH 190] ‹mult-rakna:stora›

Per gillar att springa. Han springer med en steglängd på 129 cm. Han springer ett löppass med 8000 steg. Hur långt springer han? Svara i meter (m).

**3** [JJ 85, LL 2058, MM 70] ‹mult-rakna:stora›

Ett kafé säljer 240 koppar kaffe per dag. Hur många koppar säljer det på 300 dagar?

**4** [GG 1078, KK 60] ‹mult-rakna:stora›

En skola köper 150 paket papper. Varje paket har 500 ark. Hur många ark är det?

## Blad 3B

**1** [k1 Problem 1 · MM 69, MM 77] ‹mult-rakna:stora›

Hur många sekunder är 300 minuter? Svara i sekunder (s).

**2** [k1 Problem 4 · HH 190] ‹mult-rakna:stora›

Lisa går med en steglängd på 75 cm. Hon går 6000 steg. Hur långt går hon? Svara i meter (m).

**3** [JJ 85, LL 2058, MM 70] ‹mult-rakna:stora›

Ett bageri bakar 450 bullar per dag. Hur många bullar bakar det på 200 dagar?

**4** [GG 1078, KK 60] ‹mult-rakna:stora›

En butik får 120 lådor. I varje låda finns 400 pennor. Hur många pennor är det?

### Facit Blad 3

**Blad 3A**

**1** 12 000 s

**2** 10 320 m

**3** 72 000 koppar

**4** 75 000 ark

**Blad 3B**

**1** 18 000 s

**2** 4500 m

**3** 90 000 bullar

**4** 48 000 pennor

## Blad 4A

**1** [GG CM, HH 185] ‹mult-rakna:stora›

Ella räknar 250 · 400 = 10 000. Vilket är rätt?

A) Ella har rätt   B) 250 · 400 = 1 000 000   C) 250 · 400 = 100 000   D) 250 · 400 = 1000

**2** Skriv <, > eller = [HH 186, MM 12, JJ 136] ‹mult-rakna:stora›

a) 400 · 150  ___  60 · 1000

b) 25 · 800  ___  250 · 70

c) 120 · 500  ___  1 200 · 60

**3** Ordna produkterna efter storlek. Börja med den minsta. [JJ RM2.5, KK A7] ‹mult-rakna:stora›

300 · 300   3 · 40 000   30 · 2000   3000 · 50

**4** [GG 1085, GG 1086, JJ 101] ‹mult-rakna:stora›

Ett tåg har 12 vagnar med 80 platser i varje. Tåget gör 30 turer per dag, och alla platser är fulla. Hur många resenärer reser med tåget per dag?

**5** [HH 195, RR 11:11] ‹mult-rakna:stora›

Produkten av två tal är 360 000. Det ena talet är 900. Vilket är det andra talet? ____

## Blad 4B

**1** [GG CM, HH 185] ‹mult-rakna:stora›

Leo räknar 60 · 3500 = 21 000. Vilket är rätt?

A) 60 · 3500 = 2100   B) Leo har rätt   C) 60 · 3500 = 2 100 000   D) 60 · 3500 = 210 000

**2** Skriv <, > eller = [HH 186, MM 12, JJ 136] ‹mult-rakna:stora›

a) 700 · 140  ___  98 · 1000

b) 35 · 600  ___  350 · 80

c) 180 · 40  ___  1 800 · 3

**3** Ordna produkterna efter storlek. Börja med den minsta. [JJ RM2.5, KK A7] ‹mult-rakna:stora›

400 · 400   4 · 60 000   40 · 5000   4000 · 25

**4** [GG 1085, GG 1086, JJ 101] ‹mult-rakna:stora›

En buss har 60 platser. Den kör 15 turer per dag i 20 dagar, och alla platser är fulla. Hur många resenärer reser med bussen?

**5** [HH 195, RR 11:11] ‹mult-rakna:stora›

Produkten av två tal är 480 000. Det ena talet är 600. Vilket är det andra talet? ____

### Facit Blad 4

**Blad 4A**

**1** C

**2** a) =   b) >   c) <

**3** 30 · 2000   300 · 300   3 · 40 000   3000 · 50

**4** 28 800 resenärer

**5** 400

**Blad 4B**

**1** D

**2** a) =   b) <   c) >

**3** 4000 · 25   400 · 400   40 · 5000   4 · 60 000

**4** 18 000 resenärer

**5** 800

---

# Moment 2 Små tal

## Blad 1A

**1** Beräkna [k1 Små g1 · PP 1503, NN 108, LL 2053] ‹mult-rakna:sma›

a) 0,5 · 12 = ____

b) 0,1 · 24 = ____

c) 0,5 · 36 = ____

d) 0,1 · 72 = ____

e) 0,5 · 17 = ____

**2** Räkna utan decimaltecken. Räkna sedan decimalerna i faktorerna. [LL 2053, JJ 100, MM 48] ‹mult-rakna:sma›

a) 0,04 · 6:  4 · 6 = 24. Svaret har __ decimaler. 0,04 · 6 = __

b) 0,3 · 0,2:  3 · 2 = 6. Svaret har __ decimaler. 0,3 · 0,2 = __

c) 0,05 · 0,7:  5 · 7 = 35. Svaret har __ decimaler. 0,05 · 0,7 = __

**3** Beräkna [k1 Små g2 · NN 106, NN 107, HH 167, GG 1151] ‹mult-rakna:sma›

a) 0,2 · 0,7 = ____

b) 0,3 · 0,4 = ____

c) 0,4 · 0,02 = ____

d) 6 · 0,007 = ____

**4** Beräkna [k1 Små g3 · NN 119, GG 1082] ‹mult-rakna:sma›

a) 0,3 · 2 · 0,6 = ____

b) 7 · 0,4 · 0,2 = ____

c) 0,3 · 0,5 · 0,4 = ____

**5** [JJ 100, KK 66, NN 106 (blandat)] ‹mult-rakna:sma›

a) Hur många decimaler har produkten 0,6 · 0,07?

A) 1   B) 2   C) 3   D) 4

b) 0,02 · 0,9 = ____

## Blad 1B

**1** Beräkna [k1 Små g1 · PP 1503, NN 108, LL 2053] ‹mult-rakna:sma›

a) 0,5 · 14 = ____

b) 0,1 · 53 = ____

c) 0,5 · 28 = ____

d) 0,1 · 46 = ____

e) 0,5 · 19 = ____

**2** Räkna utan decimaltecken. Räkna sedan decimalerna i faktorerna. [LL 2053, JJ 100, MM 48] ‹mult-rakna:sma›

a) 0,07 · 3:  7 · 3 = 21. Svaret har __ decimaler. 0,07 · 3 = __

b) 0,9 · 0,4:  9 · 4 = 36. Svaret har __ decimaler. 0,9 · 0,4 = __

c) 0,08 · 0,6:  8 · 6 = 48. Svaret har __ decimaler. 0,08 · 0,6 = __

**3** Beräkna [k1 Små g2 · NN 106, NN 107, HH 167, GG 1151] ‹mult-rakna:sma›

a) 0,6 · 0,8 = ____

b) 0,9 · 0,5 = ____

c) 0,8 · 0,03 = ____

d) 9 · 0,005 = ____

**4** Beräkna [k1 Små g3 · NN 119, GG 1082] ‹mult-rakna:sma›

a) 0,9 · 2 · 0,8 = ____

b) 5 · 0,7 · 0,8 = ____

c) 0,7 · 0,9 · 0,8 = ____

**5** [JJ 100, KK 66, NN 106 (blandat)] ‹mult-rakna:sma›

a) Hur många decimaler har produkten 0,3 · 0,003?

A) 4   B) 3   C) 2   D) 1

b) 0,03 · 0,3 = ____

### Facit Blad 1

**Blad 1A**

**1** a) 6   b) 2,4   c) 18   d) 7,2   e) 8,5

**2** a) 2   0,24   b) 2   0,06   c) 3   0,035

**3** a) 0,14   b) 0,12   c) 0,008   d) 0,042

**4** a) 0,36   b) 0,56   c) 0,06

**5** a) C   b) 0,018

**Blad 1B**

**1** a) 7   b) 5,3   c) 14   d) 4,6   e) 9,5

**2** a) 2   0,21   b) 2   0,36   c) 3   0,048

**3** a) 0,48   b) 0,45   c) 0,024   d) 0,045

**4** a) 1,44   b) 2,8   c) 0,504

**5** a) A   b) 0,009

## Blad 2A och 2B

Bladet **Decimaltal större än 1** ordagrant, variant A och B, ur `doc/innehall/k1-d6-blad-decimaltal-storre-an-1.md` (5 uppgifter och 34 rader per variant, facit där). Det loggar redan på ‹mult-rakna:sma›. Den gamla adressen `?blad=decimal-a` och `decimal-b` leder hit, som Codes förslag säger, och åttans länk följer med.

## Blad 3A

**1** [PP 1508, JJ 125] ‹mult-rakna:sma›

Köttfärs kostar 90 kr per kg. Vad kostar 0,5 kg?

**2** [NN 110, PP 1507] ‹mult-rakna:sma›

En bil drar 0,7 liter bensin per mil. Hur mycket drar den på 8 mil?

**3** [JJ 125, LL 2060] ‹mult-rakna:sma›

Lösgodis kostar 80 kr per kg. Mia tar 0,25 kg. Vad kostar det?

**4** [PP 1516, PP 1517] ‹mult-rakna:sma›

Ett tuggummi väger 0,003 kg. Hur mycket väger 40 tuggummin?

## Blad 3B

**1** [PP 1508, JJ 125] ‹mult-rakna:sma›

Ost kostar 120 kr per kg. Vad kostar 0,3 kg?

**2** [NN 110, PP 1507] ‹mult-rakna:sma›

En moped drar 0,3 liter bensin per mil. Hur mycket drar den på 9 mil?

**3** [JJ 125, LL 2060] ‹mult-rakna:sma›

Nötter kostar 140 kr per kg. Ali tar 0,15 kg. Vad kostar det?

**4** [PP 1516, PP 1517] ‹mult-rakna:sma›

Ett frimärke väger 0,006 kg. Hur mycket väger 30 frimärken?

### Facit Blad 3

**Blad 3A**

**1** 45 kr

**2** 5,6 liter

**3** 20 kr

**4** 0,12 kg

**Blad 3B**

**1** 36 kr

**2** 2,7 liter

**3** 21 kr

**4** 0,18 kg

## Blad 4A

**1** [GG CM] ‹mult-rakna:sma›

Moa räknar 0,7 · 0,7 = 4,9. Vilket är rätt?

A) Moa har rätt   B) 0,7 · 0,7 = 0,49   C) 0,7 · 0,7 = 0,049   D) 0,7 · 0,7 = 1,4

**2** Skriv <, > eller = [MM 12, HH 186, JJ 136] ‹mult-rakna:sma›

a) 0,5 · 9  ___  9

b) 0,4 · 0,2  ___  0,08

c) 20 · 0,6  ___  100 · 0,11

**3** Ordna produkterna efter storlek. Börja med den minsta. [JJ RM2.5, KK A7, PP 1525] ‹mult-rakna:sma›

0,4 · 0,3   0,4 · 3   0,04 · 0,3   40 · 0,3

**4** Vilket tal saknas? [NN 122, JJ 123] ‹mult-rakna:sma›

a) 0,06 · __ = 0,3

b) __ · 0,4 = 0,08

**5** Du vet att 36 · 7 = 252. Beräkna. [KK 108, GG 1070, NN 120] ‹mult-rakna:sma›

a) 3,6 · 0,7 = ____

b) 0,36 · 7 = ____

c) 0,036 · 0,7 = ____

**6** [GG 1088, JJ 101] ‹mult-rakna:sma›

Ett glas rymmer 0,2 liter. Leo dricker 3 glas mjölk om dagen. Hur mycket mjölk dricker han på en vecka?

## Blad 4B

**1** [GG CM] ‹mult-rakna:sma›

Noah räknar 0,04 · 0,2 = 0,08. Vilket är rätt?

A) 0,04 · 0,2 = 0,8   B) Noah har rätt   C) 0,04 · 0,2 = 0,008   D) 0,04 · 0,2 = 0,0008

**2** Skriv <, > eller = [MM 12, HH 186, JJ 136] ‹mult-rakna:sma›

a) 0,9 · 7  ___  7

b) 0,7 · 0,9  ___  0,63

c) 60 · 0,07  ___  100 · 0,04

**3** Ordna produkterna efter storlek. Börja med den minsta. [JJ RM2.5, KK A7, PP 1525] ‹mult-rakna:sma›

0,7 · 0,2   7 · 0,2   0,07 · 0,2   70 · 0,2

**4** Vilket tal saknas? [NN 122, JJ 123] ‹mult-rakna:sma›

a) 0,07 · __ = 0,35

b) __ · 0,7 = 0,21

**5** Du vet att 43 · 6 = 258. Beräkna. [KK 108, GG 1070, NN 120] ‹mult-rakna:sma›

a) 4,3 · 0,6 = ____

b) 0,43 · 6 = ____

c) 0,043 · 0,6 = ____

**6** [GG 1088, JJ 101] ‹mult-rakna:sma›

En kopp rymmer 0,15 liter. Sara dricker 2 koppar te om dagen. Hur mycket te dricker hon på en vecka?

### Facit Blad 4

**Blad 4A**

**1** B

**2** a) <   b) =   c) >

**3** 0,04 · 0,3   0,4 · 0,3   0,4 · 3   40 · 0,3

**4** a) 5   b) 0,2

**5** a) 2,52   b) 2,52   c) 0,0252

**6** 4,2 liter

**Blad 4B**

**1** C

**2** a) <   b) =   c) >

**3** 0,07 · 0,2   0,7 · 0,2   7 · 0,2   70 · 0,2

**4** a) 5   b) 0,3

**5** a) 2,58   b) 2,58   c) 0,0258

**6** 2,1 liter

---

# Moment 3 Stora och små tal

## Blad 1A

**1** Beräkna med mellanled [k1 Stora och små g1 · PP 1503, PP 1511, NN 112] ‹mult-rakna:storasma›

a) 60 · 0,3 = ____ = ____

b) 300 · 0,02 = ____ = ____

c) 500 · 0,07 = ____ = ____

d) 7000 · 0,3 = ____ = ____

**2** Beräkna med mellanled [k1 Stora och små g2 · NN 113, NN 116, HH 180] ‹mult-rakna:storasma›

a) 11 000 · 0,07 = ____ = ____

b) 9 000 000 · 0,006 = ____ = ____

c) 17 000 · 0,02 = ____ = ____

**3** Beräkna [k1 Stora g2 · GG 1113] ‹mult-rakna:storasma›

a) 6000 · 900 = ____

b) 4,5 · 20 000 = ____

c) 3000 · 7,2 = ____

**4** [HH 185, PP 1505 (blandat)] ‹mult-rakna:storasma›

a) Vilket mellanled passar till 2000 · 0,04?

A) 2 · 4 · 1000   B) 2 · 1000 · 4 · 0,01   C) 2 · 4 · 0,01   D) 2 · 4 · 100

b) 250 · 0,4 = ____

c) 200 · __ = 6

## Blad 1B

**1** Beräkna med mellanled [k1 Stora och små g1 · PP 1503, PP 1511, NN 112] ‹mult-rakna:storasma›

a) 40 · 0,7 = ____ = ____

b) 600 · 0,03 = ____ = ____

c) 800 · 0,09 = ____ = ____

d) 5000 · 0,4 = ____ = ____

**2** Beräkna med mellanled [k1 Stora och små g2 · NN 113, NN 116, HH 180] ‹mult-rakna:storasma›

a) 13 000 · 0,04 = ____ = ____

b) 8 000 000 · 0,007 = ____ = ____

c) 19 000 · 0,03 = ____ = ____

**3** Beräkna [k1 Stora g2 · GG 1113] ‹mult-rakna:storasma›

a) 7000 · 800 = ____

b) 3,5 · 40 000 = ____

c) 2000 · 8,4 = ____

**4** [HH 185, PP 1505 (blandat)] ‹mult-rakna:storasma›

a) Vilket mellanled passar till 3000 · 0,05?

A) 3 · 5 · 1000   B) 3 · 5 · 0,01   C) 3 · 1000 · 5 · 0,01   D) 3 · 5 · 100

b) 450 · 0,2 = ____

c) 400 · __ = 12

### Facit Blad 1

**Blad 1A**

**1** a) 6 · 10 · 3 · 0,1 = 18   b) 3 · 100 · 2 · 0,01 = 6   c) 5 · 100 · 7 · 0,01 = 35   d) 7 · 1000 · 3 · 0,1 = 2100

**2** a) 11 · 1000 · 7 · 0,01 = 770   b) 9 · 1 000 000 · 6 · 0,001 = 54 000   c) 17 · 1000 · 2 · 0,01 = 340

**3** a) 5 400 000   b) 90 000   c) 21 600

**4** a) B   b) 100   c) 0,03

**Blad 1B**

**1** a) 4 · 10 · 7 · 0,1 = 28   b) 6 · 100 · 3 · 0,01 = 18   c) 8 · 100 · 9 · 0,01 = 72   d) 5 · 1000 · 4 · 0,1 = 2000

**2** a) 13 · 1000 · 4 · 0,01 = 520   b) 8 · 1 000 000 · 7 · 0,001 = 56 000   c) 19 · 1000 · 3 · 0,01 = 570

**3** a) 5 600 000   b) 140 000   c) 16 800

**4** a) C   b) 90   c) 0,03

## Blad 2A

**1** Decimaltal gånger tiotal, hundratal och tusental. Skriv mellanledet. [NN 109, NN 114, GG 1113] ‹mult-rakna:storasma›

a) 40 · 0,35 = ____ = ____

b) 1,5 · 4000 = ____ = ____

c) 200 · 0,45 = ____ = ____

d) 0,12 · 5000 = ____ = ____

**2** Byt ordning på faktorerna så att det blir lätt att räkna [NN 119, GG 1082] ‹mult-rakna:storasma›

a) 0,25 · 37 · 400 = ____

b) 0,5 · 64 · 20 = ____

**3** [HH 185, NN 122 (blandat)] ‹mult-rakna:storasma›

a) 4000 · 0,03 = 1200   Sant / Falskt

b) __ · 0,05 = 30

## Blad 2B

**1** Decimaltal gånger tiotal, hundratal och tusental. Skriv mellanledet. [NN 109, NN 114, GG 1113] ‹mult-rakna:storasma›

a) 60 · 0,15 = ____ = ____

b) 2,5 · 8000 = ____ = ____

c) 300 · 0,24 = ____ = ____

d) 0,16 · 3000 = ____ = ____

**2** Byt ordning på faktorerna så att det blir lätt att räkna [NN 119, GG 1082] ‹mult-rakna:storasma›

a) 0,2 · 83 · 500 = ____

b) 0,4 · 58 · 25 = ____

**3** [HH 185, NN 122 (blandat)] ‹mult-rakna:storasma›

a) 5000 · 0,02 = 100   Sant / Falskt

b) __ · 0,04 = 20

### Facit Blad 2

**Blad 2A**

**1** a) 4 · 10 · 35 · 0,01 = 14   b) 15 · 0,1 · 4 · 1000 = 6000   c) 2 · 100 · 45 · 0,01 = 90   d) 12 · 0,01 · 5 · 1000 = 600

**2** a) 3700   b) 640

**3** a) Falskt   b) 600

**Blad 2B**

**1** a) 6 · 10 · 15 · 0,01 = 9   b) 25 · 0,1 · 8 · 1000 = 20 000   c) 3 · 100 · 24 · 0,01 = 72   d) 16 · 0,01 · 3 · 1000 = 480

**2** a) 8300   b) 580

**3** a) Sant   b) 500

## Blad 3A

**1** [k1 Problem 3 · NN 173, GG 1120] ‹mult-rakna:storasma›

Ett rockband har gjort en hit. Deras låt har spelats 800 miljoner gånger. Bandet tjänar 0,06 kr per gång som låten spelats. Hur mycket pengar tjänar bandet på låten? Svara i kronor (kr).

**2** [k1 Problem 2 · NN 140, GG 1085] ‹mult-rakna:storasma›

Ett kilo potatis kostar 15,95 kr. På en skola gör man av med 30 kg potatis under en vecka. Hur mycket betalar man för potatisen under 10 veckor? Svara i kronor (kr).

**3** [NN 115, NN 118] ‹mult-rakna:storasma›

Att trycka ett frimärke kostar 0,85 kr. Posten trycker 20 000 frimärken. Vad kostar det?

**4** [HH 197, NN 175] ‹mult-rakna:storasma›

En sedel väger 0,9 g. Hur mycket väger 5 000 sedlar? Svara i gram (g).

**5** [GG 1078, GG 1150] ‹mult-rakna:storasma›

En lampa drar 0,06 kWh i timmen. Den lyser 3 000 timmar per år. Hur mycket el drar den på ett år?

## Blad 3B

**1** [k1 Problem 3 · NN 173, GG 1120] ‹mult-rakna:storasma›

En artist har en låt som har spelats 300 miljoner gånger. Artisten tjänar 0,04 kr per gång som låten spelats. Hur mycket pengar tjänar artisten på låten? Svara i kronor (kr).

**2** [k1 Problem 2 · NN 140, GG 1085] ‹mult-rakna:storasma›

Ett kilo morötter kostar 12,45 kr. På en skola gör man av med 20 kg morötter under en vecka. Hur mycket betalar man för morötterna under 10 veckor? Svara i kronor (kr).

**3** [NN 115, NN 118] ‹mult-rakna:storasma›

En skruv kostar 0,35 kr. En fabrik köper 40 000 skruvar. Vad kostar de?

**4** [HH 197, NN 175] ‹mult-rakna:storasma›

Ett papper väger 4,5 g. Hur mycket väger 2 000 papper? Svara i gram (g).

**5** [GG 1078, GG 1150] ‹mult-rakna:storasma›

En laddare drar 0,08 kWh i timmen. Den står på 7 000 timmar per år. Hur mycket el drar den på ett år?

### Facit Blad 3

**Blad 3A**

**1** 48 000 000 kr

**2** 4785 kr

**3** 17 000 kr

**4** 4500 g

**5** 180 kWh

**Blad 3B**

**1** 12 000 000 kr

**2** 2490 kr

**3** 14 000 kr

**4** 9000 g

**5** 560 kWh

## Blad 4A

**1** [HH 185] ‹mult-rakna:storasma›

Stina skriver 0,04 · 7000 = 4 · 7000 = 28 000. Vilket är rätt?

A) Stina har rätt   B) 0,04 · 7000 = 280   C) 0,04 · 7000 = 2800   D) 0,04 · 7000 = 28

**2** Skriv <, > eller = [HH 186] ‹mult-rakna:storasma›

a) 30 · 0,4  ___  200 · 0,05

b) 0,02 · 3000  ___  600 · 0,1

c) 0,5 · 400  ___  4000 · 0,06

**3** Ordna produkterna efter storlek. Börja med den minsta. [KK A7, PP 1525] ‹mult-rakna:storasma›

0,3 · 2000   30 · 0,02   3000 · 0,002   300 · 0,2

**4** [HH 195, KK TM30] ‹mult-rakna:storasma›

Produkten av två tal är 36. Det ena talet är 0,04. Vilket är det andra talet? ____

**5** [GG 1089, GG 1090, HH 199] ‹mult-rakna:storasma›

Att tillverka en tvål kostar 0,75 kr. En fabrik gör 4 000 tvålar om dagen i 20 dagar. Vad kostar tillverkningen?

## Blad 4B

**1** [HH 185] ‹mult-rakna:storasma›

Omar skriver 0,05 · 8000 = 5 · 8000 = 40 000. Vilket är rätt?

A) 0,05 · 8000 = 4000   B) Omar har rätt   C) 0,05 · 8000 = 40   D) 0,05 · 8000 = 400

**2** Skriv <, > eller = [HH 186] ‹mult-rakna:storasma›

a) 70 · 0,3  ___  300 · 0,08

b) 0,04 · 2000  ___  800 · 0,1

c) 0,9 · 700  ___  7000 · 0,07

**3** Ordna produkterna efter storlek. Börja med den minsta. [KK A7, PP 1525] ‹mult-rakna:storasma›

0,4 · 5000   40 · 0,05   4000 · 0,005   400 · 0,5

**4** [HH 195, KK TM30] ‹mult-rakna:storasma›

Produkten av två tal är 42. Det ena talet är 0,06. Vilket är det andra talet? ____

**5** [GG 1089, GG 1090, HH 199] ‹mult-rakna:storasma›

Att tillverka en penna kostar 0,45 kr. En fabrik gör 2 000 pennor om dagen i 30 dagar. Vad kostar tillverkningen?

### Facit Blad 4

**Blad 4A**

**1** B

**2** a) >   b) =   c) <

**3** 30 · 0,02   3000 · 0,002   300 · 0,2   0,3 · 2000

**4** 900

**5** 60 000 kr

**Blad 4B**

**1** D

**2** a) <   b) =   c) >

**3** 40 · 0,05   4000 · 0,005   400 · 0,5   0,4 · 5000

**4** 700

**5** 27 000 kr

---

## Kontroll med skript

- Facit: alla 196 deluppgifter på bladen, bankernas 24 och testens rader är räknade med exakt decimalräkning. Rutorna är räknade en gång till, oberoende av bladdatan. Mellanleden och kombinationsraden har samma värde som uttrycket. Luckorna är kontrollerade genom insättning, och flervalens och sant/falsk-radernas påståenden är räknade. Fel: inga.
- Inga nollor efter decimaltecknet i facit.
- Flerval: varje fråga har exakt ett rätt alternativ. Rätt bokstav i A: {'A': 1, 'B': 3, 'C': 2}, i B: {'A': 1, 'B': 1, 'C': 2, 'D': 2}.
- A mot B: samma antal deluppgifter och samma typer i varje uppgift. Inga tal är gemensamma mellan A och B i samma uppgift utöver 0–12, tiopotenserna och 0,5 (metoden i Små tal B1:1). Rest: inga.
- Uttrycken: ingen produkt på d6:s blad, i bankerna eller i testen finns två gånger, och ingen finns på d5:s blad, i d5:s banker och test eller i bladet Decimaltal större än 1 (inga). Faktorerna jämförs i valfri ordning (159 uttryck i de andra filerna). Alternativen i flerval och ordna räknas inte som uttryck.
- Löven: alla tre d6-löv har uppgifter på bladen och en bank, och alla finns i K1_TAXONOMI.

## 4 Avvikelser och förslag (byggs inte innan du godkänt)

1. **Tre moment**, ett per löv (skälen i avsnitt 3). Alternativet är två.
2. **Nytt mellanled i Stora och små tal.** Det gamla mellanledet ("60 · 0,3 = 6 · 3", "7000 · 0,3 = 7 · 3") har inte alltid samma värde som uttrycket och kan därför inte rättas på värde. Förslag, efter ditt exempel: "7000 · 0,3 = 7 · 1000 · 3 · 0,1 = 2100". Uttrycken står ordagrant. Rutan rättas på värde, så "21 · 100" godtas också.
3. **Stora tals grupp 2** (6000 · 900, 4,5 · 20 000, 3000 · 7,2) flyttas till Stora och små tal Blad 1A, eftersom två av tre rader har decimaltal. 6000 · 900 följer med gruppen.
4. **Rader av d5:s typ** i de gamla grundbladen: 800 · 6, 700 · 800, 6000 · 900, de tre luckorna i Stora tal grupp 3, 0,1 · 24 och 0,1 · 72. De har bara en siffra skild från noll eller gånger 0,1. De står ordagrant i variant A som en brygga från d5. Förslag: behåll. Alternativet är nya tal i A.
5. **Problemuppgifterna fördelas:** sekunderna och Pers steg till Stora tal Blad 3A, rockbandet och potatisen till Stora och små tal Blad 3A. Codes förslag lade potatisen i Små tal, men den är decimaltal gånger tiotal.
6. **Bladet Decimaltal större än 1** blir Små tal Blad 2, ordagrant. Det har rubrikerna "Räkna inte. Avgör om påståendet är sant eller falskt." och "Hitta felet. Vad har eleven gjort? …" utanför den sorterade starten, vilket KONVENTIONER inte tillåter för nya blad. Förslag: behåll dem, eftersom bladet är godkänt och åttan länkar till det.
7. **Rubriken "Du vet att …"** står också på Blad 4 (Små tal B4:5). Den bär det givna faktumet, inte typens namn.
8. **Kopian av d5** (Multiplikation med 10, 100 och 1000), generatorerna och introt med "Knepet" tas bort ur `blad-k1-d6.js` när d6 flyttas. Provbyggartestet ersätts av de tre Test 1.
