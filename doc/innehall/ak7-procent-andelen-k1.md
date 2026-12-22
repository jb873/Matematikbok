<!--
KÄLLA: procentchatten 2026-12-22 (ak7-procent-andelen-k1-v2.md). Facit kontrollräknat av ramverkschatten 2026-12-22: alla 1076 led med exakta bråk i blad, test, metodträning och miniräknarbladen (= exakt, ≈ mot avrundningsregeln); de enda avvikelserna är de avsiktligt felaktiga uträkningarna i hitta felet-uppgifterna. Fel: inga.
ÄNDRINGAR: inga.
PLACERING: doc/innehall/ak7-procent-andelen-k1.md (underlag för ak7/k4/andelen; de gamla bladfilerna står kvar)
-->

# Procent åk 7 – Andelen i k1-formatet

Indelningen är sex moment (Joachim 2026-12-22): Förlänga, Förkorta, Enklaste form, Lästal, Jämföra och hitta felet, och Andelen med miniräknare (F i åk 7, kärna i åk 8). Inget blad har mer än cirka 10 uppgifter, utom miniräknarbladen, som är oförändrade. De kontrollräknade uppgifterna och talen står ordagrant. Bara det som saknas är nytt.

Beteckningar:
- [G 4125] = förlaga i boken, som förut.
- I tabellerna betyder "3:4" dagens blad 3 uppgift 4, "1:4c" dagens blad 1 uppgift 4 c) och "2e" dagens blad 2 e).
- "T3" är dagens Test 1 uppgift 3.
- "____" är en ruta. Hakparentesen visas inte för eleven.

Regler som förut:
- Sjuans metoder och svarsrader exakt: Andelens rad `Andelen = ____ = ____ = ____ = ____ %` (delen / det hela, mellanled, valfri decimalform, procent). I miniräknarmomentet är det den beslutade raden `Andelen = ____ ≈ ____ = ____ %`.
- Ingen fritext och ingen stapelmodell. Miniräknare bara i moment 5.
- Löv, ett per moment:
  - Förlänga: `proc-andelforlanga:rakna` (nytt).
  - Förkorta: `proc-andelforkorta:rakna` (nytt).
  - Enklaste form: `proc-andelenklast:rakna` (nytt).
  - Lästal: `proc-andelen:rakna` (finns; Terminsprovets bok 3 loggar dit).
  - Jämföra och hitta felet: `proc-andeljamfor:rakna` (nytt).
  - Andelen med miniräknare: `proc-andelmr:rakna` (nytt; bladen loggar i dag på `proc-andelen:rakna`).
  - De nya namnen följer de befintliga: ett ord efter `proc-`.

## 1 Analys

Böckernas typer är desamma som i dagens Andelen och i miniräknarbladen (analyserna där gäller oförändrade). Dagens blad fördelas så här:
- Blad 1–2 ("x av y") delas efter metod. Varje bråk står i det moment vars metod det kräver: 20-, 25- och 50-delar i Förlänga, 200- till 1200-delar i Förkorta och övriga i Enklaste form.
- Lästalen där det hela ges (blad 3–5) delas likadant efter metod, och rabatten följer sitt bråk.
- Lästalen där det hela räknas först, delen läggs ihop eller är det som är kvar, och byta enhet och tid hamnar i Lästal.
- Dagens blad 6 nr 1–8 (tvåsteg) hamnar i Lästal Blad 3.
- Blad 6 nr 9 (fel helhet) och blad 7 nr 3–8 (jämföra med blandade metoder, hitta felet, 15 minuter) hamnar i Jämföra och hitta felet.
- Blad 7 nr 1–2 (jämföra, båda med 20- och 25-delar) hamnar i Förlänga Blad 3.
- Miniräknarbladen är redan i k1-formatet (Blad 1 Metod, Blad 2 Lästal, Blad 3 Svårare) och står oförändrade.

Det som saknades:
- Blad 3 Svårare i Förkorta och Enklaste form: jämföra, vilken andel är störst och hitta felet, tre uppgifter var.
- En uppgift om att hitta felet i Förlänga Blad 3.
- Testuppgifter i Förlänga, Förkorta och Enklaste form.
- I Jämföra och hitta felet: en grunduppgift, två lästal, en svårare uppgift och två testuppgifter.
- Hela testet i Andelen med miniräknare.

## 2 Täckning

Moment × Blad 1–3 och test (variant A; variant B har samma fördelning).

| Moment | Blad 1 Metod | Blad 2 Lästal | Blad 3 Svårare | Test 1 | Metodträning |
|---|---|---|---|---|---|
| 1 Förlänga (`proc-andelforlanga:rakna`) | 1:1, 1:4, 2 (1:4a, 1:4d, 2a, 2d, 2g, 2j), 4:14, 5:14 | 3:1, 3:11, 4:9, 5:11 | 7:1, 7:2, ny | T1a, T6, ny | A1, A7 nr 2 |
| 2 Förkorta (`proc-andelforkorta:rakna`) | 1:2, 1:4, 2 (1:4b, 1:4e, 2b, 2e, 2h, 2k), 4:13, 6:10 | 3:4, 4:1, 5:1, 5:9, 5:7 | ny, ny, ny | T1b, T2, ny | A2, A7 nr 5 |
| 3 Enklaste form (`proc-andelenklast:rakna`) | 1:3, 1:4, 2 (1:4c, 1:4f, 2c, 2f, 2i, 2l), 5:13 | 3:6, 4:5, 5:5, 3:8 | ny, ny, ny | T1c, ny, ny | A3, A7 nr 8 |
| 4 Lästal (`proc-andelen:rakna`) | 3:2, 5:2, 4:6, 3:5, 4:8, 3:10, 4:3, 3:3, 3:9, 4:10 | 3:7, 3:12, 4:2, 4:7, 4:11, 5:6, 4:12, 5:4, 5:10, 4:4, 5:3 | 6:1, 6:2, 6:3, 6:4, 6:5, 6:6, 6:7, 6:8, 5:8, 5:12 | T3, T7, T4, T5 | A4, A5, A6 |
| 5 Jämföra och hitta felet (`proc-andeljamfor:rakna`) | 7:8, ny, 7:3, 7:4 | 6:9, ny, ny | 7:5, 7:6, 7:7, ny | ny, T8, ny | A7 nr 1, 3, 4, 6, 7 |
| 6 Andelen med miniräknare (`proc-andelmr:rakna`) | minir. blad 1 | minir. blad 2 | minir. blad 3 | ny ×4 | – |

## 3 Moment, stegring och format

Varje moment har:
- **Stöd: Byta form**, först och aldrig låst, som i dag.
- **Blad 1 Metod, A och B.**
  - I Förlänga, Förkorta och Enklaste form står dagens sorterade start först, med metoden som rubrik (grunden). Sedan kommer metodens "x av y" ur dagens blandade uppgifter (blad 1 nr 4 och blad 2) och sist dagens spiraluppgifter med samma metod.
  - I Lästal kommer typerna en i taget: det hela räknas först, delen läggs ihop, delen är det som är kvar, byta enhet och tid.
  - I Jämföra och hitta felet: 15 minuter av en timme (grund), vilken andel är störst, sedan jämföra med blandade metoder.
- **Blad 2 Lästal.** Ingen rubrik.
- **Blad 3 Svårare.**
- **"<Momentets namn>, Test 1".**
- **Metodträning.** A1 hör till Förlänga, A2 till Förkorta och A3 till Enklaste form. A4–A6 hör till Lästal. A7:s uppgifter fördelas efter innehåll: nr 2 (båda bråken förlängs) i Förlänga, nr 5 (båda förkortas) i Förkorta, nr 8 (båda förenklas) i Enklaste form och nr 1, 3, 4, 6, 7 (blandade metoder) i Jämföra och hitta felet.

Ändringar i texten, utöver numren:
- "spiral" är struket ur hakparenteserna.
- De blandade "x av y" har fått stammen "Hur många procent är …" och en gemensam hakparentes med förlagorna.
- Dagens test 1 a, b och c är var sin uppgift: "Hur många procent är 41 av 50?".
- Inledningen "Välj rätt alternativ." (dagens blad 7) är struken, eftersom alternativen står i varje uppgift.

---
# Moment 1 Förlänga

Löv: `proc-andelforlanga:rakna` (nytt).

## Stöd: Byta form

Procentens stöddokument "Byta form" (k4-procent-stod-byta-form.md) står först under Uppgifter, aldrig låst, som i dag.

## Blad 1A

**1** Förlänga [A 132, C Röd 25, G 4132]

a) 9 av 20? Andelen = ____ = ____ = ____ = ____ %

b) 7 av 25? Andelen = ____ = ____ = ____ = ____ %

c) 13 av 50? Andelen = ____ = ____ = ____ = ____ %

d) 3 av 20? Andelen = ____ = ____ = ____ = ____ %

**2** Hur många procent är … [A 132, C Röd 25, D 6, E 10, E 12, F 960, G 4124, G 4131, G 4132, H 5023–5024]

a) 17 av 25? Andelen = ____ = ____ = ____ = ____ %

b) 11 av 20? Andelen = ____ = ____ = ____ = ____ %

c) 13 av 25? Andelen = ____ = ____ = ____ = ____ %

d) 3 av 50? Andelen = ____ = ____ = ____ = ____ %

e) 37 av 50? Andelen = ____ = ____ = ____ = ____ %

f) 18 av 25? Andelen = ____ = ____ = ____ = ____ %

**3** Hur många procent är 19 av 50? [H 5024]

Andelen = ____ = ____ = ____ = ____ %

**4** Hur många procent är 23 av 50? [H 5023]

Andelen = ____ = ____ = ____ = ____ %

## Blad 1B

**1** Förlänga [A 132, C Röd 25, G 4132]

a) 19 av 20? Andelen = ____ = ____ = ____ = ____ %

b) 22 av 25? Andelen = ____ = ____ = ____ = ____ %

c) 47 av 50? Andelen = ____ = ____ = ____ = ____ %

d) 24 av 25? Andelen = ____ = ____ = ____ = ____ %

**2** Hur många procent är … [A 132, C Röd 25, D 6, E 10, E 12, F 960, G 4124, G 4131, G 4132, H 5023–5024]

a) 49 av 50? Andelen = ____ = ____ = ____ = ____ %

b) 33 av 50? Andelen = ____ = ____ = ____ = ____ %

c) 23 av 25? Andelen = ____ = ____ = ____ = ____ %

d) 31 av 50? Andelen = ____ = ____ = ____ = ____ %

e) 29 av 50? Andelen = ____ = ____ = ____ = ____ %

f) 1 av 20? Andelen = ____ = ____ = ____ = ____ %

**3** Hur många procent är 6 av 25? [H 5024]

Andelen = ____ = ____ = ____ = ____ %

**4** Hur många procent är 1 av 25? [H 5023]

Andelen = ____ = ____ = ____ = ____ %

### Facit Blad 1

**Blad 1A**

**1** a) 9/20 = 45/100 = 45 %  b) 7/25 = 28/100 = 28 %  c) 13/50 = 26/100 = 26 %  d) 3/20 = 15/100 = 15 %

**2** a) 17/25 = 68/100 = 68 %  b) 11/20 = 55/100 = 55 %  c) 13/25 = 52/100 = 52 %  d) 3/50 = 6/100 = 6 %  e) 37/50 = 74/100 = 74 %  f) 18/25 = 72/100 = 72 %

**3** 19/50 = 38/100 = 38 %

**4** 23/50 = 46/100 = 46 %

**Blad 1B**

**1** a) 19/20 = 95/100 = 95 %  b) 22/25 = 88/100 = 88 %  c) 47/50 = 94/100 = 94 %  d) 24/25 = 96/100 = 96 %

**2** a) 49/50 = 98/100 = 98 %  b) 33/50 = 66/100 = 66 %  c) 23/25 = 92/100 = 92 %  d) 31/50 = 62/100 = 62 %  e) 29/50 = 58/100 = 58 %  f) 1/20 = 5/100 = 5 %

**3** 6/25 = 24/100 = 24 %

**4** 1/25 = 4/100 = 4 %

## Blad 2A

**1** I en klass går 25 elever. 9 av dem spelar fotboll. Hur många procent av eleverna spelar fotboll? [G 4125, H 5021]

Andelen = ____ = ____ = ____ = ____ %

**2** Ett lag sköt 20 straffar och gjorde mål på 17. Hur många procent av straffarna blev mål? [C Röd 28, G 4132]

Andelen = ____ = ____ = ____ = ____ %

**3** I ett lotteri finns 50 lotter. 7 av dem ger vinst. Hur många procent av lotterna ger vinst? [F 960, F 966a]

Andelen = ____ = ____ = ____ = ____ %

**4** En simhall hade 20 besökare en morgon. 13 av dem var barn. Hur många procent av besökarna var barn? [H 5021]

Andelen = ____ = ____ = ____ = ____ %

## Blad 2B

**1** I en orkester spelar 50 elever. 34 av dem spelar fiol. Hur många procent av eleverna spelar fiol? [G 4125, H 5021]

Andelen = ____ = ____ = ____ = ____ %

**2** En basketspelare kastade 50 straffkast och satte 44. Hur många procent av straffkasten satte hon? [C Röd 28, G 4132]

Andelen = ____ = ____ = ____ = ____ %

**3** I ett lotteri finns 20 lotter. 1 av dem ger vinst. Hur många procent av lotterna ger vinst? [F 960, F 966a]

Andelen = ____ = ____ = ____ = ____ %

**4** En simhall hade 50 besökare en morgon. 32 av dem var barn. Hur många procent av besökarna var barn? [H 5021]

Andelen = ____ = ____ = ____ = ____ %

### Facit Blad 2

**Blad 2A**

**1** 9/25 = 36/100 = 36 %

**2** 17/20 = 85/100 = 85 %

**3** 7/50 = 14/100 = 14 %

**4** 13/20 = 65/100 = 65 %

**Blad 2B**

**1** 34/50 = 68/100 = 68 %

**2** 44/50 = 88/100 = 88 %

**3** 1/20 = 5/100 = 5 %

**4** 32/50 = 64/100 = 64 %

## Blad 3A

**1** Alva gjorde mål på 17 av 20 straffar. Leo gjorde mål på 21 av 25 straffar. [G 4269, G 4140]

Alva: Andelen = ____ = ____ = ____ = ____ %

Leo: Andelen = ____ = ____ = ____ = ____ %

Vem var bäst?

A. Alva   B. Leo   C. De var lika bra

**2** I klass 7A cyklar 9 av 20 elever till skolan. I klass 7B cyklar 12 av 25 elever. [H 5031, D 11]

7A: Andelen = ____ = ____ = ____ = ____ %

7B: Andelen = ____ = ____ = ____ = ____ %

I vilken klass är andelen som cyklar störst?

A. 7A   B. 7B   C. Andelen är lika stor

**3** Ali räknade så här: "Andelen = 14/50 = 14/100 = 14 %." Vad är fel? [E 16]

A. Han har förkortat i stället för att förlänga.   B. Han har förlängt nämnaren men inte täljaren.   C. Inget är fel.

## Blad 3B

**1** Moa gjorde mål på 46 av 50 straffar. Elias gjorde mål på 24 av 25 straffar. [G 4269, G 4140]

Moa: Andelen = ____ = ____ = ____ = ____ %

Elias: Andelen = ____ = ____ = ____ = ____ %

Vem var bäst?

A. Moa   B. Elias   C. De var lika bra

**2** I klass 7C cyklar 24 av 25 elever till skolan. I klass 7D cyklar 48 av 50 elever. [H 5031, D 11]

7C: Andelen = ____ = ____ = ____ = ____ %

7D: Andelen = ____ = ____ = ____ = ____ %

I vilken klass är andelen som cyklar störst?

A. 7C   B. 7D   C. Andelen är lika stor

**3** Nora räknade så här: "Andelen = 8/50 = 8/100 = 8 %." Vad är fel? [E 16]

A. Inget är fel.   B. Hon har förkortat i stället för att förlänga.   C. Hon har förlängt nämnaren men inte täljaren.

### Facit Blad 3

**Blad 3A**

**1** Alva: 17/20 = 85/100 = 85 %. Leo: 21/25 = 84/100 = 84 %. Svar: A

**2** 7A: 9/20 = 45/100 = 45 %. 7B: 12/25 = 48/100 = 48 %. Svar: B

**3** B (14/50 = 28/100 = 28 %)

**Blad 3B**

**1** Moa: 46/50 = 92/100 = 92 %. Elias: 24/25 = 96/100 = 96 %. Svar: B

**2** 7C: 24/25 = 96/100 = 96 %. 7D: 48/50 = 96/100 = 96 %. Svar: C

**3** C (8/50 = 16/100 = 16 %)

## Förlänga, Test 1

Miniräknare: av.

**1** Hur många procent är 41 av 50? [Blad 1]

Andelen = ____ = ____ = ____ = ____ %

**2** Alva gjorde mål på 15 av 20 straffar. Kim gjorde mål på 37 av 50 straffar. [Blad 3]

Alva: Andelen = ____ = ____ = ____ = ____ %

Kim: Andelen = ____ = ____ = ____ = ____ %

Vem var bäst?   A Alva   B Kim   C De var lika bra

**3** I ett lag finns 20 spelare. 18 av dem har egna fotbollsskor. Hur många procent av spelarna har egna fotbollsskor? [Blad 2]

Andelen = ____ = ____ = ____ = ____ %

### Facit Test 1

**1** 41/50 = 82/100 = 82 %

**2** Alva: 15/20 = 3/4 = 0,75 = 75 % (även 15/20 = 75/100 = 75 %). Kim: 37/50 = 74/100 = 74 %. Svar: A

**3** 18/20 = 90/100 = 90 %

## Metodträning

Löven A1 ur grenen "Andelen" (oförändrade) och A7:s uppgift nr 2, som loggar på momentets löv.

### A1 Förlänga till hundradelar

**Talregler**
- Uppgiften: "Hur många procent är x av y?" med y = 20, 25 eller 50.
- x < y, och x och y har ingen gemensam faktor. Bråket går alltså inte att förkorta och står inte redan i hundradelar.
- Tillåtna x:
  - 20-delar: 3, 7, 9, 11, 13, 17, 19
  - 25-delar: 2, 3, 4, 6, 7, 8, 9, 11, 12, 13, 14, 16, 17, 19, 21, 22, 23
  - 50-delar: 3, 7, 9, 11, 13, 17, 19, 21, 23, 27, 29, 31, 33, 37, 39, 41, 43, 47, 49
- Svar: x · (100/y) %.

Hur många procent är …

1. 19 av 20? Andelen = ____ = ____ = ____ = ____ %
2. 3 av 25? Andelen = ____ = ____ = ____ = ____ %
3. 14 av 25? Andelen = ____ = ____ = ____ = ____ %
4. 16 av 25? Andelen = ____ = ____ = ____ = ____ %
5. 23 av 25? Andelen = ____ = ____ = ____ = ____ %
6. 19 av 25? Andelen = ____ = ____ = ____ = ____ %
7. 21 av 50? Andelen = ____ = ____ = ____ = ____ %
8. 31 av 50? Andelen = ____ = ____ = ____ = ____ %
9. 43 av 50? Andelen = ____ = ____ = ____ = ____ %
10. 9 av 50? Andelen = ____ = ____ = ____ = ____ %

**Facit**
1. 19/20 = 95/100 = 95 %
2. 3/25 = 12/100 = 12 %
3. 14/25 = 56/100 = 56 %
4. 16/25 = 64/100 = 64 %
5. 23/25 = 92/100 = 92 %
6. 19/25 = 76/100 = 76 %
7. 21/50 = 42/100 = 42 %
8. 31/50 = 62/100 = 62 %
9. 43/50 = 86/100 = 86 %
10. 9/50 = 18/100 = 18 %


### A7 Jämföra två andelar, uppgifterna för Förlänga

Uppgiften är A7 nr 2 i den kontrollerade filen, ordagrant. Den loggar på momentets löv.

**Talregler.** Bara författade uppgifter. Eleven skriver först varje andel i procent med svarsraden och väljer sedan alternativ. Andelarna skiljer sig med 1–2 procentenheter, eller är lika, så att svaret inte går att se utan att räkna. Alternativet "lika" finns med och är ibland rätt.

1. I klass 7C äter 29 av 50 elever frukost hemma. I klass 7D äter 14 av 25 elever frukost hemma. [H 5031, D 11]

7C: Andelen = ____ = ____ = ____ = ____ %
7D: Andelen = ____ = ____ = ____ = ____ %

I vilken klass är andelen störst?   A 7C   B 7D   C Andelen är lika stor

**Facit**
1. 7C: 29/50 = 58/100 = 58 %. 7D: 14/25 = 56/100 = 56 %. Svar: A

# Moment 2 Förkorta

Löv: `proc-andelforkorta:rakna` (nytt).

## Stöd: Byta form

Procentens stöddokument "Byta form" (k4-procent-stod-byta-form.md) står först under Uppgifter, aldrig låst, som i dag.

## Blad 1A

**1** Förkorta [C Röd 26, D 6, F 961b]

a) 18 av 300? Andelen = ____ = ____ = ____ = ____ %

b) 28 av 400? Andelen = ____ = ____ = ____ = ____ %

c) 44 av 1100? Andelen = ____ = ____ = ____ = ____ %

d) 45 av 900? Andelen = ____ = ____ = ____ = ____ %

**2** Hur många procent är … [C Röd 26, D 6, E 10, E 12, F 1032, F 965, G 4124, H 5026–5027, H 5027]

a) 32 av 800? Andelen = ____ = ____ = ____ = ____ %

b) 54 av 600? Andelen = ____ = ____ = ____ = ____ %

c) 63 av 900? Andelen = ____ = ____ = ____ = ____ %

d) 22 av 200? Andelen = ____ = ____ = ____ = ____ %

e) 21 av 700? Andelen = ____ = ____ = ____ = ____ %

f) 36 av 1200? Andelen = ____ = ____ = ____ = ____ %

**3** Hur många procent är 33 av 300? [C Röd 26]

Andelen = ____ = ____ = ____ = ____ %

**4** Hur många procent är 88 av 1100? [H 5027]

Andelen = ____ = ____ = ____ = ____ %

## Blad 1B

**1** Förkorta [C Röd 26, D 6, F 961b]

a) 99 av 1100? Andelen = ____ = ____ = ____ = ____ %

b) 32 av 400? Andelen = ____ = ____ = ____ = ____ %

c) 84 av 1200? Andelen = ____ = ____ = ____ = ____ %

d) 72 av 900? Andelen = ____ = ____ = ____ = ____ %

**2** Hur många procent är … [C Röd 26, D 6, E 10, E 12, F 1032, F 965, G 4124, H 5026–5027, H 5027]

a) 96 av 1200? Andelen = ____ = ____ = ____ = ____ %

b) 77 av 700? Andelen = ____ = ____ = ____ = ____ %

c) 132 av 1200? Andelen = ____ = ____ = ____ = ____ %

d) 55 av 500? Andelen = ____ = ____ = ____ = ____ %

e) 54 av 900? Andelen = ____ = ____ = ____ = ____ %

f) 28 av 700? Andelen = ____ = ____ = ____ = ____ %

**3** Hur många procent är 48 av 1 200? [C Röd 26]

Andelen = ____ = ____ = ____ = ____ %

**4** Hur många procent är 25 av 500? [H 5027]

Andelen = ____ = ____ = ____ = ____ %

### Facit Blad 1

**Blad 1A**

**1** a) 18/300 = 6/100 = 6 %  b) 28/400 = 7/100 = 7 %  c) 44/1100 = 4/100 = 4 %  d) 45/900 = 5/100 = 5 %

**2** a) 32/800 = 4/100 = 4 %  b) 54/600 = 9/100 = 9 %  c) 63/900 = 7/100 = 7 %  d) 22/200 = 11/100 = 11 %  e) 21/700 = 3/100 = 3 %  f) 36/1200 = 3/100 = 3 %

**3** 33/300 = 11/100 = 11 %

**4** 88/1100 = 8/100 = 8 %

**Blad 1B**

**1** a) 99/1100 = 9/100 = 9 %  b) 32/400 = 8/100 = 8 %  c) 84/1200 = 7/100 = 7 %  d) 72/900 = 8/100 = 8 %

**2** a) 96/1200 = 8/100 = 8 %  b) 77/700 = 11/100 = 11 %  c) 132/1200 = 11/100 = 11 %  d) 55/500 = 11/100 = 11 %  e) 54/900 = 6/100 = 6 %  f) 28/700 = 4/100 = 4 %

**3** 48/1200 = 4/100 = 4 %

**4** 25/500 = 5/100 = 5 %

## Blad 2A

**1** På en skola går 600 elever. 42 av dem cyklar till skolan. Hur många procent av eleverna cyklar? [E 10, F 964]

Andelen = ____ = ____ = ____ = ____ %

**2** En bok har 300 sidor. Noah har läst 27 sidor. Hur många procent av boken har han läst? [G 4130, F 965]

Andelen = ____ = ____ = ____ = ____ %

**3** En glasskiosk sålde 800 glassar en dag. 64 av dem var chokladglass. Hur många procent av glassarna var chokladglass? [G 4130, F 1032]

Andelen = ____ = ____ = ____ = ____ %

**4** En korg innehåller 300 äpplen. 21 av dem är ruttna. Hur många procent av äpplena är ruttna? [G 4130]

Andelen = ____ = ____ = ____ = ____ %

**5** En jacka kostar 800 kr. På rean är den 56 kr billigare. Hur många procent är rabatten? [G 4133]

Andelen = ____ = ____ = ____ = ____ %

## Blad 2B

**1** På en skola går 900 elever. 36 av dem går i skolans schackklubb. Hur många procent av eleverna går i schackklubben? [E 10, F 964]

Andelen = ____ = ____ = ____ = ____ %

**2** En bok har 500 sidor. Ida har läst 30 sidor. Hur många procent av boken har hon läst? [G 4130, F 965]

Andelen = ____ = ____ = ____ = ____ %

**3** En kiosk sålde 1 200 korvar en dag. 72 av dem var vegetariska. Hur många procent av korvarna var vegetariska? [G 4130, F 1032]

Andelen = ____ = ____ = ____ = ____ %

**4** En låda innehåller 600 ägg. 18 av dem är trasiga. Hur många procent av äggen är trasiga? [G 4130]

Andelen = ____ = ____ = ____ = ____ %

**5** En mobil kostar 1 200 kr. På rean är den 60 kr billigare. Hur många procent är rabatten? [G 4133]

Andelen = ____ = ____ = ____ = ____ %

### Facit Blad 2

**Blad 2A**

**1** 42/600 = 7/100 = 7 %

**2** 27/300 = 9/100 = 9 %

**3** 64/800 = 8/100 = 8 %

**4** 21/300 = 7/100 = 7 %

**5** 56/800 = 7/100 = 7 %

**Blad 2B**

**1** 36/900 = 4/100 = 4 %

**2** 30/500 = 6/100 = 6 %

**3** 72/1200 = 6/100 = 6 %

**4** 18/600 = 3/100 = 3 %

**5** 60/1200 = 5/100 = 5 %

## Blad 3A

**1** På skola 1 spelar 12 av 200 elever schack. På skola 2 spelar 15 av 300 elever schack. [H 5031, D 11]

Skola 1: Andelen = ____ = ____ = ____ = ____ %

Skola 2: Andelen = ____ = ____ = ____ = ____ %

Var är andelen som spelar schack störst?

A. Skola 1   B. Skola 2   C. Andelen är lika stor

**2** Vilken andel är störst? [D 13, G 4104]

A: 6 av 200   Andelen = ____ = ____ = ____ = ____ %

B: 12 av 300   Andelen = ____ = ____ = ____ = ____ %

C: 121 av 1100   Andelen = ____ = ____ = ____ = ____ %

Svar: A   B   C

**3** Kim räknade så här: "Andelen = 33/1100 = 33/100 = 33 %." Vad är fel? [E 16]

A. Han har förkortat nämnaren men inte täljaren.   B. Han har förlängt i stället för att förkorta.   C. Inget är fel.

## Blad 3B

**1** På skola 1 spelar 18 av 200 elever i en orkester. På skola 2 spelar 99 av 900 elever i en orkester. [H 5031, D 11]

Skola 1: Andelen = ____ = ____ = ____ = ____ %

Skola 2: Andelen = ____ = ____ = ____ = ____ %

Var är andelen som spelar i en orkester störst?

A. Skola 1   B. Skola 2   C. Andelen är lika stor

**2** Vilken andel är störst? [D 13, G 4104]

A: 10 av 200   Andelen = ____ = ____ = ____ = ____ %

B: 9 av 300   Andelen = ____ = ____ = ____ = ____ %

C: 8 av 200   Andelen = ____ = ____ = ____ = ____ %

Svar: A   B   C

**3** Elsa räknade så här: "Andelen = 24/300 = 24/100 = 24 %." Vad är fel? [E 16]

A. Inget är fel.   B. Hon har förkortat nämnaren men inte täljaren.   C. Hon har förlängt i stället för att förkorta.

### Facit Blad 3

**Blad 3A**

**1** Skola 1: 12/200 = 6/100 = 6 %. Skola 2: 15/300 = 5/100 = 5 %. Svar: A

**2** A: 6/200 = 3/100 = 3 %. B: 12/300 = 4/100 = 4 %. C: 121/1100 = 11/100 = 11 %. Svar: C

**3** A (33/1100 = 3/100 = 3 %)

**Blad 3B**

**1** Skola 1: 18/200 = 9/100 = 9 %. Skola 2: 99/900 = 11/100 = 11 %. Svar: B

**2** A: 10/200 = 5/100 = 5 %. B: 9/300 = 3/100 = 3 %. C: 8/200 = 4/100 = 4 %. Svar: A

**3** B (24/300 = 8/100 = 8 %)

## Förkorta, Test 1

Miniräknare: av.

**1** Hur många procent är 12 av 400? [Blad 1]

Andelen = ____ = ____ = ____ = ____ %

**2** På en skola går 700 elever. 49 av dem spelar i skolans orkester. Hur många procent av eleverna spelar i orkestern? [Blad 2]

Andelen = ____ = ____ = ____ = ____ %

**3** Ida räknade så här: "Andelen = 44/400 = 44/100 = 44 %." Vad är fel? [Blad 3]

A. Inget är fel.   B. Hon har förlängt i stället för att förkorta.   C. Hon har förkortat nämnaren men inte täljaren.

### Facit Test 1

**1** 12/400 = 3/100 = 3 %

**2** 49/700 = 7/100 = 7 %

**3** C (44/400 = 11/100 = 11 %)

## Metodträning

Löven A2 ur grenen "Andelen" (oförändrade) och A7:s uppgift nr 5, som loggar på momentets löv.

### A2 Förkorta till hundradelar

**Talregler**
- Uppgiften: "Hur många procent är x av y?" med y = 200, 300, 400, 500, 600, 700, 800, 900, 1100 eller 1200. Inte 1000.
- x = k · (y/100), där k = 3–11 men inte 10. Svaret är k %.
- Bråket står aldrig redan i hundradelar (y är aldrig 100).
- Täljaren delas i huvudet, ingen kort division.

Hur många procent är …

1. 16 av 200? Andelen = ____ = ____ = ____ = ____ %
2. 24 av 300? Andelen = ____ = ____ = ____ = ____ %
3. 44 av 400? Andelen = ____ = ____ = ____ = ____ %
4. 15 av 500? Andelen = ____ = ____ = ____ = ____ %
5. 66 av 600? Andelen = ____ = ____ = ____ = ____ %
6. 35 av 700? Andelen = ____ = ____ = ____ = ____ %
7. 56 av 800? Andelen = ____ = ____ = ____ = ____ %
8. 81 av 900? Andelen = ____ = ____ = ____ = ____ %
9. 66 av 1100? Andelen = ____ = ____ = ____ = ____ %
10. 108 av 1200? Andelen = ____ = ____ = ____ = ____ %

**Facit**
1. 16/200 = 8/100 = 8 %
2. 24/300 = 8/100 = 8 %
3. 44/400 = 11/100 = 11 %
4. 15/500 = 3/100 = 3 %
5. 66/600 = 11/100 = 11 %
6. 35/700 = 5/100 = 5 %
7. 56/800 = 7/100 = 7 %
8. 81/900 = 9/100 = 9 %
9. 66/1100 = 6/100 = 6 %
10. 108/1200 = 9/100 = 9 %


### A7 Jämföra två andelar, uppgifterna för Förkorta

Uppgiften är A7 nr 5 i den kontrollerade filen, ordagrant. Den loggar på momentets löv.

**Talregler.** Bara författade uppgifter. Eleven skriver först varje andel i procent med svarsraden och väljer sedan alternativ. Andelarna skiljer sig med 1–2 procentenheter, eller är lika, så att svaret inte går att se utan att räkna. Alternativet "lika" finns med och är ibland rätt.

1. På skola 1 cyklar 24 av 400 elever. På skola 2 cyklar 40 av 500 elever. [H 5031]

Skola 1: Andelen = ____ = ____ = ____ = ____ %
Skola 2: Andelen = ____ = ____ = ____ = ____ %

Var är andelen som cyklar störst?   A Skola 1   B Skola 2   C Andelen är lika stor

**Facit**
1. Skola 1: 24/400 = 6/100 = 6 %. Skola 2: 40/500 = 8/100 = 8 %. Svar: B

# Moment 3 Enklaste form

Löv: `proc-andelenklast:rakna` (nytt).

## Stöd: Byta form

Procentens stöddokument "Byta form" (k4-procent-stod-byta-form.md) står först under Uppgifter, aldrig låst, som i dag.

## Blad 1A

**1** Enklaste form [E exempel 1, F 961a, F 962]

a) 6 av 8? Andelen = ____ = ____ = ____ = ____ %

b) 12 av 15? Andelen = ____ = ____ = ____ = ____ %

c) 7 av 28? Andelen = ____ = ____ = ____ = ____ %

d) 15 av 30? Andelen = ____ = ____ = ____ = ____ %

**2** Hur många procent är … [D 6, E 10, E 12, E exempel 1, F 961a, F 962, F 963, G 4102, G 4124, H 5028]

a) 18 av 45? Andelen = ____ = ____ = ____ = ____ %

b) 33 av 44? Andelen = ____ = ____ = ____ = ____ %

c) 27 av 36? Andelen = ____ = ____ = ____ = ____ %

d) 11 av 44? Andelen = ____ = ____ = ____ = ____ %

e) 28 av 35? Andelen = ____ = ____ = ____ = ____ %

f) 16 av 32? Andelen = ____ = ____ = ____ = ____ %

**3** Hur många procent är 24 av 30? [F 962]

Andelen = ____ = ____ = ____ = ____ %

## Blad 1B

**1** Enklaste form [E exempel 1, F 961a, F 962]

a) 39 av 52? Andelen = ____ = ____ = ____ = ____ %

b) 44 av 55? Andelen = ____ = ____ = ____ = ____ %

c) 14 av 56? Andelen = ____ = ____ = ____ = ____ %

d) 11 av 22? Andelen = ____ = ____ = ____ = ____ %

**2** Hur många procent är … [D 6, E 10, E 12, E exempel 1, F 961a, F 962, F 963, G 4102, G 4124, H 5028]

a) 36 av 45? Andelen = ____ = ____ = ____ = ____ %

b) 28 av 70? Andelen = ____ = ____ = ____ = ____ %

c) 52 av 65? Andelen = ____ = ____ = ____ = ____ %

d) 13 av 65? Andelen = ____ = ____ = ____ = ____ %

e) 26 av 65? Andelen = ____ = ____ = ____ = ____ %

f) 14 av 28? Andelen = ____ = ____ = ____ = ____ %

**3** Hur många procent är 13 av 52? [F 962]

Andelen = ____ = ____ = ____ = ____ %

### Facit Blad 1

**Blad 1A**

**1** a) 6/8 = 3/4 = 0,75 = 75 %  b) 12/15 = 4/5 = 0,8 = 80 %  c) 7/28 = 1/4 = 0,25 = 25 %  d) 15/30 = 1/2 = 0,5 = 50 %

**2** a) 18/45 = 2/5 = 0,4 = 40 %  b) 33/44 = 3/4 = 0,75 = 75 %  c) 27/36 = 3/4 = 0,75 = 75 %  d) 11/44 = 1/4 = 0,25 = 25 %  e) 28/35 = 4/5 = 0,8 = 80 %  f) 16/32 = 1/2 = 0,5 = 50 %

**3** 24/30 = 4/5 = 0,8 = 80 %

**Blad 1B**

**1** a) 39/52 = 3/4 = 0,75 = 75 %  b) 44/55 = 4/5 = 0,8 = 80 %  c) 14/56 = 1/4 = 0,25 = 25 %  d) 11/22 = 1/2 = 0,5 = 50 %

**2** a) 36/45 = 4/5 = 0,8 = 80 %  b) 28/70 = 2/5 = 0,4 = 40 %  c) 52/65 = 4/5 = 0,8 = 80 %  d) 13/65 = 1/5 = 0,2 = 20 %  e) 26/65 = 2/5 = 0,4 = 40 %  f) 14/28 = 1/2 = 0,5 = 50 %

**3** 13/52 = 1/4 = 0,25 = 25 %

## Blad 2A

**1** Ella har 40 kr. Hon köper en glass för 30 kr. Hur många procent av pengarna använder hon till glassen? [G 4133, F 962]

Andelen = ____ = ____ = ____ = ____ %

**2** I en grupp finns 16 elever. 12 av dem har en egen cykel. Hur många procent av eleverna har en egen cykel? [E exempel 1, H 5046]

Andelen = ____ = ____ = ____ = ____ %

**3** Av 30 elever i en klass har 12 glasögon. Hur många procent av eleverna har glasögon? [F 962, H 5028]

Andelen = ____ = ____ = ____ = ____ %

**4** Ett spel kostar 75 kr. På rean är det 15 kr billigare. Hur många procent är rabatten? [G 4133]

Andelen = ____ = ____ = ____ = ____ %

## Blad 2B

**1** Omar har 75 kr. Han köper en bok för 45 kr. Hur många procent av pengarna använder han till boken? [G 4133, F 962]

Andelen = ____ = ____ = ____ = ____ %

**2** I en årskurs finns 70 elever. 56 av dem har en egen cykel. Hur många procent av eleverna har en egen cykel? [E exempel 1, H 5046]

Andelen = ____ = ____ = ____ = ____ %

**3** Av 55 elever i en årskurs har 22 glasögon. Hur många procent av eleverna har glasögon? [F 962, H 5028]

Andelen = ____ = ____ = ____ = ____ %

**4** En bok kostar 65 kr. På rean är den 13 kr billigare. Hur många procent är rabatten? [G 4133]

Andelen = ____ = ____ = ____ = ____ %

### Facit Blad 2

**Blad 2A**

**1** 30/40 = 3/4 = 0,75 = 75 %

**2** 12/16 = 3/4 = 0,75 = 75 %

**3** 12/30 = 2/5 = 0,4 = 40 %

**4** 15/75 = 1/5 = 0,2 = 20 %

**Blad 2B**

**1** 45/75 = 3/5 = 0,6 = 60 %

**2** 56/70 = 4/5 = 0,8 = 80 %

**3** 22/55 = 2/5 = 0,4 = 40 %

**4** 13/65 = 1/5 = 0,2 = 20 %

## Blad 3A

**1** Saga svarade rätt på 9 av 36 frågor. Omar svarade rätt på 7 av 35 frågor. [H 5032]

Saga: Andelen = ____ = ____ = ____ = ____ %

Omar: Andelen = ____ = ____ = ____ = ____ %

Vem svarade rätt på störst andel?

A. Saga   B. Omar   C. Lika stor andel

**2** Vilken andel är störst? [D 13, G 4104]

A: 6 av 12   Andelen = ____ = ____ = ____ = ____ %

B: 24 av 40   Andelen = ____ = ____ = ____ = ____ %

C: 11 av 55   Andelen = ____ = ____ = ____ = ____ %

Svar: A   B   C

**3** Leo räknade så här: "Andelen = 14/70 = 1/5 = 5 %." Vad är fel? [E 16]

A. Han har skrivit nämnaren som procent.   B. Han har förkortat fel.   C. Inget är fel.

## Blad 3B

**1** Lag A vann 32 av 40 matcher. Lag B vann 60 av 75 matcher. [G 4140]

Lag A: Andelen = ____ = ____ = ____ = ____ %

Lag B: Andelen = ____ = ____ = ____ = ____ %

Vilket lag vann störst andel av matcherna?

A. Lag A   B. Lag B   C. Lika stor andel

**2** Vilken andel är störst? [D 13, G 4104]

A: 7 av 14   Andelen = ____ = ____ = ____ = ____ %

B: 3 av 15   Andelen = ____ = ____ = ____ = ____ %

C: 2 av 8   Andelen = ____ = ____ = ____ = ____ %

Svar: A   B   C

**3** Mira räknade så här: "Andelen = 4/8 = 1/2 = 2 %." Vad är fel? [E 16]

A. Inget är fel.   B. Hon har skrivit nämnaren som procent.   C. Hon har förkortat fel.

### Facit Blad 3

**Blad 3A**

**1** Saga: 9/36 = 1/4 = 0,25 = 25 %. Omar: 7/35 = 1/5 = 0,2 = 20 %. Svar: A

**2** A: 6/12 = 1/2 = 0,5 = 50 %. B: 24/40 = 3/5 = 0,6 = 60 %. C: 11/55 = 1/5 = 0,2 = 20 %. Svar: B

**3** A (14/70 = 1/5 = 0,2 = 20 %)

**Blad 3B**

**1** Lag A: 32/40 = 4/5 = 0,8 = 80 %. Lag B: 60/75 = 4/5 = 0,8 = 80 %. Svar: C

**2** A: 7/14 = 1/2 = 0,5 = 50 %. B: 3/15 = 1/5 = 0,2 = 20 %. C: 2/8 = 1/4 = 0,25 = 25 %. Svar: A

**3** B (4/8 = 1/2 = 0,5 = 50 %)

## Enklaste form, Test 1

Miniräknare: av.

**1** Hur många procent är 21 av 35? [Blad 1]

Andelen = ____ = ____ = ____ = ____ %

**2** I en grupp finns 10 elever. 6 av dem sjunger i en kör. Hur många procent av gruppen sjunger i en kör? [Blad 2]

Andelen = ____ = ____ = ____ = ____ %

**3** Ella fick 5 av 10 rätt på ett quiz. Ali fick 3 av 6 rätt. [Blad 3]

Ella: Andelen = ____ = ____ = ____ = ____ %

Ali: Andelen = ____ = ____ = ____ = ____ %

Vem fick störst andel rätt?

A. Ella   B. Ali   C. Lika stor andel

### Facit Test 1

**1** 21/35 = 3/5 = 0,6 = 60 %

**2** 6/10 = 3/5 = 0,6 = 60 %

**3** Ella: 5/10 = 1/2 = 0,5 = 50 %. Ali: 3/6 = 1/2 = 0,5 = 50 %. Svar: C

## Metodträning

Löven A3 ur grenen "Andelen" (oförändrade) och A7:s uppgift nr 8, som loggar på momentets löv.

### A3 Förenkla till enklaste form, sedan procent

**Talregler**
- Uppgiften: "Hur många procent är x av y?"
- x/y = enklaste form · k, där enklaste form har nämnaren 2, 4 eller 5 och k = 2–15.
- y är högst 75 och är aldrig 20, 25, 50 eller 100, eftersom de hör till A1 och A2.
- Bråket står aldrig redan i enklaste form (k = 1 förekommer inte).

Hur många procent är …

1. 9 av 12? Andelen = ____ = ____ = ____ = ____ %
2. 14 av 35? Andelen = ____ = ____ = ____ = ____ %
3. 6 av 24? Andelen = ____ = ____ = ____ = ____ %
4. 21 av 28? Andelen = ____ = ____ = ____ = ____ %
5. 16 av 40? Andelen = ____ = ____ = ____ = ____ %
6. 24 av 32? Andelen = ____ = ____ = ____ = ____ %
7. 8 av 32? Andelen = ____ = ____ = ____ = ____ %
8. 27 av 45? Andelen = ____ = ____ = ____ = ____ %
9. 36 av 48? Andelen = ____ = ____ = ____ = ____ %
10. 13 av 26? Andelen = ____ = ____ = ____ = ____ %

**Facit**
1. 9/12 = 3/4 = 0,75 = 75 %
2. 14/35 = 2/5 = 0,4 = 40 %
3. 6/24 = 1/4 = 0,25 = 25 %
4. 21/28 = 3/4 = 0,75 = 75 %
5. 16/40 = 2/5 = 0,4 = 40 %
6. 24/32 = 3/4 = 0,75 = 75 %
7. 8/32 = 1/4 = 0,25 = 25 %
8. 27/45 = 3/5 = 0,6 = 60 %
9. 36/48 = 3/4 = 0,75 = 75 %
10. 13/26 = 1/2 = 0,5 = 50 %


### A7 Jämföra två andelar, uppgifterna för Enklaste form

Uppgiften är A7 nr 8 i den kontrollerade filen, ordagrant. Den loggar på momentets löv.

**Talregler.** Bara författade uppgifter. Eleven skriver först varje andel i procent med svarsraden och väljer sedan alternativ. Andelarna skiljer sig med 1–2 procentenheter, eller är lika, så att svaret inte går att se utan att räkna. Alternativet "lika" finns med och är ibland rätt.

1. Mira svarade rätt på 24 av 32 frågor. Leo svarade rätt på 15 av 20 frågor. [H 5032]

Mira: Andelen = ____ = ____ = ____ = ____ %
Leo: Andelen = ____ = ____ = ____ = ____ %

Vem svarade rätt på störst andel?   A Mira   B Leo   C Lika stor andel

**Facit**
1. Mira: 24/32 = 3/4 = 0,75 = 75 %. Leo: 15/20 = 3/4 = 0,75 = 75 %. Svar: C

# Moment 4 Lästal

Löv: `proc-andelen:rakna` (finns; Terminsprovets bok 3 loggar dit).

## Stöd: Byta form

Procentens stöddokument "Byta form" (k4-procent-stod-byta-form.md) står först under Uppgifter, aldrig låst, som i dag.

## Blad 1A

**1** I en klass finns 12 flickor och 13 pojkar. Hur många procent av eleverna är flickor? [H K4, H 5044]

Andelen = ____ = ____ = ____ = ____ %

**2** I en grupp finns 9 flickor och 6 pojkar. Hur många procent av gruppen är pojkar? [H 5044]

Andelen = ____ = ____ = ____ = ____ %

**3** (Figur: ett rutnät med 4 rader och 10 rutor i varje rad. 10 rutor är färgade.) Hur många procent av rutorna är färgade? [H 5034–5035]

Andelen = ____ = ____ = ____ = ____ %

**4** I en klass med 25 elever har 6 elever en hund och 5 elever en katt. Ingen har både hund och katt. Hur många procent av eleverna har en hund eller en katt? [författad, H 5030b]

Andelen = ____ = ____ = ____ = ____ %

**5** I en påse finns 50 kulor. 12 är röda, 15 är blå och resten är gula. Hur många procent av kulorna är röda eller blå? [författad, H 5030b]

Andelen = ____ = ____ = ____ = ____ %

**6** Ett lag spelade 16 matcher. De vann 7 och spelade oavgjort i 5. Resten förlorade de. Hur många procent av matcherna förlorade laget? [G 4219b]

Andelen = ____ = ____ = ____ = ____ %

**7** Noah har 800 kr. Han köper en jacka för 500 kr och en mössa för 228 kr. Hur många procent av pengarna har han kvar? [G 4219b, G 4259b]

Andelen = ____ = ____ = ____ = ____ %

**8** Hur många procent är 45 minuter av en timme? [E exempel 1]

Andelen = ____ = ____ = ____ = ____ %

**9** Hur många procent är 12 minuter av en timme? [D 17]

Andelen = ____ = ____ = ____ = ____ %

**10** Hur många procent är 3 dm av 2 m? [H 5036, D 14]

Andelen = ____ = ____ = ____ = ____ %

## Blad 1B

**1** I en simgrupp finns 13 pojkar och 39 flickor. Hur många procent av gruppen är pojkar? [H K4, H 5044]

Andelen = ____ = ____ = ____ = ____ %

**2** I en dansgrupp finns 36 flickor och 9 pojkar. Hur många procent av gruppen är pojkar? [H 5044]

Andelen = ____ = ____ = ____ = ____ %

**3** (Figur: ett rutnät med 5 rader och 10 rutor i varje rad. 33 rutor är färgade.) Hur många procent av rutorna är färgade? [H 5034–5035]

Andelen = ____ = ____ = ____ = ____ %

**4** I en årskurs med 50 elever spelar 16 elever fotboll och 12 elever innebandy. Ingen spelar båda. Hur många procent av eleverna spelar fotboll eller innebandy? [författad, H 5030b]

Andelen = ____ = ____ = ____ = ____ %

**5** I en påse finns 25 kulor. 7 är röda, 8 är blå och resten är gula. Hur många procent av kulorna är röda eller blå? [författad, H 5030b]

Andelen = ____ = ____ = ____ = ____ %

**6** Ett ishockeylag spelade 48 matcher. Laget vann 22 och spelade oavgjort i 14. Resten förlorade de. Hur många procent av matcherna förlorade laget? [G 4219b]

Andelen = ____ = ____ = ____ = ____ %

**7** Ida har 1 100 kr. Hon köper en mobil för 800 kr och ett skal för 245 kr. Hur många procent av pengarna har hon kvar? [G 4219b, G 4259b]

Andelen = ____ = ____ = ____ = ____ %

**8** Hur många procent är 27 minuter av tre kvart? [E exempel 1]

Andelen = ____ = ____ = ____ = ____ %

**9** Hur många procent är 46 mm av 5 cm? [D 17]

Andelen = ____ = ____ = ____ = ____ %

**10** Hur många procent är 4 dm av 5 m? [H 5036, D 14]

Andelen = ____ = ____ = ____ = ____ %

### Facit Blad 1

**Blad 1A**

**1** 12 + 13 = 25 elever. 12/25 = 48/100 = 48 %

**2** 9 + 6 = 15 elever. 6/15 = 2/5 = 0,4 = 40 %

**3** 4 · 10 = 40 rutor. 10/40 = 1/4 = 0,25 = 25 %

**4** 6 + 5 = 11 elever. 11/25 = 44/100 = 44 %

**5** 12 + 15 = 27 kulor. 27/50 = 54/100 = 54 %

**6** 16 − 7 − 5 = 4 matcher. 4/16 = 1/4 = 0,25 = 25 %

**7** 800 − 500 − 228 = 72 kr. 72/800 = 9/100 = 9 %

**8** 45/60 = 3/4 = 0,75 = 75 %

**9** 12/60 = 1/5 = 0,2 = 20 %

**10** 2 m = 20 dm. 3/20 = 15/100 = 15 %

**Blad 1B**

**1** 13 + 39 = 52 elever. 13/52 = 1/4 = 0,25 = 25 %

**2** 36 + 9 = 45 elever. 9/45 = 1/5 = 0,2 = 20 %

**3** 5 · 10 = 50 rutor. 33/50 = 66/100 = 66 %

**4** 16 + 12 = 28 elever. 28/50 = 56/100 = 56 %

**5** 7 + 8 = 15 kulor. 15/25 = 60/100 = 60 % (även 15/25 = 3/5 = 0,6 = 60 %)

**6** 48 − 22 − 14 = 12 matcher. 12/48 = 1/4 = 0,25 = 25 %

**7** 1100 − 800 − 245 = 55 kr. 55/1100 = 5/100 = 5 %

**8** Tre kvart = 45 minuter. 27/45 = 3/5 = 0,6 = 60 %

**9** 5 cm = 50 mm. 46/50 = 92/100 = 92 %

**10** 5 m = 50 dm. 4/50 = 8/100 = 8 %

## Blad 2A

**1** På en konsert var 186 vuxna och 14 barn. Hur många procent av besökarna var barn? [H 5098]

Andelen = ____ = ____ = ____ = ____ %

**2** Ett lag vann 9 matcher, spelade oavgjort i 4 och förlorade 2. Hur många procent av matcherna vann laget? [H 5047]

Andelen = ____ = ____ = ____ = ____ %

**3** I en påse finns 7 röda, 5 gröna och 8 gula godisbitar. Hur många procent av godisbitarna är röda? [H 5079, H 5182]

Andelen = ____ = ____ = ____ = ____ %

**4** Tabellen visar hur många syskon eleverna i en grupp har. [G 4136, H 5045]

(Tabell: Antal syskon 0 – 3 elever. 1 – 10 elever. 2 – 6 elever. 3 eller fler – 1 elev.)

Hur många procent av eleverna har

a) inga syskon? Andelen = ____ = ____ = ____ = ____ %

b) ett syskon? Andelen = ____ = ____ = ____ = ____ %

**5** På en skola finns 552 elever och 48 vuxna. Hur många procent av alla på skolan är vuxna? [H 5044]

Andelen = ____ = ____ = ____ = ____ %

**6** I en kör sjunger 16 flickor och 9 pojkar. Hur många procent av körens medlemmar är pojkar? [H 5182]

Andelen = ____ = ____ = ____ = ____ %

**7** En hylla har plats för 24 böcker. Där står 12 deckare och 6 fantasyböcker. Resten av platserna är tomma. Hur många procent av platserna är fyllda? [författad, H 5185c]

Andelen = ____ = ____ = ____ = ____ %

**8** Ett bibliotek lånade ut 700 böcker en vecka. 35 var serieböcker och 21 var ljudböcker. Hur många procent av böckerna var serieböcker eller ljudböcker? [författad, H 5185c]

Andelen = ____ = ____ = ____ = ____ %

**9** Mira har 500 kr. Hon köper en tröja för 300 kr och en mössa för 165 kr. Hur många procent av pengarna har hon kvar? [G 4259b]

Andelen = ____ = ____ = ____ = ____ %

**10** Hur många procent är 30 minuter av 2 timmar? [H 5039]

Andelen = ____ = ____ = ____ = ____ %

**11** Hur många procent är 7 dl av 2 liter? [E 14, D 14]

Andelen = ____ = ____ = ____ = ____ %

## Blad 2B

**1** På en match var 712 vuxna och 88 barn. Hur många procent av åskådarna var barn? [H 5098]

Andelen = ____ = ____ = ____ = ____ %

**2** En klubb har 33 juniorer, 15 seniorer och 7 veteraner. Hur många procent av medlemmarna är juniorer? [H 5047]

Andelen = ____ = ____ = ____ = ____ %

**3** I en påse finns 16 röda, 15 gröna och 19 gula kulor. Hur många procent av kulorna är röda? [H 5079, H 5182]

Andelen = ____ = ____ = ____ = ____ %

**4** Tabellen visar hur många syskon eleverna i en grupp har. [G 4136, H 5045]

(Tabell: Antal syskon 0 – 1 elev. 1 – 22 elever. 2 – 18 elever. 3 eller fler – 9 elever.)

Hur många procent av eleverna har

a) inga syskon? Andelen = ____ = ____ = ____ = ____ %

b) ett syskon? Andelen = ____ = ____ = ____ = ____ %

**5** På en skola finns 760 elever och 40 vuxna. Hur många procent av alla på skolan är vuxna? [H 5044]

Andelen = ____ = ____ = ____ = ____ %

**6** I en orkester spelar 26 flickor och 24 pojkar. Hur många procent av orkesterns medlemmar är pojkar? [H 5182]

Andelen = ____ = ____ = ____ = ____ %

**7** En buss har 56 platser. På bussen sitter 30 vuxna och 12 barn. Resten av platserna är tomma. Hur många procent av platserna är upptagna? [författad, H 5185c]

Andelen = ____ = ____ = ____ = ____ %

**8** Ett kafé sålde 400 bullar en dag. 12 var veganska och 8 var glutenfria. Hur många procent av bullarna var veganska eller glutenfria? [författad, H 5185c]

Andelen = ____ = ____ = ____ = ____ %

**9** Leo har 700 kr. Han köper ett par skor för 450 kr och en tröja för 208 kr. Hur många procent av pengarna har han kvar? [G 4259b]

Andelen = ____ = ____ = ____ = ____ %

**10** Hur många procent är 42 minuter av 1 timme och 10 minuter? [H 5039]

Andelen = ____ = ____ = ____ = ____ %

**11** Hur många procent är 6 dl av 5 liter? [E 14, D 14]

Andelen = ____ = ____ = ____ = ____ %

### Facit Blad 2

**Blad 2A**

**1** 186 + 14 = 200 besökare. 14/200 = 7/100 = 7 %

**2** 9 + 4 + 2 = 15 matcher. 9/15 = 3/5 = 0,6 = 60 %

**3** 7 + 5 + 8 = 20 godisbitar. 7/20 = 35/100 = 35 %

**4** 3 + 10 + 6 + 1 = 20 elever. a) 3/20 = 15/100 = 15 %  b) 10/20 = 1/2 = 0,5 = 50 %

**5** 552 + 48 = 600. 48/600 = 8/100 = 8 %

**6** 16 + 9 = 25. 9/25 = 36/100 = 36 %

**7** 12 + 6 = 18 platser. 18/24 = 3/4 = 0,75 = 75 %

**8** 35 + 21 = 56 böcker. 56/700 = 8/100 = 8 %

**9** 500 − 300 − 165 = 35 kr. 35/500 = 7/100 = 7 %

**10** 2 timmar = 120 minuter. 30/120 = 1/4 = 0,25 = 25 %

**11** 2 liter = 20 dl. 7/20 = 35/100 = 35 %

**Blad 2B**

**1** 712 + 88 = 800 åskådare. 88/800 = 11/100 = 11 %

**2** 33 + 15 + 7 = 55 medlemmar. 33/55 = 3/5 = 0,6 = 60 %

**3** 16 + 15 + 19 = 50 kulor. 16/50 = 32/100 = 32 %

**4** 1 + 22 + 18 + 9 = 50 elever. a) 1/50 = 2/100 = 2 %  b) 22/50 = 44/100 = 44 %

**5** 760 + 40 = 800. 40/800 = 5/100 = 5 %

**6** 26 + 24 = 50. 24/50 = 48/100 = 48 %

**7** 30 + 12 = 42 platser. 42/56 = 3/4 = 0,75 = 75 %

**8** 12 + 8 = 20 bullar. 20/400 = 5/100 = 5 %

**9** 700 − 450 − 208 = 42 kr. 42/700 = 6/100 = 6 %

**10** 1 timme och 10 minuter = 70 minuter. 42/70 = 3/5 = 0,6 = 60 %

**11** 5 liter = 50 dl. 6/50 = 12/100 = 12 %

## Blad 3A

**1** I klass 7A går 14 elever och i klass 7B går 11 elever. I 7A har 2 elever glasögon och i 7B har 6 elever glasögon. Hur många procent av eleverna i båda klasserna har glasögon? [författad, H 5185c]

Andelen = ____ = ____ = ____ = ____ %

**2** Tabellen visar resultatet på ett konditionstest. [H 5185c]

(Tabell: Pojkar – godkända 23, inte godkända 7. Flickor – godkända 17, inte godkända 3.)

Hur många procent av alla som gjorde testet blev godkända?

Andelen = ____ = ____ = ____ = ____ %

**3** Ett fotbollslag spelade 20 matcher. Laget vann 8 matcher och spelade oavgjort i 3. Hur många procent av matcherna vann laget eller spelade oavgjort? [G 4219b]

A 11 %   B 40 %   C 55 %

**4** Noah har 600 kr. Han köper två tröjor för 150 kr styck och ett par skor för 270 kr. Hur många procent av pengarna har han kvar? [författad, G 4259b]

Andelen = ____ = ____ = ____ = ____ %

**5** I en påse finns 3 röda, 5 gröna och 4 gula kulor. Ella lägger i 6 röda kulor till. Hur många procent av kulorna är röda nu? [H 5181]

Andelen = ____ = ____ = ____ = ____ %

**6** Ella tränar i 1 timme och 15 minuter. Hon springer i 30 minuter av tiden. Hur många procent av träningen springer hon? [D 17, H 5039]

Andelen = ____ = ____ = ____ = ____ %

**7** I en klass finns 12 flickor och 8 pojkar. 4 av flickorna och 1 av pojkarna spelar fotboll. Hur många procent av klassen spelar inte fotboll? [författad, H 5084]

Andelen = ____ = ____ = ____ = ____ %

**8** En bok har 400 sidor. Omar läser 150 sidor på måndagen och 234 sidor på tisdagen. Hur många procent av boken har han kvar att läsa? [författad, G 4219b]

Andelen = ____ = ____ = ____ = ____ %

**9** Hur många procent är 63 cm av 7 m? [H 5036–5037]

Andelen = ____ = ____ = ____ = ____ %

**10** Hur många procent är 48 cm av 6 m? [H 5036–5037, D 14]

Andelen = ____ = ____ = ____ = ____ %

## Blad 3B

**1** I klass 7C går 24 elever och i klass 7D går 26 elever. I 7C spelar 14 elever ett instrument och i 7D spelar 12 elever ett instrument. Hur många procent av eleverna i båda klasserna spelar ett instrument? [författad, H 5185c]

Andelen = ____ = ____ = ____ = ____ %

**2** Tabellen visar resultatet på ett simtest. [H 5185c]

(Tabell: Pojkar – godkända 18, inte godkända 7. Flickor – godkända 20, inte godkända 5.)

Hur många procent av alla som gjorde testet blev godkända?

Andelen = ____ = ____ = ____ = ____ %

**3** Ett fotbollslag spelade 25 matcher. Laget vann 15 matcher och spelade oavgjort i 7. Hur många procent av matcherna vann laget eller spelade oavgjort? [G 4219b]

A 22 %   B 60 %   C 88 %

**4** Ida har 800 kr. Hon köper tre böcker för 120 kr styck och ett par skor för 352 kr. Hur många procent av pengarna har hon kvar? [författad, G 4259b]

Andelen = ____ = ____ = ____ = ____ %

**5** I en påse finns 2 röda, 5 gröna och 3 gula kulor. Leo lägger i 10 röda kulor till. Hur många procent av kulorna är röda nu? [H 5181]

Andelen = ____ = ____ = ____ = ____ %

**6** Leo tränar i 1 timme och 5 minuter. Han cyklar i 39 minuter av tiden. Hur många procent av träningen cyklar han? [D 17, H 5039]

Andelen = ____ = ____ = ____ = ____ %

**7** I en årskurs finns 28 flickor och 22 pojkar. 9 av flickorna och 5 av pojkarna spelar handboll. Hur många procent av årskursen spelar inte handboll? [författad, H 5084]

Andelen = ____ = ____ = ____ = ____ %

**8** En bok har 600 sidor. Ida läser 250 sidor på lördagen och 314 sidor på söndagen. Hur många procent av boken har hon kvar att läsa? [författad, G 4219b]

Andelen = ____ = ____ = ____ = ____ %

**9** Hur många procent är 24 cm av 8 m? [H 5036–5037]

Andelen = ____ = ____ = ____ = ____ %

**10** Hur många procent är 20 cm av 5 m? [H 5036–5037, D 14]

Andelen = ____ = ____ = ____ = ____ %

### Facit Blad 3

**Blad 3A**

**1** 14 + 11 = 25 elever. 2 + 6 = 8 elever. 8/25 = 32/100 = 32 %

**2** 23 + 7 + 17 + 3 = 50 elever. 23 + 17 = 40 godkända. 40/50 = 80/100 = 80 % (även 40/50 = 4/5 = 0,8 = 80 %)

**3** C (8 + 3 = 11 matcher. 11/20 = 55/100 = 55 %)

**4** 2 · 150 = 300 kr. 600 − 300 − 270 = 30 kr. 30/600 = 5/100 = 5 %

**5** 3 + 6 = 9 röda. 3 + 5 + 4 + 6 = 18 kulor. 9/18 = 1/2 = 0,5 = 50 %

**6** 1 timme och 15 minuter = 75 minuter. 30/75 = 2/5 = 0,4 = 40 %

**7** 12 + 8 = 20 elever. 4 + 1 = 5 spelar fotboll. 20 − 5 = 15 spelar inte. 15/20 = 3/4 = 0,75 = 75 % (även 15/20 = 75/100 = 75 %)

**8** 150 + 234 = 384 sidor. 400 − 384 = 16 sidor. 16/400 = 4/100 = 4 %

**9** 7 m = 700 cm. 63/700 = 9/100 = 9 %

**10** 6 m = 600 cm. 48/600 = 8/100 = 8 %

**Blad 3B**

**1** 24 + 26 = 50 elever. 14 + 12 = 26 elever. 26/50 = 52/100 = 52 %

**2** 18 + 7 + 20 + 5 = 50 elever. 18 + 20 = 38 godkända. 38/50 = 76/100 = 76 %

**3** C (15 + 7 = 22 matcher. 22/25 = 88/100 = 88 %)

**4** 3 · 120 = 360 kr. 800 − 360 − 352 = 88 kr. 88/800 = 11/100 = 11 %

**5** 2 + 10 = 12 röda. 2 + 5 + 3 + 10 = 20 kulor. 12/20 = 60/100 = 60 % (även 12/20 = 3/5 = 0,6 = 60 %)

**6** 1 timme och 5 minuter = 65 minuter. 39/65 = 3/5 = 0,6 = 60 %

**7** 28 + 22 = 50 elever. 9 + 5 = 14 spelar handboll. 50 − 14 = 36 spelar inte. 36/50 = 72/100 = 72 %

**8** 250 + 314 = 564 sidor. 600 − 564 = 36 sidor. 36/600 = 6/100 = 6 %

**9** 8 m = 800 cm. 24/800 = 3/100 = 3 %

**10** 5 m = 500 cm. 20/500 = 4/100 = 4 %

## Lästal, Test 1

Miniräknare: av.

**1** I en klass finns 17 flickor och 8 pojkar. Hur många procent av eleverna är pojkar? [Blad 1]

Andelen = ____ = ____ = ____ = ____ %

**2** Ett lag spelade 25 matcher. Laget vann 9 matcher och spelade oavgjort i 4. Hur många procent av matcherna vann laget eller spelade oavgjort? [Blad 1]

Andelen = ____ = ____ = ____ = ____ %

**3** Ella har 600 kr. Hon köper skor för 376 kr och en mössa för 200 kr. Hur många procent av pengarna har hon kvar? [Blad 2]

Andelen = ____ = ____ = ____ = ____ %

**4** Hur många procent är … [Blad 2]

a) 24 minuter av en timme?   Andelen = ____ = ____ = ____ = ____ %

b) 9 dm av 5 m?   Andelen = ____ = ____ = ____ = ____ %

### Facit Test 1

**1** 17 + 8 = 25 elever. 8/25 = 32/100 = 32 %

**2** 9 + 4 = 13 matcher. 13/25 = 52/100 = 52 %

**3** 600 − 376 − 200 = 24 kr. 24/600 = 4/100 = 4 %

**4** a) 24/60 = 2/5 = 0,4 = 40 %  b) 5 m = 50 dm. 9/50 = 18/100 = 18 %

## Metodträning

Löven A4, A5, A6 ur grenen "Andelen" (oförändrade).

### A4 Det hela räknas ut först

**Talregler.** Bara författade uppgifter. Det hela är summan av 2–4 tal och blir en nämnare som A1, A2 eller A3 tillåter. Metoderna blandas.

Svarsrad i varje uppgift: Andelen = ____ = ____ = ____ = ____ %

1. I en grupp finns 14 flickor och 6 pojkar. Hur många procent av gruppen är pojkar? [H K4, H 5044]
2. Ett lag spelade en säsong och vann 23 matcher, spelade oavgjort i 11 och förlorade 16. Hur många procent av matcherna vann laget? [H 5047]
3. På en teater var 276 vuxna och 24 barn. Hur många procent av besökarna var barn? [H 5098]
4. I en påse finns 6 röda, 5 gröna, 5 gula och 4 blå godisbitar. Hur många procent av godisbitarna är blå? [H 5079]
5. (Tabell: Antal husdjur 0 – 6 elever. 1 – 13 elever. 2 – 4 elever. 3 eller fler – 2 elever.) Hur många procent av eleverna har ett husdjur? [H 5045, G 4136]
6. På en skola finns 455 elever och 45 vuxna. Hur många procent av alla på skolan är vuxna? [H 5044]
7. I en klubb finns 18 pojkar och 12 flickor. Hur många procent av medlemmarna är pojkar? [H 5182]
8. Under en säsong gjorde laget 15 mål och motståndarna 5 mål. Hur många procent av alla mål gjorde laget? [H 5047]

**Facit**
1. 14 + 6 = 20. 6/20 = 30/100 = 30 %
2. 23 + 11 + 16 = 50. 23/50 = 46/100 = 46 %
3. 276 + 24 = 300. 24/300 = 8/100 = 8 %
4. 6 + 5 + 5 + 4 = 20. 4/20 = 1/5 = 0,2 = 20 % (även 4/20 = 20/100 = 20 %)
5. 6 + 13 + 4 + 2 = 25. 13/25 = 52/100 = 52 %
6. 455 + 45 = 500. 45/500 = 9/100 = 9 %
7. 18 + 12 = 30. 18/30 = 3/5 = 0,6 = 60 %
8. 15 + 5 = 20. 15/20 = 3/4 = 0,75 = 75 % (även 15/20 = 75/100 = 75 %)


### A5 Delen läggs ihop eller är det som är kvar

**Talregler.** Bara författade uppgifter. Delen är en summa av två tal eller det som är kvar när ett eller två tal dras ifrån det hela. Det hela ges i texten och är en nämnare som A1, A2 eller A3 tillåter.

Svarsrad i varje uppgift: Andelen = ____ = ____ = ____ = ____ %

1. I en klass med 25 elever har 5 elever en hund och 3 elever en katt. Ingen har både hund och katt. Hur många procent av eleverna har en hund eller en katt? [G 4219, H 5030b]
2. Liam har 900 kr. Han köper en jacka för 600 kr och en mössa för 237 kr. Hur många procent av pengarna har han kvar? [G 4219b, G 4259b]
3. Ett lag spelade 50 matcher. De vann 21 och spelade oavgjort i 12. Resten förlorade de. Hur många procent av matcherna förlorade laget? [G 4219b]
4. I en påse finns 20 kulor. 5 är röda, 9 är blå och resten är gula. Hur många procent av kulorna är röda eller blå? [H 5030b]
5. En hylla har plats för 32 böcker. Där står 10 deckare och 14 fantasyböcker. Hur många procent av platserna är fyllda? [H 5185c]
6. Ett bibliotek har 1 100 böcker i en hylla. 40 är serieböcker och 37 är ljudböcker. Hur många procent av böckerna är serieböcker eller ljudböcker? [H 5185c]
7. Ida har 800 kr. Hon köper en tröja för 300 kr och skor för 452 kr. Hur många procent av pengarna har hon kvar? [G 4259b]
8. I en grupp med 16 elever spelar 6 fotboll och 2 innebandy. Resten simmar. Hur många procent av eleverna simmar? [H 5084]

**Facit**
1. 5 + 3 = 8. 8/25 = 32/100 = 32 %
2. 900 − 600 − 237 = 63. 63/900 = 7/100 = 7 %
3. 50 − 21 − 12 = 17. 17/50 = 34/100 = 34 %
4. 5 + 9 = 14. 14/20 = 70/100 = 70 % (även 14/20 = 7/10 = 0,7 = 70 %)
5. 10 + 14 = 24. 24/32 = 3/4 = 0,75 = 75 %
6. 40 + 37 = 77. 77/1100 = 7/100 = 7 %
7. 800 − 300 − 452 = 48. 48/800 = 6/100 = 6 %
8. 16 − 6 − 2 = 8. 8/16 = 1/2 = 0,5 = 50 %


### A6 Byta enhet och tid

**Talregler.** Bara författade uppgifter. Delen och det hela skrivs först i samma enhet: 1 h = 60 min, 1 m = 10 dm = 100 cm, 1 l = 10 dl. Bråket som uppstår följer reglerna i A1, A2 eller A3. Inga tusendelar (g av kg och mm av m är inte med).

Hur många procent är …

1. 36 minuter av en timme? Andelen = ____ = ____ = ____ = ____ %
2. 48 minuter av en timme? Andelen = ____ = ____ = ____ = ____ %
3. 90 minuter av 2 timmar? Andelen = ____ = ____ = ____ = ____ %
4. 6 minuter av en halvtimme? Andelen = ____ = ____ = ____ = ____ %
5. 11 dm av 5 m? Andelen = ____ = ____ = ____ = ____ %
6. 3 dl av 5 liter? Andelen = ____ = ____ = ____ = ____ %
7. 6 dl av 2,5 liter? Andelen = ____ = ____ = ____ = ____ %
8. 27 cm av 9 m? Andelen = ____ = ____ = ____ = ____ %
9. 66 cm av 6 m? Andelen = ____ = ____ = ____ = ____ %

**Facit**
1. 36/60 = 3/5 = 0,6 = 60 %
2. 48/60 = 4/5 = 0,8 = 80 %
3. 2 timmar = 120 minuter. 90/120 = 3/4 = 0,75 = 75 %
4. En halvtimme = 30 minuter. 6/30 = 1/5 = 0,2 = 20 %
5. 5 m = 50 dm. 11/50 = 22/100 = 22 %
6. 5 liter = 50 dl. 3/50 = 6/100 = 6 %
7. 2,5 liter = 25 dl. 6/25 = 24/100 = 24 %
8. 9 m = 900 cm. 27/900 = 3/100 = 3 %
9. 6 m = 600 cm. 66/600 = 11/100 = 11 %


# Moment 5 Jämföra och hitta felet

Löv: `proc-andeljamfor:rakna` (nytt).

## Stöd: Byta form

Procentens stöddokument "Byta form" (k4-procent-stod-byta-form.md) står först under Uppgifter, aldrig låst, som i dag.

## Blad 1A

**1** Hur många procent är 15 minuter av en timme? [H 5039]

A. 15 %   B. 25 %   C. 40 %

**2** Vilken andel är störst? [D 13, G 4104]

A: 8 av 10   Andelen = ____ = ____ = ____ = ____ %

B: 35 av 50   Andelen = ____ = ____ = ____ = ____ %

Svar: A   B   C (lika stora)

**3** Kim fick 39 av 50 poäng på prov 1 och 18 av 24 poäng på prov 2. [H 5032]

Prov 1: Andelen = ____ = ____ = ____ = ____ %

Prov 2: Andelen = ____ = ____ = ____ = ____ %

På vilket prov lyckades Kim bäst?

A. Prov 1   B. Prov 2   C. Lika bra på båda

**4** Vilken andel är störst? [D 13, G 4104]

A. 2 av 25   B. 7 av 100   C. 36 av 400

## Blad 1B

**1** Hur många procent är 3 månader av ett år? [H 5039]

A. 25 %   B. 3 %   C. 30 %

**2** Vilken andel är störst? [D 13, G 4104]

A: 4 av 10   Andelen = ____ = ____ = ____ = ____ %

B: 45 av 50   Andelen = ____ = ____ = ____ = ____ %

Svar: A   B   C (lika stora)

**3** Kim fick 33 av 50 poäng på prov 1 och 52 av 65 poäng på prov 2. [H 5032]

Prov 1: Andelen = ____ = ____ = ____ = ____ %

Prov 2: Andelen = ____ = ____ = ____ = ____ %

På vilket prov lyckades Kim bäst?

A. Prov 1   B. Prov 2   C. Lika bra på båda

**4** Vilken andel är störst? [D 13, G 4104]

A. 1 av 20   B. 6 av 100   C. 28 av 700

### Facit Blad 1

**Blad 1A**

**1** B (15/60 = 1/4 = 0,25 = 25 %)

**2** A: 8/10 = 4/5 = 0,8 = 80 %. B: 35/50 = 70/100 = 70 %. Svar: A

**3** Prov 1: 39/50 = 78/100 = 78 %. Prov 2: 18/24 = 3/4 = 0,75 = 75 %. Svar: A

**4** C (2/25 = 8/100 = 8 %, 7/100 = 7 % och 36/400 = 9/100 = 9 %)

**Blad 1B**

**1** A (3/12 = 1/4 = 0,25 = 25 %)

**2** A: 4/10 = 2/5 = 0,4 = 40 %. B: 45/50 = 90/100 = 90 %. Svar: B

**3** Prov 1: 33/50 = 66/100 = 66 %. Prov 2: 52/65 = 4/5 = 0,8 = 80 %. Svar: B

**4** B (1/20 = 5/100 = 5 %, 6/100 = 6 % och 28/700 = 4/100 = 4 %)

## Blad 2A

**1** I ett klassrum sitter 20 elever. 5 elever i klassen är sjuka och hemma. Hur många procent av klassen är sjuka? [H 5042–5043]

Andelen = ____ = ____ = ____ = ____ %

**2** I klass 7C har 12 av 24 elever ett husdjur. I klass 7D har 30 av 60 elever ett husdjur. [H 5031, D 11]

7C: Andelen = ____ = ____ = ____ = ____ %

7D: Andelen = ____ = ____ = ____ = ____ %

I vilken klass är andelen som har ett husdjur störst?

A. 7C   B. 7D   C. Andelen är lika stor

**3** Lag A vann 48 av 64 matcher. Lag B vann 16 av 20 matcher. [G 4140, G 4269]

Lag A: Andelen = ____ = ____ = ____ = ____ %

Lag B: Andelen = ____ = ____ = ____ = ____ %

Vilket lag vann störst andel av matcherna?

A. Lag A   B. Lag B   C. Lika stor andel

## Blad 2B

**1** I en aula sitter 38 elever ur årskursen. 12 elever i årskursen är på studiebesök. Hur många procent av årskursen är på studiebesök? [H 5042–5043]

Andelen = ____ = ____ = ____ = ____ %

**2** I klass 7E har 18 av 72 elever en egen dator. I klass 7F har 2 av 10 elever en egen dator. [H 5031, D 11]

7E: Andelen = ____ = ____ = ____ = ____ %

7F: Andelen = ____ = ____ = ____ = ____ %

I vilken klass är andelen som har en egen dator störst?

A. 7E   B. 7F   C. Andelen är lika stor

**3** Lag A vann 20 av 40 matcher. Lag B vann 54 av 72 matcher. [G 4140, G 4269]

Lag A: Andelen = ____ = ____ = ____ = ____ %

Lag B: Andelen = ____ = ____ = ____ = ____ %

Vilket lag vann störst andel av matcherna?

A. Lag A   B. Lag B   C. Lika stor andel

### Facit Blad 2

**Blad 2A**

**1** 20 + 5 = 25 elever. 5/25 = 1/5 = 0,2 = 20 % (även 5/25 = 20/100 = 20 %)

**2** 7C: 12/24 = 1/2 = 0,5 = 50 %. 7D: 30/60 = 1/2 = 0,5 = 50 %. Svar: C

**3** Lag A: 48/64 = 3/4 = 0,75 = 75 %. Lag B: 16/20 = 4/5 = 0,8 = 80 %. Svar: B

**Blad 2B**

**1** 38 + 12 = 50 elever. 12/50 = 24/100 = 24 %

**2** 7E: 18/72 = 1/4 = 0,25 = 25 %. 7F: 2/10 = 1/5 = 0,2 = 20 %. Svar: A

**3** Lag A: 20/40 = 1/2 = 0,5 = 50 %. Lag B: 54/72 = 3/4 = 0,75 = 75 %. Svar: B

## Blad 3A

**1** Ida räknade så här: "Av 20 elever är 5 flickor. Andelen flickor = 5/15 = 1/3 ≈ 33 %." [H 5041, E 16]

a) Vad är fel?

A. Hon har räknat med pojkarna som det hela.   B. Hon har förkortat fel.   C. Inget är fel.

b) Hur många procent av eleverna är flickor?

A. 33 %   B. 25 %   C. 5 %

**2** Omar räknade så här: "I en påse finns 8 röda och 12 gula kulor. Andelen röda = 8/12 = 2/3 ≈ 67 %." Vad är fel? [H 5041, H 5042–5043]

A. Inget är fel.   B. Han har förkortat fel.   C. Han har delat med de gula kulorna i stället för med alla kulor.

**3** Sara räknade så här: "Andelen = 7/25 = 7/100 = 7 %." Vad är fel? [E 16]

A. Hon har förkortat i stället för att förlänga.   B. Hon har förlängt nämnaren men inte täljaren.   C. Inget är fel.

**4** Lag A vann 32 av 64 matcher. Lag B vann 36 av 72 matcher. Kim säger att lag B var bäst, eftersom de vann fler matcher. Vad är fel? [G 4269, H 5032]

Lag A: Andelen = ____ = ____ = ____ = ____ %

Lag B: Andelen = ____ = ____ = ____ = ____ %

A. Inget är fel.   B. Man ska jämföra andelarna, och de är lika stora.   C. Lag A var bäst.

## Blad 3B

**1** Elsa räknade så här: "Av 40 elever är 8 pojkar. Andelen pojkar = 8/32 = 1/4 = 0,25 = 25 %." [H 5041, E 16]

a) Vad är fel?

A. Hon har räknat med flickorna som det hela.   B. Hon har förkortat fel.   C. Inget är fel.

b) Hur många procent av eleverna är pojkar?

A. 20 %   B. 25 %   C. 8 %

**2** Leo räknade så här: "I en låda finns 18 blå och 32 vita pennor. Andelen blå = 18/32 ≈ 56 %." Vad är fel? [H 5041, H 5042–5043]

A. Han har delat med de vita pennorna i stället för med alla pennor.   B. Han har förkortat fel.   C. Inget är fel.

**3** Sara räknade så här: "Andelen = 42/700 = 42/100 = 42 %." Vad är fel? [E 16]

A. Hon har förkortat nämnaren men inte täljaren.   B. Hon har förlängt i stället för att förkorta.   C. Inget är fel.

**4** Ida fick 30 av 50 poäng på prov 1 och 20 av 25 poäng på prov 2. Hon säger att prov 1 gick bäst, eftersom hon fick fler poäng. Vad är fel? [G 4269, H 5032]

Prov 1: Andelen = ____ = ____ = ____ = ____ %

Prov 2: Andelen = ____ = ____ = ____ = ____ %

A. Inget är fel.   B. Prov 2 gick bäst, för andelen är större.   C. Proven gick lika bra.

### Facit Blad 3

**Blad 3A**

**1** a) A  b) B (5/20 = 1/4 = 0,25 = 25 %)

**2** C (8 + 12 = 20 kulor. 8/20 = 2/5 = 0,4 = 40 %)

**3** B (7/25 = 28/100 = 28 %)

**4** B. Lag A: 32/64 = 1/2 = 0,5 = 50 %. Lag B: 36/72 = 1/2 = 0,5 = 50 %.

**Blad 3B**

**1** a) A  b) A (8/40 = 1/5 = 0,2 = 20 %)

**2** A (18 + 32 = 50 pennor. 18/50 = 36/100 = 36 %)

**3** A (42/700 = 6/100 = 6 %)

**4** B. Prov 1: 30/50 = 60/100 = 60 %. Prov 2: 20/25 = 80/100 = 80 %.

## Jämföra och hitta felet, Test 1

Miniräknare: av.

**1** Vilken andel är minst? [Blad 1]

A: 2 av 20   Andelen = ____ = ____ = ____ = ____ %

B: 25 av 50   Andelen = ____ = ____ = ____ = ____ %

C: 16 av 64   Andelen = ____ = ____ = ____ = ____ %

Svar: A   B   C

**2** I en grupp finns 10 pojkar och 15 flickor. Fyra elever räknade ut hur många procent av gruppen som är pojkar. Vem har räknat rätt? [Blad 2]

A Ida: Andelen = 10/15 = 2/3 ≈ 0,67 = 67 %

B Omar: Andelen = 10/25 = 10/100 = 10 %

C Sara: Andelen = 10/25 = 40/100 = 40 %

D Leo: Andelen = 10 %, eftersom det är 10 pojkar.

**3** Omar räknade så här: "10 av 50 är 10 %." Vad är fel? [Blad 3]

A. Han har skrivit delen som procent.   B. Han har förkortat fel.   C. Inget är fel.

### Facit Test 1

**1** A: 2/20 = 10/100 = 10 %. B: 25/50 = 50/100 = 50 %. C: 16/64 = 1/4 = 0,25 = 25 %. Svar: A

**2** C. Felalternativen är vanliga elevfel: - A: fel helhet. Ida delar pojkarna med flickorna (delen genom resten) i stället för med alla 25 elever. - B: Omar förlänger bara nämnaren (25 · 4 = 100) men inte täljaren. - D: Leo skriver antalet pojkar (delen) som procent.

**3** A (10/50 = 20/100 = 20 %)

## Metodträning

A7:s uppgifter nr 1, 3, 4, 6, 7, som loggar på momentets löv.

### A7 Jämföra två andelar, uppgifterna för Jämföra och hitta felet

Uppgifterna är A7 nr 1, 3, 4, 6 och 7 i den kontrollerade filen, ordagrant. De loggar på momentets löv.

**Talregler.** Bara författade uppgifter. Eleven skriver först varje andel i procent med svarsraden och väljer sedan alternativ. Andelarna skiljer sig med 1–2 procentenheter, eller är lika, så att svaret inte går att se utan att räkna. Alternativet "lika" finns med och är ibland rätt.

1. Saga gjorde mål på 19 av 25 straffar. Omar gjorde mål på 15 av 20 straffar. [G 4269]

Saga: Andelen = ____ = ____ = ____ = ____ %
Omar: Andelen = ____ = ____ = ____ = ____ %

Vem var bäst?   A Saga   B Omar   C De var lika bra

2. Kim fick 42 av 50 poäng på ett prov och 168 av 200 poäng på ett annat. [H 5032]

Prov 1: Andelen = ____ = ____ = ____ = ____ %
Prov 2: Andelen = ____ = ____ = ____ = ____ %

På vilket prov lyckades Kim bäst?   A Prov 1   B Prov 2   C Lika bra på båda

3. Vilken andel är störst? [D 13, G 4104]

A: 30 av 200   Andelen = ____ = ____ = ____ = ____ %
B: 4 av 25   Andelen = ____ = ____ = ____ = ____ %
C: 42 av 300   Andelen = ____ = ____ = ____ = ____ %

Svar: A   B   C

4. Lag A vann 9 av 12 matcher. Lag B vann 19 av 25 matcher. [G 4140]

Lag A: Andelen = ____ = ____ = ____ = ____ %
Lag B: Andelen = ____ = ____ = ____ = ____ %

Vilket lag vann störst andel av matcherna?   A Lag A   B Lag B   C Lika stor andel

5. Vilken andel är minst? [D 13]

A: 21 av 28   Andelen = ____ = ____ = ____ = ____ %
B: 37 av 50   Andelen = ____ = ____ = ____ = ____ %
C: 19 av 25   Andelen = ____ = ____ = ____ = ____ %

Svar: A   B   C

**Facit**
1. Saga: 19/25 = 76/100 = 76 %. Omar: 15/20 = 3/4 = 0,75 = 75 %. Svar: A
2. Prov 1: 42/50 = 84/100 = 84 %. Prov 2: 168/200 = 84/100 = 84 %. Svar: C
3. A: 30/200 = 15/100 = 15 %. B: 4/25 = 16/100 = 16 %. C: 42/300 = 14/100 = 14 %. Svar: B
4. Lag A: 9/12 = 3/4 = 0,75 = 75 %. Lag B: 19/25 = 76/100 = 76 %. Svar: B
5. A: 21/28 = 3/4 = 0,75 = 75 %. B: 37/50 = 74/100 = 74 %. C: 19/25 = 76/100 = 76 %. Svar: B

# Moment 6 Andelen med miniräknare (F i åk 7, kärna i åk 8)

Löv: `proc-andelmr:rakna` (nytt).

## Stöd: Byta form

Procentens stöddokument "Byta form" (k4-procent-stod-byta-form.md) står först under Uppgifter, aldrig låst, som i dag.

## Blad 1A

Miniräknare: på.

Hur många procent är … Använd miniräknaren.

**1** Svara i hela procent [7:H 5049–5056, J 855, J exempel s. 172]

a) 7 av 23?   Andelen = ____ ≈ ____ = ____ %

b) 15 av 41?   Andelen = ____ ≈ ____ = ____ %

c) 29 av 67?   Andelen = ____ ≈ ____ = ____ %

d) 11 av 57?   Andelen = ____ ≈ ____ = ____ %

e) 52 av 73?   Andelen = ____ ≈ ____ = ____ %

f) 38 av 91?   Andelen = ____ ≈ ____ = ____ %

**2** Svara i procent med en decimal [J 852–853, J exempel s. 171]

a) 9 av 31?   Andelen = ____ ≈ ____ = ____ %

b) 23 av 47?   Andelen = ____ ≈ ____ = ____ %

c) 17 av 53?   Andelen = ____ ≈ ____ = ____ %

d) 44 av 59?   Andelen = ____ ≈ ____ = ____ %

e) 61 av 83?   Andelen = ____ ≈ ____ = ____ %

f) 26 av 97?   Andelen = ____ ≈ ____ = ____ %

**3** Blandat [J 857, 7:G 4145, L blå 14–16]

a) 34 av 79? Svara i hela procent.   Andelen = ____ ≈ ____ = ____ %

b) 58 av 137? Svara i procent med en decimal.   Andelen = ____ ≈ ____ = ____ %

c) 125 av 189? Svara i hela procent.   Andelen = ____ ≈ ____ = ____ %

d) 47 av 213? Svara i procent med en decimal.   Andelen = ____ ≈ ____ = ____ %

e) 93 av 241? Svara i hela procent.   Andelen = ____ ≈ ____ = ____ %

f) 16 av 71? Svara i procent med en decimal.   Andelen = ____ ≈ ____ = ____ %

g) 210 av 347? Svara i hela procent.   Andelen = ____ ≈ ____ = ____ %

h) 77 av 163? Svara i procent med en decimal.   Andelen = ____ ≈ ____ = ____ %

## Blad 1B

Miniräknare: på.

Hur många procent är … Använd miniräknaren.

**1** Svara i hela procent [7:H 5049–5056, J 855, J exempel s. 172]

a) 8 av 27?   Andelen = ____ ≈ ____ = ____ %

b) 13 av 37?   Andelen = ____ ≈ ____ = ____ %

c) 31 av 69?   Andelen = ____ ≈ ____ = ____ %

d) 12 av 61?   Andelen = ____ ≈ ____ = ____ %

e) 49 av 71?   Andelen = ____ ≈ ____ = ____ %

f) 41 av 89?   Andelen = ____ ≈ ____ = ____ %

**2** Svara i procent med en decimal [J 852–853, J exempel s. 171]

a) 57 av 77?   Andelen = ____ ≈ ____ = ____ %

b) 27 av 43?   Andelen = ____ ≈ ____ = ____ %

c) 14 av 51?   Andelen = ____ ≈ ____ = ____ %

d) 39 av 58?   Andelen = ____ ≈ ____ = ____ %

e) 64 av 87?   Andelen = ____ ≈ ____ = ____ %

f) 25 av 93?   Andelen = ____ ≈ ____ = ____ %

**3** Blandat [J 857, 7:G 4145, L blå 14–16]

a) 36 av 83? Svara i hela procent.   Andelen = ____ ≈ ____ = ____ %

b) 63 av 142? Svara i procent med en decimal.   Andelen = ____ ≈ ____ = ____ %

c) 131 av 196? Svara i hela procent.   Andelen = ____ ≈ ____ = ____ %

d) 52 av 229? Svara i procent med en decimal.   Andelen = ____ ≈ ____ = ____ %

e) 88 av 251? Svara i hela procent.   Andelen = ____ ≈ ____ = ____ %

f) 19 av 67? Svara i procent med en decimal.   Andelen = ____ ≈ ____ = ____ %

g) 205 av 331? Svara i hela procent.   Andelen = ____ ≈ ____ = ____ %

h) 81 av 173? Svara i procent med en decimal.   Andelen = ____ ≈ ____ = ____ %

### Facit Blad 1

**Blad 1A**

**1**

a) 7/23 ≈ 0,30 = 30 %  (visning 0,3043…)  
b) 15/41 ≈ 0,37 = 37 %  (visning 0,3658…)  
c) 29/67 ≈ 0,43 = 43 %  (visning 0,4328…)  
d) 11/57 ≈ 0,19 = 19 %  (visning 0,1929…)  
e) 52/73 ≈ 0,71 = 71 %  (visning 0,7123…)  
f) 38/91 ≈ 0,42 = 42 %  (visning 0,4175…)  

**2**

a) 9/31 ≈ 0,290 = 29,0 %  (visning 0,2903…)  
b) 23/47 ≈ 0,489 = 48,9 %  (visning 0,4893…)  
c) 17/53 ≈ 0,321 = 32,1 %  (visning 0,3207…)  
d) 44/59 ≈ 0,746 = 74,6 %  (visning 0,7457…)  
e) 61/83 ≈ 0,735 = 73,5 %  (visning 0,7349…)  
f) 26/97 ≈ 0,268 = 26,8 %  (visning 0,2680…)  

**3**

a) 34/79 ≈ 0,43 = 43 %  (visning 0,4303…)  
b) 58/137 ≈ 0,423 = 42,3 %  (visning 0,4233…)  
c) 125/189 ≈ 0,66 = 66 %  (visning 0,6613…)  
d) 47/213 ≈ 0,221 = 22,1 %  (visning 0,2206…)  
e) 93/241 ≈ 0,39 = 39 %  (visning 0,3858…)  
f) 16/71 ≈ 0,225 = 22,5 %  (visning 0,2253…)  
g) 210/347 ≈ 0,61 = 61 %  (visning 0,6051…)  
h) 77/163 ≈ 0,472 = 47,2 %  (visning 0,4723…)

**Blad 1B**

**1**

a) 8/27 ≈ 0,30 = 30 %  (visning 0,2962…)  
b) 13/37 ≈ 0,35 = 35 %  (visning 0,3513…)  
c) 31/69 ≈ 0,45 = 45 %  (visning 0,4492…)  
d) 12/61 ≈ 0,20 = 20 %  (visning 0,1967…)  
e) 49/71 ≈ 0,69 = 69 %  (visning 0,6901…)  
f) 41/89 ≈ 0,46 = 46 %  (visning 0,4606…)  

**2**

a) 57/77 ≈ 0,740 = 74,0 %  (visning 0,7402…)  
b) 27/43 ≈ 0,628 = 62,8 %  (visning 0,6279…)  
c) 14/51 ≈ 0,275 = 27,5 %  (visning 0,2745…)  
d) 39/58 ≈ 0,672 = 67,2 %  (visning 0,6724…)  
e) 64/87 ≈ 0,736 = 73,6 %  (visning 0,7356…)  
f) 25/93 ≈ 0,269 = 26,9 %  (visning 0,2688…)  

**3**

a) 36/83 ≈ 0,43 = 43 %  (visning 0,4337…)  
b) 63/142 ≈ 0,444 = 44,4 %  (visning 0,4436…)  
c) 131/196 ≈ 0,67 = 67 %  (visning 0,6683…)  
d) 52/229 ≈ 0,227 = 22,7 %  (visning 0,2270…)  
e) 88/251 ≈ 0,35 = 35 %  (visning 0,3505…)  
f) 19/67 ≈ 0,284 = 28,4 %  (visning 0,2835…)  
g) 205/331 ≈ 0,62 = 62 %  (visning 0,6193…)  
h) 81/173 ≈ 0,468 = 46,8 %  (visning 0,4682…)

## Blad 2A

Miniräknare: på.

**1** På en skola går 287 elever. 112 av dem äter frukost i skolan varje dag. Hur många procent av eleverna äter frukost i skolan? Svara i hela procent. [7:G 4136, 7:C röd 31]

Andelen = ____ ≈ ____ = ____ %

**2** Ett dygn har 24 timmar. Ella är i skolan 7 timmar. Hur många procent av dygnet är hon i skolan? Svara i procent med en decimal. [H avs. 4 uppg. 11]

Andelen = ____ ≈ ____ = ____ %

**3** En flaska rymmer 1,5 liter. Leo har druckit 4 dl. Hur många procent av flaskan har han druckit? Svara i hela procent. [I 2054, 7:E 14]

Andelen = ____ ≈ ____ = ____ %

**4** En kommun har 36 450 invånare. 8 917 av dem är under 18 år. Hur många procent av invånarna är under 18 år? Svara i procent med en decimal. [7:D 15]

Andelen = ____ ≈ ____ = ____ %

**5** En fotbollsspelare sköt 34 skott på mål under säsongen. 13 av skotten blev mål. Hur många procent av skotten blev mål? Svara i hela procent. [7:G 4140]

Andelen = ____ ≈ ____ = ____ %

**6** En promenad är 3 km lång. 850 m av promenaden går genom skog. Hur många procent av promenaden går genom skog? Svara i procent med en decimal. [J 880, K 4214]

Andelen = ____ ≈ ____ = ____ %

**7** En film är 1 timme och 52 minuter lång. Förtexterna är 9 minuter. Hur många procent av filmen är förtexter? Svara i hela procent. [H avs. 4 uppg. 12]

Andelen = ____ ≈ ____ = ____ %

**8** En konsert hade 12 480 besökare. 3 155 av dem köpte biljett vid entrén. Hur många procent av besökarna köpte biljett vid entrén? Svara i hela procent. [7:D 9–10]

Andelen = ____ ≈ ____ = ____ %

**9** En klass samlade in 1 340 kr till klassresan. 285 kr kom från en loppis. Hur många procent av pengarna kom från loppisen? Svara i procent med en decimal. [7:F exempel s. 164]

Andelen = ____ ≈ ____ = ____ %

**10** Ett rep är 4,5 m långt. Sam klipper av 70 cm. Hur många procent av repet klipper han av? Svara i procent med en decimal. [J 880, K 4226]

Andelen = ____ ≈ ____ = ____ %

## Blad 2B

Miniräknare: på.

**1** På en skola går 311 elever. 135 av dem spelar ett instrument. Hur många procent av eleverna spelar ett instrument? Svara i hela procent. [7:G 4136, 7:C röd 31]

Andelen = ____ ≈ ____ = ____ %

**2** Ett dygn har 24 timmar. Noah vandrar 13 timmar under ett dygn. Hur många procent av dygnet vandrar han? Svara i procent med en decimal. [H avs. 4 uppg. 11]

Andelen = ____ ≈ ____ = ____ %

**3** En termos rymmer 1,4 liter. Maja häller upp 5 dl. Hur många procent av termosen häller hon upp? Svara i hela procent. [I 2054, 7:E 14]

Andelen = ____ ≈ ____ = ____ %

**4** En kommun har 41 830 invånare. 9 476 av dem är över 65 år. Hur många procent av invånarna är över 65 år? Svara i procent med en decimal. [7:D 15]

Andelen = ____ ≈ ____ = ____ %

**5** En basketspelare kastade 47 straffkast under säsongen. 17 av kasten gick i korgen. Hur många procent av kasten gick i korgen? Svara i hela procent. [7:G 4140]

Andelen = ____ ≈ ____ = ____ %

**6** En cykeltur är 3,5 km lång. 1 150 m av turen går längs ån. Hur många procent av turen går längs ån? Svara i procent med en decimal. [J 880, K 4214]

Andelen = ____ ≈ ____ = ____ %

**7** En film är 1 timme och 47 minuter lång. Förtexterna är 6 minuter. Hur många procent av filmen är förtexter? Svara i hela procent. [H avs. 4 uppg. 12]

Andelen = ____ ≈ ____ = ____ %

**8** En fotbollsmatch hade 9 740 åskådare. 2 386 av dem satt på ståplatsläktaren. Hur många procent av åskådarna satt på ståplatsläktaren? Svara i hela procent. [7:D 9–10]

Andelen = ____ ≈ ____ = ____ %

**9** En klass samlade in 1 560 kr till klassresan. 347 kr kom från en kakförsäljning. Hur många procent av pengarna kom från kakförsäljningen? Svara i procent med en decimal. [7:F exempel s. 164]

Andelen = ____ ≈ ____ = ____ %

**10** Ett rep är 6,5 m långt. Ali klipper av 85 cm. Hur många procent av repet klipper han av? Svara i procent med en decimal. [J 880, K 4226]

Andelen = ____ ≈ ____ = ____ %

### Facit Blad 2

**Blad 2A**

**1** 112/287 ≈ 0,39 = 39 %  (visning 0,3902…)

**2** Ett dygn = 24 h. 7/24 ≈ 0,292 = 29,2 %  (visning 0,2916…)

**3** 1,5 liter = 15 dl. 4/15 ≈ 0,27 = 27 %  (visning 0,2666…)

**4** 8917/36450 ≈ 0,245 = 24,5 %  (visning 0,2446…)

**5** 13/34 ≈ 0,38 = 38 %  (visning 0,3823…)

**6** 3 km = 3 000 m. 850/3000 ≈ 0,283 = 28,3 %  (visning 0,2833…)

**7** 1 h 52 min = 112 min. 9/112 ≈ 0,08 = 8 %  (visning 0,0803…)

**8** 3155/12480 ≈ 0,25 = 25 %  (visning 0,2528…)

**9** 285/1340 ≈ 0,213 = 21,3 %  (visning 0,2126…)

**10** 4,5 m = 450 cm. 70/450 ≈ 0,156 = 15,6 %  (visning 0,1555…)

**Blad 2B**

**1** 135/311 ≈ 0,43 = 43 %  (visning 0,4340…)

**2** Ett dygn = 24 h. 13/24 ≈ 0,542 = 54,2 %  (visning 0,5416…)

**3** 1,4 liter = 14 dl. 5/14 ≈ 0,36 = 36 %  (visning 0,3571…)

**4** 9476/41830 ≈ 0,227 = 22,7 %  (visning 0,2265…)

**5** 17/47 ≈ 0,36 = 36 %  (visning 0,3617…)

**6** 3,5 km = 3 500 m. 1150/3500 ≈ 0,329 = 32,9 %  (visning 0,3285…)

**7** 1 h 47 min = 107 min. 6/107 ≈ 0,06 = 6 %  (visning 0,0560…)

**8** 2386/9740 ≈ 0,24 = 24 %  (visning 0,2449…)

**9** 347/1560 ≈ 0,222 = 22,2 %  (visning 0,2224…)

**10** 6,5 m = 650 cm. 85/650 ≈ 0,131 = 13,1 %  (visning 0,1307…)

## Blad 3A

Miniräknare: på.

**1** I en påse finns 14 röda, 22 gula och 9 gröna kulor. Hur många procent av kulorna är gula? Svara i hela procent. [J 845, L blå 25–26]

Andelen = ____ ≈ ____ = ____ %

**2** Tabellen visar hur eleverna i årskurs 8 tar sig till skolan. [I 2050b, L röd exempel]

| Sätt | Antal elever |
|---|---|
| Buss | 47 |
| Cykel | 38 |
| Går | 29 |
| Bil | 12 |

Hur många procent av eleverna cyklar? Svara i procent med en decimal.

Andelen = ____ ≈ ____ = ____ %

**3** Ett skogsområde är 630 hektar. 283 hektar är granskog och 154 hektar är tallskog. Resten är lövskog. Hur många procent av området är lövskog? Svara i hela procent. [J 843c]

Andelen = ____ ≈ ____ = ____ %

**4** I en klubb finns 38 medlemmar. 15 av dem är flickor. Sedan börjar 7 nya flickor och 3 nya pojkar i klubben. Hur många procent av medlemmarna är flickor nu? Svara i procent med en decimal. [I 2190, J 863]

Andelen = ____ ≈ ____ = ____ %

**5** I valet till elevrådet fick Alva 92 röster, Omar 49 röster och Leo 38 röster. [J 849–851, L röd 1–2]

a) Hur många procent av rösterna fick var och en? Svara i hela procent.

Alva: Andelen = ____ ≈ ____ = ____ %

Omar: Andelen = ____ ≈ ____ = ____ %

Leo: Andelen = ____ ≈ ____ = ____ %

b) Lägg ihop dina tre svar. Vilket påstående stämmer?

A. Summan blir exakt 100 %, eftersom alla röster är med.   B. Summan blir inte exakt 100 %, eftersom procenten är avrundade.   C. Summan blir inte 100 %, eftersom någon har räknat fel.

**6** Alva fick 41 av 58 poäng på det första provet och 53 av 77 poäng på det andra provet. Svara i hela procent. [7:G 4269, 7:H 5032]

Prov 1: Andelen = ____ ≈ ____ = ____ %

Prov 2: Andelen = ____ ≈ ____ = ____ %

På vilket prov lyckades Alva bäst?

A. Prov 1   B. Prov 2   C. Lika bra på båda

**7** I klass 8A cyklar 38 av 79 elever till skolan. I klass 8B cyklar 40 av 84 elever. Svara i procent med en decimal. [L 31–34, 7:H 5031]

8A: Andelen = ____ ≈ ____ = ____ %

8B: Andelen = ____ ≈ ____ = ____ %

a) I vilken klass är andelen som cyklar störst?

A. 8A   B. 8B   C. Andelen är lika stor

b) Sant eller falskt? Avrundat till hela procent är andelarna lika stora.

Sant   Falskt

**8** Hur många procent är 31 av 86? Svara i hela procent. [författad]

Noah räknar så här: 31/86 = 0,3604… ≈ 0,4 = 40 %

a) Vad är fel?

A. Nämnaren är en del i stället för det hela.   B. Kvoten är avrundad till för få decimaler.   C. Kvoten är avrundad nedåt i stället för uppåt.   D. Enheten är omgjord fel.

b) Räkna rätt.

Andelen = ____ ≈ ____ = ____ %

**9** Hur många procent är 35 minuter av 1,5 timmar? Svara i hela procent. [7:E 16, H avs. 4 uppg. 11–12]

Leo räknar så här: 35/150 = 0,2333… ≈ 0,23 = 23 %

a) Vad är fel?

A. Nämnaren är en del i stället för det hela.   B. Kvoten är avrundad till för få decimaler.   C. Kvoten är avrundad nedåt i stället för uppåt.   D. Enheten är omgjord fel.

b) Räkna rätt.

Andelen = ____ ≈ ____ = ____ %

**10** I en påse finns 17 röda och 29 blå kulor. Maja räknar ut hur många procent av kulorna som är röda. Svara i hela procent. [7:H 5041, 7:E 16]

Maja räknar så här: 17/29 = 0,5862… ≈ 0,59 = 59 %

a) Vad är fel?

A. Nämnaren är en del i stället för det hela.   B. Kvoten är avrundad till för få decimaler.   C. Kvoten är avrundad nedåt i stället för uppåt.   D. Enheten är omgjord fel.

b) Räkna rätt.

Andelen = ____ ≈ ____ = ____ %

**11** Hur många procent är 37 av 106? Svara i hela procent. [författad]

Sara räknar så här: 37/106 = 0,3490… ≈ 0,34 = 34 %

a) Vad är fel?

A. Nämnaren är en del i stället för det hela.   B. Kvoten är avrundad till för få decimaler.   C. Kvoten är avrundad nedåt i stället för uppåt.   D. Enheten är omgjord fel.

b) Räkna rätt.

Andelen = ____ ≈ ____ = ____ %

**12** Hur många procent är 67 av 152? Svara i procent med en decimal. [spiral blad 1, J 857]

Andelen = ____ ≈ ____ = ____ %

## Blad 3B

Miniräknare: på.

**1** I en skål finns 17 äpplen, 12 päron och 26 plommon. Hur många procent av frukterna är päron? Svara i hela procent. [J 845, L blå 25–26]

Andelen = ____ ≈ ____ = ____ %

**2** Tabellen visar hur eleverna i årskurs 8 tar sig till skolan. [I 2050b, L röd exempel]

| Sätt | Antal elever |
|---|---|
| Buss | 52 |
| Cykel | 33 |
| Går | 41 |
| Bil | 9 |

Hur många procent av eleverna går? Svara i procent med en decimal.

Andelen = ____ ≈ ____ = ____ %

**3** Ett odlingsområde är 520 hektar. 197 hektar är vete och 168 hektar är korn. Resten är havre. Hur många procent av området är havre? Svara i hela procent. [J 843c]

Andelen = ____ ≈ ____ = ____ %

**4** I en kör sjunger 43 personer. 17 av dem är män. Sedan slutar 4 män, och 6 nya kvinnor börjar i kören. Hur många procent av sångarna är män nu? Svara i procent med en decimal. [I 2190, J 863]

Andelen = ____ ≈ ____ = ____ %

**5** I valet till elevrådet fick Ella 115 röster, Ali 66 röster och Vera 42 röster. [J 849–851, L röd 1–2]

a) Hur många procent av rösterna fick var och en? Svara i hela procent.

Ella: Andelen = ____ ≈ ____ = ____ %

Ali: Andelen = ____ ≈ ____ = ____ %

Vera: Andelen = ____ ≈ ____ = ____ %

b) Lägg ihop dina tre svar. Vilket påstående stämmer?

A. Summan blir exakt 100 %, eftersom alla röster är med.   B. Summan blir inte exakt 100 %, eftersom procenten är avrundade.   C. Summan blir inte 100 %, eftersom någon har räknat fel.

**6** Omar fick 37 av 52 poäng på det första provet och 45 av 67 poäng på det andra provet. Svara i hela procent. [7:G 4269, 7:H 5032]

Prov 1: Andelen = ____ ≈ ____ = ____ %

Prov 2: Andelen = ____ ≈ ____ = ____ %

På vilket prov lyckades Omar bäst?

A. Prov 1   B. Prov 2   C. Lika bra på båda

**7** I klass 8A spelar 23 av 58 elever ett instrument. I klass 8B spelar 27 av 67 elever ett instrument. Svara i procent med en decimal. [L 31–34, 7:H 5031]

8A: Andelen = ____ ≈ ____ = ____ %

8B: Andelen = ____ ≈ ____ = ____ %

a) I vilken klass är andelen som spelar ett instrument störst?

A. 8A   B. 8B   C. Andelen är lika stor

b) Sant eller falskt? Avrundat till hela procent är andelarna lika stora.

Sant   Falskt

**8** Hur många procent är 41 av 118? Svara i hela procent. [författad]

Kim räknar så här: 41/118 = 0,3474… ≈ 0,34 = 34 %

a) Vad är fel?

A. Nämnaren är en del i stället för det hela.   B. Kvoten är avrundad till för få decimaler.   C. Kvoten är avrundad nedåt i stället för uppåt.   D. Enheten är omgjord fel.

b) Räkna rätt.

Andelen = ____ ≈ ____ = ____ %

**9** I en klass finns 13 flickor och 18 pojkar. Elias räknar ut hur många procent av eleverna som är flickor. Svara i hela procent. [7:H 5041, 7:E 16]

Elias räknar så här: 13/18 = 0,7222… ≈ 0,72 = 72 %

a) Vad är fel?

A. Nämnaren är en del i stället för det hela.   B. Kvoten är avrundad till för få decimaler.   C. Kvoten är avrundad nedåt i stället för uppåt.   D. Enheten är omgjord fel.

b) Räkna rätt.

Andelen = ____ ≈ ____ = ____ %

**10** Hur många procent är 45 minuter av 1,4 timmar? Svara i hela procent. [7:E 16, H avs. 4 uppg. 11–12]

Vera räknar så här: 45/140 = 0,3214… ≈ 0,32 = 32 %

a) Vad är fel?

A. Nämnaren är en del i stället för det hela.   B. Kvoten är avrundad till för få decimaler.   C. Kvoten är avrundad nedåt i stället för uppåt.   D. Enheten är omgjord fel.

b) Räkna rätt.

Andelen = ____ ≈ ____ = ____ %

**11** Hur många procent är 47 av 109? Svara i hela procent. [författad]

Ida räknar så här: 47/109 = 0,4311… ≈ 0,4 = 40 %

a) Vad är fel?

A. Nämnaren är en del i stället för det hela.   B. Kvoten är avrundad till för få decimaler.   C. Kvoten är avrundad nedåt i stället för uppåt.   D. Enheten är omgjord fel.

b) Räkna rätt.

Andelen = ____ ≈ ____ = ____ %

**12** Hur många procent är 59 av 143? Svara i procent med en decimal. [spiral blad 1, J 857]

Andelen = ____ ≈ ____ = ____ %

### Facit Blad 3

**Blad 3A**

**1** Det hela = 14 + 22 + 9 = 45. 22/45 ≈ 0,49 = 49 %  (visning 0,4888…)

**2** Det hela = 47 + 38 + 29 + 12 = 126. 38/126 ≈ 0,302 = 30,2 %  (visning 0,3015…)

**3** Resten = 630 − 283 − 154 = 193. 193/630 ≈ 0,31 = 31 %  (visning 0,3063…)

**4** Flickor: 15 + 7 = 22. Alla: 38 + 7 + 3 = 48. 22/48 ≈ 0,458 = 45,8 %  (visning 0,4583…)

**5** a) Det hela = 92 + 49 + 38 = 179.  
Alva: 92/179 ≈ 0,51 = 51 %  (visning 0,5139…)  
Omar: 49/179 ≈ 0,27 = 27 %  (visning 0,2737…)  
Leo: 38/179 ≈ 0,21 = 21 %  (visning 0,2122…)  
b) B (summan blir 99 %)

**6** Prov 1: 41/58 ≈ 0,71 = 71 %  (visning 0,7068…)  Prov 2: 53/77 ≈ 0,69 = 69 %  (visning 0,6883…)  
A

**7** 8A: 38/79 ≈ 0,481 = 48,1 %  (visning 0,4810…)  8B: 40/84 ≈ 0,476 = 47,6 %  (visning 0,4761…)  
a) A  b) Sant (48 % och 48 %)

**8** a) B  b) 31/86 ≈ 0,36 = 36 %  (visning 0,3604…)
**9** a) D  b) 1,5 h = 90 min. 35/90 ≈ 0,39 = 39 %  (visning 0,3888…)
**10** a) A  b) 17/46 ≈ 0,37 = 37 %  (visning 0,3695…)
**11** a) C  b) 37/106 ≈ 0,35 = 35 %  (visning 0,3490…)




**12** 67/152 ≈ 0,441 = 44,1 %  (visning 0,4407…)

**Blad 3B**

**1** Det hela = 17 + 12 + 26 = 55. 12/55 ≈ 0,22 = 22 %  (visning 0,2181…)

**2** Det hela = 52 + 33 + 41 + 9 = 135. 41/135 ≈ 0,304 = 30,4 %  (visning 0,3037…)

**3** Resten = 520 − 197 − 168 = 155. 155/520 ≈ 0,30 = 30 %  (visning 0,2980…)

**4** Män: 17 − 4 = 13. Alla: 43 − 4 + 6 = 45. 13/45 ≈ 0,289 = 28,9 %  (visning 0,2888…)

**5** a) Det hela = 115 + 66 + 42 = 223.  
Ella: 115/223 ≈ 0,52 = 52 %  (visning 0,5156…)  
Ali: 66/223 ≈ 0,30 = 30 %  (visning 0,2959…)  
Vera: 42/223 ≈ 0,19 = 19 %  (visning 0,1883…)  
b) B (summan blir 101 %)

**6** Prov 1: 37/52 ≈ 0,71 = 71 %  (visning 0,7115…)  Prov 2: 45/67 ≈ 0,67 = 67 %  (visning 0,6716…)  
A

**7** 8A: 23/58 ≈ 0,397 = 39,7 %  (visning 0,3965…)  8B: 27/67 ≈ 0,403 = 40,3 %  (visning 0,4029…)  
a) B  b) Sant (40 % och 40 %)

**8** a) C  b) 41/118 ≈ 0,35 = 35 %  (visning 0,3474…)
**9** a) A  b) 13/31 ≈ 0,42 = 42 %  (visning 0,4193…)
**10** a) D  b) 1,4 h = 84 min. 45/84 ≈ 0,54 = 54 %  (visning 0,5357…)
**11** a) B  b) 47/109 ≈ 0,43 = 43 %  (visning 0,4311…)




**12** 59/143 ≈ 0,413 = 41,3 %  (visning 0,4125…)

## Andelen med miniräknare, Test 1

Miniräknare: på.

**1** Hur många procent är 15 av 116? Svara i hela procent. Använd miniräknaren. [Blad 1]

Andelen = ____ ≈ ____ = ____ %

**2** Hur många procent är 5 av 107? Svara i procent med en decimal. Använd miniräknaren. [Blad 1]

Andelen = ____ ≈ ____ = ____ %

**3** En klubb har 31 medlemmar. 26 av dem kom till årsmötet. Hur många procent av medlemmarna kom? Svara i hela procent. Använd miniräknaren. [Blad 2]

Andelen = ____ ≈ ____ = ____ %

**4** Lag A vann 53 av 91 matcher. Lag B vann 52 av 95 matcher. Svara i hela procent. Använd miniräknaren. [Blad 3]

Lag A: Andelen = ____ ≈ ____ = ____ %

Lag B: Andelen = ____ ≈ ____ = ____ %

Vilket lag vann störst andel av matcherna?

A. Lag A   B. Lag B   C. Lika stor andel

### Facit Test 1

**1** 15/116 ≈ 0,13 = 13 %  (visning 0,1293…)

**2** 5/107 ≈ 0,047 = 4,7 %  (visning 0,0467…)

**3** 26/31 ≈ 0,84 = 84 %  (visning 0,8387…)

**4** Lag A: 53/91 ≈ 0,58 = 58 %  (visning 0,5824…). Lag B: 52/95 ≈ 0,55 = 55 %  (visning 0,5474…). Svar: A

## Metodträning

Ingen metodträning finns för miniräknarbladen i dag (se Avvikelser).

---

## Kontroll med skript

- Facit: alla rader i blad (A och B), test och metodträning, 458 kedjor, är räknade med exakta bråk. Miniräknarraderna är kontrollerade mot avrundningen. Fel: inga.
- Skriptet läser inte enhetsbytena och summorna med ord efter talet, och inte heller två rader med två andelar efter kommatecken (dagens blad 7 nr 4 A och B). Det är enhetsbyten ("2 m = 20 dm", "1 h 52 min = 112 min") och summor med ord efter talet ("23 + 17 = 40 godkända"). De är kontrollerade för hand och kommer ordagrant ur de kontrollerade filerna.
- De flyttade uppgifterna står ordagrant med samma facit som i de kontrollerade filerna. Allt från dagens blad 1–7 (A och B), test 1, A1–A7 och miniräknarbladen finns kvar, och ingenting stryks.
- Nya tal: inget nytt bråk finns i sjuans Andelen (blad, test, metodträning, miniräknarbladen). Inget nytt bråk upprepas.
- Talreglerna hålls överallt. Förkorta ger 3–11 % (inte 10 %).
- Bråk från andra avsnitt återkommer (beslut 2026-12-22). De nya bråken (utom miniräknarens) finns därför i andra avsnitt, men inte på Andelens blad eller i testet.
- Undantag: Förkorta Blad 3B uppgift 3 (24/300 = 8 %) och Förkorta Test 1 uppgift 3 (44/400 = 11 %) använder bråk ur metodträningens A2-bank. Alla bråk inom talregeln som inte finns på Andelens blad, i testet eller i A2 var redan använda i de nya uppgifterna.

## Nytt och flyttat

**Nytt** (A och B, förlaga i hakparentes):
- M1 Blad 3 uppgift 3
- M1 Test 1 uppgift 3
- M2 Blad 3 uppgift 1
- M2 Blad 3 uppgift 2
- M2 Blad 3 uppgift 3
- M2 Test 1 uppgift 3
- M3 Blad 3 uppgift 1
- M3 Blad 3 uppgift 2
- M3 Blad 3 uppgift 3
- M3 Test 1 uppgift 2
- M3 Test 1 uppgift 3
- M5 Blad 1 uppgift 2
- M5 Blad 2 uppgift 2
- M5 Blad 2 uppgift 3
- M5 Blad 3 uppgift 4
- M5 Test 1 uppgift 1
- M5 Test 1 uppgift 3
- M6 Test 1 uppgift 1
- M6 Test 1 uppgift 2
- M6 Test 1 uppgift 3
- M6 Test 1 uppgift 4

Vad de nya uppgifterna är:
- **Förlänga Blad 3 uppgift 3:** hitta felet, där nämnaren är förlängd men inte täljaren.
- **Förkorta och Enklaste form Blad 3 uppgift 1–3:** jämföra två andelar, vilken av tre andelar som är störst, och hitta felet.
- **Testen i Förlänga, Förkorta och Enklaste form:** ett lästal eller en svårare uppgift där en nivå saknades.
- **Testet i Andelen med miniräknare:**
  - hela procent
  - en decimal
  - ett lästal
  - jämföra två andelar

**Flyttat** (variant A; variant B har samma fördelning):
- M1 Blad 1 uppgift 1 ← dagens 1:1
- M1 Blad 1 uppgift 2 ← dagens blad 1 nr 4 och blad 2 (1:4a, 1:4d, 2a, 2d, 2g, 2j)
- M1 Blad 1 uppgift 3 ← dagens 4:14
- M1 Blad 1 uppgift 4 ← dagens 5:14
- M1 Blad 2 uppgift 1 ← dagens 3:1
- M1 Blad 2 uppgift 2 ← dagens 3:11
- M1 Blad 2 uppgift 3 ← dagens 4:9
- M1 Blad 2 uppgift 4 ← dagens 5:11
- M1 Blad 3 uppgift 1 ← dagens 7:1
- M1 Blad 3 uppgift 2 ← dagens 7:2
- M1 Test 1 uppgift 1 ← dagens T1a
- M1 Test 1 uppgift 2 ← dagens T6
- M2 Blad 1 uppgift 1 ← dagens 1:2
- M2 Blad 1 uppgift 2 ← dagens blad 1 nr 4 och blad 2 (1:4b, 1:4e, 2b, 2e, 2h, 2k)
- M2 Blad 1 uppgift 3 ← dagens 4:13
- M2 Blad 1 uppgift 4 ← dagens 6:10
- M2 Blad 2 uppgift 1 ← dagens 3:4
- M2 Blad 2 uppgift 2 ← dagens 4:1
- M2 Blad 2 uppgift 3 ← dagens 5:1
- M2 Blad 2 uppgift 4 ← dagens 5:9
- M2 Blad 2 uppgift 5 ← dagens 5:7
- M2 Test 1 uppgift 1 ← dagens T1b
- M2 Test 1 uppgift 2 ← dagens T2
- M3 Blad 1 uppgift 1 ← dagens 1:3
- M3 Blad 1 uppgift 2 ← dagens blad 1 nr 4 och blad 2 (1:4c, 1:4f, 2c, 2f, 2i, 2l)
- M3 Blad 1 uppgift 3 ← dagens 5:13
- M3 Blad 2 uppgift 1 ← dagens 3:6
- M3 Blad 2 uppgift 2 ← dagens 4:5
- M3 Blad 2 uppgift 3 ← dagens 5:5
- M3 Blad 2 uppgift 4 ← dagens 3:8
- M3 Test 1 uppgift 1 ← dagens T1c
- M4 Blad 1 uppgift 1 ← dagens 3:2
- M4 Blad 1 uppgift 2 ← dagens 5:2
- M4 Blad 1 uppgift 3 ← dagens 4:6
- M4 Blad 1 uppgift 4 ← dagens 3:5
- M4 Blad 1 uppgift 5 ← dagens 4:8
- M4 Blad 1 uppgift 6 ← dagens 3:10
- M4 Blad 1 uppgift 7 ← dagens 4:3
- M4 Blad 1 uppgift 8 ← dagens 3:3
- M4 Blad 1 uppgift 9 ← dagens 3:9
- M4 Blad 1 uppgift 10 ← dagens 4:10
- M4 Blad 2 uppgift 1 ← dagens 3:7
- M4 Blad 2 uppgift 2 ← dagens 3:12
- M4 Blad 2 uppgift 3 ← dagens 4:2
- M4 Blad 2 uppgift 4 ← dagens 4:7
- M4 Blad 2 uppgift 5 ← dagens 4:11
- M4 Blad 2 uppgift 6 ← dagens 5:6
- M4 Blad 2 uppgift 7 ← dagens 4:12
- M4 Blad 2 uppgift 8 ← dagens 5:4
- M4 Blad 2 uppgift 9 ← dagens 5:10
- M4 Blad 2 uppgift 10 ← dagens 4:4
- M4 Blad 2 uppgift 11 ← dagens 5:3
- M4 Blad 3 uppgift 1 ← dagens 6:1
- M4 Blad 3 uppgift 2 ← dagens 6:2
- M4 Blad 3 uppgift 3 ← dagens 6:3
- M4 Blad 3 uppgift 4 ← dagens 6:4
- M4 Blad 3 uppgift 5 ← dagens 6:5
- M4 Blad 3 uppgift 6 ← dagens 6:6
- M4 Blad 3 uppgift 7 ← dagens 6:7
- M4 Blad 3 uppgift 8 ← dagens 6:8
- M4 Blad 3 uppgift 9 ← dagens 5:8
- M4 Blad 3 uppgift 10 ← dagens 5:12
- M4 Test 1 uppgift 1 ← dagens T3
- M4 Test 1 uppgift 2 ← dagens T7
- M4 Test 1 uppgift 3 ← dagens T4
- M4 Test 1 uppgift 4 ← dagens T5
- M5 Blad 1 uppgift 1 ← dagens 7:8
- M5 Blad 1 uppgift 3 ← dagens 7:3
- M5 Blad 1 uppgift 4 ← dagens 7:4
- M5 Blad 2 uppgift 1 ← dagens 6:9
- M5 Blad 3 uppgift 1 ← dagens 7:5
- M5 Blad 3 uppgift 2 ← dagens 7:6
- M5 Blad 3 uppgift 3 ← dagens 7:7
- M5 Test 1 uppgift 2 ← dagens T8
- M5 Blad 1–3 A och B ← miniräknarbladen 1–3 A och B, oförändrade

## Beslut (Joachim 2026-12-22)

1. Ja: `proc-andelforlanga:rakna`, `proc-andelforkorta:rakna`, `proc-andelenklast:rakna`, `proc-andelmr:rakna`.
2. Ja: eget löv för miniräknarmomentet.
3. Ja: ingen metodträning i miniräknarmomentet.
4. Ja: rutnätet och blad 7 nr 3–7 står i Lästal. Efter beslut 6 står blad 7 nr 3–7 i Jämföra och hitta felet.
5. Bråk från andra avsnitt får återkomma, men talregeln (3–11 %) bryts inte. 14 % och 16 % är utbytta mot 11 % och 8 %. Undantaget står under Kontroll.
6. Lästal är delat i två moment: Lästal (`proc-andelen:rakna`) och Jämföra och hitta felet (`proc-andeljamfor:rakna`, nytt), med Blad 1–3 och Test 1 var. Inget blad har mer än cirka 10 uppgifter.
