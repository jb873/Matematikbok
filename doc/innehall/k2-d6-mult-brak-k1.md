<!--
KÄLLA: innehållschatten 2026-12-23 (k2-d6-mult-brak-k1-v1.md). Facit kontrollräknat av ramverkschatten 2026-12-23: 296 led med exakta bråk (heltal · bråk, andel av antal, bråk · bråk, "av", blandad form), 34 sant/falskt-rader mot sina villkor (större än 1, 3/5, 2/3, mellan 0,5 och 1) och x-uppgifterna genom insättning. Fel: inga.
ÄNDRINGAR: inga.
PLACERING: doc/innehall/k2-d6-mult-brak-k1.md
-->
# Kapitel 2 åk 7 – d6 Multiplikation med bråk, nytt format (k1-format, version 1)

Delkapitlet får k1:s momentsida. Ett moment (beslut A, Joachim 2026-12-23): Multiplikation med bråk, med trappan heltal · bråk och andel av ett antal, bråk · bråk, blandad form · blandad form.

- **Förkorta innan multiplikation** (brak-mult-forkorta:rakna) ingår inte. Lövet är mål i åk 8 och har sin plats i åttan (ak8/k1/mult-brak.html, blad-ak8-d7.js). Lövet och multForkortaEngine står kvar orörda. Dagens Stora tal står under "Inte med", ordagrant, med jämförelse mot blad-ak8-d7.js.
- **"Markera alla …"** (dagens valrutor med flera rätta) är sant eller falskt per produkt.

## Beteckningar

- [förlaga] = bokuppgift som uppgiften följer. GG Modul 7, II Matte Direkt 7, OO Matte Direkt 7 (ny), PP Vektor 7, QQ Matte Direkt 7 Bonniers, RR Favorit 7.
- [dagens blad …] = uppgiften står ordagrant i dagens blad-k2-d6.js, med flik och blad.
- ____ = svarsruta. Rutans typ står inom parentes; alla är dagens rader i d6 och knappraden Sant/Falskt från d4.
- Bråk skrivs t/n. Blandad form skrivs h t/n.

## Regler

- Svar i enklaste form, över 1 i blandad form. Svarsrutorna rättar heltal, täljare och nämnare var för sig, så ett likvärdigt eller oäkta bråk godtas inte.
- Mellanledet som i dag: (h · t)/n, (t · N)/n och (t · t)/(n · n). Blandad form skrivs om till bråkform först.
- Andel av ett antal ger heltal: vanlig talruta.
- Ingen fritext. "Vilka av …" är sant eller falskt per produkt; varje sådan uppgift har både sanna och falska.
- Lästalen har ett sammanhang där svaret kan inträffa.
- Metoden står i uppgiftstexten på Blad 1. Grund först, högst en svårare nivå, högst ca 10 uppgifter per blad.
- Facit är kontrollräknat med exakta bråk (Python Fraction).

## 1 Analys av böckerna

| Uppgiftstyp | Förlagor | Antal | Format |
|---|---|---|---|
| Heltal · bråk / heltal · blandad form | RR B5:7, B5:15, B6:6 | 3 | skriv bråk / tal |
| Heltal · bråk med hjälp av addition | RR B5:6, B5:12 | 2 | skriv bråk |
| Bråkdel av ett antal (dela med nämnaren, gånger täljaren) | II G42, G43, D9, B20, B22, B23; OO G20–G22, D6, B22–B24; QQ 38, 39, D5, B21, B22; RR B6:1–B6:5, B6:16, B6:18 | 25 | skriv tal – även d1 |
| Bråkdel av ett antal i lästal | PP 3406, 3411, 3415; GG 4080 | 4 | skriv tal |
| Bråk · bråk (förkorta före eller efter) | RR B5:4, B5:5, B5:13, B5:14 | 4 | skriv bråk |
| Bråk av bråk i ord (hälften av en fjärdedel) | RR B6:9, B6:10 | 2 | skriv bråk |
| Bråk · blandad form, blandad · blandad | RR B5:8, B5:16, B6:11, B6:12 | 4 | skriv bråk / tal |
| Bilda multiplikation av cirkel- eller areamodell | RR B5:1, B5:2 | 2 | figur → uttryck – stryks |
| Multiplikationstabell med bråk | RR B5:3 | 1 | tabell – stryks |
| Bakåt: en tredjedel av ett tal är 6 | OO G25; QQ 46 | 2 | skriv tal |
| Cup i dl (1 3/4 · 2,4) | OO R30 | 1 | skriv tal – decimal |
| Instruktion i ord → uttryck | RR B5:11 | 1 | skriv uttryck – stryks |

Multiplikation med bråk · bråk finns bara i Favorit 7 (RR) av sjuans analyserade böcker; övriga böcker har den i åk 8. HH, JJ, KK, LL, MM och NN saknar bråkanalys.

## 2 Täckning

| Typ | Blad 1 | Blad 2 | Blad 3 | Test 1 |
|---|---|---|---|---|
| Heltal · bråk | uppg 1 | uppg 1 | uppg 1 | uppg 1a |
| Andel av ett antal | uppg 2 | uppg 2 | uppg 2 | uppg 2 |
| Större än 1 / mellan 0,5 och 1 (sant/falskt) | uppg 3 | – | uppg 3 | – |
| Bråk · bråk | uppg 4 | uppg 3, 4 | uppg 4 | uppg 1b |
| Bråk av bråk ("av") | uppg 5 | uppg 3 | uppg 5 | – |
| Större än 3/5 eller 2/3 (sant/falskt) | uppg 6 | – | – | – |
| Vilket tal ska stå i stället för x | – | – | uppg 6 | – |
| Blandad form · blandad form | uppg 7 | uppg 4 | uppg 7 | uppg 1c, 3 |

Struket: cirkel- och areamodell, multiplikationstabell och instruktion i ord (ingen sådan rad), cup i dl (decimal), förkorta korsvis (åk 8).

# Moment 1 Multiplikation med bråk

Löv: brak-mult-rakna:rakna. Metod: Heltal · bråk: multiplicera heltalet med täljaren, nämnaren står kvar. Bråk · bråk: täljare gånger täljare, nämnare gånger nämnare. Blandad form: skriv om till bråkform först.

## Blad 1A

**1.** Multiplicera heltalet med täljaren, nämnaren står kvar. Beräkna. [dagens blad Heltal · bråk blad 1; RR B5:7, B6:6]
- a) 6 · 4/11 = ____
- b) 5 · 3/4 = ____
- c) 3 · 7/8 = ____
- d) 3 · 5/9 = ____

(Ruta: mulHeltal-rad: mellanled (h · t)/n, svar enklaste form eller blandad form (rättas exakt).)

**2.** Beräkna andelen av antalet. Multiplicera täljaren med antalet, dela med nämnaren. [dagens blad Heltal · bråk blad 1; II G42, OO G20, QQ 38, RR B6:1]
- a) 3/4 av 80 = ____
- b) 2/3 av 24 = ____
- c) 4/5 av 200 = ____
- d) 2/7 av 210 = ____

(Ruta: mulAndel-rad: mellanled (t · N)/n, svaret i vanlig talruta.)

**3.** Vilka av produkterna är större än 1? Välj sant eller falskt för varje produkt. [dagens blad Heltal · bråk blad 1; RR B5:15]
- a) 2/3 · 2   Sant / Falskt
- b) 3/17 · 5   Sant / Falskt
- c) 7 · 1/8   Sant / Falskt
- d) 5 · 2/9   Sant / Falskt
- e) 9/20 · 2   Sant / Falskt
- f) 5/36 · 7   Sant / Falskt

(Ruta: knapprad Sant/Falskt (som d4).)

**4.** Täljare gånger täljare, nämnare gånger nämnare. Beräkna. [dagens blad Bråk · bråk blad 1; RR B5:4, B5:5]
- a) 1/6 · 2/3 = ____
- b) 3/5 · 2/5 = ____
- c) 6/7 · 1/4 = ____
- d) 3/4 · 3/7 = ____

(Ruta: mulBrak-rad: mellanled (t · t)/(n · n), svar enklaste form eller blandad form (rättas exakt).)

**5.** Hur mycket är …? "Av" betyder gånger. [dagens blad Bråk · bråk blad 1; RR B6:9, B6:10]
- a) 1/2 av 1/2 = ____
- b) 1/3 av 1/2 = ____
- c) 1/3 av 1/4 = ____

(Ruta: mulBrak-rad: mellanled (t · t)/(n · n), svar enklaste form eller blandad form (rättas exakt).)

**6.** Vilka av produkterna är större än 3/5? Välj sant eller falskt för varje produkt. [dagens blad Bråk · bråk blad 1; RR B5:13]
- a) 1/4 · 3/5   Sant / Falskt
- b) 8/9 · 3/5   Sant / Falskt
- c) 9/4 · 3/5   Sant / Falskt
- d) 3/5 · 6/5   Sant / Falskt
- e) 3/5 · 9/10   Sant / Falskt
- f) 5/5 · 3/5   Sant / Falskt

(Ruta: knapprad Sant/Falskt (som d4).)

**7.** Skriv om till bråkform först. Multiplicera tal i blandad form. [dagens blad Blandad form blad 1; RR B5:8, B5:16]
- a) 3 4/7 · 2 4/5 = ____
- b) 1 1/2 · 2 1/3 = ____
- c) 2 1/4 · 1 2/3 = ____
- d) 1 3/5 · 3 1/2 = ____

(Ruta: brakSvar-rad: enklaste form eller blandad form (rättas exakt).)

## Blad 1B

**1.** Multiplicera heltalet med täljaren, nämnaren står kvar. Beräkna. [RR B5:7, B6:6]
- a) 3 · 3/10 = ____
- b) 5 · 3/8 = ____
- c) 2 · 5/7 = ____
- d) 4 · 2/9 = ____

(Ruta: mulHeltal-rad: mellanled (h · t)/n, svar enklaste form eller blandad form (rättas exakt).)

**2.** Beräkna andelen av antalet. Multiplicera täljaren med antalet, dela med nämnaren. [II G42, OO G20, QQ 38, RR B6:1]
- a) 2/5 av 60 = ____
- b) 3/8 av 40 = ____
- c) 5/6 av 300 = ____
- d) 3/7 av 140 = ____

(Ruta: mulAndel-rad: mellanled (t · N)/n, svaret i vanlig talruta.)

**3.** Vilka av produkterna är större än 1? Välj sant eller falskt för varje produkt. [RR B5:15]
- a) 3/4 · 2   Sant / Falskt
- b) 2/9 · 4   Sant / Falskt
- c) 6 · 1/5   Sant / Falskt
- d) 3 · 2/7   Sant / Falskt
- e) 7/15 · 2   Sant / Falskt
- f) 4/25 · 7   Sant / Falskt

(Ruta: knapprad Sant/Falskt (som d4).)

**4.** Täljare gånger täljare, nämnare gånger nämnare. Beräkna. [RR B5:4, B5:5]
- a) 2/3 · 4/5 = ____
- b) 1/2 · 5/6 = ____
- c) 5/8 · 3/7 = ____
- d) 2/5 · 4/9 = ____

(Ruta: mulBrak-rad: mellanled (t · t)/(n · n), svar enklaste form eller blandad form (rättas exakt).)

**5.** Hur mycket är …? "Av" betyder gånger. [RR B6:9, B6:10]
- a) 1/4 av 1/2 = ____
- b) 1/5 av 1/3 = ____
- c) 2/3 av 1/5 = ____

(Ruta: mulBrak-rad: mellanled (t · t)/(n · n), svar enklaste form eller blandad form (rättas exakt).)

**6.** Vilka av produkterna är större än 2/3? Välj sant eller falskt för varje produkt. [RR B5:13]
- a) 1/3 · 2/3   Sant / Falskt
- b) 7/8 · 2/3   Sant / Falskt
- c) 5/4 · 2/3   Sant / Falskt
- d) 2/3 · 3/2   Sant / Falskt
- e) 2/3 · 11/10   Sant / Falskt
- f) 4/4 · 2/3   Sant / Falskt

(Ruta: knapprad Sant/Falskt (som d4).)

**7.** Skriv om till bråkform först. Multiplicera tal i blandad form. [RR B5:8, B5:16]
- a) 1 1/4 · 2 2/3 = ____
- b) 2 1/2 · 1 3/5 = ____
- c) 1 2/3 · 1 1/2 = ____
- d) 3 1/3 · 1 1/4 = ____

(Ruta: brakSvar-rad: enklaste form eller blandad form (rättas exakt).)

### Facit Blad 1

**Blad 1A**

**1.** Multiplicera heltalet med täljaren, nämnaren står kvar. Beräkna.
- a) 6 · 4/11 = (6 · 4)/11 = 24/11 = 2 2/11
- b) 5 · 3/4 = (5 · 3)/4 = 15/4 = 3 3/4
- c) 3 · 7/8 = (3 · 7)/8 = 21/8 = 2 5/8
- d) 3 · 5/9 = (3 · 5)/9 = 15/9 = 5/3 = 1 2/3

**2.** Beräkna andelen av antalet. Multiplicera täljaren med antalet, dela med nämnaren.
- a) 3/4 av 80 = (3 · 80)/4 = 240/4 = 60
- b) 2/3 av 24 = (2 · 24)/3 = 48/3 = 16
- c) 4/5 av 200 = (4 · 200)/5 = 800/5 = 160
- d) 2/7 av 210 = (2 · 210)/7 = 420/7 = 60

**3.** Vilka av produkterna är större än 1? Välj sant eller falskt för varje produkt.
- a) 2/3 · 2 = 1 1/3: sant
- b) 3/17 · 5 = 15/17: falskt
- c) 7 · 1/8 = 7/8: falskt
- d) 5 · 2/9 = 1 1/9: sant
- e) 9/20 · 2 = 9/10: falskt
- f) 5/36 · 7 = 35/36: falskt

**4.** Täljare gånger täljare, nämnare gånger nämnare. Beräkna.
- a) 1/6 · 2/3 = (1 · 2)/(6 · 3) = 2/18 = 1/9
- b) 3/5 · 2/5 = (3 · 2)/(5 · 5) = 6/25
- c) 6/7 · 1/4 = (6 · 1)/(7 · 4) = 6/28 = 3/14
- d) 3/4 · 3/7 = (3 · 3)/(4 · 7) = 9/28

**5.** Hur mycket är …? "Av" betyder gånger.
- a) 1/2 av 1/2 = (1 · 1)/(2 · 2) = 1/4
- b) 1/3 av 1/2 = (1 · 1)/(3 · 2) = 1/6
- c) 1/3 av 1/4 = (1 · 1)/(3 · 4) = 1/12

**6.** Vilka av produkterna är större än 3/5? Välj sant eller falskt för varje produkt.
- a) 1/4 · 3/5 = 3/20: falskt
- b) 8/9 · 3/5 = 8/15: falskt
- c) 9/4 · 3/5 = 1 7/20: sant
- d) 3/5 · 6/5 = 18/25: sant
- e) 3/5 · 9/10 = 27/50: falskt
- f) 5/5 · 3/5 = 3/5: falskt

**7.** Skriv om till bråkform först. Multiplicera tal i blandad form.
- a) 3 4/7 · 2 4/5 = 25/7 · 14/5 = (25 · 14)/(7 · 5) = 350/35 = 10
- b) 1 1/2 · 2 1/3 = 3/2 · 7/3 = (3 · 7)/(2 · 3) = 21/6 = 7/2 = 3 1/2
- c) 2 1/4 · 1 2/3 = 9/4 · 5/3 = (9 · 5)/(4 · 3) = 45/12 = 15/4 = 3 3/4
- d) 1 3/5 · 3 1/2 = 8/5 · 7/2 = (8 · 7)/(5 · 2) = 56/10 = 28/5 = 5 3/5

**Blad 1B**

**1.** Multiplicera heltalet med täljaren, nämnaren står kvar. Beräkna.
- a) 3 · 3/10 = (3 · 3)/10 = 9/10
- b) 5 · 3/8 = (5 · 3)/8 = 15/8 = 1 7/8
- c) 2 · 5/7 = (2 · 5)/7 = 10/7 = 1 3/7
- d) 4 · 2/9 = (4 · 2)/9 = 8/9

**2.** Beräkna andelen av antalet. Multiplicera täljaren med antalet, dela med nämnaren.
- a) 2/5 av 60 = (2 · 60)/5 = 120/5 = 24
- b) 3/8 av 40 = (3 · 40)/8 = 120/8 = 15
- c) 5/6 av 300 = (5 · 300)/6 = 1500/6 = 250
- d) 3/7 av 140 = (3 · 140)/7 = 420/7 = 60

**3.** Vilka av produkterna är större än 1? Välj sant eller falskt för varje produkt.
- a) 3/4 · 2 = 1 1/2: sant
- b) 2/9 · 4 = 8/9: falskt
- c) 6 · 1/5 = 1 1/5: sant
- d) 3 · 2/7 = 6/7: falskt
- e) 7/15 · 2 = 14/15: falskt
- f) 4/25 · 7 = 1 3/25: sant

**4.** Täljare gånger täljare, nämnare gånger nämnare. Beräkna.
- a) 2/3 · 4/5 = (2 · 4)/(3 · 5) = 8/15
- b) 1/2 · 5/6 = (1 · 5)/(2 · 6) = 5/12
- c) 5/8 · 3/7 = (5 · 3)/(8 · 7) = 15/56
- d) 2/5 · 4/9 = (2 · 4)/(5 · 9) = 8/45

**5.** Hur mycket är …? "Av" betyder gånger.
- a) 1/4 av 1/2 = (1 · 1)/(4 · 2) = 1/8
- b) 1/5 av 1/3 = (1 · 1)/(5 · 3) = 1/15
- c) 2/3 av 1/5 = (2 · 1)/(3 · 5) = 2/15

**6.** Vilka av produkterna är större än 2/3? Välj sant eller falskt för varje produkt.
- a) 1/3 · 2/3 = 2/9: falskt
- b) 7/8 · 2/3 = 7/12: falskt
- c) 5/4 · 2/3 = 5/6: sant
- d) 2/3 · 3/2 = 1: sant
- e) 2/3 · 11/10 = 11/15: sant
- f) 4/4 · 2/3 = 2/3: falskt

**7.** Skriv om till bråkform först. Multiplicera tal i blandad form.
- a) 1 1/4 · 2 2/3 = 5/4 · 8/3 = (5 · 8)/(4 · 3) = 40/12 = 10/3 = 3 1/3
- b) 2 1/2 · 1 3/5 = 5/2 · 8/5 = (5 · 8)/(2 · 5) = 40/10 = 4
- c) 1 2/3 · 1 1/2 = 5/3 · 3/2 = (5 · 3)/(3 · 2) = 15/6 = 5/2 = 2 1/2
- d) 3 1/3 · 1 1/4 = 10/3 · 5/4 = (10 · 5)/(3 · 4) = 50/12 = 25/6 = 4 1/6

## Blad 2A

**1.** En påse innehåller 3/4 kg godis. Hur mycket godis är det i 6 påsar? [RR B5:7, B6:6]

Svar: ____ kg  (problem-rad: enklaste form eller blandad form)

**2.** Av skolans 240 elever åker 5/8 buss till skolan. Hur många elever åker buss? [QQ 38, PP 3406]

Svar: ____ elever  (problem-rad, vanlig talruta)

**3.** I en sats bullar ska det vara 2/3 dl socker. Lisa gör en halv sats. Hur mycket socker behöver hon? [RR B6:9, B6:10]

Svar: ____ dl  (problem-rad: enklaste form eller blandad form)

**4.** Ett rep är 2 1/2 m långt. Hur långt är 3/5 av repet? [RR B6:11, B6:12]

Svar: ____ m  (problem-rad: enklaste form eller blandad form)

## Blad 2B

**1.** En flaska rymmer 2/5 liter. Hur mycket rymmer 7 flaskor? [RR B5:7, B6:6]

Svar: ____ liter  (problem-rad: enklaste form eller blandad form)

**2.** Ali har 360 kr. Han använder 3/4 av pengarna till en jacka. Hur mycket kostar jackan? [QQ 38, PP 3406]

Svar: ____ kr  (problem-rad, vanlig talruta)

**3.** I en sås ska det vara 3/4 dl grädde. Omar gör 2/3 av satsen. Hur mycket grädde behöver han? [RR B6:9, B6:10]

Svar: ____ dl  (problem-rad: enklaste form eller blandad form)

**4.** En planka är 3 1/3 m lång. Hur långt är 3/5 av plankan? [RR B6:11, B6:12]

Svar: ____ m  (problem-rad, vanlig talruta)

### Facit Blad 2

**Blad 2A**

**1.** 6 · 3/4 = (6 · 3)/4 = 18/4 = 9/2 = 4 1/2 kg

**2.** 5/8 av 240 = (5 · 240)/8 = 1200/8 = 150 elever

**3.** 1/2 · 2/3 = (1 · 2)/(2 · 3) = 2/6 = 1/3 dl

**4.** 3/5 · 5/2 = (3 · 5)/(5 · 2) = 15/10 = 3/2 = 1 1/2 m

**Blad 2B**

**1.** 7 · 2/5 = (7 · 2)/5 = 14/5 = 2 4/5 liter

**2.** 3/4 av 360 = (3 · 360)/4 = 1080/4 = 270 kr

**3.** 2/3 · 3/4 = (2 · 3)/(3 · 4) = 6/12 = 1/2 dl

**4.** 3/5 · 10/3 = (3 · 10)/(5 · 3) = 30/15 = 2 m

## Blad 3A

**1.** Beräkna. [dagens blad Heltal · bråk blad 2; RR B5:15]
- a) 9 · 5/7 = ____
- b) 6 · 5/11 = ____
- c) 12 · 4/5 = ____

(Ruta: mulHeltal-rad: mellanled (h · t)/n, svar enklaste form eller blandad form (rättas exakt).)

**2.** Beräkna andelen av antalet. [dagens blad Heltal · bråk blad 2; OO B22, B24]
- a) 5/7 av 560 = ____
- b) 7/9 av 8118 = ____
- c) 5/12 av 480 = ____

(Ruta: mulAndel-rad: mellanled (t · N)/n, svaret i vanlig talruta.)

**3.** Vilka av produkterna är mellan 0,5 och 1? Välj sant eller falskt för varje produkt. [dagens blad Heltal · bråk blad 2; RR B5:15]
- a) 2/7 · 2   Sant / Falskt
- b) 3/13 · 2   Sant / Falskt
- c) 5/33 · 7   Sant / Falskt
- d) 9 · 5/91   Sant / Falskt
- e) 12 · 5/121   Sant / Falskt

(Ruta: knapprad Sant/Falskt (som d4).)

**4.** Beräkna. [dagens blad Bråk · bråk blad 2; RR B5:13, B5:14]
- a) 6/7 · 11/7 = ____
- b) 7/9 · 10/11 = ____
- c) 5/3 · 7/9 = ____
- d) 7/2 · 9/17 = ____

(Ruta: mulBrak-rad: mellanled (t · t)/(n · n), svar enklaste form eller blandad form (rättas exakt).)

**5.** Hur mycket är …? [dagens blad Bråk · bråk blad 2; RR B6:9, B6:10]
- a) 3/5 av 1/4 = ____
- b) 2/9 av 3/4 = ____
- c) 3/8 av 2/5 = ____

(Ruta: mulBrak-rad: mellanled (t · t)/(n · n), svar enklaste form eller blandad form (rättas exakt).)

**6.** Vilket tal ska stå istället för x? [dagens blad Bråk · bråk blad 2; OO G25, QQ 46]
- a) 6/7 · x = 1   x = ____
- b) 5/3 · x = 5   x = ____
- c) 4/9 · x = 1   x = ____
- d) 3/16 · x = 3/8   x = ____
- e) 3/25 · x = 3/5   x = ____
- f) x · 8 = 2   x = ____

(Ruta: mulEkvation-rad: svar enklaste form eller blandad form.)

**7.** Multiplicera tal i blandad form. [dagens blad Blandad form blad 2; RR B5:16]
- a) 2 5/6 · 3 3/4 = ____
- b) 4 1/3 · 2 2/5 = ____
- c) 3 2/7 · 1 3/4 = ____
- d) 2 3/8 · 4 1/2 = ____

(Ruta: brakSvar-rad: enklaste form eller blandad form (rättas exakt).)

## Blad 3B

**1.** Beräkna. [RR B5:15]
- a) 8 · 5/9 = ____
- b) 7 · 4/11 = ____
- c) 10 · 3/4 = ____

(Ruta: mulHeltal-rad: mellanled (h · t)/n, svar enklaste form eller blandad form (rättas exakt).)

**2.** Beräkna andelen av antalet. [OO B22, B24]
- a) 7/8 av 640 = ____
- b) 4/9 av 3600 = ____
- c) 7/12 av 360 = ____

(Ruta: mulAndel-rad: mellanled (t · N)/n, svaret i vanlig talruta.)

**3.** Vilka av produkterna är mellan 0,5 och 1? Välj sant eller falskt för varje produkt. [RR B5:15]
- a) 2/9 · 3   Sant / Falskt
- b) 3/7 · 3   Sant / Falskt
- c) 2/11 · 5   Sant / Falskt
- d) 4 · 2/17   Sant / Falskt
- e) 3 · 7/40   Sant / Falskt

(Ruta: knapprad Sant/Falskt (som d4).)

**4.** Beräkna. [RR B5:13, B5:14]
- a) 5/7 · 9/8 = ____
- b) 4/3 · 5/7 = ____
- c) 7/4 · 5/6 = ____
- d) 9/5 · 4/7 = ____

(Ruta: mulBrak-rad: mellanled (t · t)/(n · n), svar enklaste form eller blandad form (rättas exakt).)

**5.** Hur mycket är …? [RR B6:9, B6:10]
- a) 2/3 av 3/5 = ____
- b) 3/4 av 2/7 = ____
- c) 5/6 av 3/10 = ____

(Ruta: mulBrak-rad: mellanled (t · t)/(n · n), svar enklaste form eller blandad form (rättas exakt).)

**6.** Vilket tal ska stå istället för x? [OO G25, QQ 46]
- a) 3/5 · x = 1   x = ____
- b) 7/4 · x = 7   x = ____
- c) 5/8 · x = 1   x = ____
- d) 2/15 · x = 2/5   x = ____
- e) 4/21 · x = 4/7   x = ____
- f) x · 6 = 3   x = ____

(Ruta: mulEkvation-rad: svar enklaste form eller blandad form.)

**7.** Multiplicera tal i blandad form. [RR B5:16]
- a) 2 1/6 · 1 3/5 = ____
- b) 3 1/4 · 2 2/3 = ____
- c) 4 1/2 · 1 2/7 = ____
- d) 1 5/8 · 2 2/5 = ____

(Ruta: brakSvar-rad: enklaste form eller blandad form (rättas exakt).)

### Facit Blad 3

**Blad 3A**

**1.** Beräkna.
- a) 9 · 5/7 = (9 · 5)/7 = 45/7 = 6 3/7
- b) 6 · 5/11 = (6 · 5)/11 = 30/11 = 2 8/11
- c) 12 · 4/5 = (12 · 4)/5 = 48/5 = 9 3/5

**2.** Beräkna andelen av antalet.
- a) 5/7 av 560 = (5 · 560)/7 = 2800/7 = 400
- b) 7/9 av 8118 = (7 · 8118)/9 = 56826/9 = 6314
- c) 5/12 av 480 = (5 · 480)/12 = 2400/12 = 200

**3.** Vilka av produkterna är mellan 0,5 och 1? Välj sant eller falskt för varje produkt.
- a) 2/7 · 2 = 4/7: sant
- b) 3/13 · 2 = 6/13: falskt
- c) 5/33 · 7 = 1 2/33: falskt
- d) 9 · 5/91 = 45/91: falskt
- e) 12 · 5/121 = 60/121: falskt

**4.** Beräkna.
- a) 6/7 · 11/7 = (6 · 11)/(7 · 7) = 66/49 = 1 17/49
- b) 7/9 · 10/11 = (7 · 10)/(9 · 11) = 70/99
- c) 5/3 · 7/9 = (5 · 7)/(3 · 9) = 35/27 = 1 8/27
- d) 7/2 · 9/17 = (7 · 9)/(2 · 17) = 63/34 = 1 29/34

**5.** Hur mycket är …?
- a) 3/5 av 1/4 = (3 · 1)/(5 · 4) = 3/20
- b) 2/9 av 3/4 = (2 · 3)/(9 · 4) = 6/36 = 1/6
- c) 3/8 av 2/5 = (3 · 2)/(8 · 5) = 6/40 = 3/20

**6.** Vilket tal ska stå istället för x?
- a) 6/7 · x = 1, x = 1 1/6  (kontroll: 6/7 · 1 1/6 = 1)
- b) 5/3 · x = 5, x = 3  (kontroll: 5/3 · 3 = 5)
- c) 4/9 · x = 1, x = 2 1/4  (kontroll: 4/9 · 2 1/4 = 1)
- d) 3/16 · x = 3/8, x = 2  (kontroll: 3/16 · 2 = 3/8)
- e) 3/25 · x = 3/5, x = 5  (kontroll: 3/25 · 5 = 3/5)
- f) x · 8 = 2, x = 1/4  (kontroll: 1/4 · 8 = 2)

**7.** Multiplicera tal i blandad form.
- a) 2 5/6 · 3 3/4 = 17/6 · 15/4 = (17 · 15)/(6 · 4) = 255/24 = 85/8 = 10 5/8
- b) 4 1/3 · 2 2/5 = 13/3 · 12/5 = (13 · 12)/(3 · 5) = 156/15 = 52/5 = 10 2/5
- c) 3 2/7 · 1 3/4 = 23/7 · 7/4 = (23 · 7)/(7 · 4) = 161/28 = 23/4 = 5 3/4
- d) 2 3/8 · 4 1/2 = 19/8 · 9/2 = (19 · 9)/(8 · 2) = 171/16 = 10 11/16

**Blad 3B**

**1.** Beräkna.
- a) 8 · 5/9 = (8 · 5)/9 = 40/9 = 4 4/9
- b) 7 · 4/11 = (7 · 4)/11 = 28/11 = 2 6/11
- c) 10 · 3/4 = (10 · 3)/4 = 30/4 = 15/2 = 7 1/2

**2.** Beräkna andelen av antalet.
- a) 7/8 av 640 = (7 · 640)/8 = 4480/8 = 560
- b) 4/9 av 3600 = (4 · 3600)/9 = 14400/9 = 1600
- c) 7/12 av 360 = (7 · 360)/12 = 2520/12 = 210

**3.** Vilka av produkterna är mellan 0,5 och 1? Välj sant eller falskt för varje produkt.
- a) 2/9 · 3 = 2/3: sant
- b) 3/7 · 3 = 1 2/7: falskt
- c) 2/11 · 5 = 10/11: sant
- d) 4 · 2/17 = 8/17: falskt
- e) 3 · 7/40 = 21/40: sant

**4.** Beräkna.
- a) 5/7 · 9/8 = (5 · 9)/(7 · 8) = 45/56
- b) 4/3 · 5/7 = (4 · 5)/(3 · 7) = 20/21
- c) 7/4 · 5/6 = (7 · 5)/(4 · 6) = 35/24 = 1 11/24
- d) 9/5 · 4/7 = (9 · 4)/(5 · 7) = 36/35 = 1 1/35

**5.** Hur mycket är …?
- a) 2/3 av 3/5 = (2 · 3)/(3 · 5) = 6/15 = 2/5
- b) 3/4 av 2/7 = (3 · 2)/(4 · 7) = 6/28 = 3/14
- c) 5/6 av 3/10 = (5 · 3)/(6 · 10) = 15/60 = 1/4

**6.** Vilket tal ska stå istället för x?
- a) 3/5 · x = 1, x = 1 2/3  (kontroll: 3/5 · 1 2/3 = 1)
- b) 7/4 · x = 7, x = 4  (kontroll: 7/4 · 4 = 7)
- c) 5/8 · x = 1, x = 1 3/5  (kontroll: 5/8 · 1 3/5 = 1)
- d) 2/15 · x = 2/5, x = 3  (kontroll: 2/15 · 3 = 2/5)
- e) 4/21 · x = 4/7, x = 3  (kontroll: 4/21 · 3 = 4/7)
- f) x · 6 = 3, x = 1/2  (kontroll: 1/2 · 6 = 3)

**7.** Multiplicera tal i blandad form.
- a) 2 1/6 · 1 3/5 = 13/6 · 8/5 = (13 · 8)/(6 · 5) = 104/30 = 52/15 = 3 7/15
- b) 3 1/4 · 2 2/3 = 13/4 · 8/3 = (13 · 8)/(4 · 3) = 104/12 = 26/3 = 8 2/3
- c) 4 1/2 · 1 2/7 = 9/2 · 9/7 = (9 · 9)/(2 · 7) = 81/14 = 5 11/14
- d) 1 5/8 · 2 2/5 = 13/8 · 12/5 = (13 · 12)/(8 · 5) = 156/40 = 39/10 = 3 9/10

## Multiplikation med bråk, Test 1

**1.** Beräkna. [RR B5:7, B5:4]
- a) 7 · 2/9 = ____
- b) 2/3 · 3/8 = ____
- c) 1 1/2 · 2 2/3 = ____

(Ruta: brakSvar-rad: enklaste form eller blandad form (rättas exakt), mulBrak-rad: mellanled (t · t)/(n · n), svar enklaste form eller blandad form (rättas exakt), mulHeltal-rad: mellanled (h · t)/n, svar enklaste form eller blandad form (rättas exakt).)

**2.** Beräkna andelen av antalet. [QQ 38]
- a) 3/5 av 45 = ____

(Ruta: mulAndel-rad: mellanled (t · N)/n, svaret i vanlig talruta.)

**3.** En stig är 4 1/2 km lång. Hur långt är 2/3 av stigen? [RR B6:11]

Svar: ____ km  (problem-rad, vanlig talruta)

### Facit Test 1

**1.** Beräkna.
- a) 7 · 2/9 = (7 · 2)/9 = 14/9 = 1 5/9
- b) 2/3 · 3/8 = (2 · 3)/(3 · 8) = 6/24 = 1/4
- c) 1 1/2 · 2 2/3 = 3/2 · 8/3 = (3 · 8)/(2 · 3) = 24/6 = 4

**2.** Beräkna andelen av antalet.
- a) 3/5 av 45 = (3 · 45)/5 = 135/5 = 27

**3.** 2/3 · 9/2 = (2 · 9)/(3 · 2) = 18/6 = 3 km

## Metodträning

Befintlig drill: multBrakEngine (löv brak-mult-rakna:rakna, ak7-k2-ram.html). Oförändrad.

---

## Flyttat (ordagrant ur dagens blad-k2-d6.js)

| Var nu | Uppgift | Därifrån |
|---|---|---|
| Blad 1A uppg 1a | 6 · 4/11 = ____ | dagens blad Heltal · bråk blad 1 |
| Blad 1A uppg 1b | 5 · 3/4 = ____ | dagens blad Heltal · bråk blad 1 |
| Blad 1A uppg 1c | 3 · 7/8 = ____ | dagens blad Heltal · bråk blad 1 |
| Blad 1A uppg 1d | 3 · 5/9 = ____ | dagens blad Heltal · bråk blad 1 |
| Blad 1A uppg 2a | 3/4 av 80 = ____ | dagens blad Heltal · bråk blad 1 |
| Blad 1A uppg 2b | 2/3 av 24 = ____ | dagens blad Heltal · bråk blad 1 |
| Blad 1A uppg 2c | 4/5 av 200 = ____ | dagens blad Heltal · bråk blad 1 |
| Blad 1A uppg 2d | 2/7 av 210 = ____ | dagens blad Heltal · bråk blad 1 |
| Blad 1A uppg 3a | 2/3 · 2 | dagens blad Heltal · bråk blad 1 ("Markera alla" → sant eller falskt) |
| Blad 1A uppg 3b | 3/17 · 5 | dagens blad Heltal · bråk blad 1 ("Markera alla" → sant eller falskt) |
| Blad 1A uppg 3c | 7 · 1/8 | dagens blad Heltal · bråk blad 1 ("Markera alla" → sant eller falskt) |
| Blad 1A uppg 3d | 5 · 2/9 | dagens blad Heltal · bråk blad 1 ("Markera alla" → sant eller falskt) |
| Blad 1A uppg 3e | 9/20 · 2 | dagens blad Heltal · bråk blad 1 ("Markera alla" → sant eller falskt) |
| Blad 1A uppg 3f | 5/36 · 7 | dagens blad Heltal · bråk blad 1 ("Markera alla" → sant eller falskt) |
| Blad 1A uppg 4a | 1/6 · 2/3 = ____ | dagens blad Bråk · bråk blad 1 |
| Blad 1A uppg 4b | 3/5 · 2/5 = ____ | dagens blad Bråk · bråk blad 1 |
| Blad 1A uppg 4c | 6/7 · 1/4 = ____ | dagens blad Bråk · bråk blad 1 |
| Blad 1A uppg 4d | 3/4 · 3/7 = ____ | dagens blad Bråk · bråk blad 1 |
| Blad 1A uppg 5a | 1/2 av 1/2 = ____ | dagens blad Bråk · bråk blad 1 |
| Blad 1A uppg 5b | 1/3 av 1/2 = ____ | dagens blad Bråk · bråk blad 1 |
| Blad 1A uppg 5c | 1/3 av 1/4 = ____ | dagens blad Bråk · bråk blad 1 |
| Blad 1A uppg 6a | 1/4 · 3/5 | dagens blad Bråk · bråk blad 1 ("Markera alla" → sant eller falskt) |
| Blad 1A uppg 6b | 8/9 · 3/5 | dagens blad Bråk · bråk blad 1 ("Markera alla" → sant eller falskt) |
| Blad 1A uppg 6c | 9/4 · 3/5 | dagens blad Bråk · bråk blad 1 ("Markera alla" → sant eller falskt) |
| Blad 1A uppg 6d | 3/5 · 6/5 | dagens blad Bråk · bråk blad 1 ("Markera alla" → sant eller falskt) |
| Blad 1A uppg 6e | 3/5 · 9/10 | dagens blad Bråk · bråk blad 1 ("Markera alla" → sant eller falskt) |
| Blad 1A uppg 6f | 5/5 · 3/5 | dagens blad Bråk · bråk blad 1 ("Markera alla" → sant eller falskt) |
| Blad 1A uppg 7a | 3 4/7 · 2 4/5 = ____ | dagens blad Blandad form blad 1 |
| Blad 1A uppg 7b | 1 1/2 · 2 1/3 = ____ | dagens blad Blandad form blad 1 |
| Blad 1A uppg 7c | 2 1/4 · 1 2/3 = ____ | dagens blad Blandad form blad 1 |
| Blad 1A uppg 7d | 1 3/5 · 3 1/2 = ____ | dagens blad Blandad form blad 1 |
| Blad 3A uppg 1a | 9 · 5/7 = ____ | dagens blad Heltal · bråk blad 2 |
| Blad 3A uppg 1b | 6 · 5/11 = ____ | dagens blad Heltal · bråk blad 2 |
| Blad 3A uppg 1c | 12 · 4/5 = ____ | dagens blad Heltal · bråk blad 2 |
| Blad 3A uppg 2a | 5/7 av 560 = ____ | dagens blad Heltal · bråk blad 2 |
| Blad 3A uppg 2b | 7/9 av 8118 = ____ | dagens blad Heltal · bråk blad 2 |
| Blad 3A uppg 2c | 5/12 av 480 = ____ | dagens blad Heltal · bråk blad 2 |
| Blad 3A uppg 3a | 2/7 · 2 | dagens blad Heltal · bråk blad 2 ("Markera alla" → sant eller falskt) |
| Blad 3A uppg 3b | 3/13 · 2 | dagens blad Heltal · bråk blad 2 ("Markera alla" → sant eller falskt) |
| Blad 3A uppg 3c | 5/33 · 7 | dagens blad Heltal · bråk blad 2 ("Markera alla" → sant eller falskt) |
| Blad 3A uppg 3d | 9 · 5/91 | dagens blad Heltal · bråk blad 2 ("Markera alla" → sant eller falskt) |
| Blad 3A uppg 3e | 12 · 5/121 | dagens blad Heltal · bråk blad 2 ("Markera alla" → sant eller falskt) |
| Blad 3A uppg 4a | 6/7 · 11/7 = ____ | dagens blad Bråk · bråk blad 2 |
| Blad 3A uppg 4b | 7/9 · 10/11 = ____ | dagens blad Bråk · bråk blad 2 |
| Blad 3A uppg 4c | 5/3 · 7/9 = ____ | dagens blad Bråk · bråk blad 2 |
| Blad 3A uppg 4d | 7/2 · 9/17 = ____ | dagens blad Bråk · bråk blad 2 |
| Blad 3A uppg 5a | 3/5 av 1/4 = ____ | dagens blad Bråk · bråk blad 2 |
| Blad 3A uppg 5b | 2/9 av 3/4 = ____ | dagens blad Bråk · bråk blad 2 |
| Blad 3A uppg 5c | 3/8 av 2/5 = ____ | dagens blad Bråk · bråk blad 2 |
| Blad 3A uppg 6a | 6/7 · x = 1 | dagens blad Bråk · bråk blad 2 |
| Blad 3A uppg 6b | 5/3 · x = 5 | dagens blad Bråk · bråk blad 2 |
| Blad 3A uppg 6c | 4/9 · x = 1 | dagens blad Bråk · bråk blad 2 |
| Blad 3A uppg 6d | 3/16 · x = 3/8 | dagens blad Bråk · bråk blad 2 |
| Blad 3A uppg 6e | 3/25 · x = 3/5 | dagens blad Bråk · bråk blad 2 |
| Blad 3A uppg 6f | x · 8 = 2 | dagens blad Bråk · bråk blad 2 |
| Blad 3A uppg 7a | 2 5/6 · 3 3/4 = ____ | dagens blad Blandad form blad 2 |
| Blad 3A uppg 7b | 4 1/3 · 2 2/5 = ____ | dagens blad Blandad form blad 2 |
| Blad 3A uppg 7c | 3 2/7 · 1 3/4 = ____ | dagens blad Blandad form blad 2 |
| Blad 3A uppg 7d | 2 3/8 · 4 1/2 = ____ | dagens blad Blandad form blad 2 |

Flyttade deluppgifter: 59. Alla dagens grundblad i flikarna Heltal · bråk, Bråk · bråk och Blandad form är med.

## Nytt

Nya deluppgifter: 72 av 131. Alla har förlaga i hakparentes. Inget är [författad].

## Inte med: Stora tal (förkorta korsvis, åk 8)

Ordagrant ur dagens flik Stora tal (Joachims tal 2026-10-25 och 10-26), med svar.

| Dagens blad | Uppgift | Svar | Finns i blad-ak8-d7.js? |
|---|---|---|---|
| Stora tal blad 1, "Beräkna – förkorta korsvis innan beräkning" | 3/4 · 2/9 | 1/6 | nej |
| Stora tal blad 1, "Beräkna – förkorta korsvis innan beräkning" | 3/5 · 1/6 | 1/10 | nej |
| Stora tal blad 1, "Beräkna – förkorta korsvis innan beräkning" | 2/3 · 9/10 | 3/5 | nej |
| Stora tal blad 1, "Beräkna – förkorta korsvis innan beräkning (svårare)" | 8/45 · 9/16 | 1/10 | nej |
| Stora tal blad 1, "Beräkna – förkorta korsvis innan beräkning (svårare)" | 20/9 · 9/28 | 5/7 | nej |
| Stora tal blad 1, "Beräkna – förkorta korsvis innan beräkning (svårare)" | 7/12 · 12/5 | 1 2/5 | nej |
| Stora tal blad 2, "Beräkna – ta bort ett mellanled" | 3/8 · 4/5 · 5/6 | 1/4 | nej |
| Stora tal blad 2, "Beräkna – ta bort ett mellanled" | 5/18 · 6/7 · 14/15 | 2/9 | nej |
| Stora tal blad 2, "Beräkna – ta bort ett mellanled" | 11/4 · 9/22 · 16/5 | 3 3/5 | nej – närmast åttans 11/4 · 9/33 · 16/5 (sjuans tal är bytt: 9/33 inte i enklaste form) |
| Stora tal blad 2, "Beräkna – ta bort ett mellanled" | 15/8 · 2/3 · 14/15 | 1 1/6 | nej – närmast åttans 15/8 · 2/7 · 14/9 (sjuans tal är bytt) |

Inget av de tio talen finns i blad-ak8-d7.js. Åttans förkortningsuppgifter är andra tal (33/25 · 10/11, 21/8 · 16/35, 28/27 · 18/7, 5/18 · 63/25 och tre faktorer 4/5 · 10/21 · 7/12, 11/4 · 9/33 · 16/5, 15/8 · 2/7 · 14/9). **Alla tio flaggas till åttans migrering** och får inte försvinna. Tills dess står de kvar i blad-k2-d6.js.

## Avvikelser (väntar på ja)

1. **Andel av ett antal – loggningen.** Jag skrev i frågan att den loggar på d1:s löv. Det stämmer inte: dagens rad mulAndel loggar redan på brak-mult-rakna:rakna. Förslag: låt den stå kvar där. Här räknas andelen som multiplikation med mellanled ((t · N)/n); i d1 (andel-antal:rakna) räknas den genom att dela med nämnaren och multiplicera med täljaren. Talen här krockar inte med d1.
2. **Bråk · bråk – loggningen rättas (för Code).** I dag loggar mulBrak (bråk · bråk och "av") på brak-mult-forkorta:rakna. Eftersom Förkorta innan multiplikation inte ingår ska raderna logga på brak-mult-rakna:rakna.
3. **Sant eller falskt** i knappraden (som d4) ersätter dagens valruta med flera rätta i tre uppgifter.
4. **7/9 av 8118** (dagens blad 2) står kvar ordagrant. Antalet är ovanligt stort för åk 7; svaret är 6314.
5. **"Vilket tal ska stå istället för x?"** står i Blad 3 (svårare), som i dag på blad 2. Förlagorna (OO G25, QQ 46) är bakåträkning med andel; typen är dagens.
6. **Krock sökt** mot plugg-brak, repprov, k2 d1–d5 i nytt format och blad-ak8-d7.js. Inga krockar.
7. Bråkanalys saknas för HH, JJ, KK, LL, MM och NN.

## Kontroll

131 deluppgifter. Varje svar omräknat med exakta bråk: fel inga. Andel av antal ger heltal. Sant/falskt-uppgifterna har både sanna och falska rader. Ekvationerna är kontrollerade genom insättning. Dubbletter i filen: inga.
