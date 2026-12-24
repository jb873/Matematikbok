<!--
KÄLLA: innehållschatten 2026-12-23 (k2-d4-jamfora-brak-k1-v2.md). Facit kontrollräknat av ramverkschatten 2026-12-23: 116 jämförelser och summor med exakta bråk, sant/falskt per bråk, storleksordningarna, lästalen och konstruktionsvillkorens exempel. Fel: inga.
ÄNDRINGAR: Moment 4 Summa mot 1, Blad 2B uppg 2: "En väg asfalteras. Första dagen blir 5/8 klar och andra dagen 4/7. Är det mer eller mindre än hela vägen?" → "Ella springer 5/8 km på förmiddagen och 4/7 km på eftermiddagen. Har hon sprungit mer eller mindre än 1 km?" (mer än hela vägen kan inte asfalteras). Talen och facit oförändrade.
PLACERING: doc/innehall/k2-d4-jamfora-brak-k1.md
-->
# Kapitel 2 åk 7 – d4 Jämföra bråk, nytt format (k1-format, version 2)

Delkapitlet får k1:s momentsida. Fem moment, ett per löv, i taxonomins ordning (beslut Joachim 2026-12-23). Varje moment får metodträning med lövets befintliga drill, oförändrad.

**Ordna med närmevärde** (brak-jmf-narmevarde:resonera) är inte med i d4. Lövet är mål i åk 9 och har sin drill (narmevardeOrdnaEngine) på nians väg. Lövet och drillen står kvar orörda.

**Från d3:** Tecken < = > (FORL_TECKEN, 7 par) flyttar hit, ordagrant, till Moment 1 (Blad 1A uppg 3 och Blad 3A uppg 1). Löv brak-jmf-lika:begrepp, som i dag.

**Joachims 13 uppgifter** följer med ordagrant till sina moment, märkta [Joachims blad uppg n]. Uppg 2, 3 och 4 är omgjorda till sant eller falskt per bråk; bråken och texten står kvar. Gamla Öva-adresser leder till Moment 2 Mot 1/2 och 1, där flest hamnade (uppg 2, 3, 4 och 7).

## Beteckningar

- [förlaga] = bokuppgift som uppgiften följer. GG Modul 7, II Matte Direkt 7, OO Matte Direkt 7 (ny), PP Vektor 7, QQ Matte Direkt 7 Bonniers, RR Favorit 7.
- [Joachims blad uppg n] = uppgiften ur dagens blad-k2-d4.js, ordagrant.
- ☐ = rutan där tecknet eller talet ska stå. ____ = svarsruta.
- Rader: bara dagens. Knappraden (vilket är störst, större/mindre, < = >, sant/falskt), valrutan med ett val, storleksordningens bråkrutor och konstruktionsraden med villkor.

## Regler

- Inget flerval med flera rätta: "Vilka av bråken …" är sant eller falskt per bråk.
- Rutvalet: ingen ruta godtar ett svar där eleven inte har jämfört. Konstruktionsraden är öppen (alla bråk som uppfyller villkoret godkänns), som i dag.
- Metodens namn står i uppgiftstexten på Blad 1.
- Grund, provnivå, högst en svårare. Högst ca 10 uppgifter per blad.
- Facit är kontrollräknat med exakta bråk (Python Fraction).

## 1 Analys av böckerna

| Uppgiftstyp | Förlagor | Antal | Format |
|---|---|---|---|
| Vilket bråk är störst/minst (samma nämnare, samma täljare, över 1) | II G13, G14, D4, D5, B12; OO G31, G32, D7, B7, B14, B34; QQ 9, 10, D9; RR B2:24 | 15 | skriv bråk (+ fritext) |
| Välj tecken <, > eller = | GG 4038; PP 3210 | 2 | välj tecken |
| Störst genom samma nämnare (förläng/förkorta) | GG 4043, 4044; OO G42, G51, B41 | 5 | skriv / välj |
| Välj största andelen | GG 4020; OO G36 | 2 | välj |
| Minst och störst (stambråk, nära 1) | QQ 12 | 1 | skriv bråk |
| Större/mindre än 1, mot 1/2, mellan 1/2 och 1 | GG 4001; II G16; OO G34; QQ 8, 13 | 5 | välj ur ruta |
| Vilka täljare/nämnare ger mindre/större än 1 | GG 4002, 4003 | 2 | välj ur ruta |
| Jämför med hälften + förklara | PP 3223 | 1 | skriv bråk + fritext |
| Ordna bråk efter storlek | II G15, G17, D6; OO G33, G35; PP 3205, 3211, 3215, 3219; QQ 11, 14; GG 4053; RR B2:16 | 14 | skriv bråk |
| Ordna bråk och decimaltal / olika enheter | OO G73; PP 3130; QQ 58, 66, D12; II R6 | 6 | skriv – hör till d2/enheter |
| Summa mot 1 (¾ + 1/5 > 1) | II SF12, QQ SF12 | 2 | sant/falskt |
| Vatten i två flaskor / häll över | GG 4067; OO UB-B, D16 | 3 | skriv bråk |
| Saknad täljare/nämnare så att summan blir 1 | GG 4077 | 1 | lucka |
| Bästa närmevärdet till en summa | OO R22 | 1 | välj ur ruta + fritext |
| Närmevärde till π med bråk | II U-E | 1 | öppen – över åk 7 |
| Bråk mellan två bråk / mellan 1/2 och … | PP 3131, 3226; RR B2:15, B2:23 | 4 | öppen |
| Två olika bråk med summan 1/5 | OO R24 | 1 | öppen |
| Förklara / vem har rätt | OO D13, G50, U-Vem; II B5, G18; OO B4 | 6 | fritext – stryks |

HH, JJ, KK, LL, MM och NN saknar bråkanalys.

## 2 Täckning

| Typ | Moment | Blad 1 | Blad 2 | Blad 3 | Test 1 |
|---|---|---|---|---|---|
| Störst, samma nämnare/täljare | 1 | uppg 1, 2 | uppg 1, 2 | – | uppg 1 |
| Tecken < = > | 1 | uppg 3 | – | uppg 1 | uppg 2 |
| Störst genom samma nämnare | 1 | – | uppg 3 | uppg 1 | – |
| Störst nära 1 (3/4, 4/5, 5/6) | 1 | – | – | uppg 2, 3 | – |
| Större än 1 / mindre än 1/2 / mellan | 2 | uppg 1, 3, 4 | uppg 1–3 | – | uppg 1, 2 |
| Tecken mot 1 och 1/2 | 2 | uppg 2 | – | uppg 2 | uppg 3 |
| Vilka täljare ger … | 2 | – | – | uppg 1 | – |
| Ordna, samma täljare/nämnare | 3 | uppg 1, 2 | uppg 1, 2 | – | uppg 1a |
| Ordna med 1/2 och 1, gör nämnarna lika | 3 | – | – | uppg 1, 2 | uppg 1b |
| Närmevärde | – | – | – | – | – |
| Summa mot 1 | 4 | uppg 1 | uppg 1, 2 | uppg 1 | uppg 1 |
| Konstruera bråk | 5 | uppg 1, 2 | – | uppg 1, 2 | uppg 1, 2 |

Struket: förklara/vem har rätt (fritext). Ordna bråk och decimaltal hör till d2 och enheter. Närmevärde: mål i åk 9, inte med i d4 (beslut). Konstruera bråk har inget Blad 2: böckerna har inga lästal där man konstruerar bråk efter villkor (beslut).

## 3 Moment

| Moment | Löv | Joachims uppg | Blad | Metodträning |
|---|---|---|---|---|
| Samma täljare eller nämnare | brak-jmf-lika:begrepp | 1, 11, 12 | 1, 2, 3, test | klickaStorstEngine |
| Mot 1/2 och 1 | brak-jmf-riktmark:begrepp | 2, 3, 4, 7 | 1, 2, 3, test | markeraRiktmarkEngine |
| Storleksordna | brak-jmf-ordna:resonera | 5, 9 | 1, 2, 3, test | storleksordnaEngine |
| Summa mot 1 | brak-jmf-summa:resonera | 10 | 1, 2, 3, test | summaMot1Engine |
| Konstruera bråk | brak-jmf-konstr:resonera | 6, 8, 13 | 1, 3, test (inget Blad 2, beslut) | konstrueraEngine |

# Moment 1 Samma täljare eller nämnare

Löv: brak-jmf-lika:begrepp. Metod: Samma nämnare: störst täljare är störst. Samma täljare: minst nämnare är störst. Olika: gör nämnarna lika.

## Blad 1A

**1.** Samma nämnare: störst täljare är störst. Vilket bråk är störst? [Joachims blad uppg 1a; II G13, OO G31, QQ 9]
- a) 5/8 eller 7/8
- b) 4/11 eller 9/11
- c) 7/12 eller 5/12

(Ruta: knapprad, två bråk)

**2.** Samma täljare: minst nämnare är störst. Vilket bråk är störst? [Joachims blad uppg 1b; II G14, OO G32, QQ 10]
- a) 3/4 eller 3/5
- b) 2/9 eller 2/7
- c) 5/6 eller 5/8

(Ruta: knapprad, två bråk)

**3.** Vilket tecken ska stå mellan bråken? <, = eller > [d3 Förlänga nivå 1 (FORL_TECKEN); GG 4038, PP 3210]
- a) 5/9 ☐ 7/9   < / = / >
- b) 3/4 ☐ 3/8   < / = / >
- c) 4/9 ☐ 8/18   < / = / >
- d) 3/5 ☐ 6/10   < / = / >

(Ruta: tecknet i rutan (knapprad < = >))

## Blad 1B

**1.** Samma nämnare: störst täljare är störst. Vilket bråk är störst? [II G13, OO G31, QQ 9]
- a) 3/10 eller 7/10
- b) 6/13 eller 4/13
- c) 2/5 eller 4/5

(Ruta: knapprad, två bråk)

**2.** Samma täljare: minst nämnare är störst. Vilket bråk är störst? [II G14, OO G32, QQ 10]
- a) 4/7 eller 4/9
- b) 1/8 eller 1/6
- c) 7/10 eller 7/12

(Ruta: knapprad, två bråk)

**3.** Vilket tecken ska stå mellan bråken? <, = eller > [GG 4038, PP 3210]
- a) 8/11 ☐ 6/11   < / = / >
- b) 2/7 ☐ 2/3   < / = / >
- c) 5/6 ☐ 10/12   < / = / >
- d) 4/7 ☐ 12/21   < / = / >

(Ruta: tecknet i rutan (knapprad < = >))

### Facit Blad 1

**Blad 1A**

**1.** Samma nämnare: störst täljare är störst. Vilket bråk är störst?
- a) 7/8
- b) 9/11
- c) 7/12

**2.** Samma täljare: minst nämnare är störst. Vilket bråk är störst?
- a) 3/4
- b) 2/7
- c) 5/6

**3.** Vilket tecken ska stå mellan bråken? <, = eller >
- a) 5/9 < 7/9
- b) 3/4 > 3/8
- c) 4/9 = 8/18
- d) 3/5 = 6/10

**Blad 1B**

**1.** Samma nämnare: störst täljare är störst. Vilket bråk är störst?
- a) 7/10
- b) 6/13
- c) 4/5

**2.** Samma täljare: minst nämnare är störst. Vilket bråk är störst?
- a) 4/7
- b) 1/6
- c) 7/10

**3.** Vilket tecken ska stå mellan bråken? <, = eller >
- a) 8/11 > 6/11
- b) 2/7 < 2/3
- c) 5/6 = 10/12
- d) 4/7 = 12/21

## Blad 2A

**1.** Leo äter 3/8 av en pizza. Moa äter 5/8 av en likadan pizza. Vem äter mest? [GG 4020, OO G36]

Svar: Leo / Moa  (knapprad)

**2.** Två lika långa band klipps. Elsa får 2/5 av sitt band och Omar får 2/7 av sitt. Vem får den längsta biten? [QQ 10, II G14]

Svar: Elsa / Omar  (knapprad)

**3.** Ida har målat 3/4 av ett plank. Noah har målat 5/8 av ett lika långt plank. Vem har målat minst? [GG 4043, OO G42]

Svar: Ida / Noah  (knapprad)

## Blad 2B

**1.** Sara dricker 4/10 av en flaska saft. Ali dricker 7/10 av en likadan flaska. Vem dricker mest? [GG 4020, OO G36]

Svar: Sara / Ali  (knapprad)

**2.** Två lika stora tårtor delas. Mia får 3/7 av den ena tårtan och Nils får 3/10 av den andra. Vem får den största biten? [QQ 10, II G14]

Svar: Mia / Nils  (knapprad)

**3.** Alva har sprungit 2/3 av en bana. Isak har sprungit 7/9 av en lika lång bana. Vem har sprungit minst? [GG 4043, OO G42]

Svar: Alva / Isak  (knapprad)

### Facit Blad 2

**Blad 2A**

**1.** Moa (3/8 < 5/8)

**2.** Elsa (2/5 > 2/7)

**3.** Noah (3/4 > 5/8)

**Blad 2B**

**1.** Ali (4/10 < 7/10)

**2.** Mia (3/7 > 3/10)

**3.** Alva (2/3 < 7/9)

## Blad 3A

**1.** Gör nämnarna lika. Vilket tecken ska stå mellan bråken? <, = eller > [d3 Förlänga nivå 1 (FORL_TECKEN); GG 4043, 4044, OO G51]
- a) 5/6 ☐ 7/8   < / = / >
- b) 3/5 ☐ 7/10   < / = / >
- c) 7/10 ☐ 2/3   < / = / >

(Ruta: tecknet i rutan (knapprad < = >))

**2.** Vilket bråk är störst? [Joachims blad uppg 11; QQ 12]
- a) 3/4   4/5   5/6

(Ruta: valruta, ett val)

**3.** Vilket bråk är störst? [Joachims blad uppg 12; QQ 12]
- a) 4/3   5/4   6/5

(Ruta: valruta, ett val)

## Blad 3B

**1.** Gör nämnarna lika. Vilket tecken ska stå mellan bråken? <, = eller > [GG 4043, 4044, OO G51]
- a) 4/9 ☐ 1/3   < / = / >
- b) 5/8 ☐ 7/12   < / = / >
- c) 9/12 ☐ 6/8   < / = / >

(Ruta: tecknet i rutan (knapprad < = >))

**2.** Vilket bråk är störst? [QQ 12]
- a) 6/7   7/8   8/9

(Ruta: valruta, ett val)

**3.** Vilket bråk är störst? [QQ 12]
- a) 7/6   8/7   9/8

(Ruta: valruta, ett val)

### Facit Blad 3

**Blad 3A**

**1.** Gör nämnarna lika. Vilket tecken ska stå mellan bråken? <, = eller >
- a) 5/6 < 7/8
- b) 3/5 < 7/10
- c) 7/10 > 2/3

**2.** Vilket bråk är störst?
- a) 5/6

**3.** Vilket bråk är störst?
- a) 4/3

**Blad 3B**

**1.** Gör nämnarna lika. Vilket tecken ska stå mellan bråken? <, = eller >
- a) 4/9 > 1/3
- b) 5/8 > 7/12
- c) 9/12 = 6/8

**2.** Vilket bråk är störst?
- a) 8/9

**3.** Vilket bråk är störst?
- a) 7/6

## Samma täljare eller nämnare, Test 1

**1.** Vilket bråk är störst? [II G13, G14]
- a) 4/9 eller 7/9
- b) 6/7 eller 6/11

(Ruta: knapprad, två bråk)

**2.** Vilket tecken ska stå mellan bråken? <, = eller > [GG 4038]
- a) 2/3 ☐ 8/12   < / = / >
- b) 3/4 ☐ 5/8   < / = / >

(Ruta: tecknet i rutan (knapprad < = >))

### Facit Test 1

**1.** Vilket bråk är störst?
- a) 7/9
- b) 6/7

**2.** Vilket tecken ska stå mellan bråken? <, = eller >
- a) 2/3 = 8/12
- b) 3/4 > 5/8

## Metodträning

Befintlig drill: klickaStorstEngine (löv brak-jmf-lika:begrepp, ak7-k2-ram.html). Oförändrad.

# Moment 2 Mot 1/2 och 1

Löv: brak-jmf-riktmark:begrepp. Metod: Jämför med 1: täljaren större än nämnaren ger mer än 1. Jämför med en halv: dubbla täljaren och jämför med nämnaren.

## Blad 1A

**1.** Jämför täljaren med nämnaren. Vilka av bråken är större än 1? Välj sant eller falskt för varje bråk. [Joachims blad uppg 2; GG 4001, QQ 8]
- a) 6/7   Sant / Falskt
- b) 7/6   Sant / Falskt
- c) 23/17   Sant / Falskt
- d) 19/20   Sant / Falskt
- e) 17/17   Sant / Falskt

(Ruta: knapprad Sant/Falskt)

**2.** Jämför med 1. Vilket tecken ska stå i rutan, < > eller =? [Joachims blad uppg 7; GG 4038, QQ 8]
- a) 5/6 ☐ 1   < / = / >
- b) 7/7 ☐ 1   < / = / >
- c) 1 ☐ 7/8   < / = / >
- d) 1 ☐ 9/8   < / = / >

(Ruta: tecknet i rutan (knapprad < = >))

**3.** Jämför med en halv. Vilka av bråken är mindre än 1/2? Välj sant eller falskt för varje bråk. [Joachims blad uppg 3; II G16, OO G34, QQ 13]
- a) 4/9   Sant / Falskt
- b) 7/13   Sant / Falskt
- c) 8/15   Sant / Falskt
- d) 6/13   Sant / Falskt
- e) 11/19   Sant / Falskt

(Ruta: knapprad Sant/Falskt)

**4.** Jämför med en halv och med 1. Vilka av bråken är större än 1/2 men mindre än 1? Välj sant eller falskt för varje bråk. [Joachims blad uppg 4; II G16, OO G34, QQ 13]
- a) 13/12   Sant / Falskt
- b) 5/11   Sant / Falskt
- c) 7/15   Sant / Falskt
- d) 10/19   Sant / Falskt
- e) 7/6   Sant / Falskt

(Ruta: knapprad Sant/Falskt)

## Blad 1B

**1.** Jämför täljaren med nämnaren. Vilka av bråken är större än 1? Välj sant eller falskt för varje bråk. [GG 4001, QQ 8]
- a) 9/8   Sant / Falskt
- b) 8/9   Sant / Falskt
- c) 15/15   Sant / Falskt
- d) 21/19   Sant / Falskt
- e) 12/13   Sant / Falskt

(Ruta: knapprad Sant/Falskt)

**2.** Jämför med 1. Vilket tecken ska stå i rutan, < > eller =? [GG 4038, QQ 8]
- a) 4/5 ☐ 1   < / = / >
- b) 9/9 ☐ 1   < / = / >
- c) 1 ☐ 6/5   < / = / >
- d) 1 ☐ 11/12   < / = / >

(Ruta: tecknet i rutan (knapprad < = >))

**3.** Jämför med en halv. Vilka av bråken är mindre än 1/2? Välj sant eller falskt för varje bråk. [II G16, OO G34, QQ 13]
- a) 5/11   Sant / Falskt
- b) 6/11   Sant / Falskt
- c) 7/16   Sant / Falskt
- d) 9/17   Sant / Falskt
- e) 12/25   Sant / Falskt

(Ruta: knapprad Sant/Falskt)

**4.** Jämför med en halv och med 1. Vilka av bråken är större än 1/2 men mindre än 1? Välj sant eller falskt för varje bråk. [II G16, OO G34, QQ 13]
- a) 11/10   Sant / Falskt
- b) 6/13   Sant / Falskt
- c) 7/12   Sant / Falskt
- d) 9/20   Sant / Falskt
- e) 8/7   Sant / Falskt

(Ruta: knapprad Sant/Falskt)

### Facit Blad 1

**Blad 1A**

**1.** Jämför täljaren med nämnaren. Vilka av bråken är större än 1? Välj sant eller falskt för varje bråk.
- a) 6/7: falskt
- b) 7/6: sant
- c) 23/17: sant
- d) 19/20: falskt
- e) 17/17: falskt

**2.** Jämför med 1. Vilket tecken ska stå i rutan, < > eller =?
- a) 5/6 < 1
- b) 7/7 = 1
- c) 1 > 7/8
- d) 1 < 9/8

**3.** Jämför med en halv. Vilka av bråken är mindre än 1/2? Välj sant eller falskt för varje bråk.
- a) 4/9: sant
- b) 7/13: falskt
- c) 8/15: falskt
- d) 6/13: sant
- e) 11/19: falskt

**4.** Jämför med en halv och med 1. Vilka av bråken är större än 1/2 men mindre än 1? Välj sant eller falskt för varje bråk.
- a) 13/12: falskt
- b) 5/11: falskt
- c) 7/15: falskt
- d) 10/19: sant
- e) 7/6: falskt

**Blad 1B**

**1.** Jämför täljaren med nämnaren. Vilka av bråken är större än 1? Välj sant eller falskt för varje bråk.
- a) 9/8: sant
- b) 8/9: falskt
- c) 15/15: falskt
- d) 21/19: sant
- e) 12/13: falskt

**2.** Jämför med 1. Vilket tecken ska stå i rutan, < > eller =?
- a) 4/5 < 1
- b) 9/9 = 1
- c) 1 < 6/5
- d) 1 > 11/12

**3.** Jämför med en halv. Vilka av bråken är mindre än 1/2? Välj sant eller falskt för varje bråk.
- a) 5/11: sant
- b) 6/11: falskt
- c) 7/16: sant
- d) 9/17: falskt
- e) 12/25: sant

**4.** Jämför med en halv och med 1. Vilka av bråken är större än 1/2 men mindre än 1? Välj sant eller falskt för varje bråk.
- a) 11/10: falskt
- b) 6/13: falskt
- c) 7/12: sant
- d) 9/20: falskt
- e) 8/7: falskt

## Blad 2A

**1.** Ella har läst 7/12 av en bok. Har hon läst mer eller mindre än halva boken? [QQ 8, PP 3223]

Svar: mer / mindre  (knapprad)

**2.** En kanna rymmer 1 liter. Omar häller i 9/8 liter vatten. Är det mer eller mindre än kannan rymmer? [QQ 8, GG 4001]

Svar: mer / mindre  (knapprad)

**3.** Klassen har spelat 5/11 av matchen. Är det mer eller mindre än halva matchen? [QQ 13, II G16]

Svar: mer / mindre  (knapprad)

## Blad 2B

**1.** Nora har cyklat 6/13 av vägen. Har hon cyklat mer eller mindre än halva vägen? [QQ 8, PP 3223]

Svar: mer / mindre  (knapprad)

**2.** En flaska rymmer 1 liter. Adam fyller den med 11/12 liter saft. Är det mer eller mindre än flaskan rymmer? [QQ 8, GG 4001]

Svar: mer / mindre  (knapprad)

**3.** Lina har gått 8/15 av en promenad. Har hon gått mer eller mindre än halva promenaden? [QQ 13, II G16]

Svar: mer / mindre  (knapprad)

### Facit Blad 2

**Blad 2A**

**1.** mer (7/12 > 1/2)

**2.** mer (9/8 > 1)

**3.** mindre (5/11 < 1/2)

**Blad 2B**

**1.** mindre (6/13 < 1/2)

**2.** mindre (11/12 < 1)

**3.** mer (8/15 > 1/2)

## Blad 3A

**1.** Bråket ☐/9 ska ligga mellan 1/2 och 1. Kan talet i rutan vara … ? Välj sant eller falskt. [GG 4002, 4003]
- a) ☐ = 4   Sant / Falskt
- b) ☐ = 5   Sant / Falskt
- c) ☐ = 8   Sant / Falskt
- d) ☐ = 9   Sant / Falskt
- e) ☐ = 10   Sant / Falskt

(Ruta: knapprad Sant/Falskt)

**2.** Jämför med en halv. Vilket tecken ska stå i rutan, < > eller =? [PP 3223, QQ 14]
- a) 5/10 ☐ 1/2   < / = / >
- b) 7/15 ☐ 1/2   < / = / >
- c) 1/2 ☐ 9/16   < / = / >

(Ruta: tecknet i rutan (knapprad < = >))

## Blad 3B

**1.** Bråket ☐/11 ska ligga mellan 1/2 och 1. Kan talet i rutan vara … ? Välj sant eller falskt. [GG 4002, 4003]
- a) ☐ = 5   Sant / Falskt
- b) ☐ = 6   Sant / Falskt
- c) ☐ = 10   Sant / Falskt
- d) ☐ = 11   Sant / Falskt
- e) ☐ = 12   Sant / Falskt

(Ruta: knapprad Sant/Falskt)

**2.** Jämför med en halv. Vilket tecken ska stå i rutan, < > eller =? [PP 3223, QQ 14]
- a) 6/12 ☐ 1/2   < / = / >
- b) 8/17 ☐ 1/2   < / = / >
- c) 1/2 ☐ 10/19   < / = / >

(Ruta: tecknet i rutan (knapprad < = >))

### Facit Blad 3

**Blad 3A**

**1.** Bråket ☐/9 ska ligga mellan 1/2 och 1. Kan talet i rutan vara … ? Välj sant eller falskt.
- a) ☐ = 4: falskt
- b) ☐ = 5: sant
- c) ☐ = 8: sant
- d) ☐ = 9: falskt
- e) ☐ = 10: falskt

**2.** Jämför med en halv. Vilket tecken ska stå i rutan, < > eller =?
- a) 5/10 = 1/2
- b) 7/15 < 1/2
- c) 1/2 < 9/16

**Blad 3B**

**1.** Bråket ☐/11 ska ligga mellan 1/2 och 1. Kan talet i rutan vara … ? Välj sant eller falskt.
- a) ☐ = 5: falskt
- b) ☐ = 6: sant
- c) ☐ = 10: sant
- d) ☐ = 11: falskt
- e) ☐ = 12: falskt

**2.** Jämför med en halv. Vilket tecken ska stå i rutan, < > eller =?
- a) 6/12 = 1/2
- b) 8/17 < 1/2
- c) 1/2 < 10/19

## Mot 1/2 och 1, Test 1

**1.** Vilka av bråken är större än 1? Välj sant eller falskt för varje bråk. [GG 4001]
- a) 8/7   Sant / Falskt
- b) 7/8   Sant / Falskt

(Ruta: knapprad Sant/Falskt)

**2.** Vilka av bråken är mindre än 1/2? Välj sant eller falskt för varje bråk. [QQ 13]
- a) 5/12   Sant / Falskt
- b) 7/12   Sant / Falskt

(Ruta: knapprad Sant/Falskt)

**3.** Vilket tecken ska stå i rutan, < > eller =? [QQ 8]
- a) 1 ☐ 13/12   < / = / >

(Ruta: tecknet i rutan (knapprad < = >))

### Facit Test 1

**1.** Vilka av bråken är större än 1? Välj sant eller falskt för varje bråk.
- a) 8/7: sant
- b) 7/8: falskt

**2.** Vilka av bråken är mindre än 1/2? Välj sant eller falskt för varje bråk.
- a) 5/12: sant
- b) 7/12: falskt

**3.** Vilket tecken ska stå i rutan, < > eller =?
- a) 1 < 13/12

## Metodträning

Befintlig drill: markeraRiktmarkEngine (löv brak-jmf-riktmark:begrepp, ak7-k2-ram.html). Oförändrad.

# Moment 3 Storleksordna

Löv: brak-jmf-ordna:resonera. Metod: Samma täljare: minst nämnare är störst. Samma nämnare: störst täljare är störst. Annars: jämför med 1/2 och 1, eller gör nämnarna lika.

## Blad 1A

**1.** Samma täljare: minst nämnare är störst. Skriv bråken i storleksordning, börja med det minsta. [Joachims blad uppg 5; II G15, OO G33, QQ 11]
- a) 1/5   1/7   1/3   1/9

   Svar: ____ < ____ < ____ < ____
- b) 3/7   3/5   3/8   3/4

   Svar: ____ < ____ < ____ < ____

(Ruta: storleksordningens bråkrutor)

**2.** Samma nämnare: störst täljare är störst. Skriv bråken i storleksordning, börja med det minsta. [PP 3205, QQ 11]
- a) 5/9   2/9   8/9   4/9

   Svar: ____ < ____ < ____ < ____

(Ruta: storleksordningens bråkrutor)

## Blad 1B

**1.** Samma täljare: minst nämnare är störst. Skriv bråken i storleksordning, börja med det minsta. [II G15, OO G33, QQ 11]
- a) 1/4   1/10   1/2   1/6

   Svar: ____ < ____ < ____ < ____
- b) 2/5   2/9   2/3   2/7

   Svar: ____ < ____ < ____ < ____

(Ruta: storleksordningens bråkrutor)

**2.** Samma nämnare: störst täljare är störst. Skriv bråken i storleksordning, börja med det minsta. [PP 3205, QQ 11]
- a) 7/12   1/12   11/12   5/12

   Svar: ____ < ____ < ____ < ____

(Ruta: storleksordningens bråkrutor)

### Facit Blad 1

**Blad 1A**

**1.** Samma täljare: minst nämnare är störst. Skriv bråken i storleksordning, börja med det minsta.
- a) 1/9 < 1/7 < 1/5 < 1/3
- b) 3/8 < 3/7 < 3/5 < 3/4

**2.** Samma nämnare: störst täljare är störst. Skriv bråken i storleksordning, börja med det minsta.
- a) 2/9 < 4/9 < 5/9 < 8/9

**Blad 1B**

**1.** Samma täljare: minst nämnare är störst. Skriv bråken i storleksordning, börja med det minsta.
- a) 1/10 < 1/6 < 1/4 < 1/2
- b) 2/9 < 2/7 < 2/5 < 2/3

**2.** Samma nämnare: störst täljare är störst. Skriv bråken i storleksordning, börja med det minsta.
- a) 1/12 < 5/12 < 7/12 < 11/12

## Blad 2A

**1.** Fyra elever läser samma bok. Ali har läst 3/10, Bea 3/4, Cem 3/8 och Dan 3/5 av boken. Skriv andelarna i storleksordning, börja med den minsta. [II G17, QQ 11]

Svar: ____ < ____ < ____ < ____  (storleksordningens bråkrutor)

**2.** Fyra lika stora flaskor är fyllda med 5/8, 1/8, 7/8 och 3/8 av en liter. Skriv mängderna i storleksordning, börja med den minsta. [OO G35, PP 3211]

Svar: ____ < ____ < ____ < ____  (storleksordningens bråkrutor)

## Blad 2B

**1.** Fyra elever cyklar samma väg. Eva har cyklat 2/9, Filip 2/3, Gul 2/5 och Hugo 2/7 av vägen. Skriv andelarna i storleksordning, börja med den minsta. [II G17, QQ 11]

Svar: ____ < ____ < ____ < ____  (storleksordningens bråkrutor)

**2.** Fyra lika stora kannor är fyllda med 4/10, 9/10, 1/10 och 7/10 av en liter. Skriv mängderna i storleksordning, börja med den minsta. [OO G35, PP 3211]

Svar: ____ < ____ < ____ < ____  (storleksordningens bråkrutor)

### Facit Blad 2

**Blad 2A**

**1.** 3/10 < 3/8 < 3/5 < 3/4

**2.** 1/8 < 3/8 < 5/8 < 7/8

**Blad 2B**

**1.** 2/9 < 2/7 < 2/5 < 2/3

**2.** 1/10 < 4/10 < 7/10 < 9/10

## Blad 3A

**1.** Jämför med 1/2 och 1. Skriv bråken i storleksordning, börja med det minsta. [Joachims blad uppg 9; QQ 14, PP 3215]
- a) 1/3   5/4   3/4   1/5

   Svar: ____ < ____ < ____ < ____
- b) 4/7   9/8   1/6   2/5

   Svar: ____ < ____ < ____ < ____

(Ruta: storleksordningens bråkrutor)

**2.** Gör nämnarna lika. Skriv bråken i storleksordning, börja med det minsta. [GG 4053, RR B2:16]
- a) 3/4   5/8   1/2

   Svar: ____ < ____ < ____

(Ruta: storleksordningens bråkrutor)

## Blad 3B

**1.** Jämför med 1/2 och 1. Skriv bråken i storleksordning, börja med det minsta. [QQ 14, PP 3215]
- a) 2/9   7/5   5/8   3/7

   Svar: ____ < ____ < ____ < ____
- b) 1/4   6/5   5/9   1/8

   Svar: ____ < ____ < ____ < ____

(Ruta: storleksordningens bråkrutor)

**2.** Gör nämnarna lika. Skriv bråken i storleksordning, börja med det minsta. [GG 4053, RR B2:16]
- a) 2/3   5/6   7/12

   Svar: ____ < ____ < ____

(Ruta: storleksordningens bråkrutor)

### Facit Blad 3

**Blad 3A**

**1.** Jämför med 1/2 och 1. Skriv bråken i storleksordning, börja med det minsta.
- a) 1/5 < 1/3 < 3/4 < 5/4
- b) 1/6 < 2/5 < 4/7 < 9/8

**2.** Gör nämnarna lika. Skriv bråken i storleksordning, börja med det minsta.
- a) 1/2 < 5/8 < 3/4

**Blad 3B**

**1.** Jämför med 1/2 och 1. Skriv bråken i storleksordning, börja med det minsta.
- a) 2/9 < 3/7 < 5/8 < 7/5
- b) 1/8 < 1/4 < 5/9 < 6/5

**2.** Gör nämnarna lika. Skriv bråken i storleksordning, börja med det minsta.
- a) 7/12 < 2/3 < 5/6

## Storleksordna, Test 1

**1.** Skriv bråken i storleksordning, börja med det minsta. [II G15, QQ 14]
- a) 1/6   1/2   1/8   1/3

   Svar: ____ < ____ < ____ < ____
- b) 4/5   1/4   7/6   2/3

   Svar: ____ < ____ < ____ < ____

(Ruta: storleksordningens bråkrutor)

### Facit Test 1

**1.** Skriv bråken i storleksordning, börja med det minsta.
- a) 1/8 < 1/6 < 1/3 < 1/2
- b) 1/4 < 2/3 < 4/5 < 7/6

## Metodträning

Befintlig drill: storleksordnaEngine (löv brak-jmf-ordna:resonera, ak7-k2-ram.html). Oförändrad.

# Moment 4 Summa mot 1

Löv: brak-jmf-summa:resonera. Metod: Jämför varje bråk med en halv. Två bråk under en halv ger mindre än 1, två över en halv ger mer än 1.

## Blad 1A

**1.** Jämför varje bråk med en halv. Avgör om summan är större än eller mindre än 1. [Joachims blad uppg 10; II SF, QQ SF]
- a) 5/10 + 4/7   större / mindre
- b) 2/5 + 1/3   större / mindre
- c) 9/20 + 2/5   större / mindre
- d) 5/9 + 2/3   större / mindre

(Ruta: knapprad större/mindre)

## Blad 1B

**1.** Jämför varje bråk med en halv. Avgör om summan är större än eller mindre än 1. [II SF, QQ SF]
- a) 3/7 + 2/5   större / mindre
- b) 4/8 + 5/9   större / mindre
- c) 1/3 + 1/4   större / mindre
- d) 6/11 + 7/12   större / mindre

(Ruta: knapprad större/mindre)

### Facit Blad 1

**Blad 1A**

**1.** Jämför varje bråk med en halv. Avgör om summan är större än eller mindre än 1.
- a) 5/10 + 4/7 = 15/14: större än 1
- b) 2/5 + 1/3 = 11/15: mindre än 1
- c) 9/20 + 2/5 = 17/20: mindre än 1
- d) 5/9 + 2/3 = 11/9: större än 1

**Blad 1B**

**1.** Jämför varje bråk med en halv. Avgör om summan är större än eller mindre än 1.
- a) 3/7 + 2/5 = 29/35: mindre än 1
- b) 4/8 + 5/9 = 19/18: större än 1
- c) 1/3 + 1/4 = 7/12: mindre än 1
- d) 6/11 + 7/12 = 149/132: större än 1

## Blad 2A

**1.** Lisa har 3/5 liter saft i en flaska och 2/3 liter i en annan. Hon häller allt i en kanna. Blir det mer eller mindre än 1 liter? [GG 4067, OO UB-B]

Svar: mer / mindre  (knapprad mer/mindre)

**2.** Ett plank målas. Leo målar 1/3 och Ida målar 2/5 av planket. Har de målat mer eller mindre än hela planket? [GG 4067, OO D16]

Svar: mer / mindre  (knapprad mer/mindre)

## Blad 2B

**1.** Omar har 4/9 liter mjölk i ett paket och 3/7 liter i ett annat. Han häller allt i en kanna. Blir det mer eller mindre än 1 liter? [GG 4067, OO UB-B]

Svar: mer / mindre  (knapprad mer/mindre)

**2.** Ella springer 5/8 km på förmiddagen och 4/7 km på eftermiddagen. Har hon sprungit mer eller mindre än 1 km? [GG 4067, OO D16]

Svar: mer / mindre  (knapprad mer/mindre)

### Facit Blad 2

**Blad 2A**

**1.** mer (3/5 + 2/3 = 19/15)

**2.** mindre (1/3 + 2/5 = 11/15)

**Blad 2B**

**1.** mindre (4/9 + 3/7 = 55/63)

**2.** mer (5/8 + 4/7 = 67/56)

## Blad 3A

**1.** Ett bråk är under en halv och det andra över. Gör nämnarna lika. Avgör om summan är större än eller mindre än 1. [II SF12, OO R22]
- a) 5/12 + 4/7   större / mindre
- b) 3/7 + 5/8   större / mindre
- c) 2/5 + 4/7   större / mindre

(Ruta: knapprad större/mindre)

## Blad 3B

**1.** Ett bråk är under en halv och det andra över. Gör nämnarna lika. Avgör om summan är större än eller mindre än 1. [II SF12, OO R22]
- a) 4/9 + 3/5   större / mindre
- b) 5/11 + 4/7   större / mindre
- c) 3/8 + 3/5   större / mindre

(Ruta: knapprad större/mindre)

### Facit Blad 3

**Blad 3A**

**1.** Ett bråk är under en halv och det andra över. Gör nämnarna lika. Avgör om summan är större än eller mindre än 1.
- a) 5/12 + 4/7 = 83/84: mindre än 1
- b) 3/7 + 5/8 = 59/56: större än 1
- c) 2/5 + 4/7 = 34/35: mindre än 1

**Blad 3B**

**1.** Ett bråk är under en halv och det andra över. Gör nämnarna lika. Avgör om summan är större än eller mindre än 1.
- a) 4/9 + 3/5 = 47/45: större än 1
- b) 5/11 + 4/7 = 79/77: större än 1
- c) 3/8 + 3/5 = 39/40: mindre än 1

## Summa mot 1, Test 1

**1.** Avgör om summan är större än eller mindre än 1. [II SF]
- a) 3/8 + 2/5   större / mindre
- b) 4/7 + 5/9   större / mindre

(Ruta: knapprad större/mindre)

### Facit Test 1

**1.** Avgör om summan är större än eller mindre än 1.
- a) 3/8 + 2/5 = 31/40: mindre än 1
- b) 4/7 + 5/9 = 71/63: större än 1

## Metodträning

Befintlig drill: summaMot1Engine (löv brak-jmf-summa:resonera, ak7-k2-ram.html). Oförändrad.

# Moment 5 Konstruera bråk

Löv: brak-jmf-konstr:resonera. Metod: Bygg bråket efter villkoren: täljare och nämnare som ger ett värde i intervallet.

## Blad 1A

**1.** Skriv ett bråk som är större än 1/2, men mindre än 1. Täljaren ska vara en 8:a [Joachims blad uppg 6; PP 3131, RR B2:15]
- a) ____

(Ruta: konstruktionsraden med villkor (öppen))

**2.** Skriv ett bråk som är större än 1/2, men mindre än 1. Nämnaren ska vara en 8:a [Joachims blad uppg 8; PP 3131, RR B2:15]
- a) ____

(Ruta: konstruktionsraden med villkor (öppen))

## Blad 1B

**1.** Skriv ett bråk som är större än 1/2, men mindre än 1. Täljaren ska vara en 5:a [PP 3131, RR B2:15]
- a) ____

(Ruta: konstruktionsraden med villkor (öppen))

**2.** Skriv ett bråk som är större än 1/2, men mindre än 1. Nämnaren ska vara en 10:a [PP 3131, RR B2:15]
- a) ____

(Ruta: konstruktionsraden med villkor (öppen))

### Facit Blad 1

**Blad 1A**

**1.** Skriv ett bråk som är större än 1/2, men mindre än 1. Täljaren ska vara en 8:a
- a) Villkor: täljare 8, 1/2 < bråket < 1. Alla bråk som uppfyller villkoret godkänns. T.ex. 8/9, 8/13, 8/15

**2.** Skriv ett bråk som är större än 1/2, men mindre än 1. Nämnaren ska vara en 8:a
- a) Villkor: nämnare 8, 1/2 < bråket < 1. Alla bråk som uppfyller villkoret godkänns. T.ex. 5/8, 6/8, 7/8

**Blad 1B**

**1.** Skriv ett bråk som är större än 1/2, men mindre än 1. Täljaren ska vara en 5:a
- a) Villkor: täljare 5, 1/2 < bråket < 1. Alla bråk som uppfyller villkoret godkänns. T.ex. 5/6, 5/7, 5/9

**2.** Skriv ett bråk som är större än 1/2, men mindre än 1. Nämnaren ska vara en 10:a
- a) Villkor: nämnare 10, 1/2 < bråket < 1. Alla bråk som uppfyller villkoret godkänns. T.ex. 6/10, 7/10, 9/10

## Blad 3A

**1.** Vilket bråk kan stå i rutan så att summan blir mindre än 1? Ge tre förslag. 2/3 + ☐ < 1 [Joachims blad uppg 13; GG 4077, OO R24]
- a) ____, ____, ____

(Ruta: konstruktionsraden med villkor (öppen))

**2.** Skriv ett bråk som ligger mellan 1/2 och 2/3. [PP 3226, RR B2:23]
- a) ____

(Ruta: konstruktionsraden med villkor (öppen))

## Blad 3B

**1.** Vilket bråk kan stå i rutan så att summan blir mindre än 1? Ge tre förslag. 3/4 + ☐ < 1 [GG 4077, OO R24]
- a) ____, ____, ____

(Ruta: konstruktionsraden med villkor (öppen))

**2.** Skriv ett bråk som ligger mellan 2/5 och 1/2. [PP 3226, RR B2:23]
- a) ____

(Ruta: konstruktionsraden med villkor (öppen))

### Facit Blad 3

**Blad 3A**

**1.** Vilket bråk kan stå i rutan så att summan blir mindre än 1? Ge tre förslag. 2/3 + ☐ < 1
- a) Villkor: tre olika värden, vart och ett < 1/3. Alla bråk som uppfyller villkoret godkänns, olika värden. T.ex. 1/4, 1/5, 2/7

**2.** Skriv ett bråk som ligger mellan 1/2 och 2/3.
- a) Villkor: 1/2 < bråket < 2/3. Alla bråk som uppfyller villkoret godkänns. T.ex. 3/5, 4/7, 7/12

**Blad 3B**

**1.** Vilket bråk kan stå i rutan så att summan blir mindre än 1? Ge tre förslag. 3/4 + ☐ < 1
- a) Villkor: tre olika värden, vart och ett < 1/4. Alla bråk som uppfyller villkoret godkänns, olika värden. T.ex. 1/5, 1/6, 2/9

**2.** Skriv ett bråk som ligger mellan 2/5 och 1/2.
- a) Villkor: 2/5 < bråket < 1/2. Alla bråk som uppfyller villkoret godkänns. T.ex. 3/7, 4/9, 9/20

## Konstruera bråk, Test 1

**1.** Skriv ett bråk som är större än 1/2, men mindre än 1. Nämnaren ska vara en 6:a [PP 3131]
- a) ____

(Ruta: konstruktionsraden med villkor (öppen))

**2.** Skriv ett bråk som ligger mellan 1/4 och 1/2. [PP 3226]
- a) ____

(Ruta: konstruktionsraden med villkor (öppen))

### Facit Test 1

**1.** Skriv ett bråk som är större än 1/2, men mindre än 1. Nämnaren ska vara en 6:a
- a) Villkor: nämnare 6, 1/2 < bråket < 1. Alla bråk som uppfyller villkoret godkänns. T.ex. 4/6, 5/6

**2.** Skriv ett bråk som ligger mellan 1/4 och 1/2.
- a) Villkor: 1/4 < bråket < 1/2. Alla bråk som uppfyller villkoret godkänns. T.ex. 1/3, 2/5, 3/8

## Metodträning

Befintlig drill: konstrueraEngine (löv brak-jmf-konstr:resonera, ak7-k2-ram.html). Oförändrad.

---

## Flyttat (ordagrant)

| Var nu | Innehåll | Därifrån |
|---|---|---|
| Samma täljare eller nämnare, Blad 1A uppg 1a | 5/8 och 7/8 | Joachims blad uppg 1a |
| Samma täljare eller nämnare, Blad 1A uppg 2a | 3/4 och 3/5 | Joachims blad uppg 1b |
| Samma täljare eller nämnare, Blad 1A uppg 3a | 5/9 och 7/9 | FORL_TECKEN |
| Samma täljare eller nämnare, Blad 1A uppg 3b | 3/4 och 3/8 | FORL_TECKEN |
| Samma täljare eller nämnare, Blad 1A uppg 3c | 4/9 och 8/18 | FORL_TECKEN |
| Samma täljare eller nämnare, Blad 1A uppg 3d | 3/5 och 6/10 | FORL_TECKEN |
| Samma täljare eller nämnare, Blad 3A uppg 1a | 5/6 och 7/8 | FORL_TECKEN |
| Samma täljare eller nämnare, Blad 3A uppg 1b | 3/5 och 7/10 | FORL_TECKEN |
| Samma täljare eller nämnare, Blad 3A uppg 1c | 7/10 och 2/3 | FORL_TECKEN |
| Samma täljare eller nämnare, Blad 3A uppg 2a | 3/4, 4/5, 5/6 | Joachims blad uppg 11 |
| Samma täljare eller nämnare, Blad 3A uppg 3a | 4/3, 5/4, 6/5 | Joachims blad uppg 12 |
| Mot 1/2 och 1, Blad 1A uppg 1a | 6/7 | Joachims blad uppg 2 |
| Mot 1/2 och 1, Blad 1A uppg 1b | 7/6 | Joachims blad uppg 2 |
| Mot 1/2 och 1, Blad 1A uppg 1c | 23/17 | Joachims blad uppg 2 |
| Mot 1/2 och 1, Blad 1A uppg 1d | 19/20 | Joachims blad uppg 2 |
| Mot 1/2 och 1, Blad 1A uppg 1e | 17/17 | Joachims blad uppg 2 |
| Mot 1/2 och 1, Blad 1A uppg 2a | 5/6 och 1 | Joachims blad uppg 7 |
| Mot 1/2 och 1, Blad 1A uppg 2b | 7/7 och 1 | Joachims blad uppg 7 |
| Mot 1/2 och 1, Blad 1A uppg 2c | 1 och 7/8 | Joachims blad uppg 7 |
| Mot 1/2 och 1, Blad 1A uppg 2d | 1 och 9/8 | Joachims blad uppg 7 |
| Mot 1/2 och 1, Blad 1A uppg 3a | 4/9 | Joachims blad uppg 3 |
| Mot 1/2 och 1, Blad 1A uppg 3b | 7/13 | Joachims blad uppg 3 |
| Mot 1/2 och 1, Blad 1A uppg 3c | 8/15 | Joachims blad uppg 3 |
| Mot 1/2 och 1, Blad 1A uppg 3d | 6/13 | Joachims blad uppg 3 |
| Mot 1/2 och 1, Blad 1A uppg 3e | 11/19 | Joachims blad uppg 3 |
| Mot 1/2 och 1, Blad 1A uppg 4a | 13/12 | Joachims blad uppg 4 |
| Mot 1/2 och 1, Blad 1A uppg 4b | 5/11 | Joachims blad uppg 4 |
| Mot 1/2 och 1, Blad 1A uppg 4c | 7/15 | Joachims blad uppg 4 |
| Mot 1/2 och 1, Blad 1A uppg 4d | 10/19 | Joachims blad uppg 4 |
| Mot 1/2 och 1, Blad 1A uppg 4e | 7/6 | Joachims blad uppg 4 |
| Storleksordna, Blad 1A uppg 1a | 1/5, 1/7, 1/3, 1/9 | Joachims blad uppg 5a |
| Storleksordna, Blad 1A uppg 1b | 3/7, 3/5, 3/8, 3/4 | Joachims blad uppg 5b |
| Storleksordna, Blad 3A uppg 1a | 1/3, 5/4, 3/4, 1/5 | Joachims blad uppg 9 |
| Summa mot 1, Blad 1A uppg 1a | 5/10 och 4/7 | Joachims blad uppg 10 |
| Summa mot 1, Blad 1A uppg 1b | 2/5 och 1/3 | Joachims blad uppg 10 |
| Summa mot 1, Blad 1A uppg 1c | 9/20 och 2/5 | Joachims blad uppg 10 |
| Summa mot 1, Blad 1A uppg 1d | 5/9 och 2/3 | Joachims blad uppg 10 |
| Konstruera bråk, Blad 1A uppg 1a | täljare 8, 1/2 < bråket < 1 | Joachims blad uppg 6 |
| Konstruera bråk, Blad 1A uppg 2a | nämnare 8, 1/2 < bråket < 1 | Joachims blad uppg 8 |
| Konstruera bråk, Blad 3A uppg 1a | tre olika värden, vart och ett < 1/3 | Joachims blad uppg 13 |

Flyttade deluppgifter: 40. Alla 13 av Joachims uppgifter och alla 7 par ur FORL_TECKEN är med.

## Nytt

Nya deluppgifter: 113 av 153. Alla har förlaga i hakparentes. Inget är [författad].

## Avvikelser (beslutade 2026-12-23)

1. **Metodträning:** varje moment får sitt lövs befintliga drill, oförändrad (ordern hade fel om att d4 saknade drill).
2. **Ordna med närmevärde** stryks i d4. Lövet är mål i åk 9; lövet och drillen narmevardeOrdnaEngine står kvar orörda på nians väg. Momenten är omnumrerade: Summa mot 1 är Moment 4, Konstruera bråk Moment 5.
3. **Konstruera bråk utan Blad 2:** godkänt. Böckerna har inga lästal där man konstruerar bråk efter villkor.
4. **Knapprad med andra knapptexter** (namn, "mer / mindre"). Notering, godkänd.
5. **Sant eller falskt i knappraden.** Notering, godkänd.
6. **Joachims uppg 11 och 12** i Moment 1 Blad 3A. Notering, godkänd.
7. **Moment 2 Blad 1A** har fyra uppgifter med 19 rader. Notering, godkänd.
8. **Krock sökt.** Notering, godkänd.
9. Bråkanalys saknas för HH, JJ, KK, LL, MM och NN. Notering, godkänd.

## Ändrat i v2

- Metodträning med lövets drill i alla fem moment.
- Ordna med närmevärde struket; Moment 5 och 6 omnumrerade till 4 och 5 (täckning och momenttabell följer med).
- Avvikelserna markerade med beslut. Inga uppgifter ändrade.

## Kontroll

153 deluppgifter. Varje svar omräknat med exakta bråk: fel inga. Jämförelser: bråken har olika värden där ett störst söks. Summor: ingen summa är exakt 1. Konstruktion: varje exempel i facit uppfyller villkoret, tre förslag har olika värden. Dubbletter i filen: inga.
