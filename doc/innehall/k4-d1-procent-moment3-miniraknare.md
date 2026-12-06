<!-- KÄLLA: åttans procentchatt, 2026-12-05, ak8-procent-moment3-delen.md (A och B). Kontrollräknad av ramverkschatten 2026-12-05: alla 92 produkter (decimalform = procenttal/100, produkten, avrundningen) och alla sex kombinationsrader stämmer. Hitta felet har varierad svarsordning (A: C A D B, B: A C B D). ÄNDRINGAR: inga. SVARSRADEN "▢ % = ▢ · ▢ ≈ ▢" och tvåstegsraderna med ≈ i kombinationsraden godkända av Joachim 2026-12-05. PLACERING: sjuans avsnitt Delen, F-momentet "Andel, del och hela med miniräknare"; filen i doc/innehall/ med namn efter Codes mönster för avsnittet (som k4-d1-procent-moment2-miniraknare.md). -->

---

<!-- PLACERING: sjuans kapitel 4 Procent, avsnitt 3 Delen, F-momentet "Andel, del och hela med miniräknare" (F i åk 7, kärna i åk 8). Åttans moment 3 länkar hit. Föreslaget filnamn: doc/innehall/k4-d1-procent-delen-miniraknare.md. -->

# Andel, del och hela med miniräknare – Delen

F-moment i sjuans avsnitt Delen och andra delen av åttans moment 3 (BESLUT Joachim 2026-12-05). Tre blad i variant A och B, med samma regler och samma struktur som Andelen.

Facit, avrundningarna och flervalsfrågorna är kontrollerade med skript 2026-12-05.

## FÖRSLAG: svarsraden (Joachim godkänner innan den byggs)

**En uppgift i ett steg:** `____ % = ____ · ____ ≈ ____ kr`

Exempel: 17 % = 0,17 · 386 ≈ 66 kr

- **Befintliga delar.** Raden är stegradens tredje rad ("▢ % = ▢ · ▢ = ▢") med ≈ före svaret, som i blad 1.2 och i Andelens godkända rad. Ingen ny radtyp.
- **Ruta 1** är procenttalet (17 eller 12,5).
- **Ruta 2** är procenttalet i decimalform, som en formruta: 0,17 och 0,125 godkänns, men 17 och 17/100 underkänns. Det är decimalformen som är miniräknarmetoden.
- **Ruta 3** är det hela.
- **Faktorerna står i fast ordning**, decimalform · det hela, som i planen och i böckerna (0,4 · 300).
- **Ruta 4** är svaret, med `decimaler` (0 eller 1) och `enhet`. Den rättas enligt avrundningsregeln.
- **Tredje radens krav på steg och faktor gäller inte.** Här rättas bara värdet: decimalformen ska vara procenttalet/100, och svaret ska vara produkten, korrekt avrundad.

**En uppgift i två steg:** varje del står på en exakt rad, sedan följer kombinationsraden med ≈.

```
Kläder: ____ % = ____ · ____ = ____ kr
Spel:   ____ % = ____ · ____ = ____ kr
____ + ____ ≈ ____ kr
```

- **Raderna med "=" är exakta.** Produkten har som mest tre decimaler och skrivs utan avrundning, så att svaret avrundas först i sista steget. Det är beskedet "Nästan – avrunda först i sista steget" som eleven annars får.
- **Kombinationsraden** är Delens rad för två steg ("▢ + ▢ = ▢" eller "▢ − ▢ = ▢") med ≈ före svaret. Den rättas på värde, som i dag.
- **Det nya är ≈ i kombinationsraden.** I dag finns ≈ i formkedjan, men jag vet inte om kombinationsraden kan bära det. Går det inte, är det enda som behöver byggas.
- **Procent av procent** har två rader. Den första är exakt, och den andra använder det exakta resultatet som det hela och har ≈.
- **Jämföra, lika värden och rabatt** använder exakta rader utan ≈ ("Räkna exakt"), och sedan välj tecken, sant/falskt eller flerval.

## Undantag (identiska tal)

- Inga. Alla par (procent, det hela) är kontrollerade mot sjuans blad, test, metodträning och plugg (k4-*.md), mot åttans moment 1 och 2 och mot Andelen med miniräknare (212 par). Ingen produkt är samma som ett decimaltal i de filerna (453 tal).
- Inom filen förekommer inget par två gånger (94 par i A och B).

## Talen

- Inget procenttal är ett steg som går att räkna i huvudet (1, 2, 4, 5, 10, 20, 25, 50 eller 75 %), och inget hela procenttal är en multipel av 5.
- Varje svar som ska avrundas ändras av avrundningen. Inget svar hamnar exakt mitt emellan två avrundade värden.
- Blad 1 grupp 2 har procent med decimaler (12,5 %, 0,6 %), med tre eller fyra decimaler i decimalformen.
- Varje uppgift säger hur svaret ska avrundas.

## Analys

Koderna finns i procent-laroboksanalys.md. Sjuans böcker har prefixet 7:.

| Uppgiftstyp | Förlagor (bok och nummer) | Antal i böckerna (ungefär) | Format |
|---|---|---|---|
| T1 "p % av x" med decimalform, hela procent | 7:G exempel 19–20; 7:H s. 210 och 216; L 7–12, blå 1–5; J 871–872, 879, 896–897; K 4212, 4224 | 30 | fyll i |
| T2 "p % av x" med procent i decimaler (12,5 %, 0,4 %) | 7:G 4161–4162, 4171; 7:H 5110, 5136c | 10 | fyll i |
| T3 Lästal i ett steg | L 13–14, blå 6–9; J 801, 804, 807; 7:G 4156–4160; K 4605 | 20 | fyll i |
| T4 Svaret avrundas till hela enheter (personer, kronor) | J 804, 805, 807, 808, 809, 813, 817; K 4331b | 10 | fyll i |
| T5 Byta enhet och tid | I 2054; J 880; 7:H 5111 (speltid av 60 min), 5117 (mätare) | 5 | fyll i |
| T6 Större tal | 7:D 33–46; J 807 | 5 | fyll i |
| T7 Flera delar ur samma helhet | J 813; 7:H 5147, 5190 | 4 | fyll i |
| T8 Det som är kvar | J 810; L 25; 7:G 4163 | 4 | fyll i |
| T9 Procent av procent | F 2028; 7:H avs. 5 ex. 4; J Problem 3; K 4426 | 4 | fyll i |
| T10 Jämföra, välj tecken | 7:H 5113; 7:H avs. 5 uppg. 11 | 3 | välj |
| T11 Lika värden (p % av a = a % av p) | 7:G 84, 7:G T5; 7:H avs. 5 uppg. 22; K 4438 | 4 | sant/falskt |
| T12 Vilken rabatt är störst | 7:H 5116 | 1 | välj |
| T13 Hitta felet (fel decimalform, delat i stället för multiplicerat, räknat ut resten) | 7:E 16; 7:H 5041 (andelen, samma form) | 2 | välj |
| T14 Hitta felet i avrundningen | Finns inte i böckerna | 0 | – |
| T15 Fälla med avrundning (33 % är inte 1/3) | G 80 | 1 | – |
| T16 Delen över 100 % | 7:G 4172 | 2 | – |
| T17 Nytt pris efter rabatt eller höjning | 7:G 4164–4170; L blå 7–11 | 10 | – |

## Täckning

| Uppgiftstyp | Blad och uppgift (A och B) | Eller: struken, och varför |
|---|---|---|
| T1 | Blad 1 uppg. 1, 3a, 3c, 3e, 3g | |
| T2 | Blad 1 uppg. 2, 3b, 3d, 3f, 3h; Blad 3 uppg. 12 (spiral) | |
| T3 | Blad 2 uppg. 1, 2, 5 | |
| T4 | Blad 2 uppg. 1, 4, 8, 10; Blad 3 uppg. 3, 4 | Uppgift 10 ger 9,99 ≈ 10 elever (A) och 8,99 ≈ 9 (B). |
| T5 | Blad 2 uppg. 3, 6, 7, 9 | |
| T6 | Blad 2 uppg. 4, 8 | |
| T7 | Blad 3 uppg. 1, 3 | I båda ger avrundning av delarna först ett annat svar (facit visar det). |
| T8 | Blad 3 uppg. 2 | |
| T9 | Blad 3 uppg. 4 | |
| T10 | Blad 3 uppg. 5 | |
| T11 | Blad 3 uppg. 6 | |
| T12 | Blad 3 uppg. 7 | Rabatten i kronor är delen. Inget nytt pris. |
| T13 | Blad 3 uppg. 9, 10, 11 | |
| T14 | Blad 3 uppg. 8 | "[författad]": finns inte i böckerna. Felet följer avrundningsregeln (avrundat nedåt i stället för uppåt). |
| T15 | | Struken som egen typ: ingår i T7 (A och B) och T9 (B), där facit visar vad avrundning för tidigt ger. |
| T16 | | Struken: hör till moment 4, blad 3–4 (mer än 100 %). |
| T17 | | Struken: nytt pris är förändring och hör till moment 4. |

Hitta felet (Blad 3 uppg. 8–11) har rätt svar i ordningen C, A, D, B i variant A och A, C, B, D i variant B. Alternativen står i olika ordning i A och B.

## Upplägg

| Blad | Innehåll | Antal |
|---|---|---|
| 1 | Metoden: sorterad start ("Procent i hela tal", "Procent med decimaler"), sedan blandat | 20 |
| 2 | Lästal blandade: ett steg, byta enhet och tid, större tal | 10 |
| 3 | Ökad svårighet: flera delar, det som är kvar, procent av procent, jämföra, lika värden, rabatt, hitta felet, spiral | 12 |

- Bladen har ingen titel. På momentsidan heter de "Blad 1", "Blad 2" och "Blad 3".
- Bara blad 1 har rubriker som namnger metoden. Lästalen har ingen rubrik som avslöjar typen.
- Variant B har samma typer, ordning och antal som A, men nya tal.

---

# Variant A

## Blad 1

Hur mycket är … Använd miniräknaren.

**1** Procent i hela tal [7:G exempel 19–20, 7:H s. 210, L 10–12, J 871–872]

a) 17 % av 386 kr? Svara i hela kronor.   ____ % = ____ · ____ ≈ ____ kr

b) 23 % av 1 245 kr? Svara i hela kronor.   ____ % = ____ · ____ ≈ ____ kr

c) 38 % av 74 kg? Svara med en decimal.   ____ % = ____ · ____ ≈ ____ kg

d) 62 % av 857 kr? Svara i hela kronor.   ____ % = ____ · ____ ≈ ____ kr

e) 7 % av 349 kr? Svara i hela kronor.   ____ % = ____ · ____ ≈ ____ kr

f) 46 % av 93 m? Svara med en decimal.   ____ % = ____ · ____ ≈ ____ m

**2** Procent med decimaler [7:G 4161–4162, 4171, 7:H 5110]

a) 12,5 % av 347 kr? Svara i hela kronor.   ____ % = ____ · ____ ≈ ____ kr

b) 4,8 % av 2 655 kr? Svara i hela kronor.   ____ % = ____ · ____ ≈ ____ kr

c) 0,6 % av 1 385 kr? Svara med en decimal.   ____ % = ____ · ____ ≈ ____ kr

d) 37,5 % av 89 kg? Svara med en decimal.   ____ % = ____ · ____ ≈ ____ kg

e) 2,5 % av 618 kr? Svara i hela kronor.   ____ % = ____ · ____ ≈ ____ kr

f) 18,4 % av 257 kr? Svara med en decimal.   ____ % = ____ · ____ ≈ ____ kr

**3** Blandat [J 896–897, K 4212, L blå 1–5]

a) 31 % av 529 kr? Svara i hela kronor.   ____ % = ____ · ____ ≈ ____ kr

b) 8,5 % av 746 kr? Svara med en decimal.   ____ % = ____ · ____ ≈ ____ kr

c) 67 % av 48 kg? Svara med en decimal.   ____ % = ____ · ____ ≈ ____ kg

d) 0,8 % av 3 240 kr? Svara i hela kronor.   ____ % = ____ · ____ ≈ ____ kr

e) 43 % av 815 kr? Svara i hela kronor.   ____ % = ____ · ____ ≈ ____ kr

f) 13,6 % av 79 m? Svara med en decimal.   ____ % = ____ · ____ ≈ ____ m

g) 9 % av 1 137 kr? Svara i hela kronor.   ____ % = ____ · ____ ≈ ____ kr

h) 22,5 % av 163 kg? Svara med en decimal.   ____ % = ____ · ____ ≈ ____ kg

---

## Blad 2

**1** På en skola går 563 elever. 42 % av dem åker buss till skolan. Hur många elever åker buss? Svara i hela elever. [J 801, L 13]

____ % = ____ · ____ ≈ ____ elever

**2** Ella har sparat 3 870 kr. Hon använder 18 % av pengarna till en present. Hur mycket kostar presenten? Svara i hela kronor. [7:G 4156, L blå 6]

____ % = ____ · ____ ≈ ____ kr

**3** En hink rymmer 12 liter. Den är fylld till 64 %. Hur många deciliter vatten finns i hinken? Svara i hela deciliter. [J 880, 7:H 5117]

____ % = ____ · ____ ≈ ____ dl

**4** En stad har 48 760 invånare. 21,5 % av dem är under 20 år. Hur många invånare är under 20 år? Svara i hela invånare. [7:D 33–46, J 807]

____ % = ____ · ____ ≈ ____ invånare

**5** En mobil har 128 GB lagring. Bilderna tar 37 % av lagringen. Hur många GB tar bilderna? Svara med en decimal. [7:G 4161, K 4224]

____ % = ____ · ____ ≈ ____ GB

**6** En skoldag är 6 timmar och 35 minuter. 23 % av tiden är raster. Hur många minuter är raster? Svara i hela minuter. [7:H 5111]

____ % = ____ · ____ ≈ ____ min

**7** En cykelväg är 7,4 km. 37 % av vägen går genom skog. Hur många kilometer går genom skog? Svara i kilometer med en decimal. [J 804, L 14]

____ % = ____ · ____ ≈ ____ km

**8** En konsert sålde 18 640 biljetter. 6,5 % av biljetterna såldes till elever. Hur många biljetter såldes till elever? Svara i hela biljetter. [7:G 4171, J 805]

____ % = ____ · ____ ≈ ____ biljetter

**9** En lastbil har 3 450 kg last. 27 % av lasten är frukt. Hur många ton frukt har lastbilen? Svara i ton med en decimal. [I 2054, J 880]

____ % = ____ · ____ ≈ ____ ton

**10** I en klass går 27 elever. 37 % av dem spelar fotboll. Hur många elever spelar fotboll? Svara i hela elever. [J 813, 7:H 5112]

____ % = ____ · ____ ≈ ____ elever

---

## Blad 3

**1** Omar har 2 460 kr. Han lägger 34 % av pengarna på kläder och 17 % på spel. Hur mycket lägger han sammanlagt? Svara i hela kronor. [J 813, 7:H 5147]

Kläder: ____ % = ____ · ____ = ____ kr

Spel: ____ % = ____ · ____ = ____ kr

____ + ____ ≈ ____ kr

**2** En tank rymmer 67 liter bensin. 38 % av bensinen har gått åt. Hur mycket bensin finns kvar? Svara med en decimal. [J 810, L 25]

____ % = ____ · ____ = ____ liter

____ − ____ ≈ ____ liter

**3** I klass 8A går 27 elever och i klass 8B går 31 elever. 51 % av eleverna i 8A och 63 % av eleverna i 8B åker buss. Hur många elever åker buss sammanlagt? Svara i hela elever. [7:H 5190, J 813]

8A: ____ % = ____ · ____ = ____ elever

8B: ____ % = ____ · ____ = ____ elever

____ + ____ ≈ ____ elever

**4** På en skola går 642 elever. 46 % av eleverna spelar ett instrument. 36 % av dem som spelar ett instrument spelar piano. Hur många elever spelar piano? Svara i hela elever. [F 2028, K 4426]

Instrument: ____ % = ____ · ____ = ____ elever

Piano: ____ % = ____ · ____ ≈ ____ elever

**5** Räkna exakt. Sätt sedan ut rätt tecken. [7:H 5113]

17 % av 643 kr ▢ 23 % av 478 kr

Vänster: ____ % = ____ · ____ = ____ kr

Höger: ____ % = ____ · ____ = ____ kr

A. <   B. >   C. =

**6** Räkna exakt. [7:G 84, K 4438]

18 % av 37: ____ % = ____ · ____ = ____

37 % av 18: ____ % = ____ · ____ = ____

Sant eller falskt? 18 % av 37 är lika mycket som 37 % av 18.

Sant   Falskt

**7** En jacka kostar 849 kr i båda butikerna. Butik A ger 16 % rabatt. Butik B ger 120 kr rabatt. Räkna exakt. [7:H 5116]

Butik A: ____ % = ____ · ____ = ____ kr

I vilken butik blir rabatten störst i kronor?

A. Butik A   B. Butik B   C. Rabatten är lika stor

**8** Hur mycket är 27 % av 647 kr? Svara i hela kronor. [författad]

Maja räknar så här: 0,27 · 647 = 174,69 ≈ 174 kr

a) Vad är fel?

A. Decimalformen är fel.   B. Det som är kvar är uträknat i stället för delen.   C. Svaret är avrundat nedåt i stället för uppåt.   D. Det är delat i stället för multiplicerat.

b) Räkna rätt.

____ % = ____ · ____ ≈ ____ kr

**9** Hur mycket är 6 % av 835 kr? Svara i hela kronor. [7:E 16, 7:H 5041]

Noah räknar så här: 0,6 · 835 = 501 kr

a) Vad är fel?

A. Decimalformen är fel.   B. Det som är kvar är uträknat i stället för delen.   C. Svaret är avrundat nedåt i stället för uppåt.   D. Det är delat i stället för multiplicerat.

b) Räkna rätt.

____ % = ____ · ____ ≈ ____ kr

**10** Hur mycket är 34 % av 289 kg? Svara med en decimal. [7:E 16, 7:H 5041]

Sara räknar så här: 289 / 0,34 = 850 kg

a) Vad är fel?

A. Decimalformen är fel.   B. Det som är kvar är uträknat i stället för delen.   C. Svaret är avrundat nedåt i stället för uppåt.   D. Det är delat i stället för multiplicerat.

b) Räkna rätt.

____ % = ____ · ____ ≈ ____ kg

**11** En jacka kostar 1 185 kr. Rabatten är 36 %. Hur många kronor är rabatten? Svara i hela kronor. [7:E 16, J 810]

Leo räknar så här: 0,64 · 1 185 = 758,4 ≈ 758 kr

a) Vad är fel?

A. Decimalformen är fel.   B. Det som är kvar är uträknat i stället för delen.   C. Svaret är avrundat nedåt i stället för uppåt.   D. Det är delat i stället för multiplicerat.

b) Räkna rätt.

____ % = ____ · ____ ≈ ____ kr

**12** Hur mycket är 7,5 % av 2 384 kr? Svara i hela kronor. [spiral blad 1, 7:G 4161]

____ % = ____ · ____ ≈ ____ kr

# Variant B

## Blad 1

Hur mycket är … Använd miniräknaren.

**1** Procent i hela tal [7:G exempel 19–20, 7:H s. 210, L 10–12, J 871–872]

a) 19 % av 427 kr? Svara i hela kronor.   ____ % = ____ · ____ ≈ ____ kr

b) 27 % av 1 318 kr? Svara i hela kronor.   ____ % = ____ · ____ ≈ ____ kr

c) 34 % av 83 kg? Svara med en decimal.   ____ % = ____ · ____ ≈ ____ kg

d) 58 % av 934 kr? Svara i hela kronor.   ____ % = ____ · ____ ≈ ____ kr

e) 9 % av 263 kr? Svara i hela kronor.   ____ % = ____ · ____ ≈ ____ kr

f) 41 % av 97 m? Svara med en decimal.   ____ % = ____ · ____ ≈ ____ m

**2** Procent med decimaler [7:G 4161–4162, 4171, 7:H 5110]

a) 17,5 % av 293 kr? Svara i hela kronor.   ____ % = ____ · ____ ≈ ____ kr

b) 3,6 % av 2 815 kr? Svara i hela kronor.   ____ % = ____ · ____ ≈ ____ kr

c) 0,7 % av 1 465 kr? Svara med en decimal.   ____ % = ____ · ____ ≈ ____ kr

d) 62,5 % av 77 kg? Svara med en decimal.   ____ % = ____ · ____ ≈ ____ kg

e) 1,5 % av 734 kr? Svara i hela kronor.   ____ % = ____ · ____ ≈ ____ kr

f) 14,2 % av 239 kr? Svara med en decimal.   ____ % = ____ · ____ ≈ ____ kr

**3** Blandat [J 896–897, K 4212, L blå 1–5]

a) 29 % av 617 kr? Svara i hela kronor.   ____ % = ____ · ____ ≈ ____ kr

b) 6,5 % av 854 kr? Svara med en decimal.   ____ % = ____ · ____ ≈ ____ kr

c) 73 % av 56 kg? Svara med en decimal.   ____ % = ____ · ____ ≈ ____ kg

d) 0,9 % av 2 870 kr? Svara i hela kronor.   ____ % = ____ · ____ ≈ ____ kr

e) 37 % av 763 kr? Svara i hela kronor.   ____ % = ____ · ____ ≈ ____ kr

f) 11,8 % av 67 m? Svara med en decimal.   ____ % = ____ · ____ ≈ ____ m

g) 3 % av 1 459 kr? Svara i hela kronor.   ____ % = ____ · ____ ≈ ____ kr

h) 27,5 % av 187 kg? Svara med en decimal.   ____ % = ____ · ____ ≈ ____ kg

---

## Blad 2

**1** På en skola går 647 elever. 38 % av dem cyklar till skolan. Hur många elever cyklar? Svara i hela elever. [J 801, L 13]

____ % = ____ · ____ ≈ ____ elever

**2** Omar har sparat 4 230 kr. Han använder 16 % av pengarna till en biobiljett och mat. Hur mycket kostar det? Svara i hela kronor. [7:G 4156, L blå 6]

____ % = ____ · ____ ≈ ____ kr

**3** En vattenkanna rymmer 8 liter. Den är fylld till 57 %. Hur många deciliter vatten finns i kannan? Svara i hela deciliter. [J 880, 7:H 5117]

____ % = ____ · ____ ≈ ____ dl

**4** En stad har 53 180 invånare. 18,5 % av dem är över 70 år. Hur många invånare är över 70 år? Svara i hela invånare. [7:D 33–46, J 807]

____ % = ____ · ____ ≈ ____ invånare

**5** En dator har 256 GB lagring. Spelen tar 29 % av lagringen. Hur många GB tar spelen? Svara med en decimal. [7:G 4161, K 4224]

____ % = ____ · ____ ≈ ____ GB

**6** En skoldag är 6 timmar och 55 minuter. 17 % av tiden är raster. Hur många minuter är raster? Svara i hela minuter. [7:H 5111]

____ % = ____ · ____ ≈ ____ min

**7** En löparbana i skogen är 8,6 km. 43 % av banan går uppför. Hur många kilometer går uppför? Svara i kilometer med en decimal. [J 804, L 14]

____ % = ____ · ____ ≈ ____ km

**8** En fotbollsmatch hade 21 380 åskådare. 4,5 % av dem var barn. Hur många åskådare var barn? Svara i hela åskådare. [7:G 4171, J 805]

____ % = ____ · ____ ≈ ____ åskådare

**9** En båt har 2 870 kg last. 33 % av lasten är trä. Hur många ton trä har båten? Svara i ton med en decimal. [I 2054, J 880]

____ % = ____ · ____ ≈ ____ ton

**10** I en klass går 29 elever. 31 % av dem har en katt hemma. Hur många elever har en katt? Svara i hela elever. [J 813, 7:H 5112]

____ % = ____ · ____ ≈ ____ elever

---

## Blad 3

**1** Alva har 3 140 kr. Hon lägger 27 % av pengarna på skor och 19 % på böcker. Hur mycket lägger hon sammanlagt? Svara i hela kronor. [J 813, 7:H 5147]

Skor: ____ % = ____ · ____ = ____ kr

Böcker: ____ % = ____ · ____ = ____ kr

____ + ____ ≈ ____ kr

**2** En tank rymmer 54 liter bensin. 43 % av bensinen har gått åt. Hur mycket bensin finns kvar? Svara med en decimal. [J 810, L 25]

____ % = ____ · ____ = ____ liter

____ − ____ ≈ ____ liter

**3** I klass 8A går 29 elever och i klass 8B går 26 elever. 51 % av eleverna i 8A och 52 % av eleverna i 8B har en mobil med sprucken skärm. Hur många elever har en sprucken skärm sammanlagt? Svara i hela elever. [7:H 5190, J 813]

8A: ____ % = ____ · ____ = ____ elever

8B: ____ % = ____ · ____ = ____ elever

____ + ____ ≈ ____ elever

**4** På en skola går 718 elever. 54 % av eleverna tränar en idrott. 37 % av dem som tränar en idrott spelar fotboll. Hur många elever spelar fotboll? Svara i hela elever. [F 2028, K 4426]

Idrott: ____ % = ____ · ____ = ____ elever

Fotboll: ____ % = ____ · ____ ≈ ____ elever

**5** Räkna exakt. Sätt sedan ut rätt tecken. [7:H 5113]

31 % av 367 kr ▢ 26 % av 434 kr

Vänster: ____ % = ____ · ____ = ____ kr

Höger: ____ % = ____ · ____ = ____ kr

A. <   B. >   C. =

**6** Räkna exakt. [7:G 84, K 4438]

23 % av 61: ____ % = ____ · ____ = ____

61 % av 23: ____ % = ____ · ____ = ____

Sant eller falskt? 23 % av 61 är lika mycket som 61 % av 23.

Sant   Falskt

**7** Ett par skor kostar 892 kr i båda butikerna. Butik A ger 13 % rabatt. Butik B ger 120 kr rabatt. Räkna exakt. [7:H 5116]

Butik A: ____ % = ____ · ____ = ____ kr

I vilken butik blir rabatten störst i kronor?

A. Butik A   B. Butik B   C. Rabatten är lika stor

**8** Hur mycket är 38 % av 589 kr? Svara i hela kronor. [författad]

Elias räknar så här: 0,38 · 589 = 223,82 ≈ 223 kr

a) Vad är fel?

A. Svaret är avrundat nedåt i stället för uppåt.   B. Det är delat i stället för multiplicerat.   C. Decimalformen är fel.   D. Det som är kvar är uträknat i stället för delen.

b) Räkna rätt.

____ % = ____ · ____ ≈ ____ kr

**9** Hur mycket är 8 % av 715 kr? Svara i hela kronor. [7:E 16, 7:H 5041]

Ida räknar så här: 0,8 · 715 = 572 kr

a) Vad är fel?

A. Svaret är avrundat nedåt i stället för uppåt.   B. Det är delat i stället för multiplicerat.   C. Decimalformen är fel.   D. Det som är kvar är uträknat i stället för delen.

b) Räkna rätt.

____ % = ____ · ____ ≈ ____ kr

**10** Hur mycket är 26 % av 351 kg? Svara med en decimal. [7:E 16, 7:H 5041]

Kim räknar så här: 351 / 0,26 = 1 350 kg

a) Vad är fel?

A. Svaret är avrundat nedåt i stället för uppåt.   B. Det är delat i stället för multiplicerat.   C. Decimalformen är fel.   D. Det som är kvar är uträknat i stället för delen.

b) Räkna rätt.

____ % = ____ · ____ ≈ ____ kg

**11** Ett par skor kostar 945 kr. Rabatten är 17 %. Hur många kronor är rabatten? Svara i hela kronor. [7:E 16, J 810]

Vera räknar så här: 0,83 · 945 = 784,35 ≈ 784 kr

a) Vad är fel?

A. Svaret är avrundat nedåt i stället för uppåt.   B. Det är delat i stället för multiplicerat.   C. Decimalformen är fel.   D. Det som är kvar är uträknat i stället för delen.

b) Räkna rätt.

____ % = ____ · ____ ≈ ____ kr

**12** Hur mycket är 5,5 % av 2 618 kr? Svara i hela kronor. [spiral blad 1, 7:G 4161]

____ % = ____ · ____ ≈ ____ kr

# Facit

Facit visar hela uträkningen. Talet före ≈ är miniräknarens exakta svar.

## Variant A

### Blad 1

**1**

a) 17 % = 0,17 · 386 = 65,62 ≈ 66 kr  
b) 23 % = 0,23 · 1 245 = 286,35 ≈ 286 kr  
c) 38 % = 0,38 · 74 = 28,12 ≈ 28,1 kg  
d) 62 % = 0,62 · 857 = 531,34 ≈ 531 kr  
e) 7 % = 0,07 · 349 = 24,43 ≈ 24 kr  
f) 46 % = 0,46 · 93 = 42,78 ≈ 42,8 m  

**2**

a) 12,5 % = 0,125 · 347 = 43,375 ≈ 43 kr  
b) 4,8 % = 0,048 · 2 655 = 127,44 ≈ 127 kr  
c) 0,6 % = 0,006 · 1 385 = 8,31 ≈ 8,3 kr  
d) 37,5 % = 0,375 · 89 = 33,375 ≈ 33,4 kg  
e) 2,5 % = 0,025 · 618 = 15,45 ≈ 15 kr  
f) 18,4 % = 0,184 · 257 = 47,288 ≈ 47,3 kr  

**3**

a) 31 % = 0,31 · 529 = 163,99 ≈ 164 kr  
b) 8,5 % = 0,085 · 746 = 63,41 ≈ 63,4 kr  
c) 67 % = 0,67 · 48 = 32,16 ≈ 32,2 kg  
d) 0,8 % = 0,008 · 3 240 = 25,92 ≈ 26 kr  
e) 43 % = 0,43 · 815 = 350,45 ≈ 350 kr  
f) 13,6 % = 0,136 · 79 = 10,744 ≈ 10,7 m  
g) 9 % = 0,09 · 1 137 = 102,33 ≈ 102 kr  
h) 22,5 % = 0,225 · 163 = 36,675 ≈ 36,7 kg  

### Blad 2

**1** 42 % = 0,42 · 563 = 236,46 ≈ 236 elever

**2** 18 % = 0,18 · 3 870 = 696,6 ≈ 697 kr

**3** 12 liter = 120 dl. 64 % = 0,64 · 120 = 76,8 ≈ 77 dl

**4** 21,5 % = 0,215 · 48 760 = 10 483,4 ≈ 10 483 invånare

**5** 37 % = 0,37 · 128 = 47,36 ≈ 47,4 GB

**6** 6 h 35 min = 395 min. 23 % = 0,23 · 395 = 90,85 ≈ 91 min

**7** 37 % = 0,37 · 7,4 = 2,738 ≈ 2,7 km

**8** 6,5 % = 0,065 · 18 640 = 1 211,6 ≈ 1 212 biljetter

**9** 3 450 kg = 3,45 ton. 27 % = 0,27 · 3,45 = 0,9315 ≈ 0,9 ton

**10** 37 % = 0,37 · 27 = 9,99 ≈ 10 elever

### Blad 3

**1** Kläder: 34 % = 0,34 · 2 460 = 836,4 kr  
Spel: 17 % = 0,17 · 2 460 = 418,2 kr  
836,4 + 418,2 = 1 254,6 ≈ 1 255 kr (avrundas delarna först blir det 1 254 kr)

**2** 38 % = 0,38 · 67 = 25,46 liter  
67 − 25,46 = 41,54 ≈ 41,5 liter

**3** 8A: 51 % = 0,51 · 27 = 13,77 elever  
8B: 63 % = 0,63 · 31 = 19,53 elever  
13,77 + 19,53 = 33,3 ≈ 33 elever (avrundas delarna först blir det 34 elever)

**4** Instrument: 46 % = 0,46 · 642 = 295,32 elever  
Piano: 36 % = 0,36 · 295,32 = 106,3152 ≈ 106 elever

**5** Vänster: 17 % = 0,17 · 643 = 109,31 kr  Höger: 23 % = 0,23 · 478 = 109,94 kr  
A (<)

**6** 18 % = 0,18 · 37 = 6,66  37 % = 0,37 · 18 = 6,66  
Sant

**7** Butik A: 16 % = 0,16 · 849 = 135,84 kr  
A (135,84 kr mot 120 kr)

**8** a) C  b) 27 % = 0,27 · 647 = 174,69 ≈ 175 kr

**9** a) A  b) 6 % = 0,06 · 835 = 50,1 ≈ 50 kr

**10** a) D  b) 34 % = 0,34 · 289 = 98,26 ≈ 98,3 kg

**11** a) B  b) 36 % = 0,36 · 1 185 = 426,6 ≈ 427 kr

**12** 7,5 % = 0,075 · 2 384 = 178,8 ≈ 179 kr

## Variant B

### Blad 1

**1**

a) 19 % = 0,19 · 427 = 81,13 ≈ 81 kr  
b) 27 % = 0,27 · 1 318 = 355,86 ≈ 356 kr  
c) 34 % = 0,34 · 83 = 28,22 ≈ 28,2 kg  
d) 58 % = 0,58 · 934 = 541,72 ≈ 542 kr  
e) 9 % = 0,09 · 263 = 23,67 ≈ 24 kr  
f) 41 % = 0,41 · 97 = 39,77 ≈ 39,8 m  

**2**

a) 17,5 % = 0,175 · 293 = 51,275 ≈ 51 kr  
b) 3,6 % = 0,036 · 2 815 = 101,34 ≈ 101 kr  
c) 0,7 % = 0,007 · 1 465 = 10,255 ≈ 10,3 kr  
d) 62,5 % = 0,625 · 77 = 48,125 ≈ 48,1 kg  
e) 1,5 % = 0,015 · 734 = 11,01 ≈ 11 kr  
f) 14,2 % = 0,142 · 239 = 33,938 ≈ 33,9 kr  

**3**

a) 29 % = 0,29 · 617 = 178,93 ≈ 179 kr  
b) 6,5 % = 0,065 · 854 = 55,51 ≈ 55,5 kr  
c) 73 % = 0,73 · 56 = 40,88 ≈ 40,9 kg  
d) 0,9 % = 0,009 · 2 870 = 25,83 ≈ 26 kr  
e) 37 % = 0,37 · 763 = 282,31 ≈ 282 kr  
f) 11,8 % = 0,118 · 67 = 7,906 ≈ 7,9 m  
g) 3 % = 0,03 · 1 459 = 43,77 ≈ 44 kr  
h) 27,5 % = 0,275 · 187 = 51,425 ≈ 51,4 kg  

### Blad 2

**1** 38 % = 0,38 · 647 = 245,86 ≈ 246 elever

**2** 16 % = 0,16 · 4 230 = 676,8 ≈ 677 kr

**3** 8 liter = 80 dl. 57 % = 0,57 · 80 = 45,6 ≈ 46 dl

**4** 18,5 % = 0,185 · 53 180 = 9 838,3 ≈ 9 838 invånare

**5** 29 % = 0,29 · 256 = 74,24 ≈ 74,2 GB

**6** 6 h 55 min = 415 min. 17 % = 0,17 · 415 = 70,55 ≈ 71 min

**7** 43 % = 0,43 · 8,6 = 3,698 ≈ 3,7 km

**8** 4,5 % = 0,045 · 21 380 = 962,1 ≈ 962 åskådare

**9** 2 870 kg = 2,87 ton. 33 % = 0,33 · 2,87 = 0,9471 ≈ 0,9 ton

**10** 31 % = 0,31 · 29 = 8,99 ≈ 9 elever

### Blad 3

**1** Skor: 27 % = 0,27 · 3 140 = 847,8 kr  
Böcker: 19 % = 0,19 · 3 140 = 596,6 kr  
847,8 + 596,6 = 1 444,4 ≈ 1 444 kr (avrundas delarna först blir det 1 445 kr)

**2** 43 % = 0,43 · 54 = 23,22 liter  
54 − 23,22 = 30,78 ≈ 30,8 liter

**3** 8A: 51 % = 0,51 · 29 = 14,79 elever  
8B: 52 % = 0,52 · 26 = 13,52 elever  
14,79 + 13,52 = 28,31 ≈ 28 elever (avrundas delarna först blir det 29 elever)

**4** Idrott: 54 % = 0,54 · 718 = 387,72 elever  
Fotboll: 37 % = 0,37 · 387,72 = 143,4564 ≈ 143 elever (avrundas idrott först blir det 144 elever)

**5** Vänster: 31 % = 0,31 · 367 = 113,77 kr  Höger: 26 % = 0,26 · 434 = 112,84 kr  
B (>)

**6** 23 % = 0,23 · 61 = 14,03  61 % = 0,61 · 23 = 14,03  
Sant

**7** Butik A: 13 % = 0,13 · 892 = 115,96 kr  
B (115,96 kr mot 120 kr)

**8** a) A  b) 38 % = 0,38 · 589 = 223,82 ≈ 224 kr

**9** a) C  b) 8 % = 0,08 · 715 = 57,2 ≈ 57 kr

**10** a) B  b) 26 % = 0,26 · 351 = 91,26 ≈ 91,3 kg

**11** a) D  b) 17 % = 0,17 · 945 = 160,65 ≈ 161 kr

**12** 5,5 % = 0,055 · 2 618 = 143,99 ≈ 144 kr
