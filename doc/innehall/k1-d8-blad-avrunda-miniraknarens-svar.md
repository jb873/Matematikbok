<!-- KÄLLA: åttans procentchatt, 2026-12-04, ak8-procent-blad1-2.md (A och B). Kontrollräknad av ramverkschatten 2026-12-04: alla avrundningar och flerval stämmer. ÄNDRINGAR: inga. RÄTTNING (avrundningsregeln, BESLUT 2026-11-27): bara det korrekt avrundade värdet godkänns, med det antal decimaler uppgiften anger, avslutande nolla inräknad (30,0 % och 1,00 när uppgiften säger en decimal respektive hundradelar). Ett svar som skiljer en enhet i sista siffran får beskedet "Nästan – avrunda först i sista steget". Fel antal decimaler får "Avrunda som uppgiften säger". PLACERING: doc/innehall/k1-d8-blad-avrunda-miniraknarens-svar.md. Hemvist k1 d8, länkas från procent åk 8 moment 1. -->

---

<!-- PLACERING: doc/innehall/k1-d8-blad-avrunda-miniraknarens-svar.md. Hemvist: kapitel 1 d8 (Avrundning). Länkas från procent åk 8 moment 1. -->

# Blad 1.2 – Avrunda miniräknarens svar

Bladet hör hemma i kapitel 1, delkapitel 8 (Avrundning) och länkas från procent åk 8, moment 1. Eleven räknar inte på miniräknare: visningen är given. Facit, avrundningarna och flervalsfrågorna är kontrollerade med skript 2026-12-04.

## Undantag (identiska tal)

- Inga. Visningarna är kontrollerade mot procentens blad i repot och mot varandra (48 olika visningar i A och B). Kapitel 1 d8 har bara genererade tal med få decimaler, inga miniräknarvisningar.
- Joachims exempel 0,346153846 (9/26) och 0,2996… används inte som de står. 0,2996 finns med i hitta felet (variant A, 5e), eftersom det är just fallet där avrundningen ändrar fler siffror.

## Analys

Analysen bygger på de inscannade procentböckerna (koderna i procent-laroboksanalys.md; sjuans böcker med prefixet 7:). Kapitel 1:s egna böcker är inte inscannade i den här chatten.

| Uppgiftstyp | Förlagor (bok och nummer) | Antal i böckerna (ungefär) | Format |
|---|---|---|---|
| T1 Andelen avrundas till hela procent (kvoten till två decimaler) | J 839, 848, 855, 859–862, J exempel s. 172 ("två decimaler eftersom svaret ska anges i hela procent"); L blå s. 122 (3 av 17 ≈ 0,18 = 18 %); 7:H 5049–5056; 7:G exempel 13 | 20 | fyll i |
| T2 Andelen avrundas till tiondels procent (kvoten till tre decimaler) | J exempel s. 171 (48/126 ≈ 0,381 = 38,1 %), J 852–853, 857, 886, 910 | 10 | fyll i |
| T3 Ett antal avrundas till hela enheter (kronor, öre, personer, dagar, kg) | J 804, 805, 807, 808, 809, 813, 817; K 4331b | 10 | fyll i |
| T4 Samma uppgift, olika avrundning (läsa instruktionen) | J 852–857 jämfört med J 859–863 (tiondels procent mot hela procent), J 811 (en decimal) | 4 | fyll i |
| T5 Avrundning som ändrar fler siffror (0,2996 ≈ 30,0 %) | Finns inte uttryckligen | 0 | – |
| T6 Avrundat för tidigt (1/3 ≈ 33 % ger fel svar längre fram) | G 80 (33 % av 300 g är 99 g, inte 100 g) | 1 | fyll i |
| T7 Hitta felet i avrundning (avhuggning, fel antal decimaler, för tidigt) | Finns inte i böckerna | 0 | – |
| T8 Ungefär-svar som flerval (räntesatsen är ungefär 6, 7, 8 eller 9 %) | I 2119, K 4331b | 2 | flerval |
| T9 Avrunda till tiotal, hundratal eller tiotusental | J 804, 805, 807, 818 | 4 | fyll i |

## Täckning

| Uppgiftstyp | Blad och uppgift | Eller: struken, och varför |
|---|---|---|
| T1 | Uppgift 1 (A och B), 4a, 4d–f | |
| T2 | Uppgift 2 (A och B), 4b–c, 4h | |
| T3 | Uppgift 3 (A och B), 4g | |
| T4 | Uppgift 4a–d (samma visning, olika instruktion) | |
| T5 | 2c, 4c, 4e (A och B), 5e | "[författad]": finns inte som egen typ i böckerna. Joachim har bett om fallet (0,2996 ≈ 30,0 %). |
| T6 | 5c–d (A och B) | |
| T7 | Uppgift 5 (A och B) | "[författad]": finns inte i böckerna. Felen är Joachims (avrundat för tidigt, fel antal decimaler, avhuggning). |
| T8 | | Struken: ett ungefärligt flerval tränar inte regeln att bara det korrekt avrundade värdet godkänns. |
| T9 | | Struken: avrundning till tiotal och hundratal finns redan i kapitel 1 d8 (hela tal till tiotal, hundratal, tusental). |

Fall där 5 står i siffran efter: 1c, 2d, 3b, 3f (A och B).

## Upplägg och svarsformat

- **Stegringen:** uppgift 1–3 har en sorterad start med metodrubriker. Uppgift 4 är blandad, och samma visning får olika instruktioner. Uppgift 5 är hitta felet.
- **Procentrad:** `visning ≈ ____ = ____ %`. Den första rutan tar det avrundade decimaltalet (hundradelar eller tusendelar), och den andra tar procenten.
- **Hela enheter:** `≈ ____ enhet`.
- **Uppgift 5:** flerval (A–D) plus en procentrad för det rätta svaret.
- **Rättning:** bara det korrekt avrundade värdet godkänns (BESLUT 2026-11-27). Ett svar som skiljer en enhet i sista siffran, för att eleven avrundat ett mellanled, får beskedet "Nästan – avrunda först i sista steget". Ett svar med fel antal decimaler får "Avrunda som uppgiften säger".
- **Ingen standardregel:** varje uppgift säger hur svaret ska avrundas.

---

# Variant A

Miniräknaren visar svaret. Du ska inte räkna, bara avrunda som uppgiften säger.

**1** Avrunda till hundradelar och skriv i procent (hela procent)

Titta på tusendelssiffran. Är den 5 eller mer avrundar du uppåt.

a) Miniräknaren visar 0,368421053.   0,368421053 ≈ ____ = ____ %

b) Miniräknaren visar 0,294117647.   0,294117647 ≈ ____ = ____ %

c) Miniräknaren visar 0,425.   0,425 ≈ ____ = ____ %

d) Miniräknaren visar 0,307692308.   0,307692308 ≈ ____ = ____ %

e) Miniräknaren visar 0,578947368.   0,578947368 ≈ ____ = ____ %

f) Miniräknaren visar 0,260869565.   0,260869565 ≈ ____ = ____ %

**2** Avrunda till tusendelar och skriv i procent med en decimal

Titta på tiotusendelssiffran. Är den 5 eller mer avrundar du uppåt.

a) Miniräknaren visar 0,583333333.   0,583333333 ≈ ____ = ____ %

b) Miniräknaren visar 0,272727273.   0,272727273 ≈ ____ = ____ %

c) Miniräknaren visar 0,299625468.   0,299625468 ≈ ____ = ____ %

d) Miniräknaren visar 0,0875.   0,0875 ≈ ____ = ____ %

e) Miniräknaren visar 0,142857143.   0,142857143 ≈ ____ = ____ %

f) Miniräknaren visar 0,472222222.   0,472222222 ≈ ____ = ____ %

**3** Avrunda till hela tal

a) Miniräknaren visar 347,826087. Avrunda till hela kronor.   ≈ ____ kr

b) Miniräknaren visar 59,5. Avrunda till hela gram.   ≈ ____ g

c) Miniräknaren visar 1249,8. Avrunda till hela kronor.   ≈ ____ kr

d) Miniräknaren visar 26,66666667. Avrunda till hela elever.   ≈ ____ elever

e) Miniräknaren visar 412,48. Avrunda till hela gram.   ≈ ____ g

f) Miniräknaren visar 186,5. Avrunda till hela elever.   ≈ ____ elever

**4**

a) Miniräknaren visar 0,47826087. Svara i hela procent.   0,47826087 ≈ ____ = ____ %

b) Miniräknaren visar 0,47826087. Svara i procent med en decimal.   0,47826087 ≈ ____ = ____ %

c) Miniräknaren visar 0,869565217. Svara i procent med en decimal.   0,869565217 ≈ ____ = ____ %

d) Miniräknaren visar 0,869565217. Svara i hela procent.   0,869565217 ≈ ____ = ____ %

e) Miniräknaren visar 0,9995. Svara i hela procent.   0,9995 ≈ ____ = ____ %

f) Miniräknaren visar 0,0449. Svara i hela procent.   0,0449 ≈ ____ = ____ %

g) Miniräknaren visar 33,33333333. Avrunda till hela kronor.   ≈ ____ kr

h) Miniräknaren visar 0,269230769. Svara i procent med en decimal.   0,269230769 ≈ ____ = ____ %

**5** Hitta felet. Vad har eleven gjort? Skriv sedan det rätta svaret.

Svarsalternativ i varje uppgift: A Strukit decimalerna i stället för att avrunda.   B Fel antal decimaler.   C Avrundat för tidigt.   D Inget fel.

a) Miniräknaren visar 0,678. Svara i hela procent. Lisa svarar 67 %.

A   B   C   D

Rätt svar: 0,678 ≈ ____ = ____ %

b) Miniräknaren visar 0,416666667. Svara i procent med en decimal. Omar svarar 42 %.

A   B   C   D

Rätt svar: 0,416666667 ≈ ____ = ____ %

c) Svara i hela procent. Miniräknaren visar 0,666666667 för andelen 2/3. Kim avrundar först 1/3 ≈ 0,33 och räknar sedan 2 · 0,33 = 0,66 = 66 %.

A   B   C   D

Rätt svar: 0,666666667 ≈ ____ = ____ %

d) Svara i hela procent. Miniräknaren visar 0,2349. Sam avrundar först 0,2349 ≈ 0,235 och sedan 0,235 ≈ 0,24 = 24 %.

A   B   C   D

Rätt svar: 0,2349 ≈ ____ = ____ %

e) Miniräknaren visar 0,2996. Svara i procent med en decimal. Ida svarar 30,0 %.

A   B   C   D

Rätt svar: 0,2996 ≈ ____ = ____ %


---

# Variant B

Miniräknaren visar svaret. Du ska inte räkna, bara avrunda som uppgiften säger.

**1** Avrunda till hundradelar och skriv i procent (hela procent)

Titta på tusendelssiffran. Är den 5 eller mer avrundar du uppåt.

a) Miniräknaren visar 0,421052632.   0,421052632 ≈ ____ = ____ %

b) Miniräknaren visar 0,352941176.   0,352941176 ≈ ____ = ____ %

c) Miniräknaren visar 0,575.   0,575 ≈ ____ = ____ %

d) Miniräknaren visar 0,384615385.   0,384615385 ≈ ____ = ____ %

e) Miniräknaren visar 0,684210526.   0,684210526 ≈ ____ = ____ %

f) Miniräknaren visar 0,391304348.   0,391304348 ≈ ____ = ____ %

**2** Avrunda till tusendelar och skriv i procent med en decimal

Titta på tiotusendelssiffran. Är den 5 eller mer avrundar du uppåt.

a) Miniräknaren visar 0,916666667.   0,916666667 ≈ ____ = ____ %

b) Miniräknaren visar 0,454545455.   0,454545455 ≈ ____ = ____ %

c) Miniräknaren visar 0,799812734.   0,799812734 ≈ ____ = ____ %

d) Miniräknaren visar 0,0375.   0,0375 ≈ ____ = ____ %

e) Miniräknaren visar 0,285714286.   0,285714286 ≈ ____ = ____ %

f) Miniräknaren visar 0,361111111.   0,361111111 ≈ ____ = ____ %

**3** Avrunda till hela tal

a) Miniräknaren visar 391,3043478. Avrunda till hela kronor.   ≈ ____ kr

b) Miniräknaren visar 74,5. Avrunda till hela gram.   ≈ ____ g

c) Miniräknaren visar 2499,7. Avrunda till hela kronor.   ≈ ____ kr

d) Miniräknaren visar 53,33333333. Avrunda till hela elever.   ≈ ____ elever

e) Miniräknaren visar 287,52. Avrunda till hela gram.   ≈ ____ g

f) Miniräknaren visar 142,5. Avrunda till hela elever.   ≈ ____ elever

**4**

a) Miniräknaren visar 0,565217391. Svara i hela procent.   0,565217391 ≈ ____ = ____ %

b) Miniräknaren visar 0,565217391. Svara i procent med en decimal.   0,565217391 ≈ ____ = ____ %

c) Miniräknaren visar 0,199554566. Svara i procent med en decimal.   0,199554566 ≈ ____ = ____ %

d) Miniräknaren visar 0,199554566. Svara i hela procent.   0,199554566 ≈ ____ = ____ %

e) Miniräknaren visar 0,9996. Svara i hela procent.   0,9996 ≈ ____ = ____ %

f) Miniräknaren visar 0,0551. Svara i hela procent.   0,0551 ≈ ____ = ____ %

g) Miniräknaren visar 66,66666667. Avrunda till hela kronor.   ≈ ____ kr

h) Miniräknaren visar 0,192307692. Svara i procent med en decimal.   0,192307692 ≈ ____ = ____ %

**5** Hitta felet. Vad har eleven gjort? Skriv sedan det rätta svaret.

Svarsalternativ i varje uppgift: A Strukit decimalerna i stället för att avrunda.   B Fel antal decimaler.   C Avrundat för tidigt.   D Inget fel.

a) Miniräknaren visar 0,589. Svara i hela procent. Lisa svarar 58 %.

A   B   C   D

Rätt svar: 0,589 ≈ ____ = ____ %

b) Miniräknaren visar 0,316666667. Svara i procent med en decimal. Omar svarar 32 %.

A   B   C   D

Rätt svar: 0,316666667 ≈ ____ = ____ %

c) Svara i hela procent. Miniräknaren visar 0,833333333 för andelen 5/6. Kim avrundar först 1/6 ≈ 0,17 och räknar sedan 5 · 0,17 = 0,85 = 85 %.

A   B   C   D

Rätt svar: 0,833333333 ≈ ____ = ____ %

d) Svara i hela procent. Miniräknaren visar 0,4449. Sam avrundar först 0,4449 ≈ 0,445 och sedan 0,445 ≈ 0,45 = 45 %.

A   B   C   D

Rätt svar: 0,4449 ≈ ____ = ____ %

e) Miniräknaren visar 0,0996. Svara i procent med en decimal. Ida svarar 10,0 %.

A   B   C   D

Rätt svar: 0,0996 ≈ ____ = ____ %


---

# Facit

Bara det korrekt avrundade värdet godkänns (BESLUT 2026-11-27). Svarsrutan före procenten (hundradelar eller tusendelar) rättas också på exakt värde.

## Variant A

**1**
- a) 0,368421053 ≈ 0,37 = 37 %
- b) 0,294117647 ≈ 0,29 = 29 %
- c) 0,425 ≈ 0,43 = 43 %
- d) 0,307692308 ≈ 0,31 = 31 %
- e) 0,578947368 ≈ 0,58 = 58 %
- f) 0,260869565 ≈ 0,26 = 26 %

**2**
- a) 0,583333333 ≈ 0,583 = 58,3 %
- b) 0,272727273 ≈ 0,273 = 27,3 %
- c) 0,299625468 ≈ 0,300 = 30,0 %
- d) 0,0875 ≈ 0,088 = 8,8 %
- e) 0,142857143 ≈ 0,143 = 14,3 %
- f) 0,472222222 ≈ 0,472 = 47,2 %

**3**
- a) 347,826087 ≈ 348 kr
- b) 59,5 ≈ 60 g
- c) 1249,8 ≈ 1250 kr
- d) 26,66666667 ≈ 27 elever
- e) 412,48 ≈ 412 g
- f) 186,5 ≈ 187 elever

**4**
- a) 0,47826087 ≈ 0,48 = 48 %
- b) 0,47826087 ≈ 0,478 = 47,8 %
- c) 0,869565217 ≈ 0,870 = 87,0 %
- d) 0,869565217 ≈ 0,87 = 87 %
- e) 0,9995 ≈ 1,00 = 100 %
- f) 0,0449 ≈ 0,04 = 4 %
- g) 33,33333333 ≈ 33 kr
- h) 0,269230769 ≈ 0,269 = 26,9 %

**5**
- a) A. 0,678 ≈ 0,68 = 68 %
- b) B. 0,416666667 ≈ 0,417 = 41,7 %
- c) C. 0,666666667 ≈ 0,67 = 67 %
- d) C. 0,2349 ≈ 0,23 = 23 %
- e) D. 0,2996 ≈ 0,300 = 30,0 %


## Variant B

**1**
- a) 0,421052632 ≈ 0,42 = 42 %
- b) 0,352941176 ≈ 0,35 = 35 %
- c) 0,575 ≈ 0,58 = 58 %
- d) 0,384615385 ≈ 0,38 = 38 %
- e) 0,684210526 ≈ 0,68 = 68 %
- f) 0,391304348 ≈ 0,39 = 39 %

**2**
- a) 0,916666667 ≈ 0,917 = 91,7 %
- b) 0,454545455 ≈ 0,455 = 45,5 %
- c) 0,799812734 ≈ 0,800 = 80,0 %
- d) 0,0375 ≈ 0,038 = 3,8 %
- e) 0,285714286 ≈ 0,286 = 28,6 %
- f) 0,361111111 ≈ 0,361 = 36,1 %

**3**
- a) 391,3043478 ≈ 391 kr
- b) 74,5 ≈ 75 g
- c) 2499,7 ≈ 2500 kr
- d) 53,33333333 ≈ 53 elever
- e) 287,52 ≈ 288 g
- f) 142,5 ≈ 143 elever

**4**
- a) 0,565217391 ≈ 0,57 = 57 %
- b) 0,565217391 ≈ 0,565 = 56,5 %
- c) 0,199554566 ≈ 0,200 = 20,0 %
- d) 0,199554566 ≈ 0,20 = 20 %
- e) 0,9996 ≈ 1,00 = 100 %
- f) 0,0551 ≈ 0,06 = 6 %
- g) 66,66666667 ≈ 67 kr
- h) 0,192307692 ≈ 0,192 = 19,2 %

**5**
- a) A. 0,589 ≈ 0,59 = 59 %
- b) B. 0,316666667 ≈ 0,317 = 31,7 %
- c) C. 0,833333333 ≈ 0,83 = 83 %
- d) C. 0,4449 ≈ 0,44 = 44 %
- e) D. 0,0996 ≈ 0,100 = 10,0 %

