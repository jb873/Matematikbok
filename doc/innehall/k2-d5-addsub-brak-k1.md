<!--
KÄLLA: innehållschatten 2026-12-23 (k2-d5-addsub-brak-k1-v2.md). Facit kontrollräknat av ramverkschatten 2026-12-23: 309 led med exakta bråk (blandad form, decimalform, tre termer) och luckraderna ☐ − bråk. Fel: inga.
ÄNDRINGAR: inga i innehållet. Not till bygget: luckan i ☐ − 3/4 = 1 1/4 har svaret 2, ett heltal; rutan som rättar som svarsrutan (enklaste form, blandad form över 1) ska godta heltalet 2.
PLACERING: doc/innehall/k2-d5-addsub-brak-k1.md
-->
# Kapitel 2 åk 7 – d5 Addition och subtraktion med bråk, nytt format (k1-format, version 2)

Delkapitlet får k1:s momentsida. Tre moment, ett per löv (beslut A utan Låna, Joachim 2026-12-23).

- **Låna i blandad form** (brak-lana:rakna) ingår inte. Lövet är mål i åk 8 och har sin plats i åttans bok. Lövet och lanaEngine står kvar orörda. Uppgifterna med lån följer inte med (se Inte med).
- **Från d2:** Räkna med former (formkedjan RK) står som spiraluppgift i Blad 3 i Addition och Subtraktion. Rest av en tid (II G46, QQ 45) står som lästal i Heltal minus bråk. RK:s heltal minus bråk står i Heltal minus bråk Blad 3 och loggar på brak-sub:heltal.
- **Fliken Problem** är tom i dag och följer inte med. Lästalen står i Blad 2.

## Beteckningar

- [förlaga] = bokuppgift som uppgiften följer. GG Modul 7, II Matte Direkt 7, OO Matte Direkt 7 (ny), PP Vektor 7, QQ Matte Direkt 7 Bonniers, RR Favorit 7.
- [dagens blad …] = uppgiften står ordagrant i dagens blad-k2-d5.js, med flik. [d2 Räkna med former] = ordagrant ur d2:s formkedja.
- ____ = svarsruta. ☐ = luckan i en täljare. Rutans typ står inom parentes; alla är dagens rader i bråk-släkten.
- Bråk skrivs t/n. Blandad form skrivs h t/n.

## Regler

- Svar i enklaste form; över 1 i blandad form. brakSvar-raden rättar exakt (heltal, täljare och nämnare var för sig), så ett likvärdigt bråk eller ett oäkta bråk godtas inte där enklaste eller blandad form krävs.
- Mellanledet vid olika nämnare som i dag: varje bråk förlängs med faktorn i täljare och nämnare, ett bråk som redan har den gemensamma nämnaren står kvar (Joachim 2026-10-25). Gemensam nämnare högst 42 (Joachim 2026-10-26).
- Blad 1: varje bråk i enklaste form med nämnare 3–10 där nämnarna skiljer sig.
- Blandad form bara utan lån: bråkdelen i det första talet är minst lika stor som i det andra.
- Heltalssvar i den vanliga talrutan.
- Summor och differenser i lästalen har ett sammanhang där svaret kan inträffa (en sträcka, en vikt eller en mängd kan bli mer än 1).
- Metoden står i uppgiftstexten på Blad 1. Grund först, högst en svårare nivå, högst ca 10 uppgifter per blad.
- Facit är kontrollräknat med exakta bråk (Python Fraction).

## 1 Analys av böckerna

| Uppgiftstyp | Förlagor | Antal | Format |
|---|---|---|---|
| Samma nämnare, + och −, förkorta svaret (även tre termer) | GG 4061, 4062, 4065; II G47, G48, G49, D11, B33, B34; OO G52, G53, D11a, B43, B44; PP 3306, 3316; RR B3:2–B3:14; QQ 47, 48, 49, D14 | 25 | skriv bråk |
| Samma nämnare, svara i blandad form | OO B45, B46; PP 3305, 3315 | 4 | skriv blandad form |
| Samma nämnare i ord | OO B42 | 1 | skriv bråk |
| Olika nämnare – förläng det ena bråket | II G53, G54; OO G58, G59, B49–B51; GG 4063, 4064, 4071, 4072; PP 3308, 3309, 3318, 3319 | 15 | skriv bråk |
| Olika nämnare – förläng båda (MGN = produkt eller tolftedelar) | II G55–G58, D12; OO G60, G62, G63, D11c–e, B52, B53; GG 4073, 4074; PP 3310, 3320, 3321; RR B4:3, B4:14, B4:15 | 19 | skriv bråk |
| Olika nämnare, MGN inte produkten | OO R19 | 1 | skriv bråk |
| Blandad form ± blandad form, utan lån (heltal för sig) | PP 3304, 3314; RR B4:5, B4:7, B4:8, B3:8, B3:9 | 7 | skriv bråk |
| Blandad form, växla en hel (lån) | GG 4081–4083; OO G54, R20; QQ R1, R2; RR B3:16 | 8 | skriv – åk 8 (Låna) |
| Heltal minus bråk (1 − ⅓, 3 − 4/7, 10 − 3 1/5) | QQ 49; OO R20; QQ R2 | 3 | skriv bråk |
| Saknad täljare i en summa / så att summan blir 1 | II G50; GG 4077 | 2 | lucka |
| Bråk ± decimaltal, blandad form via decimalform | QQ 51, D14c, R3, R4; OO G75, G76 | 6 | skriv tal |
| Lästal summa (vatten, fisk, pizza, recept) | GG 4067; QQ 52, B8, B9; II G11; OO UB-B, D16 | 8 | skriv bråk |
| Rest av en tid eller en helhet | II G46, D10; QQ 45, D11, B32, B33; RR B3:7; GG 4079, 4086; Exempel 4 dygnet | 10 | skriv bråk / tal |
| Bakåträkning, det hela ur resten | GG 4090; II R28; OO R13, RU-B; PP 3420–3424; QQ R11, R37 | 10 | skriv tal – d6/problemlösning |
| Pyramid, tabell, magisk triangel, kedjor med pilar | RR B4:4, B3:4, B9:5, B9:6; PP 3330, 3331 | 6 | fyll i – stryks |
| Olika nämnare via decimalform med räknare | II B36–B38; QQ B44–B46 | 6 | bokens metod – stryks |

HH, JJ, KK, LL, MM och NN saknar bråkanalys.

## 2 Täckning

| Typ | Moment | Blad 1 | Blad 2 | Blad 3 | Test 1 |
|---|---|---|---|---|---|
| Samma nämnare (+) | 1 | uppg 1, 2 | uppg 3 | – | uppg 1a |
| Förläng en nämnare (+) | 1 | uppg 3 | uppg 3, 4 | – | uppg 1b |
| Förläng båda (+), tre termer | 1 | uppg 4 | uppg 1, 2 | uppg 1, 2 | – |
| Blandad form utan lån (+) | 1 | – | uppg 2 | uppg 3 | uppg 1c |
| Saknad täljare / vilket tal ska adderas | 1 | uppg 5 | – | uppg 4 | – |
| Räkna med former (+), via decimalform | 1 | – | – | uppg 5, 6 | – |
| Lästal summa | 1 | – | uppg 1–4 | – | uppg 2 |
| 1 − bråk, heltal − bråk | 2 | uppg 1, 2 | uppg 1–3 | uppg 1 | uppg 1 |
| Saknad täljare så att summan blir 1 | 2 | uppg 3 | – | – | – |
| Räkna med former: heltal minus bråk (RK) | 2 | – | – | uppg 2 | – |
| Rest av en tid eller helhet (två delar) | 2 | – | – | uppg 3–5 | uppg 2 |
| Samma nämnare (−) | 3 | uppg 1, 2 | – | – | uppg 1a |
| Förläng en / båda (−) | 3 | uppg 3, 4 | uppg 1, 2, 4 | uppg 1, 2 | uppg 1b |
| Blandad form utan lån (−) | 3 | – | uppg 3 | uppg 3 | uppg 1c |
| Luckrad ☐ − bråk (dagens "Vilket tal ska subtraheras") | 3 | – | – | uppg 4 | – |
| Räkna med former (−), via decimalform | 3 | – | – | uppg 5, 6 | – |
| Lästal differens | 3 | – | uppg 1–4 | – | uppg 2 |

Struket: lån i blandad form (åk 8, Låna), bakåträkning (hör till problemlösning), pyramider och tabeller (ingen sådan rad), decimalväg med räknare (bokens metod).

## 3 Moment

| Moment | Löv | Blad | Metodträning |
|---|---|---|---|
| Addition med bråk | brak-add:rakna | 1, 2, 3, test | raknaEngine('addition') |
| Heltal minus bråk | brak-sub:heltal | 1, 2, 3, test | ingen tills vidare (ingen egen drill) |
| Subtraktion med bråk | brak-sub:rakna | 1, 2, 3, test | raknaEngine('subtraktion') |

# Moment 1 Addition med bråk

Löv: brak-add:rakna. Metod: Samma nämnare: addera täljarna, nämnaren står kvar. Olika nämnare: förläng till gemensam nämnare, sedan addera. Blandad form: heltalen för sig, bråken för sig.

## Blad 1A

**1.** Samma nämnare: addera täljarna, nämnaren står kvar. Beräkna. [dagens blad Förläng en nämnare: Beräkna; GG 4061, II G47, OO G52]
- a) 2/6 + 3/6 = ____
- b) 1/5 + 2/5 = ____
- c) 2/7 + 3/7 = ____

(Ruta: brakSvar-rad: enklaste form, över 1 blandad form (rättas exakt som i dag).)

**2.** Samma nämnare: addera täljarna. Svara i enklaste form. [dagens blad Förläng en nämnare: enklaste form; II G48, OO B45, PP 3305]
- a) 3/10 + 2/10 = ____
- b) 4/5 + 2/5 = ____
- c) 7/9 + 8/9 = ____

(Ruta: brakSvar-rad: enklaste form, över 1 blandad form (rättas exakt som i dag).)

**3.** Förläng en nämnare. Skriv mellanledet och svaret. [dagens blad Förläng en nämnare: förläng en nämnare; II G53, OO G58, PP 3308]
- a) 1/3 + 5/6 = ____
- b) 3/10 + 2/5 = ____
- c) 1/4 + 3/8 = ____

(Ruta: brakSvar-rad: enklaste form, över 1 blandad form (rättas exakt som i dag). Mellanledet krävs (femledad uppställning, som i dag).)

**4.** Förläng båda nämnarna. Skriv mellanledet och svaret. [dagens blad Förläng båda nämnarna nivå 1; II G56, OO G62, PP 3310]
- a) 3/4 + 1/3 = ____
- b) 3/5 + 1/3 = ____

(Ruta: brakSvar-rad: enklaste form, över 1 blandad form (rättas exakt som i dag). Mellanledet krävs (femledad uppställning, som i dag).)

**5.** Vilket tal saknas för att likheten ska stämma? [dagens blad Förläng en nämnare: vilket tal saknas; II G50, GG 4077]
- a) 3/10 + ☐/10 = 7/10
- b) 3/4 + ☐/8 = 1 1/8

(Ruta: brakSaknad-rad (talruta i täljaren).)

## Blad 1B

**1.** Samma nämnare: addera täljarna, nämnaren står kvar. Beräkna. [GG 4061, II G47, OO G52]
- a) 3/8 + 4/8 = ____
- b) 2/9 + 6/9 = ____
- c) 1/6 + 4/6 = ____

(Ruta: brakSvar-rad: enklaste form, över 1 blandad form (rättas exakt som i dag).)

**2.** Samma nämnare: addera täljarna. Svara i enklaste form. [II G48, OO B45, PP 3305]
- a) 5/12 + 3/12 = ____
- b) 5/6 + 4/6 = ____
- c) 7/10 + 9/10 = ____

(Ruta: brakSvar-rad: enklaste form, över 1 blandad form (rättas exakt som i dag).)

**3.** Förläng en nämnare. Skriv mellanledet och svaret. [II G53, OO G58, PP 3308]
- a) 2/5 + 3/10 = ____
- b) 1/6 + 2/3 = ____
- c) 3/8 + 1/4 = ____

(Ruta: brakSvar-rad: enklaste form, över 1 blandad form (rättas exakt som i dag). Mellanledet krävs (femledad uppställning, som i dag).)

**4.** Förläng båda nämnarna. Skriv mellanledet och svaret. [dagens blad Förläng båda nämnarna nivå 1; II G56, OO G62, PP 3310]
- a) 3/4 + 5/6 = ____
- b) 5/8 + 3/5 = ____

(Ruta: brakSvar-rad: enklaste form, över 1 blandad form (rättas exakt som i dag). Mellanledet krävs (femledad uppställning, som i dag).)

**5.** Vilket tal saknas för att likheten ska stämma? [dagens blad Förläng en nämnare: vilket tal saknas; II G50, GG 4077]
- a) 3/7 + ☐/14 = 13/14
- b) 2/5 + ☐/10 = 9/10

(Ruta: brakSaknad-rad (talruta i täljaren).)

### Facit Blad 1

**Blad 1A**

**1.** Samma nämnare: addera täljarna, nämnaren står kvar. Beräkna.
- a) 2/6 + 3/6 = 5/6
- b) 1/5 + 2/5 = 3/5
- c) 2/7 + 3/7 = 5/7

**2.** Samma nämnare: addera täljarna. Svara i enklaste form.
- a) 3/10 + 2/10 = 5/10 = 1/2
- b) 4/5 + 2/5 = 6/5 = 1 1/5
- c) 7/9 + 8/9 = 15/9 = 5/3 = 1 2/3

**3.** Förläng en nämnare. Skriv mellanledet och svaret.
- a) 1/3 + 5/6 = (1 · 2)/(3 · 2) + 5/6 = 2/6 + 5/6 = 7/6 = 1 1/6
- b) 3/10 + 2/5 = 3/10 + (2 · 2)/(5 · 2) = 3/10 + 4/10 = 7/10
- c) 1/4 + 3/8 = (1 · 2)/(4 · 2) + 3/8 = 2/8 + 3/8 = 5/8

**4.** Förläng båda nämnarna. Skriv mellanledet och svaret.
- a) 3/4 + 1/3 = (3 · 3)/(4 · 3) + (1 · 4)/(3 · 4) = 9/12 + 4/12 = 13/12 = 1 1/12
- b) 3/5 + 1/3 = (3 · 3)/(5 · 3) + (1 · 5)/(3 · 5) = 9/15 + 5/15 = 14/15

**5.** Vilket tal saknas för att likheten ska stämma?
- a) 3/10 + 4/10 = 7/10  (☐ = 4)
- b) 3/4 + 3/8 = 1 1/8  (☐ = 3)

**Blad 1B**

**1.** Samma nämnare: addera täljarna, nämnaren står kvar. Beräkna.
- a) 3/8 + 4/8 = 7/8
- b) 2/9 + 6/9 = 8/9
- c) 1/6 + 4/6 = 5/6

**2.** Samma nämnare: addera täljarna. Svara i enklaste form.
- a) 5/12 + 3/12 = 8/12 = 2/3
- b) 5/6 + 4/6 = 9/6 = 3/2 = 1 1/2
- c) 7/10 + 9/10 = 16/10 = 8/5 = 1 3/5

**3.** Förläng en nämnare. Skriv mellanledet och svaret.
- a) 2/5 + 3/10 = (2 · 2)/(5 · 2) + 3/10 = 4/10 + 3/10 = 7/10
- b) 1/6 + 2/3 = 1/6 + (2 · 2)/(3 · 2) = 1/6 + 4/6 = 5/6
- c) 3/8 + 1/4 = 3/8 + (1 · 2)/(4 · 2) = 3/8 + 2/8 = 5/8

**4.** Förläng båda nämnarna. Skriv mellanledet och svaret.
- a) 3/4 + 5/6 = (3 · 3)/(4 · 3) + (5 · 2)/(6 · 2) = 9/12 + 10/12 = 19/12 = 1 7/12
- b) 5/8 + 3/5 = (5 · 5)/(8 · 5) + (3 · 8)/(5 · 8) = 25/40 + 24/40 = 49/40 = 1 9/40

**5.** Vilket tal saknas för att likheten ska stämma?
- a) 3/7 + 7/14 = 13/14  (☐ = 7)
- b) 2/5 + 5/10 = 9/10  (☐ = 5)

## Blad 2A

**1.** Ali springer 3/4 km på måndagen och 4/5 km på tisdagen. Hur långt springer han sammanlagt? [GG 4067, QQ 52]

Svar: ____ km  (problem-rad: enklaste form, över 1 blandad form)

**2.** Moa fångar en gädda som väger 2 1/2 kg och en abborre som väger 3/8 kg. Hur mycket väger fiskarna tillsammans? [QQ 52, PP 3304]

Svar: ____ kg  (problem-rad: enklaste form, över 1 blandad form)

**3.** En familj äter 5/8 av en pizza till lunch och 1/4 av samma pizza till middag. Hur stor del av pizzan har de ätit? [II G11, QQ B8]

Svar: ____  (problem-rad: enklaste form, över 1 blandad form)

**4.** I ett recept står 2/3 dl socker och 1/6 dl farinsocker. Hur mycket socker är det sammanlagt? [GG 4067, OO B42]

Svar: ____ dl  (problem-rad: enklaste form, över 1 blandad form)

## Blad 2B

**1.** Sara cyklar 5/6 mil till skolan och 2/3 mil till träningen. Hur långt cyklar hon sammanlagt? [GG 4067, QQ 52]

Svar: ____ mil  (problem-rad: enklaste form, över 1 blandad form)

**2.** Leo köper 1 1/4 kg äpplen och 2/5 kg päron. Hur mycket väger frukten tillsammans? [QQ 52, PP 3304]

Svar: ____ kg  (problem-rad: enklaste form, över 1 blandad form)

**3.** En klass äter 3/8 av en tårta på förmiddagen och 1/3 av samma tårta på eftermiddagen. Hur stor del av tårtan har de ätit? [II G11, QQ B8]

Svar: ____  (problem-rad: enklaste form, över 1 blandad form)

**4.** I en sås ska det vara 5/8 dl mjölk och 1/6 dl grädde. Hur mycket vätska är det sammanlagt? [GG 4067, OO B42]

Svar: ____ dl  (problem-rad: enklaste form, över 1 blandad form)

### Facit Blad 2

**Blad 2A**

**1.** 3/4 + 4/5 = (3 · 5)/(4 · 5) + (4 · 4)/(5 · 4) = 15/20 + 16/20 = 31/20 = 1 11/20 km

**2.** 2 1/2 + 3/8 = 2 + 1/2 + 3/8 = 2 + 4/8 + 3/8 = 2 + 7/8 = 2 7/8 kg

**3.** 5/8 + 1/4 = 5/8 + (1 · 2)/(4 · 2) = 5/8 + 2/8 = 7/8

**4.** 2/3 + 1/6 = (2 · 2)/(3 · 2) + 1/6 = 4/6 + 1/6 = 5/6 dl

**Blad 2B**

**1.** 5/6 + 2/3 = 5/6 + (2 · 2)/(3 · 2) = 5/6 + 4/6 = 9/6 = 3/2 = 1 1/2 mil

**2.** 1 1/4 + 2/5 = 1 + 1/4 + 2/5 = 1 + 5/20 + 8/20 = 1 + 13/20 = 1 13/20 kg

**3.** 3/8 + 1/3 = (3 · 3)/(8 · 3) + (1 · 8)/(3 · 8) = 9/24 + 8/24 = 17/24

**4.** 5/8 + 1/6 = (5 · 3)/(8 · 3) + (1 · 4)/(6 · 4) = 15/24 + 4/24 = 19/24 dl

## Blad 3A

**1.** Förläng båda nämnarna. Skriv mellanledet och svaret. [dagens blad Förläng båda nämnarna nivå 2; GG 4073, OO R19]
- a) 4/9 + 5/6 = ____
- b) 7/10 + 5/6 = ____

(Ruta: brakSvar-rad: enklaste form, över 1 blandad form (rättas exakt som i dag). Mellanledet krävs (femledad uppställning, som i dag).)

**2.** Förläng till gemensam nämnare. Skriv mellanledet och svaret. [dagens blad Förläng båda nämnarna nivå 2; II G49, OO R25]
- a) 1/4 + 1/3 + 1/6 = ____
- b) 2/3 + 3/4 + 1/6 = ____

(Ruta: brakSvar-rad: enklaste form, över 1 blandad form (rättas exakt som i dag). Mellanledet krävs (femledad uppställning, som i dag).)

**3.** Räkna med blandad form: heltalen för sig, bråken för sig. [dagens blad Blandad form blad 1; PP 3304, RR B4:5]
- a) 1 3/4 + 1 2/4 = ____
- b) 4 2/5 + 3 2/3 = ____

(Ruta: brakSvar-rad: enklaste form, över 1 blandad form (rättas exakt som i dag). Mellanledet krävs (femledad uppställning, som i dag).)

**4.** Vilket tal ska adderas? [dagens blad Förläng en nämnare: vilket tal ska adderas; II G50]
- a) Vilket tal ska adderas med 3/4 för att summan ska bli 1 1/4?   ____
- b) Vilket tal ska adderas med 3/4 för att summan ska bli 1 1/8?   ____

(Ruta: brakSvar-rad: enklaste form, över 1 blandad form.)

**5.** Räkna med former. Svara i den form som står i rubriken. [d2 Räkna med former, första bladet; QQ 51, OO G75, QQ R4]
- a) [Heltal och bråk – svara i blandad form] 4 + 1/5 = ____
- b) [Decimaltal och bråk – svara i decimalform] 0,5 + 1/5 = ____
- c) [Bråk och decimaltal med tredjedelar – svara i bråkform] 0,5 + 1/3 = ____

(Ruta: formkedjan (svarsformen står i radens rubrik).)

**6.** Räkna med blandad form genom att göra om till decimalform. [dagens blad Blandad form blad 1; QQ R3]
- a) 3 7/10 + 1 3/5 = ____

(Ruta: brakDecimal-rad (ett decimaltal).)

## Blad 3B

**1.** Förläng båda nämnarna. Skriv mellanledet och svaret. [dagens blad Förläng båda nämnarna nivå 2; GG 4073, OO R19]
- a) 3/7 + 1/6 = ____
- b) 3/8 + 5/6 = ____

(Ruta: brakSvar-rad: enklaste form, över 1 blandad form (rättas exakt som i dag). Mellanledet krävs (femledad uppställning, som i dag).)

**2.** Förläng till gemensam nämnare. Skriv mellanledet och svaret. [II G49, OO R25]
- a) 1/2 + 1/5 + 1/10 = ____
- b) 3/4 + 1/6 + 2/3 = ____

(Ruta: brakSvar-rad: enklaste form, över 1 blandad form (rättas exakt som i dag). Mellanledet krävs (femledad uppställning, som i dag).)

**3.** Räkna med blandad form: heltalen för sig, bråken för sig. [PP 3304, RR B4:5]
- a) 2 1/3 + 1 5/6 = ____
- b) 3 3/4 + 2 2/5 = ____

(Ruta: brakSvar-rad: enklaste form, över 1 blandad form (rättas exakt som i dag). Mellanledet krävs (femledad uppställning, som i dag).)

**4.** Vilket tal ska adderas? [dagens blad Förläng en nämnare: vilket tal ska adderas; II G50]
- a) Vilket tal ska adderas med 3/4 för att summan ska bli 2 1/12?   ____
- b) Vilket tal ska adderas med 2/3 för att summan ska bli 1 5/6?   ____

(Ruta: brakSvar-rad: enklaste form, över 1 blandad form.)

**5.** Räkna med former. Svara i den form som står i rubriken. [d2 Räkna med former, första bladet; QQ 51, OO G75, QQ R4]
- a) [Decimaltal och bråk – svara i decimalform] 3/4 + 1,1 = ____
- b) [Decimaltal och bråk] 0,375 + 1/4 = ____

(Ruta: formkedjan (svarsformen står i radens rubrik).)

**6.** Räkna med blandad form genom att göra om till decimalform. [dagens blad Blandad form blad 1; QQ R3]
- a) 1/2 + 3/4 + 2 3/10 = ____

(Ruta: brakDecimal-rad (ett decimaltal).)

### Facit Blad 3

**Blad 3A**

**1.** Förläng båda nämnarna. Skriv mellanledet och svaret.
- a) 4/9 + 5/6 = (4 · 2)/(9 · 2) + (5 · 3)/(6 · 3) = 8/18 + 15/18 = 23/18 = 1 5/18
- b) 7/10 + 5/6 = (7 · 3)/(10 · 3) + (5 · 5)/(6 · 5) = 21/30 + 25/30 = 46/30 = 23/15 = 1 8/15

**2.** Förläng till gemensam nämnare. Skriv mellanledet och svaret.
- a) 1/4 + 1/3 + 1/6 = (1 · 3)/(4 · 3) + (1 · 4)/(3 · 4) + (1 · 2)/(6 · 2) = 3/12 + 4/12 + 2/12 = 9/12 = 3/4
- b) 2/3 + 3/4 + 1/6 = (2 · 4)/(3 · 4) + (3 · 3)/(4 · 3) + (1 · 2)/(6 · 2) = 8/12 + 9/12 + 2/12 = 19/12 = 1 7/12

**3.** Räkna med blandad form: heltalen för sig, bråken för sig.
- a) 1 3/4 + 1 2/4 = 1 + 1 + 3/4 + 2/4 = 2 + 3/4 + 2/4 = 2 + 5/4 = 3 1/4
- b) 4 2/5 + 3 2/3 = 4 + 3 + 2/5 + 2/3 = 7 + 6/15 + 10/15 = 7 + 16/15 = 8 1/15

**4.** Vilket tal ska adderas?
- a) 1 1/4 − 3/4 = 1/2
- b) 1 1/8 − 3/4 = 3/8

**5.** Räkna med former. Svara i den form som står i rubriken.
- a) 4 + 1/5 = 4 1/5
- b) 0,5 + 1/5 = 0,5 + 0,2 = 0,7
- c) 0,5 + 1/3 = 1/2 + 1/3 = 5/6

**6.** Räkna med blandad form genom att göra om till decimalform.
- a) 3 7/10 + 1 3/5 = 3,7 + 1,6 = 5,3

**Blad 3B**

**1.** Förläng båda nämnarna. Skriv mellanledet och svaret.
- a) 3/7 + 1/6 = (3 · 6)/(7 · 6) + (1 · 7)/(6 · 7) = 18/42 + 7/42 = 25/42
- b) 3/8 + 5/6 = (3 · 3)/(8 · 3) + (5 · 4)/(6 · 4) = 9/24 + 20/24 = 29/24 = 1 5/24

**2.** Förläng till gemensam nämnare. Skriv mellanledet och svaret.
- a) 1/2 + 1/5 + 1/10 = (1 · 5)/(2 · 5) + (1 · 2)/(5 · 2) + 1/10 = 5/10 + 2/10 + 1/10 = 8/10 = 4/5
- b) 3/4 + 1/6 + 2/3 = (3 · 3)/(4 · 3) + (1 · 2)/(6 · 2) + (2 · 4)/(3 · 4) = 9/12 + 2/12 + 8/12 = 19/12 = 1 7/12

**3.** Räkna med blandad form: heltalen för sig, bråken för sig.
- a) 2 1/3 + 1 5/6 = 2 + 1 + 1/3 + 5/6 = 3 + 2/6 + 5/6 = 3 + 7/6 = 4 1/6
- b) 3 3/4 + 2 2/5 = 3 + 2 + 3/4 + 2/5 = 5 + 15/20 + 8/20 = 5 + 23/20 = 6 3/20

**4.** Vilket tal ska adderas?
- a) 2 1/12 − 3/4 = 1 1/3
- b) 1 5/6 − 2/3 = 1 1/6

**5.** Räkna med former. Svara i den form som står i rubriken.
- a) 3/4 + 1,1 = 0,75 + 1,1 = 1,85
- b) 0,375 + 1/4 = 5/8 = 0,625  (bråkväg eller decimalväg, exakt svar)

**6.** Räkna med blandad form genom att göra om till decimalform.
- a) 1/2 + 3/4 + 2 3/10 = 0,5 + 0,75 + 2,3 = 3,55

### Pool för nytt blad: Räkna med former (RK, oförändrad)

Talen ur d2:s formkedja med +, alla. Rubriken (svarsformen) följer gruppen. Loggar på brak-add:rakna. Tal som redan står i Blad 3 är markerade.

- **RK_G1_N1** – Heltal och bråk – svara i blandad form: 2 + 1/4; 1 + 3/10; 3 + 2/5; 1 + 7/10; 4 + 1/5 (i Blad 3); 2 + 3/5; 1 + 1/4; 2 + 9/10
- **RK_G2_N1** – Decimaltal och bråk – svara i decimalform: 0,5 + 1/5 (i Blad 3); 3/4 + 1,1 (i Blad 3); 0,25 + 1/2; 1/4 + 0,5; 1/2 + 0,75; 3/5 + 0,3; 1/5 + 0,75; 1/4 + 0,4
- **RK_G3_N1** – Blandad form och oäkta bråk – svara i decimalform: 1 1/2 + 0,5; 1 1/5 + 2/5; 1 2/5 + 0,4; 7/5 + 0,8; 1 1/4 + 0,75
- **RK_G1_N2** – Bråk och decimaltal med tredjedelar – svara i bråkform: 0,5 + 1/3 (i Blad 3); 2/3 + 0,2; 1/3 + 0,4; 1/3 + 0,7; 0,6 + 1/3
- **RK_G2_N2** – Decimaltal och bråk: 0,375 + 1/4 (i Blad 3); 3/8 + 0,25; 3/8 + 0,5

## Addition med bråk, Test 1

**1.** Beräkna. Svara i enklaste form. [GG 4061, II G56]
- a) 2/9 + 4/9 = ____
- b) 1/6 + 5/8 = ____
- c) 2 1/5 + 1 1/2 = ____

(Ruta: brakSvar-rad: enklaste form, över 1 blandad form (rättas exakt som i dag). Mellanledet krävs (femledad uppställning, som i dag).)

**2.** Ebba springer 3/5 km före lunch och 4/5 km efter lunch. Hur långt springer hon sammanlagt? [GG 4067]

Svar: ____ km  (problem-rad: enklaste form, över 1 blandad form)

### Facit Test 1

**1.** Beräkna. Svara i enklaste form.
- a) 2/9 + 4/9 = 6/9 = 2/3
- b) 1/6 + 5/8 = (1 · 4)/(6 · 4) + (5 · 3)/(8 · 3) = 4/24 + 15/24 = 19/24
- c) 2 1/5 + 1 1/2 = 2 + 1 + 1/5 + 1/2 = 3 + 2/10 + 5/10 = 3 + 7/10 = 3 7/10

**2.** 3/5 + 4/5 = 7/5 = 1 2/5 km

## Metodträning

Befintlig drill: raknaEngine('addition') (ak7-k2-ram.html). Oförändrad.

# Moment 2 Heltal minus bråk

Löv: brak-sub:heltal. Metod: En hel är lika många delar som nämnaren: 1 = 8/8, så 1 − 3/8 = 5/8. Från ett större heltal: ta en hel, resten står kvar som heltal.

## Blad 1A

**1.** En hel är lika många delar som nämnaren. Beräkna. [II G47, OO G52, QQ 49]
- a) 1 − 3/8 = ____
- b) 1 − 2/5 = ____
- c) 1 − 5/9 = ____
- d) 1 − 1/6 = ____

(Ruta: brakSvar-rad: enklaste form, över 1 blandad form (rättas exakt som i dag).)

**2.** Ta en hel och dela den. Svara i blandad form. [OO R20, QQ R2]
- a) 2 − 1/4 = ____
- b) 3 − 2/7 = ____
- c) 4 − 5/6 = ____

(Ruta: brakSvar-rad: enklaste form, över 1 blandad form (rättas exakt som i dag).)

**3.** Vilket tal saknas för att likheten ska stämma? [GG 4077, II G50]
- a) 3/7 + ☐/7 = 1
- b) 2/9 + ☐/9 = 1

(Ruta: brakSaknad-rad (talruta i täljaren).)

## Blad 1B

**1.** En hel är lika många delar som nämnaren. Beräkna. [II G47, OO G52, QQ 49]
- a) 1 − 5/8 = ____
- b) 1 − 3/10 = ____
- c) 1 − 2/9 = ____
- d) 1 − 3/4 = ____

(Ruta: brakSvar-rad: enklaste form, över 1 blandad form (rättas exakt som i dag).)

**2.** Ta en hel och dela den. Svara i blandad form. [OO R20, QQ R2]
- a) 2 − 2/3 = ____
- b) 3 − 4/9 = ____
- c) 5 − 3/10 = ____

(Ruta: brakSvar-rad: enklaste form, över 1 blandad form (rättas exakt som i dag).)

**3.** Vilket tal saknas för att likheten ska stämma? [GG 4077, II G50]
- a) 5/8 + ☐/8 = 1
- b) 1/6 + ☐/6 = 1

(Ruta: brakSaknad-rad (talruta i täljaren).)

### Facit Blad 1

**Blad 1A**

**1.** En hel är lika många delar som nämnaren. Beräkna.
- a) 1 − 3/8 = 8/8 − 3/8 = 5/8
- b) 1 − 2/5 = 5/5 − 2/5 = 3/5
- c) 1 − 5/9 = 9/9 − 5/9 = 4/9
- d) 1 − 1/6 = 6/6 − 1/6 = 5/6

**2.** Ta en hel och dela den. Svara i blandad form.
- a) 2 − 1/4 = 1 + 4/4 − 1/4 = 1 3/4
- b) 3 − 2/7 = 2 + 7/7 − 2/7 = 2 5/7
- c) 4 − 5/6 = 3 + 6/6 − 5/6 = 3 1/6

**3.** Vilket tal saknas för att likheten ska stämma?
- a) 3/7 + 4/7 = 1  (☐ = 4)
- b) 2/9 + 7/9 = 1  (☐ = 7)

**Blad 1B**

**1.** En hel är lika många delar som nämnaren. Beräkna.
- a) 1 − 5/8 = 8/8 − 5/8 = 3/8
- b) 1 − 3/10 = 10/10 − 3/10 = 7/10
- c) 1 − 2/9 = 9/9 − 2/9 = 7/9
- d) 1 − 3/4 = 4/4 − 3/4 = 1/4

**2.** Ta en hel och dela den. Svara i blandad form.
- a) 2 − 2/3 = 1 + 3/3 − 2/3 = 1 1/3
- b) 3 − 4/9 = 2 + 9/9 − 4/9 = 2 5/9
- c) 5 − 3/10 = 4 + 10/10 − 3/10 = 4 7/10

**3.** Vilket tal saknas för att likheten ska stämma?
- a) 5/8 + 3/8 = 1  (☐ = 3)
- b) 1/6 + 5/6 = 1  (☐ = 5)

## Blad 2A

**1.** En lektion är 60 minuter. Under 1/4 av lektionen har klassen genomgång. Hur stor del av lektionen är kvar? [II G46, QQ 45]

Svar: ____  (problem-rad: enklaste form, över 1 blandad form)

**2.** En film är 2 timmar lång. Ida har sett 3/8 av filmen. Hur stor del av filmen är kvar? [II G46, QQ 45]

Svar: ____  (problem-rad: enklaste form, över 1 blandad form)

**3.** Leo har 3 pizzor. Han äter 1/4 pizza. Hur mycket pizza är kvar? [RR B3:7, GG 4079]

Svar: ____ pizzor  (problem-rad: enklaste form, över 1 blandad form)

## Blad 2B

**1.** Ett träningspass är 90 minuter. Under 1/5 av passet värmer laget upp. Hur stor del av passet är kvar? [II G46, QQ 45]

Svar: ____  (problem-rad: enklaste form, över 1 blandad form)

**2.** Moa har läst 5/9 av en bok. Hur stor del av boken är kvar? [II G46, QQ 45]

Svar: ____  (problem-rad: enklaste form, över 1 blandad form)

**3.** Ali har 2 liter saft. Han häller upp 3/10 liter. Hur mycket saft är kvar? [RR B3:7, GG 4079]

Svar: ____ liter  (problem-rad: enklaste form, över 1 blandad form)

### Facit Blad 2

**Blad 2A**

**1.** 1 − 1/4 = 4/4 − 1/4 = 3/4

**2.** 1 − 3/8 = 8/8 − 3/8 = 5/8

**3.** 3 − 1/4 = 2 + 4/4 − 1/4 = 2 3/4 pizzor

**Blad 2B**

**1.** 1 − 1/5 = 5/5 − 1/5 = 4/5

**2.** 1 − 5/9 = 9/9 − 5/9 = 4/9

**3.** 2 − 3/10 = 1 + 10/10 − 3/10 = 1 7/10 liter

## Blad 3A

**1.** Beräkna. Svara i blandad form. [OO R20, QQ R2]
- a) 5 − 3/8 = ____
- b) 2 − 7/10 = ____

(Ruta: brakSvar-rad: enklaste form, över 1 blandad form (rättas exakt som i dag).)

**2.** Räkna med former. [d2 Räkna med former, första bladet; OO R20, QQ R2]
- a) [Heltal och bråk – svara i blandad form] 3 − 2/3 = ____

(Ruta: formkedjan (svarsformen står i radens rubrik).)

**3.** En lektion har 1/3 genomgång och 1/6 prov. Resten av lektionen räknar eleverna. Hur stor del av lektionen räknar de? [QQ 45, II G46]

Svar: ____  (problem-rad: enklaste form, över 1 blandad form)

**4.** I en klass cyklar 2/5 av eleverna till skolan och 1/3 går. Resten åker buss. Hur stor del av klassen åker buss? [QQ D11, QQ B33]

Svar: ____  (problem-rad: enklaste form, över 1 blandad form)

**5.** En lektion är 60 minuter. 1/4 av lektionen är genomgång och 1/3 är grupparbete. Resten är eget arbete. Hur många minuter är eget arbete? [QQ 45, II G46]

Svar: ____ minuter  (problem-rad, vanlig talruta)

## Blad 3B

**1.** Beräkna. Svara i blandad form. [OO R20, QQ R2]
- a) 6 − 2/9 = ____
- b) 3 − 5/12 = ____

(Ruta: brakSvar-rad: enklaste form, över 1 blandad form (rättas exakt som i dag).)

**2.** Räkna med former. [d2 Räkna med former, första bladet; OO R20, QQ R2]
- a) [Heltal och bråk – svara i blandad form] 5 − 1/10 = ____

(Ruta: formkedjan (svarsformen står i radens rubrik).)

**3.** Under ett dygn sover Nils 1/3 av tiden och är i skolan 1/4 av tiden. Hur stor del av dygnet är kvar? [QQ 45, Exempel 4 dygnet]

Svar: ____  (problem-rad: enklaste form, över 1 blandad form)

**4.** Isak äter 3/8 av en pizza och Hussein äter 1/4 av samma pizza. Hur stor del av pizzan är kvar? [RR B3:7, QQ B32]

Svar: ____  (problem-rad: enklaste form, över 1 blandad form)

**5.** Ett träningspass är 90 minuter. 1/5 av passet är uppvärmning och 1/2 är match. Hur många minuter är kvar? [QQ 45, II G46]

Svar: ____ minuter  (problem-rad, vanlig talruta)

### Facit Blad 3

**Blad 3A**

**1.** Beräkna. Svara i blandad form.
- a) 5 − 3/8 = 4 + 8/8 − 3/8 = 4 5/8
- b) 2 − 7/10 = 1 + 10/10 − 7/10 = 1 3/10

**2.** Räkna med former.
- a) 3 − 2/3 = 2 1/3

**3.** 1 − 1/3 − 1/6 = 6/6 − 2/6 − 1/6 = 3/6 = 1/2

**4.** 1 − 2/5 − 1/3 = 15/15 − 6/15 − 5/15 = 4/15

**5.** 1 − 1/4 − 1/3 = 12/12 − 3/12 − 4/12 = 5/12; 60 · 5/12 = 25 minuter

**Blad 3B**

**1.** Beräkna. Svara i blandad form.
- a) 6 − 2/9 = 5 + 9/9 − 2/9 = 5 7/9
- b) 3 − 5/12 = 2 + 12/12 − 5/12 = 2 7/12

**2.** Räkna med former.
- a) 5 − 1/10 = 4 9/10

**3.** 1 − 1/3 − 1/4 = 12/12 − 4/12 − 3/12 = 5/12

**4.** 1 − 3/8 − 1/4 = 8/8 − 3/8 − 2/8 = 3/8

**5.** 1 − 1/5 − 1/2 = 10/10 − 2/10 − 5/10 = 3/10; 90 · 3/10 = 27 minuter

### Pool för nytt blad: Räkna med former (RK, oförändrad)

Talen ur d2:s formkedja med −, heltal minus bråk. Rubriken (svarsformen) följer gruppen. Loggar på brak-sub:heltal. Tal som redan står i Blad 3 är markerade.

- **RK_G1_N1** – Heltal och bråk – svara i blandad form: 3 − 4/5; 4 − 1/2; 2 − 1/5; 2 − 3/4; 5 − 1/10 (i Blad 3); 3 − 1/3; 3 − 2/3 (i Blad 3)

## Heltal minus bråk, Test 1

**1.** Beräkna. Svara i enklaste form eller blandad form. [II G47, OO R20]
- a) 1 − 4/9 = ____
- b) 3 − 1/6 = ____

(Ruta: brakSvar-rad: enklaste form, över 1 blandad form (rättas exakt som i dag).)

**2.** Sam har sprungit 5/8 av en bana. Hur stor del av banan är kvar? [II G46]

Svar: ____  (problem-rad: enklaste form, över 1 blandad form)

### Facit Test 1

**1.** Beräkna. Svara i enklaste form eller blandad form.
- a) 1 − 4/9 = 9/9 − 4/9 = 5/9
- b) 3 − 1/6 = 2 + 6/6 − 1/6 = 2 5/6

**2.** 1 − 5/8 = 8/8 − 5/8 = 3/8

## Metodträning

Ingen tills vidare: lövet har ingen egen drill (som Moment 2 i d2).

# Moment 3 Subtraktion med bråk

Löv: brak-sub:rakna. Metod: Samma nämnare: subtrahera täljarna, nämnaren står kvar. Olika nämnare: förläng till gemensam nämnare, sedan subtrahera. Blandad form utan lån: heltalen för sig, bråken för sig.

## Blad 1A

**1.** Samma nämnare: subtrahera täljarna, nämnaren står kvar. Beräkna. [dagens blad Förläng en nämnare: Beräkna; GG 4062, II G47, OO G53]
- a) 3/4 − 1/4 = ____
- b) 7/9 − 3/9 = ____
- c) 5/8 − 2/8 = ____

(Ruta: brakSvar-rad: enklaste form, över 1 blandad form (rättas exakt som i dag).)

**2.** Samma nämnare: subtrahera täljarna. Svara i enklaste form. [dagens blad Förläng en nämnare: enklaste form; PP 3306, RR B3:3]
- a) 5/6 − 1/6 = ____
- b) 9/10 − 7/10 = ____
- c) 7/8 − 1/8 = ____

(Ruta: brakSvar-rad: enklaste form, över 1 blandad form (rättas exakt som i dag).)

**3.** Förläng en nämnare. Skriv mellanledet och svaret. [dagens blad Förläng en nämnare: förläng en nämnare; II G54, OO G59, PP 3309]
- a) 7/10 − 1/5 = ____
- b) 7/9 − 1/3 = ____
- c) 5/6 − 1/3 = ____

(Ruta: brakSvar-rad: enklaste form, över 1 blandad form (rättas exakt som i dag). Mellanledet krävs (femledad uppställning, som i dag).)

**4.** Förläng båda nämnarna. Skriv mellanledet och svaret. [dagens blad Förläng båda nämnarna nivå 1; II G57, OO G63, PP 3320]
- a) 2/3 − 1/4 = ____
- b) 3/4 − 2/5 = ____

(Ruta: brakSvar-rad: enklaste form, över 1 blandad form (rättas exakt som i dag). Mellanledet krävs (femledad uppställning, som i dag).)

## Blad 1B

**1.** Samma nämnare: subtrahera täljarna, nämnaren står kvar. Beräkna. [GG 4062, II G47, OO G53]
- a) 6/7 − 2/7 = ____
- b) 5/9 − 1/9 = ____
- c) 7/10 − 4/10 = ____

(Ruta: brakSvar-rad: enklaste form, över 1 blandad form (rättas exakt som i dag).)

**2.** Samma nämnare: subtrahera täljarna. Svara i enklaste form. [PP 3306, RR B3:3]
- a) 9/10 − 1/10 = ____
- b) 5/8 − 1/8 = ____
- c) 8/9 − 2/9 = ____

(Ruta: brakSvar-rad: enklaste form, över 1 blandad form (rättas exakt som i dag).)

**3.** Förläng en nämnare. Skriv mellanledet och svaret. [II G54, OO G59, PP 3309]
- a) 5/8 − 1/4 = ____
- b) 9/10 − 2/5 = ____
- c) 2/3 − 1/6 = ____

(Ruta: brakSvar-rad: enklaste form, över 1 blandad form (rättas exakt som i dag). Mellanledet krävs (femledad uppställning, som i dag).)

**4.** Förläng båda nämnarna. Skriv mellanledet och svaret. [dagens blad Förläng båda nämnarna nivå 1; II G57, OO G63, PP 3320]
- a) 7/9 − 1/6 = ____
- b) 7/8 − 5/6 = ____

(Ruta: brakSvar-rad: enklaste form, över 1 blandad form (rättas exakt som i dag). Mellanledet krävs (femledad uppställning, som i dag).)

### Facit Blad 1

**Blad 1A**

**1.** Samma nämnare: subtrahera täljarna, nämnaren står kvar. Beräkna.
- a) 3/4 − 1/4 = 2/4 = 1/2
- b) 7/9 − 3/9 = 4/9
- c) 5/8 − 2/8 = 3/8

**2.** Samma nämnare: subtrahera täljarna. Svara i enklaste form.
- a) 5/6 − 1/6 = 4/6 = 2/3
- b) 9/10 − 7/10 = 2/10 = 1/5
- c) 7/8 − 1/8 = 6/8 = 3/4

**3.** Förläng en nämnare. Skriv mellanledet och svaret.
- a) 7/10 − 1/5 = 7/10 − (1 · 2)/(5 · 2) = 7/10 − 2/10 = 5/10 = 1/2
- b) 7/9 − 1/3 = 7/9 − (1 · 3)/(3 · 3) = 7/9 − 3/9 = 4/9
- c) 5/6 − 1/3 = 5/6 − (1 · 2)/(3 · 2) = 5/6 − 2/6 = 3/6 = 1/2

**4.** Förläng båda nämnarna. Skriv mellanledet och svaret.
- a) 2/3 − 1/4 = (2 · 4)/(3 · 4) − (1 · 3)/(4 · 3) = 8/12 − 3/12 = 5/12
- b) 3/4 − 2/5 = (3 · 5)/(4 · 5) − (2 · 4)/(5 · 4) = 15/20 − 8/20 = 7/20

**Blad 1B**

**1.** Samma nämnare: subtrahera täljarna, nämnaren står kvar. Beräkna.
- a) 6/7 − 2/7 = 4/7
- b) 5/9 − 1/9 = 4/9
- c) 7/10 − 4/10 = 3/10

**2.** Samma nämnare: subtrahera täljarna. Svara i enklaste form.
- a) 9/10 − 1/10 = 8/10 = 4/5
- b) 5/8 − 1/8 = 4/8 = 1/2
- c) 8/9 − 2/9 = 6/9 = 2/3

**3.** Förläng en nämnare. Skriv mellanledet och svaret.
- a) 5/8 − 1/4 = 5/8 − (1 · 2)/(4 · 2) = 5/8 − 2/8 = 3/8
- b) 9/10 − 2/5 = 9/10 − (2 · 2)/(5 · 2) = 9/10 − 4/10 = 5/10 = 1/2
- c) 2/3 − 1/6 = (2 · 2)/(3 · 2) − 1/6 = 4/6 − 1/6 = 3/6 = 1/2

**4.** Förläng båda nämnarna. Skriv mellanledet och svaret.
- a) 7/9 − 1/6 = (7 · 2)/(9 · 2) − (1 · 3)/(6 · 3) = 14/18 − 3/18 = 11/18
- b) 7/8 − 5/6 = (7 · 3)/(8 · 3) − (5 · 4)/(6 · 4) = 21/24 − 20/24 = 1/24

## Blad 2A

**1.** En kanna innehåller 3/4 liter saft. Elsa häller ut 1/3 liter. Hur mycket saft är kvar i kannan? [OO D16, OO UB-B]

Svar: ____ liter  (problem-rad: enklaste form, över 1 blandad form)

**2.** Omar springer 5/6 km och Nils springer 2/3 km. Hur mycket längre springer Omar? [GG 4067, RR B4:3]

Svar: ____ km  (problem-rad: enklaste form, över 1 blandad form)

**3.** Ett band är 2 1/2 m långt. Moa klipper av 1 1/4 m. Hur långt är bandet som är kvar? [QQ R3, PP 3314]

Svar: ____ m  (problem-rad: enklaste form, över 1 blandad form)

**4.** Ett paket väger 7/8 kg och ett annat paket väger 3/5 kg. Hur mycket tyngre är det första paketet? [QQ 52, GG 4067]

Svar: ____ kg  (problem-rad: enklaste form, över 1 blandad form)

## Blad 2B

**1.** En kanna innehåller 5/6 liter mjölk. Adam häller ut 1/4 liter. Hur mycket mjölk är kvar i kannan? [OO D16, OO UB-B]

Svar: ____ liter  (problem-rad: enklaste form, över 1 blandad form)

**2.** Lina cyklar 7/10 mil och Alva cyklar 2/5 mil. Hur mycket längre cyklar Lina? [GG 4067, RR B4:3]

Svar: ____ mil  (problem-rad: enklaste form, över 1 blandad form)

**3.** Ett rep är 3 3/4 m långt. Isak klipper av 1 1/2 m. Hur långt är repet som är kvar? [QQ R3, PP 3314]

Svar: ____ m  (problem-rad: enklaste form, över 1 blandad form)

**4.** En melon väger 7/9 kg och en annan väger 1/2 kg. Hur mycket tyngre är den första melonen? [QQ 52, GG 4067]

Svar: ____ kg  (problem-rad: enklaste form, över 1 blandad form)

### Facit Blad 2

**Blad 2A**

**1.** 3/4 − 1/3 = (3 · 3)/(4 · 3) − (1 · 4)/(3 · 4) = 9/12 − 4/12 = 5/12 liter

**2.** 5/6 − 2/3 = 5/6 − (2 · 2)/(3 · 2) = 5/6 − 4/6 = 1/6 km

**3.** 2 1/2 − 1 1/4 = 2 − 1 + 1/2 − 1/4 = 1 + 2/4 − 1/4 = 1 + 1/4 = 1 1/4 m

**4.** 7/8 − 3/5 = (7 · 5)/(8 · 5) − (3 · 8)/(5 · 8) = 35/40 − 24/40 = 11/40 kg

**Blad 2B**

**1.** 5/6 − 1/4 = (5 · 2)/(6 · 2) − (1 · 3)/(4 · 3) = 10/12 − 3/12 = 7/12 liter

**2.** 7/10 − 2/5 = 7/10 − (2 · 2)/(5 · 2) = 7/10 − 4/10 = 3/10 mil

**3.** 3 3/4 − 1 1/2 = 3 − 1 + 3/4 − 1/2 = 2 + 3/4 − 2/4 = 2 + 1/4 = 2 1/4 m

**4.** 7/9 − 1/2 = (7 · 2)/(9 · 2) − (1 · 9)/(2 · 9) = 14/18 − 9/18 = 5/18 kg

## Blad 3A

**1.** Förläng båda nämnarna. Skriv mellanledet och svaret. [GG 4074, OO R19]
- a) 5/6 − 4/9 = ____
- b) 9/10 − 2/3 = ____

(Ruta: brakSvar-rad: enklaste form, över 1 blandad form (rättas exakt som i dag). Mellanledet krävs (femledad uppställning, som i dag).)

**2.** Förläng till gemensam nämnare. Skriv mellanledet och svaret. [dagens blad Förläng båda nämnarna nivå 2; RR B3:10, OO R25]
- a) 3/4 + 5/6 − 3/8 = ____

(Ruta: brakSvar-rad: enklaste form, över 1 blandad form (rättas exakt som i dag). Mellanledet krävs (femledad uppställning, som i dag).)

**3.** Räkna med blandad form: heltalen för sig, bråken för sig. [dagens blad Blandad form blad 1; PP 3314, RR B3:8]
- a) 4 3/5 − 2 1/5 = ____
- b) 4 3/4 − 1 1/6 = ____

(Ruta: brakSvar-rad: enklaste form, över 1 blandad form (rättas exakt som i dag). Mellanledet krävs (femledad uppställning, som i dag).)

**4.** Vilket tal ska stå i rutan? [dagens blad Förläng en nämnare: vilket tal ska subtraheras; II G50]
- a) ☐ − 3/4 = 1 1/4
- b) ☐ − 3/4 = 1 1/8

(Ruta: luckrad (som i d3 och k1), luckan tar ett bråk: enklaste form, över 1 blandad form.)

**5.** Räkna med former. Svara i den form som står i rubriken. [d2 Räkna med former, första bladet; QQ 51, OO G75, QQ R4]
- a) [Decimaltal och bråk – svara i decimalform] 3/4 − 0,3 = ____
- b) [Blandad form och oäkta bråk – svara i decimalform] 1 2/5 − 0,65 = ____
- c) [Bråk och decimaltal med tredjedelar – svara i bråkform] 1/3 − 0,1 = ____
- d) [Decimaltal och bråk] 0,4 − 1/5 = ____
- e) [Blandad form och oäkta bråk – svara i decimalform] 3 3/4 − 1 3/8 = ____

(Ruta: formkedjan (svarsformen står i radens rubrik).)

**6.** Räkna med blandad form genom att göra om till decimalform. [dagens blad Blandad form blad 1 och 2; QQ R3]
- a) 2 3/4 − 1 3/10 = ____
- b) 7 73/100 − 5 4/5 = ____

(Ruta: brakDecimal-rad (ett decimaltal).)

## Blad 3B

**1.** Förläng båda nämnarna. Skriv mellanledet och svaret. [GG 4074, OO R19]
- a) 7/8 − 1/6 = ____
- b) 4/5 − 3/7 = ____

(Ruta: brakSvar-rad: enklaste form, över 1 blandad form (rättas exakt som i dag). Mellanledet krävs (femledad uppställning, som i dag).)

**2.** Förläng till gemensam nämnare. Skriv mellanledet och svaret. [dagens blad Förläng båda nämnarna nivå 2; RR B3:10, OO R25]
- a) 3/5 − 5/6 + 7/10 = ____

(Ruta: brakSvar-rad: enklaste form, över 1 blandad form (rättas exakt som i dag). Mellanledet krävs (femledad uppställning, som i dag).)

**3.** Räkna med blandad form: heltalen för sig, bråken för sig. [PP 3314, RR B3:8]
- a) 5 7/8 − 3 1/3 = ____
- b) 6 4/5 − 1 1/2 = ____

(Ruta: brakSvar-rad: enklaste form, över 1 blandad form (rättas exakt som i dag). Mellanledet krävs (femledad uppställning, som i dag).)

**4.** Vilket tal ska stå i rutan? [dagens blad Förläng en nämnare: vilket tal ska subtraheras; II G50]
- a) ☐ − 3/4 = 2 1/12
- b) ☐ − 2/3 = 1/6

(Ruta: luckrad (som i d3 och k1), luckan tar ett bråk: enklaste form, över 1 blandad form.)

**5.** Räkna med former. Svara i den form som står i rubriken. [d2 Räkna med former, första bladet; QQ 51, OO G75, QQ R4]
- a) [Blandad form och oäkta bråk – svara i decimalform] 8/5 − 1 1/4 = ____
- b) [Blandad form och oäkta bråk – svara i decimalform] 2 1/4 − 0,75 = ____
- c) [Bråk och decimaltal med tredjedelar – svara i bråkform] 0,7 − 2/3 = ____
- d) [Decimaltal och bråk] 0,5 − 1/8 = ____
- e) [Blandad form och oäkta bråk – svara i decimalform] 7/5 − 3/4 = ____

(Ruta: formkedjan (svarsformen står i radens rubrik).)

**6.** Räkna med blandad form genom att göra om till decimalform. [dagens blad Blandad form blad 2; QQ R3]
- a) 5 23/100 − 3 9/10 = ____
- b) 2/5 + 1 1/4 − 7/10 = ____

(Ruta: brakDecimal-rad (ett decimaltal).)

### Facit Blad 3

**Blad 3A**

**1.** Förläng båda nämnarna. Skriv mellanledet och svaret.
- a) 5/6 − 4/9 = (5 · 3)/(6 · 3) − (4 · 2)/(9 · 2) = 15/18 − 8/18 = 7/18
- b) 9/10 − 2/3 = (9 · 3)/(10 · 3) − (2 · 10)/(3 · 10) = 27/30 − 20/30 = 7/30

**2.** Förläng till gemensam nämnare. Skriv mellanledet och svaret.
- a) 3/4 + 5/6 − 3/8 = (3 · 6)/(4 · 6) + (5 · 4)/(6 · 4) − (3 · 3)/(8 · 3) = 18/24 + 20/24 − 9/24 = 29/24 = 1 5/24

**3.** Räkna med blandad form: heltalen för sig, bråken för sig.
- a) 4 3/5 − 2 1/5 = 4 − 2 + 3/5 − 1/5 = 2 + 3/5 − 1/5 = 2 + 2/5 = 2 2/5
- b) 4 3/4 − 1 1/6 = 4 − 1 + 3/4 − 1/6 = 3 + 9/12 − 2/12 = 3 + 7/12 = 3 7/12

**4.** Vilket tal ska stå i rutan?
- a) 1 1/4 + 3/4 = 2
- b) 1 1/8 + 3/4 = 1 7/8

**5.** Räkna med former. Svara i den form som står i rubriken.
- a) 3/4 − 0,3 = 0,75 − 0,3 = 0,45
- b) 1 2/5 − 0,65 = 1,4 − 0,65 = 0,75
- c) 1/3 − 0,1 = 1/3 − 1/10 = 7/30
- d) 0,4 − 1/5 = 1/5 = 0,2  (bråkväg eller decimalväg, exakt svar)
- e) 3 3/4 − 1 3/8 = 3,75 − 1,375 = 2,375

**6.** Räkna med blandad form genom att göra om till decimalform.
- a) 2 3/4 − 1 3/10 = 2,75 − 1,3 = 1,45
- b) 7 73/100 − 5 4/5 = 7,73 − 5,8 = 1,93

**Blad 3B**

**1.** Förläng båda nämnarna. Skriv mellanledet och svaret.
- a) 7/8 − 1/6 = (7 · 3)/(8 · 3) − (1 · 4)/(6 · 4) = 21/24 − 4/24 = 17/24
- b) 4/5 − 3/7 = (4 · 7)/(5 · 7) − (3 · 5)/(7 · 5) = 28/35 − 15/35 = 13/35

**2.** Förläng till gemensam nämnare. Skriv mellanledet och svaret.
- a) 3/5 − 5/6 + 7/10 = (3 · 6)/(5 · 6) − (5 · 5)/(6 · 5) + (7 · 3)/(10 · 3) = 18/30 − 25/30 + 21/30 = 14/30 = 7/15

**3.** Räkna med blandad form: heltalen för sig, bråken för sig.
- a) 5 7/8 − 3 1/3 = 5 − 3 + 7/8 − 1/3 = 2 + 21/24 − 8/24 = 2 + 13/24 = 2 13/24
- b) 6 4/5 − 1 1/2 = 6 − 1 + 4/5 − 1/2 = 5 + 8/10 − 5/10 = 5 + 3/10 = 5 3/10

**4.** Vilket tal ska stå i rutan?
- a) 2 1/12 + 3/4 = 2 5/6
- b) 1/6 + 2/3 = 5/6

**5.** Räkna med former. Svara i den form som står i rubriken.
- a) 8/5 − 1 1/4 = 1,6 − 1,25 = 0,35
- b) 2 1/4 − 0,75 = 2,25 − 0,75 = 1,5
- c) 0,7 − 2/3 = 7/10 − 2/3 = 1/30
- d) 0,5 − 1/8 = 3/8 = 0,375  (bråkväg eller decimalväg, exakt svar)
- e) 7/5 − 3/4 = 1,4 − 0,75 = 0,65

**6.** Räkna med blandad form genom att göra om till decimalform.
- a) 5 23/100 − 3 9/10 = 5,23 − 3,9 = 1,33
- b) 2/5 + 1 1/4 − 7/10 = 0,4 + 1,25 − 0,7 = 0,95

### Pool för nytt blad: Räkna med former (RK, oförändrad)

Talen ur d2:s formkedja med −, utan lån. Rubriken (svarsformen) följer gruppen. Loggar på brak-sub:rakna. Tal som redan står i Blad 3 är markerade.

- **RK_G2_N1** – Decimaltal och bråk – svara i decimalform: 3/4 − 0,3 (i Blad 3); 4/5 − 0,4; 0,6 − 1/5; 0,7 − 1/4; 0,9 − 1/2; 1,2 − 1/2
- **RK_G3_N1** – Blandad form och oäkta bråk – svara i decimalform: 1 2/5 − 0,65 (i Blad 3); 8/5 − 1 1/4 (i Blad 3); 2 1/4 − 0,75 (i Blad 3); 1 3/4 − 0,8; 7/4 − 1/2; 2 1/2 − 1 1/4; 9/5 − 0,9; 1 3/5 − 0,55; 2 3/4 − 1 1/2
- **RK_G1_N2** – Bråk och decimaltal med tredjedelar – svara i bråkform: 1/3 − 0,1 (i Blad 3); 0,7 − 2/3 (i Blad 3); 0,8 − 1/3; 0,9 − 2/3; 2/3 − 0,3; 1,1 − 1/3; 2/3 − 0,1; 1,2 − 2/3
- **RK_G2_N2** – Decimaltal och bråk: 0,4 − 1/5 (i Blad 3); 0,5 − 1/8 (i Blad 3); 0,625 − 1/4; 5/8 − 0,5; 7/8 − 0,5; 0,75 − 1/8; 0,7 − 1/5; 5/8 − 0,25
- **RK_G3_N2** – Blandad form och oäkta bråk – svara i decimalform: 3 3/4 − 1 3/8 (i Blad 3); 7/5 − 3/4 (i Blad 3); 9/4 − 1 1/2; 2 1/2 − 1 1/4; 11/4 − 1 3/8; 2 3/8 − 1 1/4; 2 1/2 − 1 2/5; 7/4 − 1 5/8; 2 1/4 − 1 1/8

## Subtraktion med bråk, Test 1

**1.** Beräkna. Svara i enklaste form eller blandad form. [GG 4062, II G57, PP 3314]
- a) 5/9 − 2/9 = ____
- b) 5/6 − 1/4 = ____
- c) 3 5/6 − 1 1/3 = ____

(Ruta: brakSvar-rad: enklaste form, över 1 blandad form (rättas exakt som i dag). Mellanledet krävs (femledad uppställning, som i dag).)

**2.** En flaska innehåller 4/5 liter vatten. Mia dricker 1/2 liter. Hur mycket vatten är kvar? [OO D16]

Svar: ____ liter  (problem-rad: enklaste form, över 1 blandad form)

### Facit Test 1

**1.** Beräkna. Svara i enklaste form eller blandad form.
- a) 5/9 − 2/9 = 3/9 = 1/3
- b) 5/6 − 1/4 = (5 · 2)/(6 · 2) − (1 · 3)/(4 · 3) = 10/12 − 3/12 = 7/12
- c) 3 5/6 − 1 1/3 = 3 − 1 + 5/6 − 1/3 = 2 + 5/6 − 2/6 = 2 + 3/6 = 2 1/2

**2.** 4/5 − 1/2 = (4 · 2)/(5 · 2) − (1 · 5)/(2 · 5) = 8/10 − 5/10 = 3/10 liter

## Metodträning

Befintlig drill: raknaEngine('subtraktion') (ak7-k2-ram.html). Oförändrad.

---

## Flyttat (ordagrant)

| Var nu | Uppgift | Därifrån |
|---|---|---|
| Addition med bråk, Blad 1A uppg 1a | 2/6 + 3/6 | dagens d5, Förläng en nämnare (Stencil 1). |
| Addition med bråk, Blad 1A uppg 1b | 1/5 + 2/5 | dagens d5, Förläng en nämnare (Stencil 1). |
| Addition med bråk, Blad 1A uppg 2a | 3/10 + 2/10 | dagens d5, Förläng en nämnare (Stencil 1). |
| Addition med bråk, Blad 1A uppg 2b | 4/5 + 2/5 | dagens d5, Förläng en nämnare (Stencil 1). |
| Addition med bråk, Blad 1A uppg 2c | 7/9 + 8/9 | dagens d5, Förläng en nämnare (Stencil 1). |
| Addition med bråk, Blad 1A uppg 3a | 1/3 + 5/6 | dagens d5, Förläng en nämnare (Stencil 1). |
| Addition med bråk, Blad 1A uppg 3b | 3/10 + 2/5 | dagens d5, Förläng en nämnare (Stencil 1). |
| Addition med bråk, Blad 1A uppg 4a | 3/4 + 1/3 | dagens d5, Förläng båda nämnarna nivå 1. |
| Addition med bråk, Blad 1A uppg 4b | 3/5 + 1/3 | dagens d5, Förläng båda nämnarna nivå 1. |
| Addition med bråk, Blad 1A uppg 5a | 3/10 + ☐/10 = 7/10 | dagens d5, Förläng en nämnare (Stencil 1). |
| Addition med bråk, Blad 1A uppg 5b | 3/4 + ☐/8 = 1 1/8 | dagens d5, Förläng en nämnare (Stencil 1). |
| Addition med bråk, Blad 1B uppg 4a | 3/4 + 5/6 | dagens d5, Förläng båda nämnarna nivå 1. |
| Addition med bråk, Blad 1B uppg 4b | 5/8 + 3/5 | dagens d5, Förläng båda nämnarna nivå 1. |
| Addition med bråk, Blad 1B uppg 5a | 3/7 + ☐/14 = 13/14 | dagens d5, Förläng en nämnare (Stencil 1). |
| Addition med bråk, Blad 3A uppg 1a | 4/9 + 5/6 | dagens d5, Förläng båda nämnarna nivå 2. |
| Addition med bråk, Blad 3A uppg 1b | 7/10 + 5/6 | dagens d5, Förläng båda nämnarna nivå 2. |
| Addition med bråk, Blad 3A uppg 2a | 1/4 + 1/3 + 1/6 | dagens d5, Förläng båda nämnarna nivå 2. |
| Addition med bråk, Blad 3A uppg 2b | 2/3 + 3/4 + 1/6 | dagens d5, Förläng båda nämnarna nivå 2. |
| Addition med bråk, Blad 3A uppg 3a | 1 3/4 + 1 2/4 | dagens d5, Blandad form blad 1. |
| Addition med bråk, Blad 3A uppg 3b | 4 2/5 + 3 2/3 | dagens d5, Blandad form blad 1. |
| Addition med bråk, Blad 3A uppg 4a | Vilket tal ska adderas med 3/4 för att summan ska bli 1 1/4?   ____ | dagens d5, Förläng en nämnare (Stencil 1). |
| Addition med bråk, Blad 3A uppg 4b | Vilket tal ska adderas med 3/4 för att summan ska bli 1 1/8?   ____ | dagens d5, Förläng en nämnare (Stencil 1). |
| Addition med bråk, Blad 3A uppg 5a | 4 + 1/5 | d2 Räkna med former, RK_G1_N1. |
| Addition med bråk, Blad 3A uppg 5b | 0,5 + 1/5 | d2 Räkna med former, RK_G2_N1. |
| Addition med bråk, Blad 3A uppg 5c | 0,5 + 1/3 | d2 Räkna med former, RK_G1_N2. |
| Addition med bråk, Blad 3A uppg 6a | 3 7/10 + 1 3/5 | dagens d5, Blandad form blad 1. |
| Addition med bråk, Blad 3B uppg 1a | 3/7 + 1/6 | dagens d5, Förläng båda nämnarna nivå 2. |
| Addition med bråk, Blad 3B uppg 4a | Vilket tal ska adderas med 3/4 för att summan ska bli 2 1/12?   ____ | dagens d5, Förläng en nämnare (Stencil 1). |
| Addition med bråk, Blad 3B uppg 5a | 3/4 + 1,1 | d2 Räkna med former, RK_G2_N1. |
| Addition med bråk, Blad 3B uppg 5b | 0,375 + 1/4 | d2 Räkna med former, RK_G2_N2. |
| Addition med bråk, Blad 3B uppg 6a | 1/2 + 3/4 + 2 3/10 | dagens d5, Blandad form blad 1. |
| Heltal minus bråk, Blad 3A uppg 2a | 3 − 2/3 | d2 Räkna med former, RK_G1_N1. |
| Heltal minus bråk, Blad 3B uppg 2a | 5 − 1/10 | d2 Räkna med former, RK_G1_N1. |
| Subtraktion med bråk, Blad 1A uppg 1a | 3/4 − 1/4 | dagens d5, Förläng en nämnare (Stencil 1). |
| Subtraktion med bråk, Blad 1A uppg 1b | 7/9 − 3/9 | dagens d5, Förläng en nämnare (Stencil 1). |
| Subtraktion med bråk, Blad 1A uppg 2a | 5/6 − 1/6 | dagens d5, Förläng en nämnare (Stencil 1). |
| Subtraktion med bråk, Blad 1A uppg 3a | 7/10 − 1/5 | dagens d5, Förläng en nämnare (Stencil 1). |
| Subtraktion med bråk, Blad 1A uppg 3b | 7/9 − 1/3 | dagens d5, Förläng en nämnare (Stencil 1). |
| Subtraktion med bråk, Blad 1A uppg 4a | 2/3 − 1/4 | dagens d5, Förläng båda nämnarna nivå 1. |
| Subtraktion med bråk, Blad 1A uppg 4b | 3/4 − 2/5 | dagens d5, Förläng båda nämnarna nivå 1. |
| Subtraktion med bråk, Blad 1B uppg 4a | 7/9 − 1/6 | dagens d5, Förläng båda nämnarna nivå 1. |
| Subtraktion med bråk, Blad 1B uppg 4b | 7/8 − 5/6 | dagens d5, Förläng båda nämnarna nivå 1. |
| Subtraktion med bråk, Blad 3A uppg 2a | 3/4 + 5/6 − 3/8 | dagens d5, Förläng båda nämnarna nivå 2. |
| Subtraktion med bråk, Blad 3A uppg 3a | 4 3/5 − 2 1/5 | dagens d5, Blandad form blad 1. |
| Subtraktion med bråk, Blad 3A uppg 3b | 4 3/4 − 1 1/6 | dagens d5, Blandad form blad 1. |
| Subtraktion med bråk, Blad 3A uppg 4a | ☐ − 3/4 = 1 1/4 | dagens d5, Förläng en nämnare (Stencil 1). Ändrad till luckrad (beslut 2026-12-23), facit oförändrat. I dag: "Vilket tal ska subtraheras med 3/4 för att differensen ska bli 1 1/4?" |
| Subtraktion med bråk, Blad 3A uppg 4b | ☐ − 3/4 = 1 1/8 | dagens d5, Förläng en nämnare (Stencil 1). Ändrad till luckrad (beslut 2026-12-23), facit oförändrat. I dag: "Vilket tal ska subtraheras med 3/4 för att differensen ska bli 1 1/8?" |
| Subtraktion med bråk, Blad 3A uppg 5a | 3/4 − 0,3 | d2 Räkna med former, RK_G2_N1. |
| Subtraktion med bråk, Blad 3A uppg 5b | 1 2/5 − 0,65 | d2 Räkna med former, RK_G3_N1. |
| Subtraktion med bråk, Blad 3A uppg 5c | 1/3 − 0,1 | d2 Räkna med former, RK_G1_N2. |
| Subtraktion med bråk, Blad 3A uppg 5d | 0,4 − 1/5 | d2 Räkna med former, RK_G2_N2. |
| Subtraktion med bråk, Blad 3A uppg 5e | 3 3/4 − 1 3/8 | d2 Räkna med former, RK_G3_N2. |
| Subtraktion med bråk, Blad 3A uppg 6a | 2 3/4 − 1 3/10 | dagens d5, Blandad form blad 1. |
| Subtraktion med bråk, Blad 3A uppg 6b | 7 73/100 − 5 4/5 | dagens d5, Blandad form blad 2. |
| Subtraktion med bråk, Blad 3B uppg 2a | 3/5 − 5/6 + 7/10 | dagens d5, Förläng båda nämnarna nivå 2. |
| Subtraktion med bråk, Blad 3B uppg 4a | ☐ − 3/4 = 2 1/12 | dagens d5, Förläng en nämnare (Stencil 1). Ändrad till luckrad (beslut 2026-12-23), facit oförändrat. I dag: "Vilket tal ska subtraheras med 3/4 för att differensen ska bli 2 1/12?" |
| Subtraktion med bråk, Blad 3B uppg 5a | 8/5 − 1 1/4 | d2 Räkna med former, RK_G3_N1. |
| Subtraktion med bråk, Blad 3B uppg 5b | 2 1/4 − 0,75 | d2 Räkna med former, RK_G3_N1. |
| Subtraktion med bråk, Blad 3B uppg 5c | 0,7 − 2/3 | d2 Räkna med former, RK_G1_N2. |
| Subtraktion med bråk, Blad 3B uppg 5d | 0,5 − 1/8 | d2 Räkna med former, RK_G2_N2. |
| Subtraktion med bråk, Blad 3B uppg 5e | 7/5 − 3/4 | d2 Räkna med former, RK_G3_N2. |
| Subtraktion med bråk, Blad 3B uppg 6a | 5 23/100 − 3 9/10 | dagens d5, Blandad form blad 2. |
| Subtraktion med bråk, Blad 3B uppg 6b | 2/5 + 1 1/4 − 7/10 | dagens d5, Blandad form blad 2. |

Flyttade deluppgifter: 63. Alla dagens grundblad är med utom lånuppgifterna. Ur RK står första bladets tal (nivå 1 och 2) utom ett med lån.

## Nytt

Nya deluppgifter: 99 av 162. Alla har förlaga i hakparentes. Inget är [författad].

## Inte med

- **Lån i blandad form, dagens Blandad form blad 2:** 5 1/7 − 2 6/7, 4 1/12 − 1 3/4, 3 1/3 − 1/2.
- **Lån i RK (d2:s formkedja, nivå 2 grupp 3):** 2 1/4 − 1 4/5, 2 1/2 − 1 3/4, 3 1/5 − 1 3/4, 3 1/2 − 1 7/8. De står inte i någon pool.
- **Fliken Problem** (tom).

## Avvikelser (beslutade 2026-12-23)

1. **Loggningen rättas (för Code).** I dag loggar dagens Blandad form-flik alla rader på brak-lana:rakna, också additionerna. I nya d5: addition i blandad form loggar på brak-add:rakna, subtraktion utan lån på brak-sub:rakna. Heltal minus bråk (Moment 2, också RK:s heltal minus bråk) loggar på brak-sub:heltal. Raderna "via decimalform" (brakDecimal) loggar efter räknesättet; har raden både + och − loggar den på brak-sub. Godkänd.
2. **RK-poolerna** följer med oförändrade som pool för nytt blad i Blad 3, delade efter räknesätt (se "Pool för nytt blad" i varje moment). Godkänd.
3. **RK:s heltal minus bråk** (3 − 2/3, 5 − 1/10 och poolen) står i Moment 2 Blad 3 och loggar på brak-sub:heltal. Godkänd.
4. **3/5 − 5/6 + 7/10** står kvar: facit räknar 18/30 − 25/30 + 21/30 i ett steg, eleven skriver inget negativt. Godkänd.
5. **"Vilket tal ska subtraheras …"** är ändrad till luckraden "Vilket tal ska stå i rutan? ☐ − 3/4 = 1 1/4" (och 1 1/8, 2 1/12; B-bladets nya: ☐ − 2/3 = 1/6). Facit oförändrat. Noterat under Flyttat. Godkänd.
6. **Lästal med två bråkdelar** använder problem-raden. Notering, godkänd.
7. **Krock sökt.** Notering, godkänd.
8. Bråkanalys saknas för HH, JJ, KK, LL, MM och NN. Notering, godkänd.

## Ändrat i v2

- RK:s 3 − 2/3 och 5 − 1/10 flyttade från Subtraktion Blad 3 till Heltal minus bråk Blad 3 (ny uppg 2, A och B).
- Subtraktion Blad 3 uppg 4: luckraden ☐ − bråk i stället för "Vilket tal ska subtraheras …".
- Pool för nytt blad (RK) inskriven i varje moment: Addition 29 tal, Heltal minus bråk 7, Subtraktion 40. De fyra med lån är inte med.
- Täckning och avvikelser uppdaterade.

## Kontroll

162 deluppgifter. Varje svar omräknat med exakta bråk: fel inga. Inga negativa svar. Gemensam nämnare högst 42. Blad 1 med olika nämnare: bråken i enklaste form, nämnare 3–10. Blandad form utan lån. Decimalsvar slutar (inga avrundningar). Dubbletter i filen: inga.
