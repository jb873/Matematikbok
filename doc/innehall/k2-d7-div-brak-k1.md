<!--
KÄLLA: innehållschatten 2026-12-23 (k2-d7-div-brak-k1-v2.md). Facit kontrollräknat av ramverkschatten 2026-12-23: 163 led med exakta bråk (bråk ÷ heltal, heltal ÷ bråk, femstegskedjan), lästalen och de 14 svaren över 1 i blandad form (inget svar över 1 står kvar som bråk). Fel: inga.
ÄNDRINGAR: inga.
PLACERING: doc/innehall/k2-d7-div-brak-k1.md
-->
# Kapitel 2 åk 7 – d7 Division med bråk, nytt format (k1-format, version 2)

Delkapitlet får k1:s momentsida. Tre moment, ett per löv (beslut C, Joachim 2026-12-23). Alla tre är fördjupning i åk 7 och får F-märket, härlett ur taxonomin (arskursRelevans ak7 fordjupning, ak8 mal).

- **Joachims 18 uppgifter** följer med ordagrant, märkta [Joachims blad grupp n]: grupp 1 och 4 i Moment 1, grupp 2 och 5 i Moment 2, grupp 3 och 6 i Moment 3 med femstegskedjan och exemplet 1/2 ÷ 3/4 överst.
- **Invertera** (brak-div-inv:rakna) och **Skriva reciprok** (brak-div-reciprok:rakna) ingår inte. Invertering bygger på reciprok, som är mål först i åk 8 och har sin plats i åttan. Löven och drillarna står kvar orörda. Inga uppgifter flyttas: dagens blad har inga på löven.

## Beteckningar

- [förlaga] = bokuppgift som uppgiften följer. RR Favorit 7 är den enda av sjuans analyserade böcker med division med bråk.
- (a/b) ÷ c skrivs i bladet som staplat bråk, som i dag.
- ____ = svarsruta. Rutorna är dagens i blad-k2-d7.js (brak-svar-rad med bråkruta eller talruta).

## Regler

- Svar i enklaste form. Svarsrutan rättar täljare och nämnare var för sig, så ett likvärdigt bråk godtas inte. Heltalssvar i talrutan.
- Svar över 1 får blandad form som sista steg, med formkedjan från d2: bråket i enklaste form, sedan formRuta blandad (15/4 = 3 3/4). Beslut 2026-12-23.
- Mellanledet som i dag: bråk ÷ heltal = bråk · 1/h; heltal ÷ bråk = heltal · bråket uppochner; bråk ÷ bråk med femstegskedjan.
- Talen: bråken i enklaste form.
- Lästalen har ett sammanhang där svaret kan inträffa (dela lika, hur många gånger ryms).
- Metoden står i uppgiftstexten på Blad 1. Grund först, högst en svårare nivå.
- Facit är kontrollräknat med exakta bråk (Python Fraction).

## 1 Analys av böckerna

| Uppgiftstyp | Förlagor | Antal | Format |
|---|---|---|---|
| Bråk / heltal (även blandad form) | RR B7:7–B7:9, B7:14–B7:16 | 6 | skriv bråk |
| Bråk / heltal med cirkelbild | RR B7:5, B7:6 | 2 | figur → bråk – stryks |
| Bråk delas i delar i ord → division | RR B7:10, B7:18 | 2 | skriv uttryck + bråk |
| Heltal/bråk och bråk/bråk – hur många gånger går | RR B8:4, B8:8 | 2 | skriv tal |
| Bråk / bråk (multiplicera med inversen) | RR B8:5, B8:6, B8:13, B8:14 | 4 | skriv bråk |
| Blandad form / blandad form | RR B8:7, B8:15 | 2 | skriv bråk – över grund |
| Instruktion i ord → division | RR B8:11 | 1 | skriv uttryck – stryks |
| Inverterade tal (skriv, undersök) | RR B7:1–B7:4, B7:17 | 5 | reciprok – åk 8, stryks |
| Hälften av ett bråk (förläng och halvera) | GG 4026, 4027 | 2 | skriv bråk |

GG, II, OO, PP och QQ har ingen division med bråk i åk 7 (utom GG 4026–4027, hälften av ett bråk). HH, JJ, KK, LL, MM och NN saknar bråkanalys.

## 2 Täckning

| Typ | Moment | Blad 1 | Blad 2 | Blad 3 | Test 1 |
|---|---|---|---|---|---|
| Bråk ÷ heltal | 1 | uppg 1, 2 | – | uppg 1 | uppg 1 |
| Bråk delas lika i ord | 1 | – | uppg 1, 2 | – | – |
| Heltal ÷ bråk | 2 | uppg 1, 2 | – | uppg 1 | uppg 1 |
| Hur många gånger ryms (heltal ÷ bråk) | 2 | – | uppg 1, 2 | – | – |
| Bråk ÷ bråk, femstegskedjan | 3 | uppg 1 | – | uppg 1 | uppg 1 |
| Hur många gånger ryms (bråk ÷ bråk) | 3 | – | uppg 1 | – | – |

Struket: cirkelbild och instruktion i ord (ingen sådan rad), inverterade tal (reciprok, åk 8), blandad form ÷ blandad form (dagens rader tar inte blandad form). Hälften av ett bråk (GG 4026–4027) är samma som bråk ÷ 2 och täcks av Moment 1.

## 3 Moment

| Moment | Löv | Märke | Joachims grupper | Metodträning |
|---|---|---|---|---|
| Bråk ÷ heltal | brak-div-bh:rakna | F (åk 7) | 1 och 4 | divBrakHeltalEngine |
| Heltal ÷ bråk | brak-div-hb:rakna | F (åk 7) | 2 och 5 | divHeltalBrakEngine |
| Bråk ÷ bråk, visa metoden | brak-div-bb:rakna | F (åk 7) | 3 och 6 | divBrakBrakEngine |

# Moment 1 Bråk ÷ heltal

Löv: brak-div-bh:rakna. Märke: F i åk 7 (ur taxonomin). Metod: Dividera med ett heltal: multiplicera bråket med 1 genom heltalet. (1/2)/3 = 1/2 · 1/3 = 1/6.

## Blad 1A

**1.** Dividera bråktal med heltal: multiplicera med 1 genom heltalet. [Joachims blad grupp 1; RR B7:7, B7:8]
- a) (1/2) ÷ 3 = 1/2 · ____ = ____
- b) (1/3) ÷ 4 = 1/3 · ____ = ____
- c) (1/5) ÷ 3 = 1/5 · ____ = ____

(Ruta: två svarsenheter som i dag: 1/h, sedan svaret (bråkruta, enklaste form).)

**2.** Dividera bråktal med heltal: multiplicera med 1 genom heltalet. [RR B7:8, B7:9]
- a) (2/5) ÷ 3 = 2/5 · ____ = ____
- b) (3/5) ÷ 2 = 3/5 · ____ = ____

(Ruta: två svarsenheter som i dag: 1/h, sedan svaret (bråkruta, enklaste form).)

## Blad 1B

**1.** Dividera bråktal med heltal: multiplicera med 1 genom heltalet. [Joachims blad grupp 4; RR B7:7, B7:8]
- a) (1/3) ÷ 6 = 1/3 · ____ = ____
- b) (1/7) ÷ 2 = 1/7 · ____ = ____
- c) (1/6) ÷ 4 = 1/6 · ____ = ____

(Ruta: två svarsenheter som i dag: 1/h, sedan svaret (bråkruta, enklaste form).)

**2.** Dividera bråktal med heltal: multiplicera med 1 genom heltalet. [RR B7:8, B7:9]
- a) (2/7) ÷ 3 = 2/7 · ____ = ____
- b) (4/5) ÷ 2 = 4/5 · ____ = ____

(Ruta: två svarsenheter som i dag: 1/h, sedan svaret (bråkruta, enklaste form).)

### Facit Blad 1

**Blad 1A**

**1.** Dividera bråktal med heltal: multiplicera med 1 genom heltalet.
- a) (1/2)/3 = 1/2 · 1/3 = 1/6
- b) (1/3)/4 = 1/3 · 1/4 = 1/12
- c) (1/5)/3 = 1/5 · 1/3 = 1/15

**2.** Dividera bråktal med heltal: multiplicera med 1 genom heltalet.
- a) (2/5)/3 = 2/5 · 1/3 = 2/15
- b) (3/5)/2 = 3/5 · 1/2 = 3/10

**Blad 1B**

**1.** Dividera bråktal med heltal: multiplicera med 1 genom heltalet.
- a) (1/3)/6 = 1/3 · 1/6 = 1/18
- b) (1/7)/2 = 1/7 · 1/2 = 1/14
- c) (1/6)/4 = 1/6 · 1/4 = 1/24

**2.** Dividera bråktal med heltal: multiplicera med 1 genom heltalet.
- a) (2/7)/3 = 2/7 · 1/3 = 2/21
- b) (4/5)/2 = 4/5 · 1/2 = 4/10 = 2/5

## Blad 2A

**1.** En halv pizza delas lika mellan 3 personer. Hur stor del av hela pizzan får var och en? [RR B7:10, B7:18]

Svar: ____   (bråkruta, enklaste form)

**2.** 3/4 liter saft hälls upp lika i 2 glas. Hur mycket saft blir det i varje glas? [RR B7:10, B7:18]

Svar: ____ liter  (bråkruta, enklaste form)

## Blad 2B

**1.** En tredjedel av en tårta delas lika mellan 4 personer. Hur stor del av hela tårtan får var och en? [RR B7:10, B7:18]

Svar: ____   (bråkruta, enklaste form)

**2.** 2/3 kg godis delas lika i 4 påsar. Hur mycket godis blir det i varje påse? [RR B7:10, B7:18]

Svar: ____ kg  (bråkruta, enklaste form)

### Facit Blad 2

**Blad 2A**

**1.** 1/2 ÷ 3 = 1/2 · 1/3 = 1/6

**2.** 3/4 ÷ 2 = 3/4 · 1/2 = 3/8 liter

**Blad 2B**

**1.** 1/3 ÷ 4 = 1/3 · 1/4 = 1/12

**2.** 2/3 ÷ 4 = 2/3 · 1/4 = 2/12 = 1/6 kg

## Blad 3A

**1.** Dividera bråktal med heltal. Förkorta svaret. [RR B7:14, B7:15, B7:16]
- a) (6/7) ÷ 3 = 6/7 · ____ = ____
- b) (8/9) ÷ 4 = 8/9 · ____ = ____
- c) (9/4) ÷ 3 = 9/4 · ____ = ____
- d) (5/6) ÷ 5 = 5/6 · ____ = ____

(Ruta: två svarsenheter som i dag: 1/h, sedan svaret (bråkruta, enklaste form).)

## Blad 3B

**1.** Dividera bråktal med heltal. Förkorta svaret. [RR B7:14, B7:15, B7:16]
- a) (4/5) ÷ 4 = 4/5 · ____ = ____
- b) (9/10) ÷ 3 = 9/10 · ____ = ____
- c) (10/3) ÷ 5 = 10/3 · ____ = ____
- d) (6/11) ÷ 2 = 6/11 · ____ = ____

(Ruta: två svarsenheter som i dag: 1/h, sedan svaret (bråkruta, enklaste form).)

### Facit Blad 3

**Blad 3A**

**1.** Dividera bråktal med heltal. Förkorta svaret.
- a) (6/7)/3 = 6/7 · 1/3 = 6/21 = 2/7
- b) (8/9)/4 = 8/9 · 1/4 = 8/36 = 2/9
- c) (9/4)/3 = 9/4 · 1/3 = 9/12 = 3/4
- d) (5/6)/5 = 5/6 · 1/5 = 5/30 = 1/6

**Blad 3B**

**1.** Dividera bråktal med heltal. Förkorta svaret.
- a) (4/5)/4 = 4/5 · 1/4 = 4/20 = 1/5
- b) (9/10)/3 = 9/10 · 1/3 = 9/30 = 3/10
- c) (10/3)/5 = 10/3 · 1/5 = 10/15 = 2/3
- d) (6/11)/2 = 6/11 · 1/2 = 6/22 = 3/11

## Bråk ÷ heltal, Test 1

**1.** Dividera bråktal med heltal. [RR B7:7, B7:14]
- a) (1/4) ÷ 2 = 1/4 · ____ = ____
- b) (4/7) ÷ 2 = 4/7 · ____ = ____

(Ruta: två svarsenheter som i dag: 1/h, sedan svaret (bråkruta, enklaste form).)

### Facit Test 1

**1.** Dividera bråktal med heltal.
- a) (1/4)/2 = 1/4 · 1/2 = 1/8
- b) (4/7)/2 = 4/7 · 1/2 = 4/14 = 2/7

## Metodträning

Befintlig drill: divBrakHeltalEngine (löv brak-div-bh:rakna, ak7-k2-ram.html). Oförändrad.

# Moment 2 Heltal ÷ bråk

Löv: brak-div-hb:rakna. Märke: F i åk 7 (ur taxonomin). Metod: Dividera ett heltal med ett bråk: multiplicera heltalet med bråket uppochner. 2/(1/3) = 2 · 3/1 = 6.

## Blad 1A

**1.** Dividera heltal med bråktal: multiplicera med bråket uppochner. [Joachims blad grupp 2; RR B8:4]
- a) 2 ÷ (1/3) = 2 · ____ = ____
- b) 4 ÷ (1/2) = 4 · ____ = ____
- c) 5 ÷ (1/4) = 5 · ____ = ____

(Ruta: två svarsenheter som i dag: bråket uppochner, sedan svaret (heltal i talrutan, annars bråkruta i enklaste form).)

**2.** Dividera heltal med bråktal: multiplicera med bråket uppochner. [RR B8:4, B8:8]
- a) 2 ÷ (2/3) = 2 · ____ = ____
- b) 6 ÷ (3/4) = 6 · ____ = ____

(Ruta: två svarsenheter som i dag: bråket uppochner, sedan svaret (heltal i talrutan, annars bråkruta i enklaste form).)

## Blad 1B

**1.** Dividera heltal med bråktal: multiplicera med bråket uppochner. [Joachims blad grupp 5; RR B8:4]
- a) 3 ÷ (1/5) = 3 · ____ = ____
- b) 4 ÷ (1/7) = 4 · ____ = ____
- c) 6 ÷ (1/6) = 6 · ____ = ____

(Ruta: två svarsenheter som i dag: bråket uppochner, sedan svaret (heltal i talrutan, annars bråkruta i enklaste form).)

**2.** Dividera heltal med bråktal: multiplicera med bråket uppochner. [RR B8:4, B8:8]
- a) 4 ÷ (2/5) = 4 · ____ = ____
- b) 3 ÷ (3/7) = 3 · ____ = ____

(Ruta: två svarsenheter som i dag: bråket uppochner, sedan svaret (heltal i talrutan, annars bråkruta i enklaste form).)

### Facit Blad 1

**Blad 1A**

**1.** Dividera heltal med bråktal: multiplicera med bråket uppochner.
- a) 2/(1/3) = 2 · 3/1 = 6
- b) 4/(1/2) = 4 · 2/1 = 8
- c) 5/(1/4) = 5 · 4/1 = 20

**2.** Dividera heltal med bråktal: multiplicera med bråket uppochner.
- a) 2/(2/3) = 2 · 3/2 = 6/2 = 3
- b) 6/(3/4) = 6 · 4/3 = 24/3 = 8

**Blad 1B**

**1.** Dividera heltal med bråktal: multiplicera med bråket uppochner.
- a) 3/(1/5) = 3 · 5/1 = 15
- b) 4/(1/7) = 4 · 7/1 = 28
- c) 6/(1/6) = 6 · 6/1 = 36

**2.** Dividera heltal med bråktal: multiplicera med bråket uppochner.
- a) 4/(2/5) = 4 · 5/2 = 20/2 = 10
- b) 3/(3/7) = 3 · 7/3 = 21/3 = 7

## Blad 2A

**1.** Moa fyller glas som rymmer 1/4 liter ur en kanna med 2 liter. Hur många glas kan hon fylla? [RR B8:4, B8:8]

Svar: ____ glas  (talruta (heltal))

**2.** Ett rep är 6 m långt. Det klipps i bitar som är 2/3 m långa. Hur många bitar blir det? [RR B8:4, B8:8]

Svar: ____ bitar  (talruta (heltal))

## Blad 2B

**1.** Mjöl fylls i påsar på 1/2 kg. Hur många påsar blir det av 5 kg mjöl? [RR B8:4, B8:8]

Svar: ____ påsar  (talruta (heltal))

**2.** Ett varv runt sjön är 3/4 km. Hur många varv springer Leo när han springer 6 km? [RR B8:4, B8:8]

Svar: ____ varv  (talruta (heltal))

### Facit Blad 2

**Blad 2A**

**1.** 2 ÷ 1/4 = 2 · 4/1 = 8 glas

**2.** 6 ÷ 2/3 = 6 · 3/2 = 18/2 = 9 bitar

**Blad 2B**

**1.** 5 ÷ 1/2 = 5 · 2/1 = 10 påsar

**2.** 6 ÷ 3/4 = 6 · 4/3 = 24/3 = 8 varv

## Blad 3A

**1.** Dividera heltal med bråktal. Förkorta svaret. [RR B8:8, B8:13]
- a) 2 ÷ (3/5) = 2 · ____ = ____ = ____
- b) 5 ÷ (2/3) = 5 · ____ = ____ = ____
- c) 4 ÷ (6/7) = 4 · ____ = ____ = ____

(Ruta: två svarsenheter som i dag: bråket uppochner, sedan svaret (heltal i talrutan, annars bråkruta i enklaste form). Svar över 1: sista steget är blandad form med formkedjan från d2 (bråket i enklaste form, sedan formRuta blandad).)

## Blad 3B

**1.** Dividera heltal med bråktal. Förkorta svaret. [RR B8:8, B8:13]
- a) 3 ÷ (4/5) = 3 · ____ = ____ = ____
- b) 7 ÷ (2/3) = 7 · ____ = ____ = ____
- c) 5 ÷ (10/3) = 5 · ____ = ____ = ____

(Ruta: två svarsenheter som i dag: bråket uppochner, sedan svaret (heltal i talrutan, annars bråkruta i enklaste form). Svar över 1: sista steget är blandad form med formkedjan från d2 (bråket i enklaste form, sedan formRuta blandad).)

### Facit Blad 3

**Blad 3A**

**1.** Dividera heltal med bråktal. Förkorta svaret.
- a) 2/(3/5) = 2 · 5/3 = 10/3 = 3 1/3
- b) 5/(2/3) = 5 · 3/2 = 15/2 = 7 1/2
- c) 4/(6/7) = 4 · 7/6 = 28/6 = 14/3 = 4 2/3

**Blad 3B**

**1.** Dividera heltal med bråktal. Förkorta svaret.
- a) 3/(4/5) = 3 · 5/4 = 15/4 = 3 3/4
- b) 7/(2/3) = 7 · 3/2 = 21/2 = 10 1/2
- c) 5/(10/3) = 5 · 3/10 = 15/10 = 3/2 = 1 1/2

## Heltal ÷ bråk, Test 1

**1.** Dividera heltal med bråktal. [RR B8:4, B8:8]
- a) 3 ÷ (1/4) = 3 · ____ = ____
- b) 2 ÷ (4/5) = 2 · ____ = ____ = ____

(Ruta: två svarsenheter som i dag: bråket uppochner, sedan svaret (heltal i talrutan, annars bråkruta i enklaste form). Svar över 1: sista steget är blandad form med formkedjan från d2 (bråket i enklaste form, sedan formRuta blandad).)

### Facit Test 1

**1.** Dividera heltal med bråktal.
- a) 3/(1/4) = 3 · 4/1 = 12
- b) 2/(4/5) = 2 · 5/4 = 10/4 = 5/2 = 2 1/2

## Metodträning

Befintlig drill: divHeltalBrakEngine (löv brak-div-hb:rakna, ak7-k2-ram.html). Oförändrad.

# Moment 3 Bråk ÷ bråk, visa metoden

Löv: brak-div-bb:rakna. Märke: F i åk 7 (ur taxonomin). Metod: Multiplicera täljaren och nämnaren med nämnarens bråk uppochner, så att nämnaren blir 1 (femstegskedjan). Exemplet 1/2 ÷ 3/4 står överst, färdigräknat.

**Exempel överst i Blad 1A och 1B (färdigräknat, ordagrant ur Joachims blad):** (1/2)/(3/4) = (1/2 · 4/3)/(3/4 · 4/3) = (4/6)/(12/12) = (2/3)/1 = 2/3

## Blad 1A

**1.** Dividera bråktal med bråktal. Skriv femstegskedjan. [Joachims blad grupp 3; RR B8:5, B8:6]
- a) (3/4) ÷ (1/5) = (3/4 · 5/1) / (1/5 · 5/1) = ____ / ____ = ____ / 1 = ____ = ____
- b) (2/3) ÷ (4/5) = (2/3 · 5/4) / (4/5 · 5/4) = ____ / ____ = ____ / 1 = ____
- c) (3/7) ÷ (5/8) = (3/7 · 8/5) / (5/8 · 8/5) = ____ / ____ = ____ / 1 = ____

(Ruta: femstegskedjan som i dag: eleven fyller steg 3–5 (produkterna, det förkortade bråket över 1, svaret i enklaste form). Svar över 1: sista steget är blandad form med formkedjan från d2 (bråket i enklaste form, sedan formRuta blandad).)

## Blad 1B

**1.** Dividera bråktal med bråktal. Skriv femstegskedjan. [Joachims blad grupp 6; RR B8:5, B8:6]
- a) (3/5) ÷ (6/7) = (3/5 · 7/6) / (6/7 · 7/6) = ____ / ____ = ____ / 1 = ____
- b) (7/9) ÷ (4/5) = (7/9 · 5/4) / (4/5 · 5/4) = ____ / ____ = ____ / 1 = ____
- c) (9/11) ÷ (2/7) = (9/11 · 7/2) / (2/7 · 7/2) = ____ / ____ = ____ / 1 = ____ = ____

(Ruta: femstegskedjan som i dag: eleven fyller steg 3–5 (produkterna, det förkortade bråket över 1, svaret i enklaste form). Svar över 1: sista steget är blandad form med formkedjan från d2 (bråket i enklaste form, sedan formRuta blandad).)

### Facit Blad 1

**Blad 1A**

**1.** Dividera bråktal med bråktal. Skriv femstegskedjan.
- a) (3/4)/(1/5) = (3/4 · 5/1)/(1/5 · 5/1) = (15/4)/(5/5) = (15/4)/1 = 15/4 = 3 3/4
- b) (2/3)/(4/5) = (2/3 · 5/4)/(4/5 · 5/4) = (10/12)/(20/20) = (5/6)/1 = 5/6
- c) (3/7)/(5/8) = (3/7 · 8/5)/(5/8 · 8/5) = (24/35)/(40/40) = (24/35)/1 = 24/35

**Blad 1B**

**1.** Dividera bråktal med bråktal. Skriv femstegskedjan.
- a) (3/5)/(6/7) = (3/5 · 7/6)/(6/7 · 7/6) = (21/30)/(42/42) = (7/10)/1 = 7/10
- b) (7/9)/(4/5) = (7/9 · 5/4)/(4/5 · 5/4) = (35/36)/(20/20) = (35/36)/1 = 35/36
- c) (9/11)/(2/7) = (9/11 · 7/2)/(2/7 · 7/2) = (63/22)/(14/14) = (63/22)/1 = 63/22 = 2 19/22

## Blad 2A

**1.** Ett mått rymmer 1/4 dl. Hur många mått ryms i 3/4 dl? [RR B8:4, B8:8]

Svar: ____ mått  (talruta (heltal))

## Blad 2B

**1.** Ett band är 4/5 m långt. Hur många bitar på 2/5 m kan klippas av bandet? [RR B8:4, B8:8]

Svar: ____ bitar  (talruta (heltal))

### Facit Blad 2

**Blad 2A**

**1.** 3/4 ÷ 1/4 = 3/4 · 4/1 = 12/4 = 3 mått

**Blad 2B**

**1.** 4/5 ÷ 2/5 = 4/5 · 5/2 = 20/10 = 2 bitar

## Blad 3A

**1.** Dividera bråktal med bråktal. Skriv femstegskedjan. [RR B8:13, B8:14]
- a) (5/6) ÷ (2/9) = (5/6 · 9/2) / (2/9 · 9/2) = ____ / ____ = ____ / 1 = ____ = ____
- b) (4/9) ÷ (2/3) = (4/9 · 3/2) / (2/3 · 3/2) = ____ / ____ = ____ / 1 = ____
- c) (7/8) ÷ (7/12) = (7/8 · 12/7) / (7/12 · 12/7) = ____ / ____ = ____ / 1 = ____ = ____

(Ruta: femstegskedjan som i dag: eleven fyller steg 3–5 (produkterna, det förkortade bråket över 1, svaret i enklaste form). Svar över 1: sista steget är blandad form med formkedjan från d2 (bråket i enklaste form, sedan formRuta blandad).)

## Blad 3B

**1.** Dividera bråktal med bråktal. Skriv femstegskedjan. [RR B8:13, B8:14]
- a) (5/12) ÷ (3/8) = (5/12 · 8/3) / (3/8 · 8/3) = ____ / ____ = ____ / 1 = ____ = ____
- b) (3/10) ÷ (9/20) = (3/10 · 20/9) / (9/20 · 20/9) = ____ / ____ = ____ / 1 = ____
- c) (8/15) ÷ (2/5) = (8/15 · 5/2) / (2/5 · 5/2) = ____ / ____ = ____ / 1 = ____ = ____

(Ruta: femstegskedjan som i dag: eleven fyller steg 3–5 (produkterna, det förkortade bråket över 1, svaret i enklaste form). Svar över 1: sista steget är blandad form med formkedjan från d2 (bråket i enklaste form, sedan formRuta blandad).)

### Facit Blad 3

**Blad 3A**

**1.** Dividera bråktal med bråktal. Skriv femstegskedjan.
- a) (5/6)/(2/9) = (5/6 · 9/2)/(2/9 · 9/2) = (45/12)/(18/18) = (15/4)/1 = 15/4 = 3 3/4
- b) (4/9)/(2/3) = (4/9 · 3/2)/(2/3 · 3/2) = (12/18)/(6/6) = (2/3)/1 = 2/3
- c) (7/8)/(7/12) = (7/8 · 12/7)/(7/12 · 12/7) = (84/56)/(84/84) = (3/2)/1 = 3/2 = 1 1/2

**Blad 3B**

**1.** Dividera bråktal med bråktal. Skriv femstegskedjan.
- a) (5/12)/(3/8) = (5/12 · 8/3)/(3/8 · 8/3) = (40/36)/(24/24) = (10/9)/1 = 10/9 = 1 1/9
- b) (3/10)/(9/20) = (3/10 · 20/9)/(9/20 · 20/9) = (60/90)/(180/180) = (2/3)/1 = 2/3
- c) (8/15)/(2/5) = (8/15 · 5/2)/(2/5 · 5/2) = (40/30)/(10/10) = (4/3)/1 = 4/3 = 1 1/3

## Bråk ÷ bråk, visa metoden, Test 1

**1.** Dividera bråktal med bråktal. Skriv femstegskedjan. [RR B8:5, B8:13]
- a) (2/5) ÷ (3/4) = (2/5 · 4/3) / (3/4 · 4/3) = ____ / ____ = ____ / 1 = ____
- b) (5/6) ÷ (1/3) = (5/6 · 3/1) / (1/3 · 3/1) = ____ / ____ = ____ / 1 = ____ = ____

(Ruta: femstegskedjan som i dag: eleven fyller steg 3–5 (produkterna, det förkortade bråket över 1, svaret i enklaste form). Svar över 1: sista steget är blandad form med formkedjan från d2 (bråket i enklaste form, sedan formRuta blandad).)

### Facit Test 1

**1.** Dividera bråktal med bråktal. Skriv femstegskedjan.
- a) (2/5)/(3/4) = (2/5 · 4/3)/(3/4 · 4/3) = (8/15)/(12/12) = (8/15)/1 = 8/15
- b) (5/6)/(1/3) = (5/6 · 3/1)/(1/3 · 3/1) = (15/6)/(3/3) = (5/2)/1 = 5/2 = 2 1/2

## Metodträning

Befintlig drill: divBrakBrakEngine (löv brak-div-bb:rakna, ak7-k2-ram.html). Oförändrad.

---

## Flyttat (ordagrant ur Joachims blad)

| Var nu | Uppgift | Därifrån |
|---|---|---|
| Bråk ÷ heltal, Blad 1A uppg 1a | (1/2) ÷ 3 | Joachims blad grupp 1 |
| Bråk ÷ heltal, Blad 1A uppg 1b | (1/3) ÷ 4 | Joachims blad grupp 1 |
| Bråk ÷ heltal, Blad 1A uppg 1c | (1/5) ÷ 3 | Joachims blad grupp 1 |
| Bråk ÷ heltal, Blad 1B uppg 1a | (1/3) ÷ 6 | Joachims blad grupp 4 |
| Bråk ÷ heltal, Blad 1B uppg 1b | (1/7) ÷ 2 | Joachims blad grupp 4 |
| Bråk ÷ heltal, Blad 1B uppg 1c | (1/6) ÷ 4 | Joachims blad grupp 4 |
| Heltal ÷ bråk, Blad 1A uppg 1a | 2 ÷ (1/3) | Joachims blad grupp 2 |
| Heltal ÷ bråk, Blad 1A uppg 1b | 4 ÷ (1/2) | Joachims blad grupp 2 |
| Heltal ÷ bråk, Blad 1A uppg 1c | 5 ÷ (1/4) | Joachims blad grupp 2 |
| Heltal ÷ bråk, Blad 1B uppg 1a | 3 ÷ (1/5) | Joachims blad grupp 5 |
| Heltal ÷ bråk, Blad 1B uppg 1b | 4 ÷ (1/7) | Joachims blad grupp 5 |
| Heltal ÷ bråk, Blad 1B uppg 1c | 6 ÷ (1/6) | Joachims blad grupp 5 |
| Bråk ÷ bråk, visa metoden, Blad 1A uppg 1a | (3/4) ÷ (1/5) | Joachims blad grupp 3. Ändrad: blandad form som sista steg (= 15/4 = 3 3/4), beslut 2026-12-23 |
| Bråk ÷ bråk, visa metoden, Blad 1A uppg 1b | (2/3) ÷ (4/5) | Joachims blad grupp 3 |
| Bråk ÷ bråk, visa metoden, Blad 1A uppg 1c | (3/7) ÷ (5/8) | Joachims blad grupp 3 |
| Bråk ÷ bråk, visa metoden, Blad 1B uppg 1a | (3/5) ÷ (6/7) | Joachims blad grupp 6 |
| Bråk ÷ bråk, visa metoden, Blad 1B uppg 1b | (7/9) ÷ (4/5) | Joachims blad grupp 6 |
| Bråk ÷ bråk, visa metoden, Blad 1B uppg 1c | (9/11) ÷ (2/7) | Joachims blad grupp 6. Ändrad: blandad form som sista steg (= 63/22 = 2 19/22), beslut 2026-12-23 |

Flyttade deluppgifter: 18. Alla 18 av Joachims uppgifter och exemplet 1/2 ÷ 3/4 är med.

## Nytt

Nya deluppgifter: 44 av 62. Alla har förlaga i hakparentes. Inget är [författad].

## Avvikelser (beslutade 2026-12-23)

1. **Svar över 1 i blandad form** som sista steg, med formkedjan från d2: bråket i enklaste form, sedan formRuta blandad. Mellanleden och raderna i övrigt oförändrade. Gäller 14 deluppgifter: Joachims 15/4 och 63/22 (noterat under Flyttat) och 12 nya. I v1 skrev jag "de nio nya"; det var nio olika svarsvärden men tolv deluppgifter (15/4, 3/2 och 5/2 förekommer två gånger). Godkänd.
2. **Få lästal:** inga påhittade. Godkänd.
3. **Lästalen** använder dagens svarsrutor i d7. Notering, godkänd.
4. **Krock sökt.** Notering, godkänd.
5. Bråkanalys saknas för HH, JJ, KK, LL, MM och NN. Notering, godkänd.

## Ändrat i v2

- Blandad form som sista steg i 14 deluppgifter (se avvikelse 1). Facit: t.ex. (3/4)/(1/5) = … = 15/4 = 3 3/4.
- Inga tal ändrade.

## Kontroll

62 deluppgifter. Varje svar omräknat med exakta bråk: fel inga. Bråken i enklaste form. Femstegskedjans produkter och förkortning kontrollerade. Lästalen med heltalssvar går jämnt ut. Dubbletter i filen: inga.
