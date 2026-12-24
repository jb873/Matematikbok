<!--
KÄLLA: innehållschatten 2026-12-23 (k2-d3-forlanga-forkorta-k1-v2.md). Facit kontrollräknat av ramverkschatten 2026-12-23: 317 led med exakta bråk (mellanled samma faktor uppe och nere, förkortning till enklaste form, minsta gemensamma nämnare = minsta gemensamma multipeln), valrutorna (exakt ett rätt), lästalen och rutvalet. Fel: inga.
ÄNDRINGAR: inga i innehållet. Not till bygget: "formRuta exakt" vid ett heltalssvar (bitar, faktorn, den minsta gemensamma nämnaren) betyder den vanliga talrutan som rättas på värde, inte den staplade bråkrutan.
PLACERING: doc/innehall/k2-d3-forlanga-forkorta-k1.md
-->
# Kapitel 2 åk 7 – d3 Förlänga och förkorta, nytt format (k1-format, version 2)

Delkapitlet får k1:s momentsida. Fyra moment, ett per löv (beslut A, Joachim 2026-12-23). Varje moment får metodträning med lövets befintliga drill.

**Tecken < = >** (dagens Förlänga nivå 1, poolen FORL_TECKEN, loggas på brak-jmf-lika:begrepp) flyttar till d4 när d4 migreras. Den finns inte i denna fil.

**Minsta gemensamma nämnare** får märket efter taxonomin (arskursRelevans: ak8 mål, ak9 mål), så att en sjua ser att momentet ligger över årskursen. Märket härleds ur taxonomin och sätts inte för hand. Uppgifterna från dagens Förlänga nivå 2 (MGN_PAIRS) och OO R9–R10 står där.

## Beteckningar

- [förlaga] = bokuppgift som uppgiften följer. GG Modul 7, II Matte Direkt 7, OO Matte Direkt 7 (ny), PP Vektor 7, QQ Matte Direkt 7 Bonniers, RR Favorit 7.
- [dagens blad …] = uppgiften står ordagrant i dagens blad-k2-d3.js (flyttad), med flik och nivå.
- ____ = svarsruta. ☐ = lucka i en luckrad. Rutans typ står inom parentes. Mellanledsraden, luckraden, valrutan (ett rätt av fem), stambråksraden och parningen är dagens d3-rader.
- Bråk skrivs t/n. Blandad form skrivs h t/n.

## Regler

- Mellanledet som i dagens d3 (Joachim 2026-10-25), krävs: förläng 2/9 = (2 · 3)/(9 · 3) = 6/27, förkorta 4/14 = (4/2)/(14/2) = 2/7. Rättningen: samma faktor i täljare och nämnare, rätt faktor, ett led som redan är svaret fälls.
- Bråket som förlängs står i enklaste form. Förkortningen sker med största gemensamma delaren.
- Metoden står i uppgiftstexten på Blad 1.
- Ingen fritext. Inget flerval med flera rätta svar. Stambråksraden är öppen (alla 1/n godkänns), som i dag, och står en gång.
- Rutvalet: en ruta får inte godta ett svar där eleven inte har förlängt eller förkortat. Anger uppgiften nämnaren står den i rutan (formRuta taljare).
- Grund först på varje blad, svårare sist.
- Facit är kontrollräknat med exakta bråk (Python Fraction).

## 1 Analys av böckerna

| Uppgiftstyp | Förlagor | Antal | Format |
|---|---|---|---|
| Förläng med givet tal | GG 4031, 4032, 4041; II G33, G34; OO G38, G39, B35 | 8 | skriv bråk |
| Förläng till given nämnare | GG 4035, 4049; II G36, G37, D8; OO G41, D9, B37 | 8 | skriv bråk |
| Vilket tal har bråket förlängts/förkortats med | II G30; OO G48, B36, B39 | 4 | skriv tal |
| Vilka bråk har samma värde | II G19, G20, B16, B17 | 4 | välj ur ruta |
| Para ihop bråk med samma värde | GG 4048, 4054 | 2 | para ihop |
| Förkorta med givet tal | GG 4033, 4034, 4042; II G26, G27, D7; OO G44, G45, D8, B38 | 10 | skriv bråk |
| Förkorta så att nämnaren blir … | GG 4036; OO B40 | 2 | skriv bråk |
| Förkorta så långt som möjligt, även > 1 | GG 4051, 4052; OO R14, R15, R16 | 5 | skriv bråk |
| Andel i lästal – förkorta svaret | GG 4039, 4040, 4050, 4059 | 4 | skriv bråk |
| Förläng till tiondelar/hundradelar → decimalform | II G62, D14; OO G68, G69, G70, D12, B60 | 7 | skriv tal |
| Förläng det ena bråket till samma nämnare | II G53, G54; OO G58, G59, B49–B51 | 7 | skriv bråk |
| Förläng båda (MGN = produkt), tolftedelar | GG 4073, 4074; II G55–G58, D12; OO G60, G62, G63, D11c–e, B52, B53 | 12 | skriv bråk |
| Två/tre bråk med minsta gemensamma nämnare | OO R9, R10; GG 4056, 4057 | 4 | skriv bråk |
| Jämför (förläng/förkorta till samma nämnare) | GG 4043, 4044; OO G42, G51, B41 | 5 | skriv / välj – d4 |
| Skriv ett bråk med samma värde (öppen) | II G21, G22, B13; OO B30 | 4 | öppen |

HH, JJ, KK, LL, MM och NN saknar bråkanalys. Typerna ovan är hämtade ur de sex analyserade böckerna.

## 2 Täckning

| Typ | Moment | Blad 1 | Blad 2 | Blad 3 | Test 1 |
|---|---|---|---|---|---|
| Förläng med givet tal | 1 Förlänga | uppg 1, 2 | uppg 1, 2, 4 | uppg 1 | uppg 1 |
| Vilket tal har bråket förlängts med | 1 Förlänga | uppg 4 | uppg 3 | – | uppg 2 |
| Vilka bråk har samma värde (valruta) | 1 Förlänga | uppg 3 | – | – | uppg 3 |
| Förläng till given nämnare | 2 Likformiga | uppg 1, 3 | uppg 3, 4 | uppg 1 | uppg 1 |
| Vilket tal saknas (luckrad) | 2 Likformiga | uppg 2 | uppg 1 | uppg 3 | uppg 2, 3 |
| Förläng till hundradelar → decimalform | 2 Likformiga | – | uppg 2 | uppg 2 | – |
| Förkorta med givet tal / enklaste form | 3 Förkorta | uppg 1–3 | – | uppg 1 | uppg 1 |
| Stambråk | 3 Förkorta | uppg 4 | – | – | – |
| Para ihop | 3 Förkorta | uppg 5 | – | uppg 5 | – |
| Andel i lästal – förkorta | 3 Förkorta | – | uppg 1–4 | – | uppg 2 |
| Förkorta till blandad form | 3 Förkorta | – | – | uppg 2 | – |
| Vilket tal har bråket förkortats med | 3 Förkorta | – | – | uppg 3 | – |
| Förkorta så att nämnaren blir … | 3 Förkorta | – | – | uppg 4 | – |
| Förläng det ena bråket | 4 MGN | uppg 1 | – | – | – |
| Två bråk till MGN | 4 MGN | uppg 2 | uppg 1, 4 | uppg 1 | uppg 1 |
| Minsta gemensamma nämnare (tal) | 4 MGN | uppg 3 | uppg 2 | – | uppg 2 |
| Tre bråk till MGN | 4 MGN | – | uppg 3 | uppg 2 | – |

Inte med: jämför bråk (GG 4043, 4044; OO G42, G51, B41) hör till d4. Skriv ett bråk med samma värde (II G21, G22, B13; OO B30) är öppen fråga – täcks av stambråksraden och valrutan.

## 3 Moment, stegring och format

| Moment | Löv | Märke | Metodträning | Blad 1 Metod | Blad 2 Lästal | Blad 3 Svårare |
|---|---|---|---|---|---|---|
| Förlänga bråk | brak-forlanga:rakna | 7 (Nu) | forlangaEngine | metodrader | 4 lästal | nivå 2 |
| Likformiga bråk | brak-likformig:rakna | 7 (Nu) | likformigEngine | metodrader | 4 lästal | nivå 2 |
| Förkorta bråk | brak-forkorta:rakna | 7 (Nu) | forkortaEngine | metodrader | 4 lästal | nivå 2 |
| Minsta gemensamma nämnare | brak-mgn:rakna | åk 8 (härleds ur taxonomin: arskursRelevans ak8 mål) | mgnEngine | metodrader | 4 lästal | nivå 2 |

# Moment 1 Förlänga bråk

Löv: brak-forlanga:rakna. Metod: Förläng: multiplicera täljare och nämnare med samma tal. 2/9 = (2 · 3)/(9 · 3) = 6/27.

## Blad 1A

**1.** Förläng med 2. Multiplicera täljare och nämnare med 2. Skriv mellanledet och svaret. [dagens blad Förlänga nivå 1; GG 4031, II G33, OO G38]
- a) 4/5 = ____ = ____
- b) 3/4 = ____ = ____
- c) 2/5 = ____ = ____
- d) 5/9 = ____ = ____

(Ruta: mellanledsrad)

**2.** Förläng med 3. Multiplicera täljare och nämnare med 3. Skriv mellanledet och svaret. [dagens blad Förlänga nivå 1; GG 4032, II G34, OO G39]
- a) 2/9 = ____ = ____
- b) 3/4 = ____ = ____
- c) 4/7 = ____ = ____
- d) 3/10 = ____ = ____

(Ruta: mellanledsrad)

**3.** Vilket bråk är likvärdigt? Välj rätt alternativ. [dagens blad Förlänga nivå 1; II G19, G20]
- a) 2/5   3/6 / 4/10 / 4/7 / 2/10 / 5/8
- b) 2/3   3/4 / 4/6 / 3/5 / 5/6 / 4/5
- c) 1/3   1/4 / 2/5 / 2/6 / 3/6 / 2/3

(Ruta: valruta)

**4.** Förläng. Vilket tal har bråket förlängts med? [II G30, OO G48, B36]
- a) 3/7 = (3 · ☐)/(7 · ☐) = 12/28
- b) 2/5 = (2 · ☐)/(5 · ☐) = 10/25
- c) 5/6 = (5 · ☐)/(6 · ☐) = 30/36

(Ruta: luckrad)

## Blad 1B

**1.** Förläng med 2. Multiplicera täljare och nämnare med 2. Skriv mellanledet och svaret. [dagens blad Förlänga nivå 1; GG 4031, II G33, OO G38]
- a) 1/5 = ____ = ____
- b) 2/3 = ____ = ____
- c) 3/7 = ____ = ____
- d) 7/10 = ____ = ____

(Ruta: mellanledsrad)

**2.** Förläng med 3. Multiplicera täljare och nämnare med 3. Skriv mellanledet och svaret. [dagens blad Förlänga nivå 1; GG 4032, II G34, OO G39]
- a) 5/8 = ____ = ____
- b) 1/6 = ____ = ____
- c) 2/5 = ____ = ____
- d) 5/7 = ____ = ____

(Ruta: mellanledsrad)

**3.** Vilket bråk är likvärdigt? Välj rätt alternativ. [dagens blad Förlänga nivå 1; II G19, G20]
- a) 6/7   6/8 / 12/14 / 7/8 / 5/7 / 12/13
- b) 3/4   3/5 / 6/8 / 4/6 / 9/16 / 2/3
- c) 4/5   5/6 / 8/10 / 4/10 / 8/5 / 6/7

(Ruta: valruta)

**4.** Förläng. Vilket tal har bråket förlängts med? [II G30, OO G48, B36]
- a) 4/9 = (4 · ☐)/(9 · ☐) = 20/45
- b) 3/8 = (3 · ☐)/(8 · ☐) = 18/48
- c) 1/4 = (1 · ☐)/(4 · ☐) = 7/28

(Ruta: luckrad)

### Facit Blad 1

**Blad 1A**

**1.** Förläng med 2. Multiplicera täljare och nämnare med 2. Skriv mellanledet och svaret.
- a) 4/5 = (4 · 2)/(5 · 2) = 8/10
- b) 3/4 = (3 · 2)/(4 · 2) = 6/8
- c) 2/5 = (2 · 2)/(5 · 2) = 4/10
- d) 5/9 = (5 · 2)/(9 · 2) = 10/18

**2.** Förläng med 3. Multiplicera täljare och nämnare med 3. Skriv mellanledet och svaret.
- a) 2/9 = (2 · 3)/(9 · 3) = 6/27
- b) 3/4 = (3 · 3)/(4 · 3) = 9/12
- c) 4/7 = (4 · 3)/(7 · 3) = 12/21
- d) 3/10 = (3 · 3)/(10 · 3) = 9/30

**3.** Vilket bråk är likvärdigt? Välj rätt alternativ.
- a) 4/10
- b) 4/6
- c) 2/6

**4.** Förläng. Vilket tal har bråket förlängts med?
- a) 3/7 = (3 · 4)/(7 · 4) = 12/28  (☐ = 4)
- b) 2/5 = (2 · 5)/(5 · 5) = 10/25  (☐ = 5)
- c) 5/6 = (5 · 6)/(6 · 6) = 30/36  (☐ = 6)

**Blad 1B**

**1.** Förläng med 2. Multiplicera täljare och nämnare med 2. Skriv mellanledet och svaret.
- a) 1/5 = (1 · 2)/(5 · 2) = 2/10
- b) 2/3 = (2 · 2)/(3 · 2) = 4/6
- c) 3/7 = (3 · 2)/(7 · 2) = 6/14
- d) 7/10 = (7 · 2)/(10 · 2) = 14/20

**2.** Förläng med 3. Multiplicera täljare och nämnare med 3. Skriv mellanledet och svaret.
- a) 5/8 = (5 · 3)/(8 · 3) = 15/24
- b) 1/6 = (1 · 3)/(6 · 3) = 3/18
- c) 2/5 = (2 · 3)/(5 · 3) = 6/15
- d) 5/7 = (5 · 3)/(7 · 3) = 15/21

**3.** Vilket bråk är likvärdigt? Välj rätt alternativ.
- a) 12/14
- b) 6/8
- c) 8/10

**4.** Förläng. Vilket tal har bråket förlängts med?
- a) 4/9 = (4 · 5)/(9 · 5) = 20/45  (☐ = 5)
- b) 3/8 = (3 · 6)/(8 · 6) = 18/48  (☐ = 6)
- c) 1/4 = (1 · 7)/(4 · 7) = 7/28  (☐ = 7)

## Blad 2A

**1.** En chokladkaka har 5 rader. Sam äter 2 rader, alltså 2/5 av kakan. Varje rad har 3 rutor. Hur stor del av kakan har Sam ätit, skrivet i femtondelar? [GG 4049, II G21]

Svar: ____/15  (formRuta taljare, nämnaren given)

**2.** En tårta är delad i 6 bitar. Ida äter 1 bit, alltså 1/6. Varje bit delas sedan i 4 mindre bitar. Hur stor del har Ida ätit, skrivet i tjugofjärdedelar? [GG 4049, OO G38]

Svar: ____/24  (formRuta taljare, nämnaren given)

**3.** Ett bråk förlängs med 4 och blir 12/20. Vilket bråk var det från början? [II G30, OO B36]

Svar: ____  (formRuta enklaste)

**4.** Noah förlänger 2/3 med 5. Sedan förlänger han svaret med 2. Vilket tal har 2/3 förlängts med sammanlagt? [GG 4032, II G30]

Svar: ____  (formRuta exakt)

## Blad 2B

**1.** En chokladkaka har 4 rader. Elsa äter 3 rader, alltså 3/4 av kakan. Varje rad har 5 rutor. Hur stor del av kakan har Elsa ätit, skrivet i tjugondelar? [GG 4049, II G21]

Svar: ____/20  (formRuta taljare, nämnaren given)

**2.** En pizza är delad i 8 bitar. Omar äter 3 bitar, alltså 3/8. Varje bit delas sedan i 2 mindre bitar. Hur stor del har Omar ätit, skrivet i sextondelar? [GG 4049, OO G38]

Svar: ____/16  (formRuta taljare, nämnaren given)

**3.** Ett bråk förlängs med 6 och blir 30/42. Vilket bråk var det från början? [II G30, OO B36]

Svar: ____  (formRuta enklaste)

**4.** Lina förlänger 3/4 med 3. Sedan förlänger hon svaret med 4. Vilket tal har 3/4 förlängts med sammanlagt? [GG 4032, II G30]

Svar: ____  (formRuta exakt)

### Facit Blad 2

**Blad 2A**

**1.** Svar: 6/15

**2.** Svar: 4/24

**3.** Svar: 3/5

**4.** Svar: 10

**Blad 2B**

**1.** Svar: 15/20

**2.** Svar: 6/16

**3.** Svar: 5/7

**4.** Svar: 12

## Blad 3A

**1.** Förläng med talet som står. Skriv mellanledet och svaret. [GG 4041, OO B35]
- a) 5/7 = ____ = ____
- b) 7/9 = ____ = ____
- c) 4/3 = ____ = ____
- d) 9/10 = ____ = ____

(Ruta: mellanledsrad)

## Blad 3B

**1.** Förläng med talet som står. Skriv mellanledet och svaret. [GG 4041, OO B35]
- a) 3/8 = ____ = ____
- b) 6/7 = ____ = ____
- c) 5/4 = ____ = ____
- d) 7/12 = ____ = ____

(Ruta: mellanledsrad)

### Facit Blad 3

**Blad 3A**

**1.** Förläng med talet som står. Skriv mellanledet och svaret.
- a) 5/7 = (5 · 8)/(7 · 8) = 40/56
- b) 7/9 = (7 · 6)/(9 · 6) = 42/54
- c) 4/3 = (4 · 7)/(3 · 7) = 28/21
- d) 9/10 = (9 · 12)/(10 · 12) = 108/120

**Blad 3B**

**1.** Förläng med talet som står. Skriv mellanledet och svaret.
- a) 3/8 = (3 · 9)/(8 · 9) = 27/72
- b) 6/7 = (6 · 7)/(7 · 7) = 42/49
- c) 5/4 = (5 · 6)/(4 · 6) = 30/24
- d) 7/12 = (7 · 5)/(12 · 5) = 35/60

## Förlänga bråk, Test 1

**1.** Förläng med 4. Skriv mellanledet och svaret. [GG 4031, OO G38]
- a) 3/5 = ____ = ____
- b) 5/8 = ____ = ____

(Ruta: mellanledsrad)

**2.** Vilket tal har bråket förlängts med? [II G30, OO G48]
- a) 2/7 = (2 · ☐)/(7 · ☐) = 10/35

(Ruta: luckrad)

**3.** Vilket bråk är likvärdigt? Välj rätt alternativ. [II G19, G20]
- a) 3/8   6/16 / 4/9 / 6/8 / 3/16 / 9/16

(Ruta: valruta)

### Facit Test 1

**1.** Förläng med 4. Skriv mellanledet och svaret.
- a) 3/5 = (3 · 4)/(5 · 4) = 12/20
- b) 5/8 = (5 · 4)/(8 · 4) = 20/32

**2.** Vilket tal har bråket förlängts med?
- a) 2/7 = (2 · 5)/(7 · 5) = 10/35  (☐ = 5)

**3.** Vilket bråk är likvärdigt? Välj rätt alternativ.
- a) 6/16

## Metodträning

Befintlig drill: forlangaEngine (löv brak-forlanga:rakna). Oförändrad.

# Moment 2 Likformiga bråk

Löv: brak-likformig:rakna. Metod: Förläng till given nämnare: sök talet som nämnaren ska multipliceras med, och multiplicera täljaren med samma tal. 3/8 = (3 · 3)/(8 · 3) = 9/24.

## Blad 1A

**1.** Förläng till nämnaren som står. Skriv mellanledet och svaret. [dagens blad Förlänga nivå 2; GG 4035, II G36, OO G41]
- a) 3/8 = ____ = ____/24
- b) 5/6 = ____ = ____/30
- c) 4/9 = ____ = ____/36

(Ruta: mellanledsrad, nämnaren står)

**2.** Vilket tal saknas? [dagens blad Förlänga nivå 1; OO D9, B37]
- a) 3/5 = ☐/20
- b) 2/3 = ☐/12
- c) 3/4 = ☐/20

(Ruta: luckrad)

**3.** Förläng så att nämnaren blir 12. Skriv mellanledet och svaret. [II G36, G37, D8]
- a) 1/2 = ____ = ____/12
- b) 2/3 = ____ = ____/12
- c) 3/4 = ____ = ____/12
- d) 5/6 = ____ = ____/12

(Ruta: mellanledsrad, nämnaren står)

## Blad 1B

**1.** Förläng till nämnaren som står. Skriv mellanledet och svaret. [dagens blad Förlänga nivå 2; GG 4035, II G36, OO G41]
- a) 7/10 = ____ = ____/50
- b) 2/7 = ____ = ____/28
- c) 3/5 = ____ = ____/45

(Ruta: mellanledsrad, nämnaren står)

**2.** Vilket tal saknas? [dagens blad Förlänga nivå 1; OO D9, B37]
- a) 4/9 = ☐/27
- b) 5/6 = ☐/24
- c) 2/7 = ☐/21

(Ruta: luckrad)

**3.** Förläng så att nämnaren blir 24. Skriv mellanledet och svaret. [OO G41, D9, B37]
- a) 1/3 = ____ = ____/24
- b) 5/8 = ____ = ____/24
- c) 3/4 = ____ = ____/24
- d) 7/12 = ____ = ____/24

(Ruta: mellanledsrad, nämnaren står)

### Facit Blad 1

**Blad 1A**

**1.** Förläng till nämnaren som står. Skriv mellanledet och svaret.
- a) 3/8 = (3 · 3)/(8 · 3) = 9/24
- b) 5/6 = (5 · 5)/(6 · 5) = 25/30
- c) 4/9 = (4 · 4)/(9 · 4) = 16/36

**2.** Vilket tal saknas?
- a) 3/5 = 12/20  (☐ = 12)
- b) 2/3 = 8/12  (☐ = 8)
- c) 3/4 = 15/20  (☐ = 15)

**3.** Förläng så att nämnaren blir 12. Skriv mellanledet och svaret.
- a) 1/2 = (1 · 6)/(2 · 6) = 6/12
- b) 2/3 = (2 · 4)/(3 · 4) = 8/12
- c) 3/4 = (3 · 3)/(4 · 3) = 9/12
- d) 5/6 = (5 · 2)/(6 · 2) = 10/12

**Blad 1B**

**1.** Förläng till nämnaren som står. Skriv mellanledet och svaret.
- a) 7/10 = (7 · 5)/(10 · 5) = 35/50
- b) 2/7 = (2 · 4)/(7 · 4) = 8/28
- c) 3/5 = (3 · 9)/(5 · 9) = 27/45

**2.** Vilket tal saknas?
- a) 4/9 = 12/27  (☐ = 12)
- b) 5/6 = 20/24  (☐ = 20)
- c) 2/7 = 6/21  (☐ = 6)

**3.** Förläng så att nämnaren blir 24. Skriv mellanledet och svaret.
- a) 1/3 = (1 · 8)/(3 · 8) = 8/24
- b) 5/8 = (5 · 3)/(8 · 3) = 15/24
- c) 3/4 = (3 · 6)/(4 · 6) = 18/24
- d) 7/12 = (7 · 2)/(12 · 2) = 14/24

## Blad 2A

**1.** En pizza är delad i 8 lika bitar. Ella ska äta 3/4 av pizzan. Hur många bitar ska hon ta? [II G36, OO G41]

Svar: ____ bitar  (formRuta exakt)

**2.** Max har läst 3/5 av en bok. Förläng till hundradelar. Skriv sedan andelen som decimaltal. [II G62, OO G68]

Svar: ____/100 = ____  (formRuta taljare med nämnaren 100, sedan formRuta decimal)

**3.** En timme är 60 minuter. Skriv 3/4 timme i sextiondelar av en timme. [QQ 44, II G36]

Svar: ____/60  (formRuta taljare, nämnaren given)

**4.** Ett recept behöver 2/3 dl socker. Måttet har bara streck för sjättedels dl. Skriv mängden i sjättedels dl. [OO G41, GG 4035]

Svar: ____/6 dl  (formRuta taljare, nämnaren given)

## Blad 2B

**1.** En pizza är delad i 12 lika bitar. Adam ska äta 5/6 av pizzan. Hur många bitar ska han ta? [II G36, OO G41]

Svar: ____ bitar  (formRuta exakt)

**2.** Nora har sparat 7/20 av pengarna hon behöver. Förläng till hundradelar. Skriv sedan andelen som decimaltal. [II G62, OO G68]

Svar: ____/100 = ____  (formRuta taljare med nämnaren 100, sedan formRuta decimal)

**3.** En timme är 60 minuter. Skriv 2/3 timme i sextiondelar av en timme. [QQ 44, II G36]

Svar: ____/60  (formRuta taljare, nämnaren given)

**4.** Ett recept behöver 3/4 dl mjölk. Måttet har bara streck för åttondels dl. Skriv mängden i åttondels dl. [OO G41, GG 4035]

Svar: ____/8 dl  (formRuta taljare, nämnaren given)

### Facit Blad 2

**Blad 2A**

**1.** Svar: 6 bitar

**2.** Svar: 60/100 = 0,6

**3.** Svar: 45/60

**4.** Svar: 4/6 dl

**Blad 2B**

**1.** Svar: 10 bitar

**2.** Svar: 35/100 = 0,35

**3.** Svar: 40/60

**4.** Svar: 6/8 dl

## Blad 3A

**1.** Förläng så att nämnaren blir 60. Skriv mellanledet och svaret. [dagens blad Förlänga nivå 2; QQ 44]
- a) 5/6 = ____ = ____/60
- b) 7/10 = ____ = ____/60
- c) 3/4 = ____ = ____/60

(Ruta: mellanledsrad, nämnaren står)

**2.** Förläng till hundradelar. Skriv mellanledet och svaret. [II G62, D14; OO G68, G69]
- a) 4/25 = ____ = ____/100
- b) 7/20 = ____ = ____/100
- c) 9/50 = ____ = ____/100

(Ruta: mellanledsrad, nämnaren står)

**3.** Vilket tal saknas? [OO D9, B37]
- a) 7/9 = ☐/63
- b) 5/12 = ☐/72

(Ruta: luckrad)

## Blad 3B

**1.** Förläng så att nämnaren blir 60. Skriv mellanledet och svaret. [dagens blad Förlänga nivå 2; QQ 44]
- a) 2/5 = ____ = ____/60
- b) 1/3 = ____ = ____/60
- c) 5/12 = ____ = ____/60

(Ruta: mellanledsrad, nämnaren står)

**2.** Förläng till hundradelar. Skriv mellanledet och svaret. [II G62, D14; OO G68, G69]
- a) 3/25 = ____ = ____/100
- b) 13/20 = ____ = ____/100
- c) 7/50 = ____ = ____/100

(Ruta: mellanledsrad, nämnaren står)

**3.** Vilket tal saknas? [OO D9, B37]
- a) 4/7 = ☐/56
- b) 7/11 = ☐/77

(Ruta: luckrad)

### Facit Blad 3

**Blad 3A**

**1.** Förläng så att nämnaren blir 60. Skriv mellanledet och svaret.
- a) 5/6 = (5 · 10)/(6 · 10) = 50/60
- b) 7/10 = (7 · 6)/(10 · 6) = 42/60
- c) 3/4 = (3 · 15)/(4 · 15) = 45/60

**2.** Förläng till hundradelar. Skriv mellanledet och svaret.
- a) 4/25 = (4 · 4)/(25 · 4) = 16/100
- b) 7/20 = (7 · 5)/(20 · 5) = 35/100
- c) 9/50 = (9 · 2)/(50 · 2) = 18/100

**3.** Vilket tal saknas?
- a) 7/9 = 49/63  (☐ = 49)
- b) 5/12 = 30/72  (☐ = 30)

**Blad 3B**

**1.** Förläng så att nämnaren blir 60. Skriv mellanledet och svaret.
- a) 2/5 = (2 · 12)/(5 · 12) = 24/60
- b) 1/3 = (1 · 20)/(3 · 20) = 20/60
- c) 5/12 = (5 · 5)/(12 · 5) = 25/60

**2.** Förläng till hundradelar. Skriv mellanledet och svaret.
- a) 3/25 = (3 · 4)/(25 · 4) = 12/100
- b) 13/20 = (13 · 5)/(20 · 5) = 65/100
- c) 7/50 = (7 · 2)/(50 · 2) = 14/100

**3.** Vilket tal saknas?
- a) 4/7 = 32/56  (☐ = 32)
- b) 7/11 = 49/77  (☐ = 49)

## Likformiga bråk, Test 1

**1.** Förläng till nämnaren som står. Skriv mellanledet och svaret. [GG 4035, OO G41]
- a) 5/9 = ____ = ____/45
- b) 3/7 = ____ = ____/42

(Ruta: mellanledsrad, nämnaren står)

**2.** Vilket tal saknas? [OO D9]
- a) 4/5 = ☐/35

(Ruta: luckrad)

**3.** En pizza är delad i 10 lika bitar. Sara ska äta 3/5 av pizzan. Hur många bitar ska hon ta? [II G36]

Svar: ____ bitar  (formRuta exakt)

### Facit Test 1

**1.** Förläng till nämnaren som står. Skriv mellanledet och svaret.
- a) 5/9 = (5 · 5)/(9 · 5) = 25/45
- b) 3/7 = (3 · 6)/(7 · 6) = 18/42

**2.** Vilket tal saknas?
- a) 4/5 = 28/35  (☐ = 28)

**3.** Svar: 6 bitar

## Metodträning

Befintlig drill: likformigEngine (löv brak-likformig:rakna). Oförändrad.

# Moment 3 Förkorta bråk

Löv: brak-forkorta:rakna. Metod: Förkorta: dela täljare och nämnare med samma tal. 4/14 = (4/2)/(14/2) = 2/7.

## Blad 1A

**1.** Förkorta med 2. Dela täljare och nämnare med 2. Skriv mellanledet och svaret. [dagens blad Förkorta nivå 1; GG 4033, II G26, OO G44]
- a) 4/6 = ____ = ____
- b) 4/14 = ____ = ____
- c) 6/8 = ____ = ____
- d) 10/12 = ____ = ____

(Ruta: mellanledsrad)

**2.** Förkorta med 5. Dela täljare och nämnare med 5. Skriv mellanledet och svaret. [dagens blad Förkorta nivå 1; GG 4034, II G27, OO G45]
- a) 10/15 = ____ = ____
- b) 15/20 = ____ = ____
- c) 20/25 = ____ = ____
- d) 5/30 = ____ = ____

(Ruta: mellanledsrad)

**3.** Förkorta till enklaste form. Dela täljare och nämnare med samma tal. Skriv mellanledet och svaret. [dagens blad Förkorta nivå 1; II D7, OO D8]
- a) 16/20 = ____ = ____
- b) 15/25 = ____ = ____
- c) 24/30 = ____ = ____

(Ruta: mellanledsrad)

**4.** Skriv ett stambråk (1 i täljaren). [dagens blad Förkorta nivå 1]
- a) Ett stambråk: ____

(Ruta: stambråksrad)

**5.** Para ihop bråk som har samma värde. [dagens blad Förkorta nivå 1; GG 4048]
- a) 4/8 ↔ ?   6/9 ↔ ?   9/12 ↔ ?   4/10 ↔ ?   (A–D: 2/5, 1/2, 2/3, 3/4; ordningen blandas i bladet)

(Ruta: parning)

## Blad 1B

**1.** Förkorta med 2. Dela täljare och nämnare med 2. Skriv mellanledet och svaret. [dagens blad Förkorta nivå 1; GG 4033, II G26, OO G44]
- a) 8/10 = ____ = ____
- b) 6/14 = ____ = ____
- c) 14/16 = ____ = ____
- d) 10/18 = ____ = ____

(Ruta: mellanledsrad)

**2.** Förkorta med 5. Dela täljare och nämnare med 5. Skriv mellanledet och svaret. [dagens blad Förkorta nivå 1; GG 4034, II G27, OO G45]
- a) 35/40 = ____ = ____
- b) 15/50 = ____ = ____
- c) 10/45 = ____ = ____
- d) 25/35 = ____ = ____

(Ruta: mellanledsrad)

**3.** Förkorta till enklaste form. Dela täljare och nämnare med samma tal. Skriv mellanledet och svaret. [dagens blad Förkorta nivå 1; II D7, OO D8]
- a) 6/9 = ____ = ____
- b) 8/12 = ____ = ____
- c) 9/15 = ____ = ____

(Ruta: mellanledsrad)

**4.** Skriv ett stambråk (1 i täljaren). [dagens blad Förkorta nivå 1]
- a) Ett stambråk: ____

(Ruta: stambråksrad)

**5.** Para ihop bråk som har samma värde. [dagens blad Förkorta nivå 1; GG 4048]
- a) 6/8 ↔ ?   10/15 ↔ ?   8/10 ↔ ?   3/12 ↔ ?   (A–D: 1/4, 2/3, 3/4, 4/5; ordningen blandas i bladet)

(Ruta: parning)

### Facit Blad 1

**Blad 1A**

**1.** Förkorta med 2. Dela täljare och nämnare med 2. Skriv mellanledet och svaret.
- a) 4/6 = (4/2)/(6/2) = 2/3
- b) 4/14 = (4/2)/(14/2) = 2/7
- c) 6/8 = (6/2)/(8/2) = 3/4
- d) 10/12 = (10/2)/(12/2) = 5/6

**2.** Förkorta med 5. Dela täljare och nämnare med 5. Skriv mellanledet och svaret.
- a) 10/15 = (10/5)/(15/5) = 2/3
- b) 15/20 = (15/5)/(20/5) = 3/4
- c) 20/25 = (20/5)/(25/5) = 4/5
- d) 5/30 = (5/5)/(30/5) = 1/6

**3.** Förkorta till enklaste form. Dela täljare och nämnare med samma tal. Skriv mellanledet och svaret.
- a) 16/20 = (16/4)/(20/4) = 4/5
- b) 15/25 = (15/5)/(25/5) = 3/5
- c) 24/30 = (24/6)/(30/6) = 4/5

**4.** Skriv ett stambråk (1 i täljaren).
- a) ett bråk med 1 i täljaren, t.ex. 1/5 (alla 1/n med n ≥ 2 godkänns)

**5.** Para ihop bråk som har samma värde.
- a) 4/8 → 1/2, 6/9 → 2/3, 9/12 → 3/4, 4/10 → 2/5

**Blad 1B**

**1.** Förkorta med 2. Dela täljare och nämnare med 2. Skriv mellanledet och svaret.
- a) 8/10 = (8/2)/(10/2) = 4/5
- b) 6/14 = (6/2)/(14/2) = 3/7
- c) 14/16 = (14/2)/(16/2) = 7/8
- d) 10/18 = (10/2)/(18/2) = 5/9

**2.** Förkorta med 5. Dela täljare och nämnare med 5. Skriv mellanledet och svaret.
- a) 35/40 = (35/5)/(40/5) = 7/8
- b) 15/50 = (15/5)/(50/5) = 3/10
- c) 10/45 = (10/5)/(45/5) = 2/9
- d) 25/35 = (25/5)/(35/5) = 5/7

**3.** Förkorta till enklaste form. Dela täljare och nämnare med samma tal. Skriv mellanledet och svaret.
- a) 6/9 = (6/3)/(9/3) = 2/3
- b) 8/12 = (8/4)/(12/4) = 2/3
- c) 9/15 = (9/3)/(15/3) = 3/5

**4.** Skriv ett stambråk (1 i täljaren).
- a) ett bråk med 1 i täljaren, t.ex. 1/5 (alla 1/n med n ≥ 2 godkänns)

**5.** Para ihop bråk som har samma värde.
- a) 6/8 → 3/4, 10/15 → 2/3, 8/10 → 4/5, 3/12 → 1/4

## Blad 2A

**1.** I en klass med 24 elever spelar 20 fotboll. Hur stor andel av eleverna spelar fotboll? Svara i enklaste form. [GG 4039, GG 4040]

Svar: ____  (formRuta enklaste)

**2.** Ett band är 30 cm långt. Leo klipper av 12 cm. Hur stor del av bandet klipper han av? Svara i enklaste form. [GG 4050, OO B38]

Svar: ____  (formRuta enklaste)

**3.** I en låda finns 40 äpplen. 15 av dem är röda. Hur stor andel är röda? Svara i enklaste form. [GG 4039]

Svar: ____  (formRuta enklaste)

**4.** En match är 60 minuter. Laget leder i 55 minuter. Under hur stor del av matchen leder laget? Svara i enklaste form. [GG 4059]

Svar: ____  (formRuta enklaste)

## Blad 2B

**1.** I en klass med 28 elever spelar 21 innebandy. Hur stor andel av eleverna spelar innebandy? Svara i enklaste form. [GG 4039, GG 4040]

Svar: ____  (formRuta enklaste)

**2.** Ett snöre är 36 cm långt. Mira klipper av 16 cm. Hur stor del av snöret klipper hon av? Svara i enklaste form. [GG 4050, OO B38]

Svar: ____  (formRuta enklaste)

**3.** I en skål finns 45 päron. 18 av dem är gula. Hur stor andel är gula? Svara i enklaste form. [GG 4039]

Svar: ____  (formRuta enklaste)

**4.** En match är 60 minuter. Laget leder i 36 minuter. Under hur stor del av matchen leder laget? Svara i enklaste form. [GG 4059]

Svar: ____  (formRuta enklaste)

### Facit Blad 2

**Blad 2A**

**1.** Svar: 5/6

**2.** Svar: 2/5

**3.** Svar: 3/8

**4.** Svar: 11/12

**Blad 2B**

**1.** Svar: 3/4

**2.** Svar: 4/9

**3.** Svar: 2/5

**4.** Svar: 3/5

## Blad 3A

**1.** Förkorta så långt som möjligt. Skriv mellanledet och svaret. [dagens blad Förkorta nivå 2; GG 4051, OO R14]
- a) 16/40 = ____ = ____
- b) 24/54 = ____ = ____
- c) 27/36 = ____ = ____
- d) 48/60 = ____ = ____

(Ruta: mellanledsrad)

**2.** Förkorta till blandad form. Skriv mellanledet och svaret. [dagens blad Förkorta nivå 2; OO R15, R16]
- a) 72/20 = ____ = ____ = ____
- b) 96/18 = ____ = ____ = ____
- c) 63/36 = ____ = ____ = ____

(Ruta: mellanledsrad)

**3.** Vilket tal har bråket förkortats med? [II G30, OO B39]
- a) 21/28 = (21/☐)/(28/☐) = 3/4
- b) 30/45 = (30/☐)/(45/☐) = 2/3

(Ruta: luckrad)

**4.** Vilket tal saknas? [GG 4036, OO B40]
- a) 15/20 = ☐/4
- b) 12/30 = ☐/5

(Ruta: luckrad)

**5.** Para ihop bråk som har samma värde. [dagens blad Förkorta nivå 1; GG 4054]
- a) 2/6 ↔ ?   6/8 ↔ ?   10/12 ↔ ?   4/5 ↔ ?   (A–D: 1/3, 3/4, 4/5, 5/6; ordningen blandas i bladet)

(Ruta: parning)

## Blad 3B

**1.** Förkorta så långt som möjligt. Skriv mellanledet och svaret. [dagens blad Förkorta nivå 2; GG 4051, OO R14]
- a) 36/48 = ____ = ____
- b) 40/72 = ____ = ____
- c) 42/54 = ____ = ____
- d) 20/36 = ____ = ____

(Ruta: mellanledsrad)

**2.** Förkorta till blandad form. Skriv mellanledet och svaret. [dagens blad Förkorta nivå 2; OO R15, R16]
- a) 88/24 = ____ = ____ = ____
- b) 60/16 = ____ = ____ = ____
- c) 84/36 = ____ = ____ = ____

(Ruta: mellanledsrad)

**3.** Vilket tal har bråket förkortats med? [II G30, OO B39]
- a) 24/40 = (24/☐)/(40/☐) = 3/5
- b) 28/42 = (28/☐)/(42/☐) = 2/3

(Ruta: luckrad)

**4.** Vilket tal saknas? [GG 4036, OO B40]
- a) 21/28 = ☐/4
- b) 18/27 = ☐/3

(Ruta: luckrad)

**5.** Para ihop bråk som har samma värde. [GG 4048, GG 4054]
- a) 3/9 ↔ ?   12/16 ↔ ?   10/25 ↔ ?   14/16 ↔ ?   (A–D: 1/3, 2/5, 3/4, 7/8; ordningen blandas i bladet)

(Ruta: parning)

### Facit Blad 3

**Blad 3A**

**1.** Förkorta så långt som möjligt. Skriv mellanledet och svaret.
- a) 16/40 = (16/8)/(40/8) = 2/5
- b) 24/54 = (24/6)/(54/6) = 4/9
- c) 27/36 = (27/9)/(36/9) = 3/4
- d) 48/60 = (48/12)/(60/12) = 4/5

**2.** Förkorta till blandad form. Skriv mellanledet och svaret.
- a) 72/20 = (72/4)/(20/4) = 18/5 = 3 3/5
- b) 96/18 = (96/6)/(18/6) = 16/3 = 5 1/3
- c) 63/36 = (63/9)/(36/9) = 7/4 = 1 3/4

**3.** Vilket tal har bråket förkortats med?
- a) 21/28 = (21/7)/(28/7) = 3/4  (☐ = 7)
- b) 30/45 = (30/15)/(45/15) = 2/3  (☐ = 15)

**4.** Vilket tal saknas?
- a) 15/20 = 3/4  (☐ = 3)
- b) 12/30 = 2/5  (☐ = 2)

**5.** Para ihop bråk som har samma värde.
- a) 2/6 → 1/3, 6/8 → 3/4, 10/12 → 5/6, 4/5 → 4/5

**Blad 3B**

**1.** Förkorta så långt som möjligt. Skriv mellanledet och svaret.
- a) 36/48 = (36/12)/(48/12) = 3/4
- b) 40/72 = (40/8)/(72/8) = 5/9
- c) 42/54 = (42/6)/(54/6) = 7/9
- d) 20/36 = (20/4)/(36/4) = 5/9

**2.** Förkorta till blandad form. Skriv mellanledet och svaret.
- a) 88/24 = (88/8)/(24/8) = 11/3 = 3 2/3
- b) 60/16 = (60/4)/(16/4) = 15/4 = 3 3/4
- c) 84/36 = (84/12)/(36/12) = 7/3 = 2 1/3

**3.** Vilket tal har bråket förkortats med?
- a) 24/40 = (24/8)/(40/8) = 3/5  (☐ = 8)
- b) 28/42 = (28/14)/(42/14) = 2/3  (☐ = 14)

**4.** Vilket tal saknas?
- a) 21/28 = 3/4  (☐ = 3)
- b) 18/27 = 2/3  (☐ = 2)

**5.** Para ihop bråk som har samma värde.
- a) 3/9 → 1/3, 12/16 → 3/4, 10/25 → 2/5, 14/16 → 7/8

## Förkorta bråk, Test 1

**1.** Förkorta till enklaste form. Skriv mellanledet och svaret. [GG 4033, II D7]
- a) 9/12 = ____ = ____
- b) 18/45 = ____ = ____

(Ruta: mellanledsrad)

**2.** I en klass med 36 elever har 27 en cykel. Hur stor andel av eleverna har en cykel? Svara i enklaste form. [GG 4039]

Svar: ____  (formRuta enklaste)

### Facit Test 1

**1.** Förkorta till enklaste form. Skriv mellanledet och svaret.
- a) 9/12 = (9/3)/(12/3) = 3/4
- b) 18/45 = (18/9)/(45/9) = 2/5

**2.** Svar: 3/4

## Metodträning

Befintlig drill: forkortaEngine (löv brak-forkorta:rakna). Oförändrad.

# Moment 4 Minsta gemensamma nämnare

Löv: brak-mgn:rakna. Märke: åk 8 (härleds ur taxonomin: arskursRelevans ak8 mål). Metod: Sök den minsta nämnare som båda nämnarna går jämnt upp i (multiplikationstabellen). Förläng båda bråken till den. 1/3 = (1 · 4)/(3 · 4) = 4/12 och 1/4 = (1 · 3)/(4 · 3) = 3/12.

## Blad 1A

**1.** Förläng det ena bråket så att bråken får samma nämnare. Skriv mellanledet och svaret. [II G53, G54; OO G58, G59]
- a) 1/2 = ____ = ____  och  3/8
- b) 2/3 = ____ = ____  och  5/9
- c) 3/4 = ____ = ____  och  7/12

(Ruta: mellanledsrad per bråk)

**2.** Förläng två bråk till minsta gemensamma nämnare. Skriv mellanledet och svaret. [dagens blad Förlänga nivå 2; II G56, OO G62, R9]
- a) 1/3 = ____ = ____  och  1/4 = ____ = ____
- b) 2/3 = ____ = ____  och  1/4 = ____ = ____
- c) 3/4 = ____ = ____  och  1/6 = ____ = ____

(Ruta: mellanledsrad per bråk)

**3.** Vilken är den minsta gemensamma nämnaren? [OO R9]
- a) 4 och 6: ____
- b) 6 och 8: ____
- c) 3 och 5: ____

(Ruta: formRuta exakt)

## Blad 1B

**1.** Förläng det ena bråket så att bråken får samma nämnare. Skriv mellanledet och svaret. [II G53, G54; OO G58, G59]
- a) 1/3 = ____ = ____  och  5/6
- b) 3/5 = ____ = ____  och  7/10
- c) 1/4 = ____ = ____  och  5/8

(Ruta: mellanledsrad per bråk)

**2.** Förläng två bråk till minsta gemensamma nämnare. Skriv mellanledet och svaret. [dagens blad Förlänga nivå 2; II G56, OO G62, R9]
- a) 2/5 = ____ = ____  och  1/4 = ____ = ____
- b) 3/10 = ____ = ____  och  1/4 = ____ = ____
- c) 2/3 = ____ = ____  och  1/5 = ____ = ____

(Ruta: mellanledsrad per bråk)

**3.** Vilken är den minsta gemensamma nämnaren? [OO R9]
- a) 6 och 9: ____
- b) 4 och 10: ____
- c) 2 och 7: ____

(Ruta: formRuta exakt)

### Facit Blad 1

**Blad 1A**

**1.** Förläng det ena bråket så att bråken får samma nämnare. Skriv mellanledet och svaret.
- a) 1/2 = (1 · 4)/(2 · 4) = 4/8 och 3/8 = 3/8  (minsta gemensamma nämnare 8)
- b) 2/3 = (2 · 3)/(3 · 3) = 6/9 och 5/9 = 5/9  (minsta gemensamma nämnare 9)
- c) 3/4 = (3 · 3)/(4 · 3) = 9/12 och 7/12 = 7/12  (minsta gemensamma nämnare 12)

**2.** Förläng två bråk till minsta gemensamma nämnare. Skriv mellanledet och svaret.
- a) 1/3 = (1 · 4)/(3 · 4) = 4/12 och 1/4 = (1 · 3)/(4 · 3) = 3/12  (minsta gemensamma nämnare 12)
- b) 2/3 = (2 · 4)/(3 · 4) = 8/12 och 1/4 = (1 · 3)/(4 · 3) = 3/12  (minsta gemensamma nämnare 12)
- c) 3/4 = (3 · 3)/(4 · 3) = 9/12 och 1/6 = (1 · 2)/(6 · 2) = 2/12  (minsta gemensamma nämnare 12)

**3.** Vilken är den minsta gemensamma nämnaren?
- a) 12
- b) 24
- c) 15

**Blad 1B**

**1.** Förläng det ena bråket så att bråken får samma nämnare. Skriv mellanledet och svaret.
- a) 1/3 = (1 · 2)/(3 · 2) = 2/6 och 5/6 = 5/6  (minsta gemensamma nämnare 6)
- b) 3/5 = (3 · 2)/(5 · 2) = 6/10 och 7/10 = 7/10  (minsta gemensamma nämnare 10)
- c) 1/4 = (1 · 2)/(4 · 2) = 2/8 och 5/8 = 5/8  (minsta gemensamma nämnare 8)

**2.** Förläng två bråk till minsta gemensamma nämnare. Skriv mellanledet och svaret.
- a) 2/5 = (2 · 4)/(5 · 4) = 8/20 och 1/4 = (1 · 5)/(4 · 5) = 5/20  (minsta gemensamma nämnare 20)
- b) 3/10 = (3 · 2)/(10 · 2) = 6/20 och 1/4 = (1 · 5)/(4 · 5) = 5/20  (minsta gemensamma nämnare 20)
- c) 2/3 = (2 · 5)/(3 · 5) = 10/15 och 1/5 = (1 · 3)/(5 · 3) = 3/15  (minsta gemensamma nämnare 15)

**3.** Vilken är den minsta gemensamma nämnaren?
- a) 18
- b) 20
- c) 14

## Blad 2A

**1.** Mia äter 1/3 av en pizza och Ali äter 1/4 av en likadan pizza. Skriv båda delarna i tolftedelar. [GG 4057, II G55]

Svar: ____/12 och ____/12  (formRuta taljare, nämnaren given, en ruta per bråk)

**2.** En kaka ska delas i lika stora bitar så att både 1/2 och 1/5 av kakan blir hela bitar. Hur många bitar blir det minst? [OO R9]

Svar: ____ bitar  (formRuta exakt)

**3.** Skriv 1/2, 2/3 och 3/4 med minsta gemensamma nämnare. [OO R10, GG 4056]

Svar: ____, ____ och ____  (formRuta exakt, en ruta per bråk)

**4.** Saga springer 3/4 km och Leo springer 5/6 km. Skriv båda sträckorna i tolftedels km. [II G55, OO G60]

Svar: ____/12 och ____/12 km  (formRuta taljare, nämnaren given, en ruta per bråk)

## Blad 2B

**1.** Ebba äter 1/2 av en tårta och Nils äter 1/3 av en likadan tårta. Skriv båda delarna i sjättedelar. [GG 4057, II G55]

Svar: ____/6 och ____/6  (formRuta taljare, nämnaren given, en ruta per bråk)

**2.** En kaka ska delas i lika stora bitar så att både 1/4 och 1/6 av kakan blir hela bitar. Hur många bitar blir det minst? [OO R9]

Svar: ____ bitar  (formRuta exakt)

**3.** Skriv 1/3, 1/6 och 3/4 med minsta gemensamma nämnare. [OO R10, GG 4056]

Svar: ____, ____ och ____  (formRuta exakt, en ruta per bråk)

**4.** Alva cyklar 2/3 mil och Isak cyklar 4/5 mil. Skriv båda sträckorna i femtondels mil. [II G55, OO G60]

Svar: ____/15 och ____/15 mil  (formRuta taljare, nämnaren given, en ruta per bråk)

### Facit Blad 2

**Blad 2A**

**1.** Svar: 4/12 och 3/12

**2.** Svar: 10 bitar

**3.** Svar: 6/12, 8/12 och 9/12

**4.** Svar: 9/12 och 10/12 km

**Blad 2B**

**1.** Svar: 3/6 och 2/6

**2.** Svar: 12 bitar

**3.** Svar: 4/12, 2/12 och 9/12

**4.** Svar: 10/15 och 12/15 mil

## Blad 3A

**1.** Förläng två bråk till minsta gemensamma nämnare. Skriv mellanledet och svaret. [OO R9, GG 4073]
- a) 5/6 = ____ = ____  och  3/8 = ____ = ____
- b) 4/9 = ____ = ____  och  5/12 = ____ = ____

(Ruta: mellanledsrad per bråk)

**2.** Förläng tre bråk till minsta gemensamma nämnare. Skriv mellanledet och svaret. [OO R10, GG 4056]
- a) 1/2 = ____ = ____  och  1/3 = ____ = ____  och  1/4 = ____ = ____
- b) 3/4 = ____ = ____  och  5/6 = ____ = ____  och  7/8 = ____ = ____

(Ruta: mellanledsrad per bråk)

## Blad 3B

**1.** Förläng två bråk till minsta gemensamma nämnare. Skriv mellanledet och svaret. [OO R9, GG 4073]
- a) 7/10 = ____ = ____  och  4/15 = ____ = ____
- b) 5/8 = ____ = ____  och  7/12 = ____ = ____

(Ruta: mellanledsrad per bråk)

**2.** Förläng tre bråk till minsta gemensamma nämnare. Skriv mellanledet och svaret. [OO R10, GG 4056]
- a) 2/3 = ____ = ____  och  1/4 = ____ = ____  och  5/6 = ____ = ____
- b) 1/6 = ____ = ____  och  3/8 = ____ = ____  och  2/9 = ____ = ____

(Ruta: mellanledsrad per bråk)

### Facit Blad 3

**Blad 3A**

**1.** Förläng två bråk till minsta gemensamma nämnare. Skriv mellanledet och svaret.
- a) 5/6 = (5 · 4)/(6 · 4) = 20/24 och 3/8 = (3 · 3)/(8 · 3) = 9/24  (minsta gemensamma nämnare 24)
- b) 4/9 = (4 · 4)/(9 · 4) = 16/36 och 5/12 = (5 · 3)/(12 · 3) = 15/36  (minsta gemensamma nämnare 36)

**2.** Förläng tre bråk till minsta gemensamma nämnare. Skriv mellanledet och svaret.
- a) 1/2 = (1 · 6)/(2 · 6) = 6/12 och 1/3 = (1 · 4)/(3 · 4) = 4/12 och 1/4 = (1 · 3)/(4 · 3) = 3/12  (minsta gemensamma nämnare 12)
- b) 3/4 = (3 · 6)/(4 · 6) = 18/24 och 5/6 = (5 · 4)/(6 · 4) = 20/24 och 7/8 = (7 · 3)/(8 · 3) = 21/24  (minsta gemensamma nämnare 24)

**Blad 3B**

**1.** Förläng två bråk till minsta gemensamma nämnare. Skriv mellanledet och svaret.
- a) 7/10 = (7 · 3)/(10 · 3) = 21/30 och 4/15 = (4 · 2)/(15 · 2) = 8/30  (minsta gemensamma nämnare 30)
- b) 5/8 = (5 · 3)/(8 · 3) = 15/24 och 7/12 = (7 · 2)/(12 · 2) = 14/24  (minsta gemensamma nämnare 24)

**2.** Förläng tre bråk till minsta gemensamma nämnare. Skriv mellanledet och svaret.
- a) 2/3 = (2 · 4)/(3 · 4) = 8/12 och 1/4 = (1 · 3)/(4 · 3) = 3/12 och 5/6 = (5 · 2)/(6 · 2) = 10/12  (minsta gemensamma nämnare 12)
- b) 1/6 = (1 · 12)/(6 · 12) = 12/72 och 3/8 = (3 · 9)/(8 · 9) = 27/72 och 2/9 = (2 · 8)/(9 · 8) = 16/72  (minsta gemensamma nämnare 72)

## Minsta gemensamma nämnare, Test 1

**1.** Förläng två bråk till minsta gemensamma nämnare. Skriv mellanledet och svaret. [II G56, OO R9]
- a) 1/2 = ____ = ____  och  2/7 = ____ = ____
- b) 3/8 = ____ = ____  och  1/6 = ____ = ____

(Ruta: mellanledsrad per bråk)

**2.** Vilken är den minsta gemensamma nämnaren? [OO R9]
- a) 6 och 10: ____

(Ruta: formRuta exakt)

### Facit Test 1

**1.** Förläng två bråk till minsta gemensamma nämnare. Skriv mellanledet och svaret.
- a) 1/2 = (1 · 7)/(2 · 7) = 7/14 och 2/7 = (2 · 2)/(7 · 2) = 4/14  (minsta gemensamma nämnare 14)
- b) 3/8 = (3 · 3)/(8 · 3) = 9/24 och 1/6 = (1 · 4)/(6 · 4) = 4/24  (minsta gemensamma nämnare 24)

**2.** Vilken är den minsta gemensamma nämnaren?
- a) 30

## Metodträning

Befintlig drill: mgnEngine (löv brak-mgn:rakna). Oförändrad.

---

## Flyttat (ordagrant ur dagens blad-k2-d3.js)

| Var nu | Tal | Pool i dag |
|---|---|---|
| Förlänga bråk, Blad 1A uppg 1a | 4/5 med 2 | FORL_MED2 |
| Förlänga bråk, Blad 1A uppg 1b | 3/4 med 2 | FORL_MED2 |
| Förlänga bråk, Blad 1A uppg 1c | 2/5 med 2 | FORL_MED2 |
| Förlänga bråk, Blad 1A uppg 1d | 5/9 med 2 | FORL_MED2 |
| Förlänga bråk, Blad 1A uppg 2a | 2/9 med 3 | FORL_MED3 |
| Förlänga bråk, Blad 1A uppg 2b | 3/4 med 3 | FORL_MED3 |
| Förlänga bråk, Blad 1A uppg 2c | 4/7 med 3 | FORL_MED3 |
| Förlänga bråk, Blad 1A uppg 2d | 3/10 med 3 | FORL_MED3 |
| Förlänga bråk, Blad 1A uppg 3a | 2/5 | FORL_MC |
| Förlänga bråk, Blad 1A uppg 3b | 2/3 | FORL_MC |
| Förlänga bråk, Blad 1A uppg 3c | 1/3 | FORL_MC |
| Förlänga bråk, Blad 1B uppg 1a | 1/5 med 2 | FORL_MED2 |
| Förlänga bråk, Blad 1B uppg 1b | 2/3 med 2 | FORL_MED2 |
| Förlänga bråk, Blad 1B uppg 1c | 3/7 med 2 | FORL_MED2 |
| Förlänga bråk, Blad 1B uppg 1d | 7/10 med 2 | FORL_MED2 |
| Förlänga bråk, Blad 1B uppg 2a | 5/8 med 3 | FORL_MED3 |
| Förlänga bråk, Blad 1B uppg 2b | 1/6 med 3 | FORL_MED3 |
| Förlänga bråk, Blad 1B uppg 2c | 2/5 med 3 | FORL_MED3 |
| Förlänga bråk, Blad 1B uppg 2d | 5/7 med 3 | FORL_MED3 |
| Förlänga bråk, Blad 1B uppg 3a | 6/7 | FORL_MC |
| Förlänga bråk, Blad 1B uppg 3b | 3/4 | FORL_MC |
| Likformiga bråk, Blad 1A uppg 1a | 3/8 → /24 | FORL_TILL |
| Likformiga bråk, Blad 1A uppg 1b | 5/6 → /30 | FORL_TILL |
| Likformiga bråk, Blad 1A uppg 1c | 4/9 → /36 | FORL_TILL |
| Likformiga bråk, Blad 1A uppg 2a | 3/5 → /20 | FORL_LUCKA |
| Likformiga bråk, Blad 1A uppg 2b | 2/3 → /12 | FORL_LUCKA |
| Likformiga bråk, Blad 1A uppg 2c | 3/4 → /20 | FORL_LUCKA |
| Likformiga bråk, Blad 1B uppg 1a | 7/10 → /50 | FORL_TILL |
| Likformiga bråk, Blad 1B uppg 1b | 2/7 → /28 | FORL_TILL |
| Likformiga bråk, Blad 1B uppg 1c | 3/5 → /45 | FORL_TILL |
| Likformiga bråk, Blad 1B uppg 2a | 4/9 → /27 | FORL_LUCKA |
| Likformiga bråk, Blad 1B uppg 2b | 5/6 → /24 | FORL_LUCKA |
| Likformiga bråk, Blad 1B uppg 2c | 2/7 → /21 | FORL_LUCKA |
| Likformiga bråk, Blad 3A uppg 1a | 5/6 → /60 | FORL_TILL60 |
| Likformiga bråk, Blad 3A uppg 1b | 7/10 → /60 | FORL_TILL60 |
| Likformiga bråk, Blad 3A uppg 1c | 3/4 → /60 | FORL_TILL60 |
| Likformiga bråk, Blad 3B uppg 1a | 2/5 → /60 | FORL_TILL60 |
| Likformiga bråk, Blad 3B uppg 1b | 1/3 → /60 | FORL_TILL60 |
| Förkorta bråk, Blad 1A uppg 1a | 4/6 | FORK_MED2 |
| Förkorta bråk, Blad 1A uppg 1b | 4/14 | FORK_MED2 |
| Förkorta bråk, Blad 1A uppg 1c | 6/8 | FORK_MED2 |
| Förkorta bråk, Blad 1A uppg 1d | 10/12 | FORK_MED2 |
| Förkorta bråk, Blad 1A uppg 2a | 10/15 | FORK_MED5 |
| Förkorta bråk, Blad 1A uppg 2b | 15/20 | FORK_MED5 |
| Förkorta bråk, Blad 1A uppg 2c | 20/25 | FORK_MED5 |
| Förkorta bråk, Blad 1A uppg 2d | 5/30 | FORK_MED5 |
| Förkorta bråk, Blad 1A uppg 3a | 16/20 | FORK_ENK1 |
| Förkorta bråk, Blad 1A uppg 3b | 15/25 | FORK_ENK1 |
| Förkorta bråk, Blad 1A uppg 3c | 24/30 | FORK_ENK1 |
| Förkorta bråk, Blad 1A uppg 4a | stambråk (öppen) | stambråk |
| Förkorta bråk, Blad 1A uppg 5a | 4/8, 6/9, 9/12, 4/10 | FORK_PARA |
| Förkorta bråk, Blad 1B uppg 1a | 8/10 | FORK_MED2 |
| Förkorta bråk, Blad 1B uppg 1b | 6/14 | FORK_MED2 |
| Förkorta bråk, Blad 1B uppg 1c | 14/16 | FORK_MED2 |
| Förkorta bråk, Blad 1B uppg 1d | 10/18 | FORK_MED2 |
| Förkorta bråk, Blad 1B uppg 2a | 35/40 | FORK_MED5 |
| Förkorta bråk, Blad 1B uppg 2b | 15/50 | FORK_MED5 |
| Förkorta bråk, Blad 1B uppg 2c | 10/45 | FORK_MED5 |
| Förkorta bråk, Blad 1B uppg 3a | 6/9 | FORK_ENK1 |
| Förkorta bråk, Blad 1B uppg 3b | 8/12 | FORK_ENK1 |
| Förkorta bråk, Blad 1B uppg 3c | 9/15 | FORK_ENK1 |
| Förkorta bråk, Blad 1B uppg 4a | stambråk (öppen) | stambråk |
| Förkorta bråk, Blad 1B uppg 5a | 6/8, 10/15, 8/10, 3/12 | FORK_PARA |
| Förkorta bråk, Blad 3A uppg 1a | 16/40 | FORK_LANG |
| Förkorta bråk, Blad 3A uppg 1b | 24/54 | FORK_LANG |
| Förkorta bråk, Blad 3A uppg 1c | 27/36 | FORK_LANG |
| Förkorta bråk, Blad 3A uppg 1d | 48/60 | FORK_LANG |
| Förkorta bråk, Blad 3A uppg 2a | 72/20 | FORK_BLAND |
| Förkorta bråk, Blad 3A uppg 2b | 96/18 | FORK_BLAND |
| Förkorta bråk, Blad 3A uppg 2c | 63/36 | FORK_BLAND |
| Förkorta bråk, Blad 3A uppg 5a | 2/6, 6/8, 10/12, 4/5 | FORK_PARA |
| Förkorta bråk, Blad 3B uppg 1a | 36/48 | FORK_LANG |
| Förkorta bråk, Blad 3B uppg 1b | 40/72 | FORK_LANG |
| Förkorta bråk, Blad 3B uppg 1c | 42/54 | FORK_LANG |
| Förkorta bråk, Blad 3B uppg 1d | 20/36 | FORK_LANG |
| Förkorta bråk, Blad 3B uppg 2a | 88/24 | FORK_BLAND |
| Förkorta bråk, Blad 3B uppg 2b | 60/16 | FORK_BLAND |
| Förkorta bråk, Blad 3B uppg 2c | 84/36 | FORK_BLAND |
| Minsta gemensamma nämnare, Blad 1A uppg 2a | 1/3 och 1/4 | MGN_PAIRS |
| Minsta gemensamma nämnare, Blad 1A uppg 2b | 2/3 och 1/4 | MGN_PAIRS |
| Minsta gemensamma nämnare, Blad 1A uppg 2c | 3/4 och 1/6 | MGN_PAIRS |
| Minsta gemensamma nämnare, Blad 1B uppg 2a | 2/5 och 1/4 | MGN_PAIRS |
| Minsta gemensamma nämnare, Blad 1B uppg 2b | 3/10 och 1/4 | MGN_PAIRS |

Flyttade deluppgifter: 83. Alla dagens pooler är med utom FORL_TECKEN (flyttar till d4).

## Nytt

Nya deluppgifter: 111 av 194. Alla har förlaga i hakparentes. Inget är [författad].

## Avvikelser (beslutade 2026-12-23)

1. **Tecken < = >** (FORL_TECKEN, 7 par) flyttar till d4 (brak-jmf-lika:begrepp). Notering, godkänd.
2. **Stambråksraden är öppen** och står en gång per blad (Moment 3 Blad 1 uppg 4, A och B). Godkänd.
3. **Parningen blandar ordningen** i bladet. Facit anger varje bråk med sin förkortade form. Notering, godkänd.
4. **Valrutan har fem alternativ** som dagens FORL_MC. Notering, godkänd.
5. **Förläng det ena bråket:** bråket med rätt nämnare står utan rutor. Godkänd.
6. **Lästal med flera bråk:** en ruta per bråk, med rutan enligt rättelsen. Godkänd.
7. **Hundradelar → decimalform** (Moment 2 Blad 2 uppg 2) är spiral mot d2. Notering, godkänd.
8. **Krock mot andra filer** sökt. Notering, godkänd.
9. Bråkanalys saknas för HH, JJ, KK, LL, MM och NN. Notering, godkänd.

## Ändrat i v2

- Stambråk: en rad i stället för tre (Moment 3 Blad 1A och 1B uppg 4).
- formRuta taljare med nämnaren given: Moment 1 Blad 2 uppg 1 och 2, Moment 2 Blad 2 uppg 3 och 4, Moment 4 Blad 2 uppg 1 och 4 (A och B), en ruta per bråk.
- formRuta enklaste: Moment 1 Blad 2 uppg 3 (A och B).
- formRuta exakt, en ruta per bråk: Moment 4 Blad 2 uppg 3 (A och B).
- Genomgång av resten med samma fråga. En ruta till bytt: Moment 2 Blad 2 uppg 2 (A och B) godtog 0,6 utan förlängning (3/5 = 0,6 genom division). Den har nu två rutor i samma rad, ____/100 = ____ (formRuta taljare med nämnaren 100, sedan formRuta decimal), som formkedjan i d2. Behöver ditt ja.
- Övriga rutor godtar inget svar utan förlängning eller förkortning: mellanledsraden rättar faktorn och svaret, luckraderna har nämnaren eller bråket givet, lästalen med "Svara i enklaste form" har formRuta enklaste, heltalssvaren (bitar, förlängt med) formRuta exakt.

## Kontroll

194 deluppgifter. Varje svar omräknat med exakta bråk: fel inga. Förläng: bråket i enklaste form, nämnaren går jämnt upp. Förkorta: med största gemensamma delaren. Valrutan: exakt ett alternativ med samma värde. Luckraden: samma faktor uppe och nere. Minsta gemensamma nämnare: minsta gemensamma multipeln. Dubbletter i filen: inga.
