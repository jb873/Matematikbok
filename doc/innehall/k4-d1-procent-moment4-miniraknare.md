<!-- KÄLLA: åttans procentchatt, 2026-12-05, ak8-procent-moment3-hela.md (A och B). Kontrollräknad av ramverkschatten 2026-12-05: alla 86 rader (decimalform = procenttal/100, kvoten, avrundningen) och båda Resten-raderna stämmer. Hitta felet har varierad svarsordning (A: B D A C, B: C B D A). ÄNDRINGAR: inga. SVARSRADEN "▢ % = ▢" och "100 % = ▢/▢ ≈ ▢" (spegelvända stegradens första rad och raden med ▢/▢ med ≈, utan mittrad) och Resten-raden godkända av Joachim 2026-12-05. PLACERING: sjuans avsnitt Det hela, F-momentet "Andel, del och hela med miniräknare"; filen i doc/innehall/ med namn efter Codes mönster för avsnittet. -->

---

<!-- PLACERING: sjuans kapitel 4 Procent, avsnitt 4 Det hela, F-momentet "Andel, del och hela med miniräknare" (F i åk 7, kärna i åk 8). Åttans moment 3 länkar hit. Föreslaget filnamn: doc/innehall/k4-d1-procent-hela-miniraknare.md. -->

# Andel, del och hela med miniräknare – Det hela

Det här är F-momentet i sjuans avsnitt Det hela och tredje delen av åttans moment 3 (BESLUT Joachim 2026-12-05). Det har tre blad i variant A och B, med samma regler och samma struktur som Andelen och Delen.

Facit, avrundningarna och flervalsfrågorna är kontrollerade med skript 2026-12-05.

## FÖRSLAG: svarsraden (Joachim godkänner innan den byggs)

**Ett steg:** två rader ur Det helas spegelvända stegrad, utan mittraden.

```
____ % = ____ kr
100 % = ____ / ____ ≈ ____ kr
```

Exempel: 23 % = 186 kr, 100 % = 186/0,23 ≈ 809 kr

**Första raden** är den spegelvända stegradens första rad: det givna procenttalet och delen.
- I uppgifter där det som är kvar ges räknar eleven själv ut procenttalet för det som är kvar (100 − 38 = 62), som i sjuans uppgifter av samma slag.

**Andra raden** är stegradens rad med ▢/▢ (staplat), med 100 % som procenttal och ≈ före svaret.
- Täljaren är delen.
- Nämnaren är decimalformen. Den är en formruta, så 0,23 godkänns men 23 och 23/100 underkänns.
- Svaret har `decimaler` och `enhet` och rättas enligt avrundningsregeln.
- Med miniräknaren delar eleven direkt med decimalformen, i stället för att först räkna ut ett steg. Därför faller både steget och raden "100 % = ▢ · ▢" bort. Stegens lista gäller inte här.

**Resten-raden** står under lästalen, som i sjuans Det hela blad 3–6:

```
Resten = ____ − ____ = ____ kr
```

- Den gäller med samma regel som i dag: tom när uppgiften frågar efter det hela, och krävs när den frågar efter det som är kvar (`restTom`, `rest`).
- Den står under alla lästal på Blad 2 och under Blad 3 uppg. 1–3.
- Den står inte under jämföra, rimligt svar, vem har räknat rätt och hitta felet, som i sjuans blad 7.

**När Resten-raden används är talen exakta.** Det hela går jämnt ut (2 211/0,67 = 3 300), raden har "=" i stället för ≈, och uppgiften säger "Räkna exakt".
- Då behöver eleven aldrig dra av från ett avrundat tal.
- Samma sak gäller jämförelsen "samma ordinarie pris?" (Blad 3 uppg. 5).

**Det nya:** bara ≈ i raden med ▢/▢, på samma sätt som det godkändes för Delens tredje rad.

## Undantag (identiska tal)

- Inga. Alla par (procent, delen) är kontrollerade mot sjuans blad, test, metodträning och plugg (k4-*.md), mot åttans moment 1 och 2 och mot Andelen och Delen med miniräknare (940 par). Ingen kvot är samma som ett decimaltal i de filerna.
- Inom filen förekommer inget par två gånger (88 par i A och B).

## Talen

- Inget procenttal är ett steg som går att räkna i huvudet. Det enda undantaget är talen i Resten-uppgiften och i jämförelsen "samma ordinarie pris?", där det hela ska gå jämnt ut.
- Alla andra svar ändras av avrundningen, och inget svar ligger nära mitten mellan två avrundade värden.
- Blad 1 grupp 2 har procent med decimaler (4,8 %, 0,7 %). Procenttal som alltid ger exakta svar (12,5 %, 0,8 %) är inte med.
- Varje uppgift säger hur svaret ska avrundas.
- Antal (elever, mål) avrundas till hela. Procenttalet i uppgiften är då själv avrundat, och det är så det ser ut i verkligheten (13 elever är 46 % ger 28 elever).

## Analys

Koderna finns i procent-laroboksanalys.md. Sjuans böcker har prefixet 7:. Y är Utmaning Y (2.3), och 4.3 är 4.3 Beräkna det hela, som i sjuans analys av det hela.

| Uppgiftstyp | Förlagor (bok och nummer) | Antal i böckerna (ungefär) | Format |
|---|---|---|---|
| T1 "p % är x, hur mycket är 100 %", decimalform, hela procent | 7:G exempel 22–24; 7:G 4191c, 4192; J 887–889; K 4507–4514 (utan ekvation); A 65–79 | 20 | fyll i |
| T2 Samma med procent i decimaler | 7:G 4201–4203; 7:H 5186c | 5 | fyll i |
| T3 Lästal i ett steg | Y 49, 55, 57; 4.3 nr 43–44; 7:G 4188–4190 | 12 | fyll i |
| T4 Rabatten i kronor ges, ordinarie pris söks | K 4521, 4526; I 2108; Y 58; 4.3 nr 42 | 8 | fyll i |
| T5 Byta enhet och tid | Inga för det hela; I 2054, J 880 och H avs. 4 uppg. 11–12 har samma byte i andelen | 0 | fyll i |
| T6 Större tal | A 65–79; J 887–889 | 5 | fyll i |
| T7 Det hela via det som är kvar (procent kvar ges) | J Problem 7; K 4518–4519; H avs. 6 uppg. 10; I 2166 | 5 | fyll i |
| T8 Nytt pris efter rabatt ges, ordinarie pris söks | 7:G 247, 251 | 2 | fyll i |
| T9 Det hela, sedan resten (rabatten i kronor) | 4.3 Starter, nr 49, 51; 7:G 4204, 4209 | 6 | fyll i |
| T10 Jämföra ordinarie pris | K 4521 ("25 %, spara 250" mot "30 %, spara 270"), K 4523 | 2 | välj, sant/falskt |
| T11 Välj rimligt svar, vem har räknat rätt | A 27; Y 56; 4.3 nr 50 | 3 | välj |
| T12 Hitta felet (fel decimalform, multiplicerat, fel procent) | 7:E 16; 7:H 5041 (andelen, samma form) | 2 | välj |
| T13 Hitta felet i avrundningen | Finns inte i böckerna | 0 | – |
| T14 Kedja med flera procenttal (6 % = 42: 1 %, 25 %, 100 %) | K 4503, 4509 | 2 | – |
| T15 Mer än 100 % baklänges | 7:G 4225 | 2 | – |
| T16 Ekvation (0,24x = 6) | 4.3 metod 2 | 1 | – |
| T17 Promille | 4.3 nr 47–48 | 2 | – |
| T18 Procent av procent, nytt pris tillbaka | Y 61–64; 7:G 4206–4208; 4.3 nr 53 | 6 | – |
| T19 Fällor (0 %, svaret ska vara bara en del) | H avs. 6 uppg. 8c; J 799 | 2 | – |

## Täckning

| Uppgiftstyp | Blad och uppgift (A och B) | Eller: struken, och varför |
|---|---|---|
| T1 | Blad 1 uppg. 1, 3a, 3c, 3e, 3g | |
| T2 | Blad 1 uppg. 2, 3b, 3d, 3f, 3h; Blad 3 uppg. 12 (spiral) | |
| T3 | Blad 2 uppg. 1, 5, 9 | |
| T4 | Blad 2 uppg. 2, 7 | |
| T5 | Blad 2 uppg. 3, 6, 10 | "[författad]" i sak: typen saknas för det hela i böckerna. Förlagan är samma byte i andelen, och den står i hakparentesen. Planen har typen i moment 3. |
| T6 | Blad 2 uppg. 4, 8 | |
| T7 | Blad 3 uppg. 1 | |
| T8 | Blad 3 uppg. 2 | |
| T9 | Blad 3 uppg. 3 | Resten-raden krävs. Talen går jämnt ut ("Räkna exakt"). |
| T10 | Blad 3 uppg. 4, 5 | Uppg. 5 är sann i A (1 400 kr båda) och falsk i B (1 150 kr mot 1 200 kr). |
| T11 | Blad 3 uppg. 6, 7 | |
| T12 | Blad 3 uppg. 8, 10, 11 | |
| T13 | Blad 3 uppg. 9 | "[författad]": finns inte i böckerna. Felet följer avrundningsregeln (avrundat nedåt i stället för uppåt). |
| T14 | | Struken: det är huvudräkning med steg, och det finns i sjuans Det hela. |
| T15 | | Struken: hör till moment 4 (mer än 100 %). |
| T16 | | Struken: hör till moment 8 (procent och ekvationer). |
| T17 | | Struken: hör till moment 9 (promille, F). |
| T18 | | Struken: förändring och förändringsfaktor, moment 4 och 6. |
| T19 | | Struken: 0 % går inte med miniräknare. "Bara en del" ingår i T9. |

Hitta felet (Blad 3 uppg. 8–11) har rätt svar i ordningen B, D, A, C i variant A och C, B, D, A i variant B. Alternativen står i olika ordning i A och B.

## Upplägg

| Blad | Innehåll | Antal |
|---|---|---|
| 1 | Metoden: sorterad start ("Procent i hela tal", "Procent med decimaler"), sedan blandat | 20 |
| 2 | Lästal blandade: ett steg, rabatt, byta enhet och tid, större tal | 10 |
| 3 | Ökad svårighet: via det som är kvar, nytt pris, resten, jämföra, rimligt svar, vem har räknat rätt, hitta felet, spiral | 12 |

- Bladen har ingen titel. På momentsidan heter de "Blad 1", "Blad 2" och "Blad 3".
- Bara blad 1 har rubriker som namnger metoden. Lästalen har ingen rubrik som avslöjar typen.
- Variant B har samma typer, ordning och antal som A, men nya tal.

---

# Variant A

## Blad 1

Hur mycket är 100 %? Använd miniräknaren.

**1** Procent i hela tal [7:G exempel 22–24, 7:G 4191c, 4192, J 887–889, K 4507–4514]

a) 23 % är 186 kr. Svara i hela kronor.

____ % = ____ kr
100 % = ____ / ____ ≈ ____ kr

b) 37 % är 94 kg. Svara med en decimal.

____ % = ____ kg
100 % = ____ / ____ ≈ ____ kg

c) 17 % är 58 kr. Svara i hela kronor.

____ % = ____ kr
100 % = ____ / ____ ≈ ____ kr

d) 64 % är 215 kr. Svara i hela kronor.

____ % = ____ kr
100 % = ____ / ____ ≈ ____ kr

e) 9 % är 47 m. Svara med en decimal.

____ % = ____ m
100 % = ____ / ____ ≈ ____ m

f) 41 % är 307 kr. Svara i hela kronor.

____ % = ____ kr
100 % = ____ / ____ ≈ ____ kr

**2** Procent med decimaler [7:G 4201–4203, 7:H 5186c]

a) 4,8 % är 127 kr. Svara i hela kronor.

____ % = ____ kr
100 % = ____ / ____ ≈ ____ kr

b) 18,5 % är 63 kr. Svara i hela kronor.

____ % = ____ kr
100 % = ____ / ____ ≈ ____ kr

c) 0,7 % är 9 kr. Svara i hela kronor.

____ % = ____ kr
100 % = ____ / ____ ≈ ____ kr

d) 2,4 % är 38 kg. Svara med en decimal.

____ % = ____ kg
100 % = ____ / ____ ≈ ____ kg

e) 13,6 % är 52 m. Svara med en decimal.

____ % = ____ m
100 % = ____ / ____ ≈ ____ m

f) 6,5 % är 71 kr. Svara i hela kronor.

____ % = ____ kr
100 % = ____ / ____ ≈ ____ kr

**3** Blandat [A 65–79, J 888]

a) 29 % är 163 kr. Svara i hela kronor.

____ % = ____ kr
100 % = ____ / ____ ≈ ____ kr

b) 8,5 % är 46 kg. Svara med en decimal.

____ % = ____ kg
100 % = ____ / ____ ≈ ____ kg

c) 57 % är 212 kr. Svara i hela kronor.

____ % = ____ kr
100 % = ____ / ____ ≈ ____ kr

d) 0,9 % är 23 kr. Svara i hela kronor.

____ % = ____ kr
100 % = ____ / ____ ≈ ____ kr

e) 43 % är 96 kg. Svara med en decimal.

____ % = ____ kg
100 % = ____ / ____ ≈ ____ kg

f) 3,5 % är 58 kr. Svara i hela kronor.

____ % = ____ kr
100 % = ____ / ____ ≈ ____ kr

g) 71 % är 349 kr. Svara i hela kronor.

____ % = ____ kr
100 % = ____ / ____ ≈ ____ kr

h) 11,5 % är 37 m. Svara med en decimal.

____ % = ____ m
100 % = ____ / ____ ≈ ____ m

---

## Blad 2

**1** 13 elever i en klass spelar ett instrument. Det är 46 % av eleverna i klassen. Hur många elever går i klassen? Svara i hela elever. [Y 49, 4.3 nr 43]

____ % = ____ elever
100 % = ____ / ____ ≈ ____ elever
Resten = ____ − ____ = ____ elever

**2** Ali får 186 kr i rabatt på en jacka. Rabatten är 22 % av ordinarie pris. Vad är ordinarie pris? Svara i hela kronor. [K 4521, I 2108, Y 58]

____ % = ____ kr
100 % = ____ / ____ ≈ ____ kr
Resten = ____ − ____ = ____ kr

**3** I en deg är 380 g socker. Det är 23 % av degens vikt. Hur många kilogram väger degen? Svara i kilogram med en decimal. [I 2054, J 880 (andelen, samma enhetsbyte)]

____ % = ____ kg
100 % = ____ / ____ ≈ ____ kg
Resten = ____ − ____ = ____ kg

**4** I en kommun är 8 476 invånare under 18 år. Det är 17,5 % av invånarna. Hur många invånare har kommunen? Svara i hela invånare. [7:G 4201–4203, J 889]

____ % = ____ invånare
100 % = ____ / ____ ≈ ____ invånare
Resten = ____ − ____ = ____ invånare

**5** En spelare gjorde 14 mål under säsongen. Det var 31 % av lagets mål. Hur många mål gjorde laget? Svara i hela mål. [Y 55, 4.3 nr 44]

____ % = ____ mål
100 % = ____ / ____ ≈ ____ mål
Resten = ____ − ____ = ____ mål

**6** Rasterna under en skoldag är sammanlagt 1 timme och 25 minuter. Det är 21 % av skoldagen. Hur många minuter är skoldagen? Svara i hela minuter. [H avs. 4 uppg. 11–12 (andelen, samma tidsbyte)]

____ % = ____ min
100 % = ____ / ____ ≈ ____ min
Resten = ____ − ____ = ____ min

**7** Rabatten på en cykel är 1 240 kr. Det är 17 % av ordinarie pris. Vad är ordinarie pris? Svara i hela kronor. [K 4526, 4.3 nr 42]

____ % = ____ kr
100 % = ____ / ____ ≈ ____ kr
Resten = ____ − ____ = ____ kr

**8** På en konsert var 3 872 av besökarna elever. Det var 14,5 % av besökarna. Hur många besökare var det? Svara i hela besökare. [A 65–79, J 887–888]

____ % = ____ besökare
100 % = ____ / ____ ≈ ____ besökare
Resten = ____ − ____ = ____ besökare

**9** En hund har ätit 340 g foder. Det är 36 % av fodret i skålen. Hur många gram foder fanns i skålen? Svara i hela gram. [Y 57, 7:G 4192]

____ % = ____ g
100 % = ____ / ____ ≈ ____ g
Resten = ____ − ____ = ____ g

**10** En löpare har sprungit 2 750 m. Det är 37 % av loppet. Hur långt är loppet? Svara i kilometer med en decimal. [J 880, K 4214 (andelen, samma enhetsbyte)]

____ % = ____ km
100 % = ____ / ____ ≈ ____ km
Resten = ____ − ____ = ____ km

---

## Blad 3

**1** 38 % av bensinen i en tank har gått åt. Det finns 41 liter kvar. Hur många liter rymmer tanken? Svara med en decimal. [J Problem 7, K 4518–4519]

____ % = ____ liter
100 % = ____ / ____ ≈ ____ liter
Resten = ____ − ____ = ____ liter

**2** Efter 23 % rabatt kostar en jacka 545 kr. Vad var ordinarie pris? Svara i hela kronor. [7:G 247, 251, I 2166]

____ % = ____ kr
100 % = ____ / ____ ≈ ____ kr
Resten = ____ − ____ = ____ kr

**3** En cykel kostar 2 211 kr efter rabatt. Rabatten var 33 %. Hur många kronor var rabatten? Räkna exakt. [4.3 nr 49, 51, 7:G 4204]

____ % = ____ kr
100 % = ____ / ____ = ____ kr
Resten = ____ − ____ = ____ kr

**4** I butik A sparar man 247 kr med 27 % rabatt på en cykel. I butik B sparar man 281 kr med 31 % rabatt på en annan cykel. Svara i hela kronor. [K 4521]

Butik A:

____ % = ____ kr
100 % = ____ / ____ ≈ ____ kr

Butik B:

____ % = ____ kr
100 % = ____ / ____ ≈ ____ kr

Vilken cykel har högst ordinarie pris?

A. Cykeln i butik A   B. Cykeln i butik B   C. De har samma ordinarie pris

**5** En jacka har 16 % rabatt, och man sparar 224 kr. En annan jacka har 14 % rabatt, och man sparar 196 kr. Räkna exakt. [K 4523]

Jacka 1:

____ % = ____ kr
100 % = ____ / ____ = ____ kr

Jacka 2:

____ % = ____ kr
100 % = ____ / ____ = ____ kr

Sant eller falskt? Jackorna har samma ordinarie pris.

Sant   Falskt

**6** 38 % av en summa är 527 kr. [A 27, Y 56]

a) Vilket svar är rimligt för hela summan? Gör ett överslag.

A. 200 kr   B. 1 400 kr   C. 5 300 kr   D. 20 000 kr

b) Räkna med miniräknaren. Svara i hela kronor.

____ % = ____ kr
100 % = ____ / ____ ≈ ____ kr

**7** 17 % är 93 kg. Hur mycket är 100 %? Svara med en decimal. [4.3 nr 50]

Ella räknar så här: 0,17 · 93 = 15,81 kg
Omar räknar så här: 93 / 0,17 ≈ 547,1 kg
Leo räknar så här: 93 / 17 ≈ 5,5 kg

Vem har räknat rätt?

A. Ella   B. Omar   C. Leo

**8** 28 % är 157 kr. Hur mycket är 100 %? Svara i hela kronor. [7:E 16, 7:H 5041]

Maja räknar så här: 0,28 · 157 = 43,96 ≈ 44 kr

a) Vad är fel?

A. Decimalformen är fel.   B. Det är multiplicerat i stället för delat.   C. Procenttalet hör till fel del (rabatten i stället för det som är kvar).   D. Svaret är avrundat nedåt i stället för uppåt.

b) Räkna rätt.

____ % = ____ kr
100 % = ____ / ____ ≈ ____ kr

**9** 34 % är 89 kg. Hur mycket är 100 %? Svara med en decimal. [författad]

Noah räknar så här: 89 / 0,34 = 261,764… ≈ 261,7 kg

a) Vad är fel?

A. Decimalformen är fel.   B. Det är multiplicerat i stället för delat.   C. Procenttalet hör till fel del (rabatten i stället för det som är kvar).   D. Svaret är avrundat nedåt i stället för uppåt.

b) Räkna rätt.

____ % = ____ kg
100 % = ____ / ____ ≈ ____ kg

**10** 6 % är 47 kr. Hur mycket är 100 %? Svara i hela kronor. [7:E 16, 7:H 5041]

Sara räknar så här: 47 / 0,6 = 78,333… ≈ 78 kr

a) Vad är fel?

A. Decimalformen är fel.   B. Det är multiplicerat i stället för delat.   C. Procenttalet hör till fel del (rabatten i stället för det som är kvar).   D. Svaret är avrundat nedåt i stället för uppåt.

b) Räkna rätt.

____ % = ____ kr
100 % = ____ / ____ ≈ ____ kr

**11** Efter 26 % rabatt kostar ett par skor 631 kr. Vad var ordinarie pris? Svara i hela kronor. [7:E 16, K 4518]

Leo räknar så här: 631 / 0,26 = 2 426,923… ≈ 2 427 kr

a) Vad är fel?

A. Decimalformen är fel.   B. Det är multiplicerat i stället för delat.   C. Procenttalet hör till fel del (rabatten i stället för det som är kvar).   D. Svaret är avrundat nedåt i stället för uppåt.

b) Räkna rätt.

____ % = ____ kr
100 % = ____ / ____ ≈ ____ kr

**12** 7,5 % är 61 kr. Hur mycket är 100 %? Svara i hela kronor. [spiral blad 1, 7:G 4201]

____ % = ____ kr
100 % = ____ / ____ ≈ ____ kr

# Variant B

## Blad 1

Hur mycket är 100 %? Använd miniräknaren.

**1** Procent i hela tal [7:G exempel 22–24, 7:G 4191c, 4192, J 887–889, K 4507–4514]

a) 27 % är 194 kr. Svara i hela kronor.

____ % = ____ kr
100 % = ____ / ____ ≈ ____ kr

b) 33 % är 86 kg. Svara med en decimal.

____ % = ____ kg
100 % = ____ / ____ ≈ ____ kg

c) 19 % är 61 kr. Svara i hela kronor.

____ % = ____ kr
100 % = ____ / ____ ≈ ____ kr

d) 68 % är 233 kr. Svara i hela kronor.

____ % = ____ kr
100 % = ____ / ____ ≈ ____ kr

e) 7 % är 53 m. Svara med en decimal.

____ % = ____ m
100 % = ____ / ____ ≈ ____ m

f) 39 % är 283 kr. Svara i hela kronor.

____ % = ____ kr
100 % = ____ / ____ ≈ ____ kr

**2** Procent med decimaler [7:G 4201–4203, 7:H 5186c]

a) 3,6 % är 113 kr. Svara i hela kronor.

____ % = ____ kr
100 % = ____ / ____ ≈ ____ kr

b) 16,5 % är 67 kr. Svara i hela kronor.

____ % = ____ kr
100 % = ____ / ____ ≈ ____ kr

c) 0,3 % är 11 kr. Svara i hela kronor.

____ % = ____ kr
100 % = ____ / ____ ≈ ____ kr

d) 2,6 % är 43 kg. Svara med en decimal.

____ % = ____ kg
100 % = ____ / ____ ≈ ____ kg

e) 14,4 % är 57 m. Svara med en decimal.

____ % = ____ m
100 % = ____ / ____ ≈ ____ m

f) 5,5 % är 79 kr. Svara i hela kronor.

____ % = ____ kr
100 % = ____ / ____ ≈ ____ kr

**3** Blandat [A 65–79, J 888]

a) 31 % är 177 kr. Svara i hela kronor.

____ % = ____ kr
100 % = ____ / ____ ≈ ____ kr

b) 7,5 % är 52 kg. Svara med en decimal.

____ % = ____ kg
100 % = ____ / ____ ≈ ____ kg

c) 53 % är 229 kr. Svara i hela kronor.

____ % = ____ kr
100 % = ____ / ____ ≈ ____ kr

d) 0,6 % är 17 kr. Svara i hela kronor.

____ % = ____ kr
100 % = ____ / ____ ≈ ____ kr

e) 47 % är 103 kg. Svara med en decimal.

____ % = ____ kg
100 % = ____ / ____ ≈ ____ kg

f) 4,5 % är 62 kr. Svara i hela kronor.

____ % = ____ kr
100 % = ____ / ____ ≈ ____ kr

g) 73 % är 367 kr. Svara i hela kronor.

____ % = ____ kr
100 % = ____ / ____ ≈ ____ kr

h) 12,8 % är 41 m. Svara med en decimal.

____ % = ____ m
100 % = ____ / ____ ≈ ____ m

---

## Blad 2

**1** 11 elever i en klass har en hund. Det är 39 % av eleverna i klassen. Hur många elever går i klassen? Svara i hela elever. [Y 49, 4.3 nr 43]

____ % = ____ elever
100 % = ____ / ____ ≈ ____ elever
Resten = ____ − ____ = ____ elever

**2** Vera får 174 kr i rabatt på ett par skor. Rabatten är 26 % av ordinarie pris. Vad är ordinarie pris? Svara i hela kronor. [K 4521, I 2108, Y 58]

____ % = ____ kr
100 % = ____ / ____ ≈ ____ kr
Resten = ____ − ____ = ____ kr

**3** I en smet är 270 g mjöl. Det är 34 % av smetens vikt. Hur många kilogram väger smeten? Svara i kilogram med en decimal. [I 2054, J 880 (andelen, samma enhetsbyte)]

____ % = ____ kg
100 % = ____ / ____ ≈ ____ kg
Resten = ____ − ____ = ____ kg

**4** I en kommun är 9 238 invånare över 65 år. Det är 21,5 % av invånarna. Hur många invånare har kommunen? Svara i hela invånare. [7:G 4201–4203, J 889]

____ % = ____ invånare
100 % = ____ / ____ ≈ ____ invånare
Resten = ____ − ____ = ____ invånare

**5** En spelare gjorde 17 mål under säsongen. Det var 29 % av lagets mål. Hur många mål gjorde laget? Svara i hela mål. [Y 55, 4.3 nr 44]

____ % = ____ mål
100 % = ____ / ____ ≈ ____ mål
Resten = ____ − ____ = ____ mål

**6** Lektionerna i idrott är sammanlagt 1 timme och 35 minuter i veckan. Det är 7 % av skolveckan. Hur många minuter är skolveckan? Svara i hela minuter. [H avs. 4 uppg. 11–12 (andelen, samma tidsbyte)]

____ % = ____ min
100 % = ____ / ____ ≈ ____ min
Resten = ____ − ____ = ____ min

**7** Rabatten på en dator är 1 380 kr. Det är 19 % av ordinarie pris. Vad är ordinarie pris? Svara i hela kronor. [K 4526, 4.3 nr 42]

____ % = ____ kr
100 % = ____ / ____ ≈ ____ kr
Resten = ____ − ____ = ____ kr

**8** På en match var 2 945 av åskådarna barn. Det var 13,5 % av åskådarna. Hur många åskådare var det? Svara i hela åskådare. [A 65–79, J 887–888]

____ % = ____ åskådare
100 % = ____ / ____ ≈ ____ åskådare
Resten = ____ − ____ = ____ åskådare

**9** En katt har ätit 85 g mat. Det är 41 % av maten i skålen. Hur många gram mat fanns i skålen? Svara i hela gram. [Y 57, 7:G 4192]

____ % = ____ g
100 % = ____ / ____ ≈ ____ g
Resten = ____ − ____ = ____ g

**10** En cyklist har cyklat 3 650 m. Det är 43 % av sträckan. Hur lång är sträckan? Svara i kilometer med en decimal. [J 880, K 4214 (andelen, samma enhetsbyte)]

____ % = ____ km
100 % = ____ / ____ ≈ ____ km
Resten = ____ − ____ = ____ km

---

## Blad 3

**1** 43 % av vattnet i en tunna har gått åt. Det finns 58 liter kvar. Hur många liter rymmer tunnan? Svara med en decimal. [J Problem 7, K 4518–4519]

____ % = ____ liter
100 % = ____ / ____ ≈ ____ liter
Resten = ____ − ____ = ____ liter

**2** Efter 17 % rabatt kostar en mobil 2 395 kr. Vad var ordinarie pris? Svara i hela kronor. [7:G 247, 251, I 2166]

____ % = ____ kr
100 % = ____ / ____ ≈ ____ kr
Resten = ____ − ____ = ____ kr

**3** En soffa kostar 3 102 kr efter rabatt. Rabatten var 34 %. Hur många kronor var rabatten? Räkna exakt. [4.3 nr 49, 51, 7:G 4204]

____ % = ____ kr
100 % = ____ / ____ = ____ kr
Resten = ____ − ____ = ____ kr

**4** I butik A sparar man 213 kr med 23 % rabatt på en jacka. I butik B sparar man 196 kr med 21 % rabatt på en annan jacka. Svara i hela kronor. [K 4521]

Butik A:

____ % = ____ kr
100 % = ____ / ____ ≈ ____ kr

Butik B:

____ % = ____ kr
100 % = ____ / ____ ≈ ____ kr

Vilken jacka har högst ordinarie pris?

A. Jackan i butik A   B. Jackan i butik B   C. De har samma ordinarie pris

**5** En väska har 18 % rabatt, och man sparar 207 kr. En annan väska har 11 % rabatt, och man sparar 132 kr. Räkna exakt. [K 4523]

Väska 1:

____ % = ____ kr
100 % = ____ / ____ = ____ kr

Väska 2:

____ % = ____ kr
100 % = ____ / ____ = ____ kr

Sant eller falskt? Väskorna har samma ordinarie pris.

Sant   Falskt

**6** 42 % av en summa är 689 kr. [A 27, Y 56]

a) Vilket svar är rimligt för hela summan? Gör ett överslag.

A. 170 kr   B. 690 kr   C. 1 600 kr   D. 29 000 kr

b) Räkna med miniräknaren. Svara i hela kronor.

____ % = ____ kr
100 % = ____ / ____ ≈ ____ kr

**7** 23 % är 117 kg. Hur mycket är 100 %? Svara med en decimal. [4.3 nr 50]

Ella räknar så här: 117 / 23 ≈ 5,1 kg
Omar räknar så här: 0,23 · 117 = 26,91 kg
Leo räknar så här: 117 / 0,23 ≈ 508,7 kg

Vem har räknat rätt?

A. Ella   B. Omar   C. Leo

**8** 27 % är 163 kr. Hur mycket är 100 %? Svara i hela kronor. [7:E 16, 7:H 5041]

Elias räknar så här: 0,27 · 163 = 44,01 ≈ 44 kr

a) Vad är fel?

A. Procenttalet hör till fel del (rabatten i stället för det som är kvar).   B. Svaret är avrundat nedåt i stället för uppåt.   C. Det är multiplicerat i stället för delat.   D. Decimalformen är fel.

b) Räkna rätt.

____ % = ____ kr
100 % = ____ / ____ ≈ ____ kr

**9** 36 % är 95 kg. Hur mycket är 100 %? Svara med en decimal. [författad]

Ida räknar så här: 95 / 0,36 = 263,888… ≈ 263,8 kg

a) Vad är fel?

A. Procenttalet hör till fel del (rabatten i stället för det som är kvar).   B. Svaret är avrundat nedåt i stället för uppåt.   C. Det är multiplicerat i stället för delat.   D. Decimalformen är fel.

b) Räkna rätt.

____ % = ____ kg
100 % = ____ / ____ ≈ ____ kg

**10** 9 % är 53 kr. Hur mycket är 100 %? Svara i hela kronor. [7:E 16, 7:H 5041]

Kim räknar så här: 53 / 0,9 = 58,888… ≈ 59 kr

a) Vad är fel?

A. Procenttalet hör till fel del (rabatten i stället för det som är kvar).   B. Svaret är avrundat nedåt i stället för uppåt.   C. Det är multiplicerat i stället för delat.   D. Decimalformen är fel.

b) Räkna rätt.

____ % = ____ kr
100 % = ____ / ____ ≈ ____ kr

**11** Efter 28 % rabatt kostar en jacka 587 kr. Vad var ordinarie pris? Svara i hela kronor. [7:E 16, K 4518]

Vera räknar så här: 587 / 0,28 = 2 096,428… ≈ 2 096 kr

a) Vad är fel?

A. Procenttalet hör till fel del (rabatten i stället för det som är kvar).   B. Svaret är avrundat nedåt i stället för uppåt.   C. Det är multiplicerat i stället för delat.   D. Decimalformen är fel.

b) Räkna rätt.

____ % = ____ kr
100 % = ____ / ____ ≈ ____ kr

**12** 5,5 % är 47 kr. Hur mycket är 100 %? Svara i hela kronor. [spiral blad 1, 7:G 4201]

____ % = ____ kr
100 % = ____ / ____ ≈ ____ kr

# Facit

Facit visar hela uträkningen. Talet med … är miniräknarens visning, avkortad.

## Variant A

### Blad 1

**1**

a) 23 % = 186 kr  
100 % = 186 / 0,23 = 808,695… ≈ 809 kr  
b) 37 % = 94 kg  
100 % = 94 / 0,37 = 254,054… ≈ 254,1 kg  
c) 17 % = 58 kr  
100 % = 58 / 0,17 = 341,176… ≈ 341 kr  
d) 64 % = 215 kr  
100 % = 215 / 0,64 = 335,937… ≈ 336 kr  
e) 9 % = 47 m  
100 % = 47 / 0,09 = 522,222… ≈ 522,2 m  
f) 41 % = 307 kr  
100 % = 307 / 0,41 = 748,780… ≈ 749 kr  

**2**

a) 4,8 % = 127 kr  
100 % = 127 / 0,048 = 2 645,833… ≈ 2 646 kr  
b) 18,5 % = 63 kr  
100 % = 63 / 0,185 = 340,540… ≈ 341 kr  
c) 0,7 % = 9 kr  
100 % = 9 / 0,007 = 1 285,714… ≈ 1 286 kr  
d) 2,4 % = 38 kg  
100 % = 38 / 0,024 = 1 583,333… ≈ 1 583,3 kg  
e) 13,6 % = 52 m  
100 % = 52 / 0,136 = 382,352… ≈ 382,4 m  
f) 6,5 % = 71 kr  
100 % = 71 / 0,065 = 1 092,307… ≈ 1 092 kr  

**3**

a) 29 % = 163 kr  
100 % = 163 / 0,29 = 562,068… ≈ 562 kr  
b) 8,5 % = 46 kg  
100 % = 46 / 0,085 = 541,176… ≈ 541,2 kg  
c) 57 % = 212 kr  
100 % = 212 / 0,57 = 371,929… ≈ 372 kr  
d) 0,9 % = 23 kr  
100 % = 23 / 0,009 = 2 555,555… ≈ 2 556 kr  
e) 43 % = 96 kg  
100 % = 96 / 0,43 = 223,255… ≈ 223,3 kg  
f) 3,5 % = 58 kr  
100 % = 58 / 0,035 = 1 657,142… ≈ 1 657 kr  
g) 71 % = 349 kr  
100 % = 349 / 0,71 = 491,549… ≈ 492 kr  
h) 11,5 % = 37 m  
100 % = 37 / 0,115 = 321,739… ≈ 321,7 m  

### Blad 2

**1** 46 % = 13 elever  
100 % = 13 / 0,46 = 28,260… ≈ 28 elever  
(Resten-raden tom)

**2** 22 % = 186 kr  
100 % = 186 / 0,22 = 845,454… ≈ 845 kr  
(Resten-raden tom)

**3** 380 g = 0,38 kg. 23 % = 0,38 kg  
100 % = 0,38 / 0,23 = 1,652… ≈ 1,7 kg  
(Resten-raden tom)

**4** 17,5 % = 8 476 invånare  
100 % = 8 476 / 0,175 = 48 434,285… ≈ 48 434 invånare  
(Resten-raden tom)

**5** 31 % = 14 mål  
100 % = 14 / 0,31 = 45,161… ≈ 45 mål  
(Resten-raden tom)

**6** 1 h 25 min = 85 min. 21 % = 85 min  
100 % = 85 / 0,21 = 404,761… ≈ 405 min  
(Resten-raden tom)

**7** 17 % = 1 240 kr  
100 % = 1 240 / 0,17 = 7 294,117… ≈ 7 294 kr  
(Resten-raden tom)

**8** 14,5 % = 3 872 besökare  
100 % = 3 872 / 0,145 = 26 703,448… ≈ 26 703 besökare  
(Resten-raden tom)

**9** 36 % = 340 g  
100 % = 340 / 0,36 = 944,444… ≈ 944 g  
(Resten-raden tom)

**10** 2 750 m = 2,75 km. 37 % = 2,75 km  
100 % = 2,75 / 0,37 = 7,432… ≈ 7,4 km  
(Resten-raden tom)

### Blad 3

**1** Kvar: 100 − 38 = 62 %. 62 % = 41 liter  
100 % = 41 / 0,62 = 66,129… ≈ 66,1 liter  
(Resten-raden tom)

**2** Kvar: 100 − 23 = 77 %. 77 % = 545 kr  
100 % = 545 / 0,77 = 707,792… ≈ 708 kr  
(Resten-raden tom)

**3** Kvar: 100 − 33 = 67 %.  
67 % = 2 211 kr  
100 % = 2 211 / 0,67 = 3 300 kr  
Resten = 3 300 − 2 211 = 1 089 kr

**4** Butik A: 27 % = 247 kr  
100 % = 247 / 0,27 = 914,814… ≈ 915 kr  
Butik B: 31 % = 281 kr  
100 % = 281 / 0,31 = 906,451… ≈ 906 kr  
A

**5** Jacka 1: 16 % = 224 kr  
100 % = 224 / 0,16 = 1 400 kr  
Jacka 2: 14 % = 196 kr  
100 % = 196 / 0,14 = 1 400 kr  
Sant

**6** a) B  b) 38 % = 527 kr  
100 % = 527 / 0,38 = 1 386,842… ≈ 1 387 kr

**7** B (Omar: 93 / 0,17 = 547,058… ≈ 547,1 kg)

**8** a) B  b) 28 % = 157 kr  
100 % = 157 / 0,28 = 560,714… ≈ 561 kr

**9** a) D  b) 34 % = 89 kg  
100 % = 89 / 0,34 = 261,764… ≈ 261,8 kg

**10** a) A  b) 6 % = 47 kr  
100 % = 47 / 0,06 = 783,333… ≈ 783 kr

**11** a) C  b) Kvar: 100 − 26 = 74 %. 74 % = 631 kr  
100 % = 631 / 0,74 = 852,702… ≈ 853 kr

**12** 7,5 % = 61 kr  
100 % = 61 / 0,075 = 813,333… ≈ 813 kr

## Variant B

### Blad 1

**1**

a) 27 % = 194 kr  
100 % = 194 / 0,27 = 718,518… ≈ 719 kr  
b) 33 % = 86 kg  
100 % = 86 / 0,33 = 260,606… ≈ 260,6 kg  
c) 19 % = 61 kr  
100 % = 61 / 0,19 = 321,052… ≈ 321 kr  
d) 68 % = 233 kr  
100 % = 233 / 0,68 = 342,647… ≈ 343 kr  
e) 7 % = 53 m  
100 % = 53 / 0,07 = 757,142… ≈ 757,1 m  
f) 39 % = 283 kr  
100 % = 283 / 0,39 = 725,641… ≈ 726 kr  

**2**

a) 3,6 % = 113 kr  
100 % = 113 / 0,036 = 3 138,888… ≈ 3 139 kr  
b) 16,5 % = 67 kr  
100 % = 67 / 0,165 = 406,060… ≈ 406 kr  
c) 0,3 % = 11 kr  
100 % = 11 / 0,003 = 3 666,666… ≈ 3 667 kr  
d) 2,6 % = 43 kg  
100 % = 43 / 0,026 = 1 653,846… ≈ 1 653,8 kg  
e) 14,4 % = 57 m  
100 % = 57 / 0,144 = 395,833… ≈ 395,8 m  
f) 5,5 % = 79 kr  
100 % = 79 / 0,055 = 1 436,363… ≈ 1 436 kr  

**3**

a) 31 % = 177 kr  
100 % = 177 / 0,31 = 570,967… ≈ 571 kr  
b) 7,5 % = 52 kg  
100 % = 52 / 0,075 = 693,333… ≈ 693,3 kg  
c) 53 % = 229 kr  
100 % = 229 / 0,53 = 432,075… ≈ 432 kr  
d) 0,6 % = 17 kr  
100 % = 17 / 0,006 = 2 833,333… ≈ 2 833 kr  
e) 47 % = 103 kg  
100 % = 103 / 0,47 = 219,148… ≈ 219,1 kg  
f) 4,5 % = 62 kr  
100 % = 62 / 0,045 = 1 377,777… ≈ 1 378 kr  
g) 73 % = 367 kr  
100 % = 367 / 0,73 = 502,739… ≈ 503 kr  
h) 12,8 % = 41 m  
100 % = 41 / 0,128 = 320,312… ≈ 320,3 m  

### Blad 2

**1** 39 % = 11 elever  
100 % = 11 / 0,39 = 28,205… ≈ 28 elever  
(Resten-raden tom)

**2** 26 % = 174 kr  
100 % = 174 / 0,26 = 669,230… ≈ 669 kr  
(Resten-raden tom)

**3** 270 g = 0,27 kg. 34 % = 0,27 kg  
100 % = 0,27 / 0,34 = 0,794… ≈ 0,8 kg  
(Resten-raden tom)

**4** 21,5 % = 9 238 invånare  
100 % = 9 238 / 0,215 = 42 967,441… ≈ 42 967 invånare  
(Resten-raden tom)

**5** 29 % = 17 mål  
100 % = 17 / 0,29 = 58,620… ≈ 59 mål  
(Resten-raden tom)

**6** 1 h 35 min = 95 min. 7 % = 95 min  
100 % = 95 / 0,07 = 1 357,142… ≈ 1 357 min  
(Resten-raden tom)

**7** 19 % = 1 380 kr  
100 % = 1 380 / 0,19 = 7 263,157… ≈ 7 263 kr  
(Resten-raden tom)

**8** 13,5 % = 2 945 åskådare  
100 % = 2 945 / 0,135 = 21 814,814… ≈ 21 815 åskådare  
(Resten-raden tom)

**9** 41 % = 85 g  
100 % = 85 / 0,41 = 207,317… ≈ 207 g  
(Resten-raden tom)

**10** 3 650 m = 3,65 km. 43 % = 3,65 km  
100 % = 3,65 / 0,43 = 8,488… ≈ 8,5 km  
(Resten-raden tom)

### Blad 3

**1** Kvar: 100 − 43 = 57 %. 57 % = 58 liter  
100 % = 58 / 0,57 = 101,754… ≈ 101,8 liter  
(Resten-raden tom)

**2** Kvar: 100 − 17 = 83 %. 83 % = 2 395 kr  
100 % = 2 395 / 0,83 = 2 885,542… ≈ 2 886 kr  
(Resten-raden tom)

**3** Kvar: 100 − 34 = 66 %.  
66 % = 3 102 kr  
100 % = 3 102 / 0,66 = 4 700 kr  
Resten = 4 700 − 3 102 = 1 598 kr

**4** Butik A: 23 % = 213 kr  
100 % = 213 / 0,23 = 926,086… ≈ 926 kr  
Butik B: 21 % = 196 kr  
100 % = 196 / 0,21 = 933,333… ≈ 933 kr  
B

**5** Väska 1: 18 % = 207 kr  
100 % = 207 / 0,18 = 1 150 kr  
Väska 2: 11 % = 132 kr  
100 % = 132 / 0,11 = 1 200 kr  
Falskt

**6** a) C  b) 42 % = 689 kr  
100 % = 689 / 0,42 = 1 640,476… ≈ 1 640 kr

**7** C (Leo: 117 / 0,23 = 508,695… ≈ 508,7 kg)

**8** a) C  b) 27 % = 163 kr  
100 % = 163 / 0,27 = 603,703… ≈ 604 kr

**9** a) B  b) 36 % = 95 kg  
100 % = 95 / 0,36 = 263,888… ≈ 263,9 kg

**10** a) D  b) 9 % = 53 kr  
100 % = 53 / 0,09 = 588,888… ≈ 589 kr

**11** a) A  b) Kvar: 100 − 28 = 72 %. 72 % = 587 kr  
100 % = 587 / 0,72 = 815,277… ≈ 815 kr

**12** 5,5 % = 47 kr  
100 % = 47 / 0,055 = 854,545… ≈ 855 kr
