<!--
KÄLLA: procentchatten 2026-12-22 (ak7-procent-hela-k1-v2.md). Facit kontrollräknat av ramverkschatten 2026-12-22: 1110 led med exakta bråk (stegrader, Resten-raden, kedjor, miniräknarens ≈ och avkortning) i blad, test, metodträning och miniräknarbladen; avvikelserna är bara avsiktligt felaktiga uträkningar och felalternativ. Fel: inga.
ÄNDRINGAR: inga.
PLACERING: doc/innehall/ak7-procent-hela-k1.md (underlag för ak7/k4/det-hela; de gamla bladfilerna står kvar)
-->

# Procent åk 7 – Det hela i k1-formatet

Indelningen är densamma som i Delen (Joachim 2026-12-22): 1 %-steget, 10 %-steget, Procent som bråk, Lästal, Jämföra och hitta felet, och Det hela med miniräknare (F i åk 7, kärna i åk 8). Inget blad har mer än 10 uppgifter, utom miniräknarbladen, som är oförändrade. De kontrollräknade uppgifterna och talen står ordagrant. Bara det som saknas är nytt.

Beteckningar:
- [G 4181] = förlaga i boken, som förut.
- I tabellerna betyder "3:4" dagens blad 3 uppgift 4, "1:4c" dagens blad 1 uppgift 4 c) och "2e" dagens blad 2 e).
- "T3" är dagens Test 1 uppgift 3, och "T1a" är dess uppgift 1 a).
- "____" är en ruta. Hakparentesen visas inte för eleven.

Regler som förut:
- Sjuans metod och svarsrad exakt: den spegelvända stegraden `____ % = ____ | ____ % = ____ / ____ = ____ | 100 % = ____ · ____ = ____` (tre rader). Mittraden lämnas tom när procenttalet redan är ett steg. På lästalsbladen har raden en fjärde rad, `Resten = ____ − ____ = ____`, som lämnas tom när uppgiften inte frågar efter det som är kvar. I miniräknarmomentet är det den beslutade raden `____ % = ____ kr | 100 % = ____ / ____ ≈ ____ kr`.
- Ingen fritext och ingen stapelmodell. Miniräknare bara i moment 6.
- Löv, ett per moment:
  - 1 %-steget: `proc-helaenprocent:rakna` (nytt).
  - 10 %-steget: `proc-helatioprocent:rakna` (nytt).
  - Procent som bråk: `proc-helabrak:rakna` (nytt).
  - Lästal: `proc-hela:rakna` (finns; pluggen inför slutprovet i åk 8 loggar dit).
  - Jämföra och hitta felet: `proc-helajamfor:rakna` (nytt).
  - Det hela med miniräknare: `proc-helamr:rakna` (nytt; bladen loggar i dag på `proc-hela:rakna`).
  - Namnen följer Delens: ett ord efter `proc-`.

## 1 Analys

Böckernas typer är desamma som i dagens Det hela och i miniräknarbladen (analyserna där gäller oförändrade). Dagens blad fördelas som i Delen:
- Blad 1–2 ("p % är x, hur mycket är 100 %") delas efter steget i facit: 1 % i 1 %-steget, 10 % i 10 %-steget och övriga steg (2, 4, 5, 20, 25 och 50 %) i Procent som bråk.
- Lästalen där det hela söks (blad 3–5), också rabatt, figur och mätare, delas likadant efter steget, när A och B har samma steg.
- Det som är kvar (Resten-raden används) och lästalen där A och B har olika steg hamnar i Lästal.
- Dagens blad 6 nr 1–7 (tvåsteg) hamnar i Lästal Blad 3. Spiraluppgifterna (4:13, 4:14, 5:13, 5:14, 6:8) hamnar i sitt stegs Blad 1.
- Blad 7: flervalen och hitta felet med bråk (nr 1, 3, 4, 8) i Procent som bråk, flervalet via 10 % (nr 6) i 10 %-steget. Vem har räknat rätt (nr 2, olika steg i A och B), det som är kvar som flerval (nr 7, olika steg) och jämföra tre jackor (nr 5, blandade steg) i Jämföra och hitta felet.
- Miniräknarbladen är redan i k1-formatet (Blad 1 Metod, Blad 2 Lästal, Blad 3 Svårare) och står oförändrade.

Det som saknades:
- 1 %-steget Blad 3 Svårare helt (välj tecken, vilket hela är störst och hitta felet) och en testuppgift på Blad 3-nivå.
- 10 %-steget: välj tecken och hitta felet i Blad 3, och ett lästal och en uppgift på Blad 3-nivå i testet.
- Procent som bråk och Lästal: en testuppgift på Blad 3-nivå.
- Jämföra och hitta felet: Blad 1 helt (välj tecken och vilket hela är störst), en uppgift i Blad 2, två i Blad 3 och två testuppgifter.
- Hela testet i Det hela med miniräknare.

## 2 Täckning

Moment × Blad 1–3 och test (variant A; variant B har samma fördelning).

| Moment | Blad 1 Metod | Blad 2 Lästal | Blad 3 Svårare | Test 1 | Metodträning |
|---|---|---|---|---|---|
| 1 1 %-steget (`proc-helaenprocent:rakna`) | 1:1, blandat (1:4a, 2c, 2i), 4:13 | 3:5, 4:6, 4:11, 4:12 | ny, ny, ny | T1a, T2, ny | H1, H4 nr 6 |
| 2 10 %-steget (`proc-helatioprocent:rakna`) | 1:2, blandat (1:4b, 1:4f, 1:4h, 2d, 2g, 2j, 2l), 5:14 | 3:1, 3:3, 3:11, 4:1, 4:4, 4:10, 5:8, 5:11 | ny, ny, 7:6 | T1b, ny, ny | H2, H4 nr 1, 4, H6 nr 4, H7 nr 2 |
| 3 Procent som bråk (`proc-helabrak:rakna`) | 1:3, blandat (1:4c, 1:4d, 1:4e, 1:4g, 2a, 2b, 2e, 2f, 2h, 2k), 4:14, 5:13, 6:8 | 3:6, 3:8, 3:9, 4:8, 4:9, 5:3, 5:4, 5:5, 5:7, 5:9 | 7:1, 7:3, 7:4, 7:8 | T1c, T3, T4, T6, ny | H3, H4 nr 2, 3, 5, 7, 8, H6 nr 1–3, 5–8, H7 nr 1, 5, 6 |
| 4 Lästal (`proc-hela:rakna`) | 3:2, 3:7, 4:3, 4:7, 5:2, 5:6, 5:10, 3:12 | 3:4, 3:10, 4:2, 4:5, 5:1, 5:12 | 6:1, 6:2, 6:3, 6:4, 6:5, 6:6, 6:7 | T5, T8, ny | H5 |
| 5 Jämföra och hitta felet (`proc-helajamfor:rakna`) | ny, ny | 7:2, 7:7, ny | 7:5, ny, ny | T7, ny, ny | H7 nr 3, 4, 7, 8 |
| 6 Det hela med miniräknare (`proc-helamr:rakna`) | minir. blad 1 | minir. blad 2 | minir. blad 3 | ny ×4 | – |

## 3 Moment, stegring och format

Varje moment har:
- **Stöd: Byta form**, först och aldrig låst, som i dag.
- **Blad 1 Metod, A och B.**
  - I de tre stegmomenten står dagens sorterade start först, med steget som rubrik (grunden). Sedan kommer stegets uppgifter ur dagens blandade (blad 1 nr 4 och blad 2) och sist dagens spiraluppgifter med samma steg.
  - I Lästal: det som är kvar.
  - I Jämföra och hitta felet: välj tecken och vilket hela är störst.
- **Blad 2 Lästal.** Ingen rubrik. I Lästal: lästalen där A och B räknas med olika steg.
- **Blad 3 Svårare.** I stegmomenten: jämföra, flerval med vanliga elevfel och hitta felet med stegets metod. I Lästal: tvåstegsuppgifterna.
- **"<Momentets namn>, Test 1".**
- **Metodträning.** H1 hör till 1 %-steget, H2 till 10 %-steget, H3 till Procent som bråk och H5 till Lästal. H4, H6 och H7 fördelas efter steget, som D6 och D7 i Delen: H4 nr 6 i 1 %-steget; H4 nr 1, 4, H6 nr 4 och H7 nr 2 i 10 %-steget; H4 nr 2, 3, 5, 7, 8, H6 nr 1–3, 5–8 och H7 nr 1, 5, 6 i Procent som bråk; H7 nr 3, 4, 7 och 8 (blandade steg) i Jämföra och hitta felet.

Ändringar i texten, utöver numren:
- "spiral" (och "spiral blad 1–2") är struket ur hakparenteserna. Två spiraluppgifter (dagens 5:13 och 6:8 i A) hade ingen annan förlaga och står utan hakparentes.
- De blandade uppgifterna har fått stammen "Hur mycket är 100 %?", hakparentesen från dagens blad 1 nr 4 och svarsraden med kr från blad 1. Deluppgifterna står ordagrant.
- Spiraluppgifterna i Blad 1 har fått svarsraden (tre rader) under sig, och "(Resten-raden tom)" är struket ur deras facit, eftersom Blad 1 inte har Resten-raden.
- Dagens test 1 a, b och c är var sin uppgift: "7 % är 35 kr. Hur mycket är 100 %?". Hakparenteserna i testen pekar på de nya bladen.
- H7 nr 8 ("Ringa in alla som stämmer", två rätta svar) är sant eller falskt för varje påstående, enligt Joachims beslut för Delen 2026-12-22.
- I 4:1, 4:4, 4:6, 4:10, 4:11, 4:12 (A och B) och 1:4 d (A) står momentets steg först i facit och den andra vägen inom parentes (Joachim 2026-12-22). I B:s 2 i är 1 %-vägen tillagd först, med 4 %-vägen inom parentes.
- Blad 2 och Lästal Blad 1–3 har dagens gemensamma svarsrad med Resten-raden överst.

---

# Moment 1 1 %-steget

Löv: `proc-helaenprocent:rakna` (nytt).

## Stöd: Byta form

Procentens stöddokument "Byta form" (k4-procent-stod-byta-form.md) står först under Uppgifter, aldrig låst, som i dag.

## Blad 1A

**1** 1 % [G 4181, G 4192, 4.3 nr 40]

a) 3 % är 27 kr. Hur mycket är 100 %?

b) 6 % är 48 kr. Hur mycket är 100 %?

c) 4 % är 28 kr. Hur mycket är 100 %?

d) 8 % är 96 kr. Hur mycket är 100 %?

Svarsrad i varje deluppgift:
____ % = ____ kr
____ % = ____ / ____ = ____ kr
100 % = ____ · ____ = ____ kr

**2** Hur mycket är 100 %? [4.3 nr 41, G 4191–4192, H 5019]

a) 9 % är 63 kr. Hur mycket är 100 %?

b) 7 % är 56 kr. Hur mycket är 100 %?

c) 11 % är 44 kr. Hur mycket är 100 %?

Svarsrad i varje deluppgift:
____ % = ____ kr
____ % = ____ / ____ = ____ kr
100 % = ____ · ____ = ____ kr

**3** 6 % är 42 kr. Hur mycket är 100 %? [G 4192]

____ % = ____
____ % = ____ / ____ = ____
100 % = ____ · ____ = ____

## Blad 1B

**1** 1 % [G 4181, G 4192, 4.3 nr 40]

a) 7 % är 63 kr. Hur mycket är 100 %?

b) 9 % är 72 kr. Hur mycket är 100 %?

c) 3 % är 39 kr. Hur mycket är 100 %?

d) 8 % är 112 kr. Hur mycket är 100 %?

Svarsrad i varje deluppgift:
____ % = ____ kr
____ % = ____ / ____ = ____ kr
100 % = ____ · ____ = ____ kr

**2** Hur mycket är 100 %? [4.3 nr 41, G 4191–4192, H 5019]

a) 11 % är 77 kr. Hur mycket är 100 %?

b) 9 % är 99 kr. Hur mycket är 100 %?

c) 12 % är 84 kr. Hur mycket är 100 %?

Svarsrad i varje deluppgift:
____ % = ____ kr
____ % = ____ / ____ = ____ kr
100 % = ____ · ____ = ____ kr

**3** 7 % är 63 kr. Hur mycket är 100 %? [G 4192]

____ % = ____
____ % = ____ / ____ = ____
100 % = ____ · ____ = ____

### Facit Blad 1

**Blad 1A**

**1**
- a) 3 % = 27 kr | 1 % = 27/3 = 9 kr | 100 % = 100 · 9 = 900 kr
- b) 6 % = 48 kr | 1 % = 48/6 = 8 kr | 100 % = 100 · 8 = 800 kr
- c) 4 % = 28 kr | 1 % = 28/4 = 7 kr | 100 % = 100 · 7 = 700 kr
- d) 8 % = 96 kr | 1 % = 96/8 = 12 kr | 100 % = 100 · 12 = 1200 kr (även 8 % = 96 kr | 4 % = 96/2 = 48 kr | 100 % = 25 · 48 = 1200 kr)

**2**
- a) 9 % = 63 kr | 1 % = 63/9 = 7 kr | 100 % = 100 · 7 = 700 kr
- b) 7 % = 56 kr | 1 % = 56/7 = 8 kr | 100 % = 100 · 8 = 800 kr
- c) 11 % = 44 kr | 1 % = 44/11 = 4 kr | 100 % = 100 · 4 = 400 kr

**3** 6 % = 42 kr | 1 % = 42/6 = 7 kr | 100 % = 100 · 7 = 700 kr

**Blad 1B**

**1**
- a) 7 % = 63 kr | 1 % = 63/7 = 9 kr | 100 % = 100 · 9 = 900 kr
- b) 9 % = 72 kr | 1 % = 72/9 = 8 kr | 100 % = 100 · 8 = 800 kr
- c) 3 % = 39 kr | 1 % = 39/3 = 13 kr | 100 % = 100 · 13 = 1300 kr
- d) 8 % = 112 kr | 1 % = 112/8 = 14 kr | 100 % = 100 · 14 = 1400 kr (även 8 % = 112 kr | 4 % = 112/2 = 56 kr | 100 % = 25 · 56 = 1400 kr)

**2**
- a) 11 % = 77 kr | 1 % = 77/11 = 7 kr | 100 % = 100 · 7 = 700 kr
- b) 9 % = 99 kr | 1 % = 99/9 = 11 kr | 100 % = 100 · 11 = 1100 kr
- c) 12 % = 84 kr | 1 % = 84/12 = 7 kr | 100 % = 100 · 7 = 700 kr (även 12 % = 84 kr | 4 % = 84/3 = 28 kr | 100 % = 25 · 28 = 700 kr)

**3** 7 % = 63 kr | 1 % = 63/7 = 9 kr | 100 % = 100 · 9 = 900 kr

## Blad 2A

Svarsrad i varje uppgift (Resten-raden lämnas tom när uppgiften inte frågar efter det som är kvar):

____ % = ____
____ % = ____ / ____ = ____
100 % = ____ · ____ = ____
Resten = ____ − ____ = ____

**1** En biobiljett kostar 48 kr. Det är 8 % av Alis månadspeng. Hur stor är hans månadspeng? [Y 57]

**2** En surfplatta säljs med 35 % rabatt. Rabatten är 175 kr. Vad är det ordinarie priset? [G 4205]

**3** En bonde odlar jordgubbar på 280 m². Det är 35 % av hans odlingar. Hur stora är odlingarna? [4.3 nr 44]

**4** 45 % av eleverna på en skola äter frukost i skolan. Det är 90 elever. Hur många elever går på skolan? [G 4216]

## Blad 2B

Svarsrad i varje uppgift (Resten-raden lämnas tom när uppgiften inte frågar efter det som är kvar):

____ % = ____
____ % = ____ / ____ = ____
100 % = ____ · ____ = ____
Resten = ____ − ____ = ____

**1** En tröja kostar 175 kr. Det är 7 % av Mias sparpengar. Hur mycket pengar har Mia sparat? [Y 57]

**2** En gitarr säljs med 45 % rabatt. Rabatten är 360 kr. Vad är det ordinarie priset? [G 4205]

**3** En bonde odlar morötter på 225 m². Det är 45 % av hans odlingar. Hur stora är odlingarna? [4.3 nr 44]

**4** 55 % av eleverna på en skola äter frukost i skolan. Det är 165 elever. Hur många elever går på skolan? [G 4216]

### Facit Blad 2

**Blad 2A**

**1** 8 % = 48 kr | 1 % = 48/8 = 6 kr | 100 % = 100 · 6 = 600 kr (även 8 % = 48 kr | 4 % = 48/2 = 24 kr | 100 % = 25 · 24 = 600 kr) (Resten-raden tom)

**2** 35 % = 175 kr | 1 % = 175/35 = 5 kr | 100 % = 100 · 5 = 500 kr (även 35 % = 175 kr | 5 % = 175/7 = 25 kr | 100 % = 20 · 25 = 500 kr) (Resten-raden tom)

**3** 35 % = 280 m² | 1 % = 280/35 = 8 m² | 100 % = 100 · 8 = 800 m² (även 35 % = 280 m² | 5 % = 280/7 = 40 m² | 100 % = 20 · 40 = 800 m²) (Resten-raden tom)

**4** 45 % = 90 elever | 1 % = 90/45 = 2 elever | 100 % = 100 · 2 = 200 elever (även 45 % = 90 elever | 5 % = 90/9 = 10 elever | 100 % = 20 · 10 = 200 elever) (Resten-raden tom)

**Blad 2B**

**1** 7 % = 175 kr | 1 % = 175/7 = 25 kr | 100 % = 100 · 25 = 2500 kr (Resten-raden tom)

**2** 45 % = 360 kr | 1 % = 360/45 = 8 kr | 100 % = 100 · 8 = 800 kr (även 45 % = 360 kr | 5 % = 360/9 = 40 kr | 100 % = 20 · 40 = 800 kr) (Resten-raden tom)

**3** 45 % = 225 m² | 1 % = 225/45 = 5 m² | 100 % = 100 · 5 = 500 m² (även 45 % = 225 m² | 5 % = 225/9 = 25 m² | 100 % = 20 · 25 = 500 m²) (Resten-raden tom)

**4** 55 % = 165 elever | 1 % = 165/55 = 3 elever | 100 % = 100 · 3 = 300 elever (även 55 % = 165 elever | 5 % = 165/11 = 15 elever | 100 % = 20 · 15 = 300 elever) (Resten-raden tom)

## Blad 3A

**1** Vilket tecken ska stå i rutan: <, = eller >? [Y 60]

a) Talet där 3 % är 21  □  Talet där 8 % är 64

b) Talet där 9 % är 36  □  Talet där 8 % är 32

c) Talet där 6 % är 66  □  Talet där 7 % är 70

**2** Vilket hela är störst? [Y 60]

A. 18 % är 72 kr   B. 11 % är 66 kr   C. 17 % är 85 kr

**3** Leo räknade så här: "6 % = 60 kr, 1 % = 60 · 6 = 360 kr, 100 % = 100 · 360 = 36 000 kr". Vad är fel? [H 5041, E 16]

A. Han har multiplicerat med 6 i stället för att dela med 6.   B. Inget är fel.   C. Han borde ha multiplicerat med 10.

## Blad 3B

**1** Vilket tecken ska stå i rutan: <, = eller >? [Y 60]

a) Talet där 13 % är 52  □  Talet där 12 % är 36

b) Talet där 11 % är 55  □  Talet där 14 % är 70

c) Talet där 3 % är 24  □  Talet där 8 % är 72

**2** Vilket hela är störst? [Y 60]

A. 15 % är 90 kr   B. 19 % är 95 kr   C. 14 % är 56 kr

**3** Ida räknade så här: "7 % = 77 kr, 1 % = 77/7 = 11 kr, 100 % = 11 + 100 = 111 kr". Vad är fel? [H 5041, E 16]

A. Inget är fel.   B. Hon har adderat i stället för att multiplicera.   C. Hon borde ha delat med 100.

### Facit Blad 3

**Blad 3A**

**1**
- a) < (3 % = 21, 1 % = 21/3 = 7, 100 % = 100 · 7 = 700. 8 % = 64, 1 % = 64/8 = 8, 100 % = 100 · 8 = 800.)
- b) = (9 % = 36, 1 % = 36/9 = 4, 100 % = 100 · 4 = 400. 8 % = 32, 1 % = 32/8 = 4, 100 % = 100 · 4 = 400.)
- c) > (6 % = 66, 1 % = 66/6 = 11, 100 % = 100 · 11 = 1100. 7 % = 70, 1 % = 70/7 = 10, 100 % = 100 · 10 = 1000.)

**2** B (A: 18 % = 72 kr, 1 % = 72/18 = 4 kr, 100 % = 100 · 4 = 400 kr. B: 11 % = 66 kr, 1 % = 66/11 = 6 kr, 100 % = 100 · 6 = 600 kr. C: 17 % = 85 kr, 1 % = 85/17 = 5 kr, 100 % = 100 · 5 = 500 kr.)

**3** A (1 % = 60/6 = 10 kr, 100 % = 100 · 10 = 1 000 kr)

**Blad 3B**

**1**
- a) > (13 % = 52, 1 % = 52/13 = 4, 100 % = 100 · 4 = 400. 12 % = 36, 1 % = 36/12 = 3, 100 % = 100 · 3 = 300.)
- b) = (11 % = 55, 1 % = 55/11 = 5, 100 % = 100 · 5 = 500. 14 % = 70, 1 % = 70/14 = 5, 100 % = 100 · 5 = 500.)
- c) < (3 % = 24, 1 % = 24/3 = 8, 100 % = 100 · 8 = 800. 8 % = 72, 1 % = 72/8 = 9, 100 % = 100 · 9 = 900.)

**2** A (A: 15 % = 90 kr, 1 % = 90/15 = 6 kr, 100 % = 100 · 6 = 600 kr. B: 19 % = 95 kr, 1 % = 95/19 = 5 kr, 100 % = 100 · 5 = 500 kr. C: 14 % = 56 kr, 1 % = 56/14 = 4 kr, 100 % = 100 · 4 = 400 kr.)

**3** B (1 % = 77/7 = 11 kr, 100 % = 100 · 11 = 1 100 kr)

## 1 %-steget, Test 1

Miniräknare: av.

**Svarsraden** är den spegelvända stegraden från bladen:

____ % = ____
____ % = ____ / ____ = ____
100 % = ____ · ____ = ____

**1** 7 % är 35 kr. Hur mycket är 100 %? [Blad 1]

**2** 9 % av eleverna på en skola spelar i skolorkestern. Det är 27 elever. Hur många elever går på skolan? [Blad 2]

**3** Vilket tecken ska stå i rutan: <, = eller >? [Blad 3]

Talet där 9 % är 90  □  Talet där 6 % är 72

### Facit Test 1

**1** 7 % = 35 kr | 1 % = 35/7 = 5 kr | 100 % = 100 · 5 = 500 kr

**2** 9 % = 27 elever | 1 % = 27/9 = 3 elever | 100 % = 100 · 3 = 300 elever

**3** < (9 % = 90, 1 % = 90/9 = 10, 100 % = 100 · 10 = 1000. 6 % = 72, 1 % = 72/6 = 12, 100 % = 100 · 12 = 1200.)

## Metodträning

Ur grenen "Det hela": H1; H4 nr 6. Allt står ordagrant och loggar på momentets löv.

### H1 1 %-steget

**Talregler**
- Uppgiften: "p % är x kr. Hur mycket är 100 %?"
- p är 3, 6, 7, 8 eller 9, eller 11–19.
- p är aldrig ett steg, alltså aldrig 1, 2, 4, 5, 10, 20, 25 eller 50. Mittraden används alltid.
- x = p · k, där k är ett heltal. Då är 1 % = x/p = k.
  - När p är 3–9 är k = 3–12.
  - När p är 11–19 är k = 2–6.
- Svar: 100 % = 100 · k.

1. 7 % är 42 kr. Hur mycket är 100 %?
2. 3 % är 36 kr. Hur mycket är 100 %?
3. 6 % är 54 kr. Hur mycket är 100 %?
4. 8 % är 56 kr. Hur mycket är 100 %?
5. 9 % är 45 kr. Hur mycket är 100 %?
6. 7 % är 84 kr. Hur mycket är 100 %?
7. 3 % är 33 kr. Hur mycket är 100 %?
8. 11 % är 44 kr. Hur mycket är 100 %?
9. 13 % är 39 kr. Hur mycket är 100 %?
10. 18 % är 54 kr. Hur mycket är 100 %?

**Facit**
1. 7 % = 42 kr | 1 % = 42/7 = 6 kr | 100 % = 100 · 6 = 600 kr
2. 3 % = 36 kr | 1 % = 36/3 = 12 kr | 100 % = 100 · 12 = 1200 kr
3. 6 % = 54 kr | 1 % = 54/6 = 9 kr | 100 % = 100 · 9 = 900 kr (även 6 % = 54 kr | 2 % = 54/3 = 18 kr | 100 % = 50 · 18 = 900 kr)
4. 8 % = 56 kr | 1 % = 56/8 = 7 kr | 100 % = 100 · 7 = 700 kr (även 8 % = 56 kr | 4 % = 56/2 = 28 kr | 100 % = 25 · 28 = 700 kr)
5. 9 % = 45 kr | 1 % = 45/9 = 5 kr | 100 % = 100 · 5 = 500 kr
6. 7 % = 84 kr | 1 % = 84/7 = 12 kr | 100 % = 100 · 12 = 1200 kr
7. 3 % = 33 kr | 1 % = 33/3 = 11 kr | 100 % = 100 · 11 = 1100 kr
8. 11 % = 44 kr | 1 % = 44/11 = 4 kr | 100 % = 100 · 4 = 400 kr
9. 13 % = 39 kr | 1 % = 39/13 = 3 kr | 100 % = 100 · 3 = 300 kr
10. 18 % = 54 kr | 1 % = 54/18 = 3 kr | 100 % = 100 · 3 = 300 kr (även 18 % = 54 kr | 2 % = 54/9 = 6 kr | 100 % = 50 · 6 = 300 kr)

### H4 Rabatten i kronor, ordinarie pris söks, uppgifterna för 1 %-steget

Uppgifterna är H4 nr 6 i den kontrollerade filen, ordagrant och omnumrerade. De loggar på momentets löv.

**Talregler.** Bara författade uppgifter. Rabatten i kronor är delen, och rabatten i procent är procenttalet. Det ordinarie priset är det hela. Stegen ger heltal.

Svarsrad i varje uppgift: stegraden.

1. En mobil säljs med 8 % rabatt. Rabatten är 160 kr. Vad är det ordinarie priset? [Y 58]

**Facit**
1. 8 % = 160 kr | 1 % = 160/8 = 20 kr | 100 % = 100 · 20 = 2000 kr (även 8 % = 160 kr | 4 % = 160/2 = 80 kr | 100 % = 25 · 80 = 2000 kr)

---

# Moment 2 10 %-steget

Löv: `proc-helatioprocent:rakna` (nytt).

## Stöd: Byta form

Procentens stöddokument "Byta form" (k4-procent-stod-byta-form.md) står först under Uppgifter, aldrig låst, som i dag.

## Blad 1A

**1** 10 % [Y 47, G 4182]

a) 30 % är 45 kr. Hur mycket är 100 %?

b) 40 % är 120 kr. Hur mycket är 100 %?

c) 70 % är 280 kr. Hur mycket är 100 %?

d) 60 % är 54 kr. Hur mycket är 100 %?

Svarsrad i varje deluppgift:
____ % = ____ kr
____ % = ____ / ____ = ____ kr
100 % = ____ · ____ = ____ kr

**2** Hur mycket är 100 %? [4.3 nr 41, G 4191–4192, H 5019]

a) 60 % är 132 kr. Hur mycket är 100 %?

b) 90 % är 270 kr. Hur mycket är 100 %?

c) 10 % är 64 kr. Hur mycket är 100 %?

d) 80 % är 360 kr. Hur mycket är 100 %?

e) 30 % är 84 kr. Hur mycket är 100 %?

f) 40 % är 220 kr. Hur mycket är 100 %?

g) 90 % är 81 kr. Hur mycket är 100 %?

Svarsrad i varje deluppgift:
____ % = ____ kr
____ % = ____ / ____ = ____ kr
100 % = ____ · ____ = ____ kr

**3** 70 % är 49 kr. Hur mycket är 100 %? [G 4182]

____ % = ____
____ % = ____ / ____ = ____
100 % = ____ · ____ = ____

## Blad 1B

**1** 10 % [Y 47, G 4182]

a) 30 % är 72 kr. Hur mycket är 100 %?

b) 60 % är 210 kr. Hur mycket är 100 %?

c) 90 % är 360 kr. Hur mycket är 100 %?

d) 70 % är 63 kr. Hur mycket är 100 %?

Svarsrad i varje deluppgift:
____ % = ____ kr
____ % = ____ / ____ = ____ kr
100 % = ____ · ____ = ____ kr

**2** Hur mycket är 100 %? [4.3 nr 41, G 4191–4192, H 5019]

a) 30 % är 108 kr. Hur mycket är 100 %?

b) 80 % är 440 kr. Hur mycket är 100 %?

c) 10 % är 87 kr. Hur mycket är 100 %?

d) 60 % är 270 kr. Hur mycket är 100 %?

e) 70 % är 77 kr. Hur mycket är 100 %?

f) 30 % är 165 kr. Hur mycket är 100 %?

g) 80 % är 72 kr. Hur mycket är 100 %?

Svarsrad i varje deluppgift:
____ % = ____ kr
____ % = ____ / ____ = ____ kr
100 % = ____ · ____ = ____ kr

**3** 90 % är 108 kr. Hur mycket är 100 %? [G 4182]

____ % = ____
____ % = ____ / ____ = ____
100 % = ____ · ____ = ____

### Facit Blad 1

**Blad 1A**

**1**
- a) 30 % = 45 kr | 10 % = 45/3 = 15 kr | 100 % = 10 · 15 = 150 kr
- b) 40 % = 120 kr | 10 % = 120/4 = 30 kr | 100 % = 10 · 30 = 300 kr (även 40 % = 120 kr | 1 % = 120/40 = 3 kr | 100 % = 100 · 3 = 300 kr)
- c) 70 % = 280 kr | 10 % = 280/7 = 40 kr | 100 % = 10 · 40 = 400 kr (även 70 % = 280 kr | 1 % = 280/70 = 4 kr | 100 % = 100 · 4 = 400 kr)
- d) 60 % = 54 kr | 10 % = 54/6 = 9 kr | 100 % = 10 · 9 = 90 kr (även 60 % = 54 kr | 20 % = 54/3 = 18 kr | 100 % = 5 · 18 = 90 kr)

**2**
- a) 60 % = 132 kr | 10 % = 132/6 = 22 kr | 100 % = 10 · 22 = 220 kr (även 60 % = 132 kr | 5 % = 132/12 = 11 kr | 100 % = 20 · 11 = 220 kr)
- b) 90 % = 270 kr | 10 % = 270/9 = 30 kr | 100 % = 10 · 30 = 300 kr (även 90 % = 270 kr | 1 % = 270/90 = 3 kr | 100 % = 100 · 3 = 300 kr)
- c) 10 % = 64 kr (mittraden tom) | 100 % = 10 · 64 = 640 kr
- d) 80 % = 360 kr | 10 % = 360/8 = 45 kr | 100 % = 10 · 45 = 450 kr
- e) 30 % = 84 kr | 10 % = 84/3 = 28 kr | 100 % = 10 · 28 = 280 kr
- f) 40 % = 220 kr | 10 % = 220/4 = 55 kr | 100 % = 10 · 55 = 550 kr
- g) 90 % = 81 kr | 10 % = 81/9 = 9 kr | 100 % = 10 · 9 = 90 kr

**3** 70 % = 49 kr | 10 % = 49/7 = 7 kr | 100 % = 10 · 7 = 70 kr

**Blad 1B**

**1**
- a) 30 % = 72 kr | 10 % = 72/3 = 24 kr | 100 % = 10 · 24 = 240 kr (även 30 % = 72 kr | 5 % = 72/6 = 12 kr | 100 % = 20 · 12 = 240 kr)
- b) 60 % = 210 kr | 10 % = 210/6 = 35 kr | 100 % = 10 · 35 = 350 kr (även 60 % = 210 kr | 20 % = 210/3 = 70 kr | 100 % = 5 · 70 = 350 kr)
- c) 90 % = 360 kr | 10 % = 360/9 = 40 kr | 100 % = 10 · 40 = 400 kr (även 90 % = 360 kr | 1 % = 360/90 = 4 kr | 100 % = 100 · 4 = 400 kr)
- d) 70 % = 63 kr | 10 % = 63/7 = 9 kr | 100 % = 10 · 9 = 90 kr

**2**
- a) 30 % = 108 kr | 10 % = 108/3 = 36 kr | 100 % = 10 · 36 = 360 kr (även 30 % = 108 kr | 5 % = 108/6 = 18 kr | 100 % = 20 · 18 = 360 kr)
- b) 80 % = 440 kr | 10 % = 440/8 = 55 kr | 100 % = 10 · 55 = 550 kr (även 80 % = 440 kr | 20 % = 440/4 = 110 kr | 100 % = 5 · 110 = 550 kr)
- c) 10 % = 87 kr (mittraden tom) | 100 % = 10 · 87 = 870 kr
- d) 60 % = 270 kr | 10 % = 270/6 = 45 kr | 100 % = 10 · 45 = 450 kr
- e) 70 % = 77 kr | 10 % = 77/7 = 11 kr | 100 % = 10 · 11 = 110 kr
- f) 30 % = 165 kr | 10 % = 165/3 = 55 kr | 100 % = 10 · 55 = 550 kr
- g) 80 % = 72 kr | 10 % = 72/8 = 9 kr | 100 % = 10 · 9 = 90 kr

**3** 90 % = 108 kr | 10 % = 108/9 = 12 kr | 100 % = 10 · 12 = 120 kr

## Blad 2A

Svarsrad i varje uppgift (Resten-raden lämnas tom när uppgiften inte frågar efter det som är kvar):

____ % = ____
____ % = ____ / ____ = ____
100 % = ____ · ____ = ____
Resten = ____ − ____ = ____

**1** 30 % av eleverna på en skola åker buss. Det är 45 elever. Hur många elever går på skolan? [Y 49]

**2** En tröja är på rea med 30 % rabatt. Rabatten är 60 kr. Vad kostade tröjan före rean? [4.3 nr 42, G 4193]

**3** Noah har sparat 40 % av priset på en cykel. Han har sparat 280 kr. Vad kostar cykeln? [G 4190]

**4** 60 % av eleverna i en klass har en mobil med sig. Det är 12 elever. Hur många elever går i klassen? [Y 55]

**5** (Figur: en sträcka. Den blå delen är 40 % av sträckan och är 28 mm.) Hur lång är hela sträckan? [H 5017]

**6** En soffa säljs med 60 % rabatt. Rabatten är 450 kr. Vad är det ordinarie priset? [G 4274]

**7** (Figur: en stapel delad i 10 lika delar. 3 delar är färgade och märkta 45 kr.) Hur mycket är hela stapeln värd? [G 4196]

**8** En väska säljs med 30 % rabatt. Rabatten är 90 kr. Vad är det ordinarie priset? [G 4193]

## Blad 2B

Svarsrad i varje uppgift (Resten-raden lämnas tom när uppgiften inte frågar efter det som är kvar):

____ % = ____
____ % = ____ / ____ = ____
100 % = ____ · ____ = ____
Resten = ____ − ____ = ____

**1** 40 % av eleverna på en skola är med i en idrottsförening. Det är 72 elever. Hur många elever går på skolan? [Y 49]

**2** En ryggsäck är på rea med 40 % rabatt. Rabatten är 96 kr. Vad kostade ryggsäcken före rean? [4.3 nr 42, G 4193]

**3** Ida har sparat 60 % av priset på en gitarr. Hon har sparat 480 kr. Vad kostar gitarren? [G 4190]

**4** 80 % av eleverna i en klass har gjort läxan. Det är 24 elever. Hur många elever går i klassen? [Y 55]

**5** (Figur: en sträcka. Den röda delen är 60 % av sträckan och är 36 mm.) Hur lång är hela sträckan? [H 5017]

**6** En soffa säljs med 60 % rabatt. Rabatten är 720 kr. Vad är det ordinarie priset? [G 4274]

**7** (Figur: en stapel delad i 10 lika delar. 7 delar är färgade och märkta 98 kr.) Hur mycket är hela stapeln värd? [G 4196]

**8** En väska säljs med 30 % rabatt. Rabatten är 117 kr. Vad är det ordinarie priset? [G 4193]

### Facit Blad 2

**Blad 2A**

**1** 30 % = 45 elever | 10 % = 45/3 = 15 elever | 100 % = 10 · 15 = 150 elever (Resten-raden tom)

**2** 30 % = 60 kr | 10 % = 60/3 = 20 kr | 100 % = 10 · 20 = 200 kr (även 30 % = 60 kr | 1 % = 60/30 = 2 kr | 100 % = 100 · 2 = 200 kr) (Resten-raden tom)

**3** 40 % = 280 kr | 10 % = 280/4 = 70 kr | 100 % = 10 · 70 = 700 kr (även 40 % = 280 kr | 1 % = 280/40 = 7 kr | 100 % = 100 · 7 = 700 kr) (Resten-raden tom)

**4** 60 % = 12 elever | 10 % = 12/6 = 2 elever | 100 % = 10 · 2 = 20 elever (även 60 % = 12 elever | 20 % = 12/3 = 4 elever | 100 % = 5 · 4 = 20 elever) (Resten-raden tom)

**5** 40 % = 28 mm | 10 % = 28/4 = 7 mm | 100 % = 10 · 7 = 70 mm (även 40 % = 28 mm | 20 % = 28/2 = 14 mm | 100 % = 5 · 14 = 70 mm) (Resten-raden tom)

**6** 60 % = 450 kr | 10 % = 450/6 = 75 kr | 100 % = 10 · 75 = 750 kr (även 60 % = 450 kr | 20 % = 450/3 = 150 kr | 100 % = 5 · 150 = 750 kr) (Resten-raden tom)

**7** 30 % = 45 kr | 10 % = 45/3 = 15 kr | 100 % = 10 · 15 = 150 kr (Resten-raden tom)

**8** 30 % = 90 kr | 10 % = 90/3 = 30 kr | 100 % = 10 · 30 = 300 kr (även 30 % = 90 kr | 1 % = 90/30 = 3 kr | 100 % = 100 · 3 = 300 kr) (Resten-raden tom)

**Blad 2B**

**1** 40 % = 72 elever | 10 % = 72/4 = 18 elever | 100 % = 10 · 18 = 180 elever (även 40 % = 72 elever | 20 % = 72/2 = 36 elever | 100 % = 5 · 36 = 180 elever) (Resten-raden tom)

**2** 40 % = 96 kr | 10 % = 96/4 = 24 kr | 100 % = 10 · 24 = 240 kr (även 40 % = 96 kr | 20 % = 96/2 = 48 kr | 100 % = 5 · 48 = 240 kr) (Resten-raden tom)

**3** 60 % = 480 kr | 10 % = 480/6 = 80 kr | 100 % = 10 · 80 = 800 kr (även 60 % = 480 kr | 20 % = 480/3 = 160 kr | 100 % = 5 · 160 = 800 kr) (Resten-raden tom)

**4** 80 % = 24 elever | 10 % = 24/8 = 3 elever | 100 % = 10 · 3 = 30 elever (även 80 % = 24 elever | 20 % = 24/4 = 6 elever | 100 % = 5 · 6 = 30 elever) (Resten-raden tom)

**5** 60 % = 36 mm | 10 % = 36/6 = 6 mm | 100 % = 10 · 6 = 60 mm (även 60 % = 36 mm | 20 % = 36/3 = 12 mm | 100 % = 5 · 12 = 60 mm) (Resten-raden tom)

**6** 60 % = 720 kr | 10 % = 720/6 = 120 kr | 100 % = 10 · 120 = 1200 kr (även 60 % = 720 kr | 20 % = 720/3 = 240 kr | 100 % = 5 · 240 = 1200 kr) (Resten-raden tom)

**7** 70 % = 98 kr | 10 % = 98/7 = 14 kr | 100 % = 10 · 14 = 140 kr (Resten-raden tom)

**8** 30 % = 117 kr | 10 % = 117/3 = 39 kr | 100 % = 10 · 39 = 390 kr (Resten-raden tom)

## Blad 3A

**1** Vilket tecken ska stå i rutan: <, = eller >? [Y 60]

a) Talet där 30 % är 42  □  Talet där 70 % är 105

b) Talet där 90 % är 99  □  Talet där 80 % är 88

c) Talet där 70 % är 126  □  Talet där 90 % är 153

**2** Moa räknade så här: "40 % = 76 kr, 10 % = 76/10 = 7,6 kr, 100 % = 10 · 7,6 = 76 kr". Vad är fel? [H 5041, E 16]

A. Hon borde ha delat med 4, eftersom 40 % är 4 gånger 10 %.   B. Inget är fel.   C. Hon borde ha multiplicerat med 4.

**3** 30 % av eleverna på en skola cyklar. Det är 90 elever. Hur många elever går på skolan? [Scala 27]

A 27   B 120   C 300   D 900

## Blad 3B

**1** Vilket tecken ska stå i rutan: <, = eller >? [Y 60]

a) Talet där 30 % är 63  □  Talet där 70 % är 140

b) Talet där 90 % är 162  □  Talet där 60 % är 108

c) Talet där 30 % är 66  □  Talet där 90 % är 207

**2** Omar räknade så här: "70 % = 147 kr, 10 % = 147/7 = 21 kr, 100 % = 7 · 21 = 147 kr". Vad är fel? [H 5041, E 16]

A. Inget är fel.   B. Han borde ha delat med 10.   C. Han har multiplicerat med 7 i stället för med 10.

**3** 70 % av eleverna på en skola äter lunch i skolan. Det är 420 elever. Hur många elever går på skolan? [Scala 27]

A 294   B 490   C 600   D 4200

### Facit Blad 3

**Blad 3A**

**1**
- a) < (30 % = 42, 10 % = 42/3 = 14, 100 % = 10 · 14 = 140. 70 % = 105, 10 % = 105/7 = 15, 100 % = 10 · 15 = 150.)
- b) = (90 % = 99, 10 % = 99/9 = 11, 100 % = 10 · 11 = 110. 80 % = 88, 10 % = 88/8 = 11, 100 % = 10 · 11 = 110.)
- c) > (70 % = 126, 10 % = 126/7 = 18, 100 % = 10 · 18 = 180. 90 % = 153, 10 % = 153/9 = 17, 100 % = 10 · 17 = 170.)

**2** A (10 % = 76/4 = 19 kr, 100 % = 10 · 19 = 190 kr)

**3** C. 30 % = 90 elever | 10 % = 90/3 = 30 elever | 100 % = 10 · 30 = 300 elever (även 30 % = 90 elever | 1 % = 90/30 = 3 elever | 100 % = 100 · 3 = 300 elever)

**Blad 3B**

**1**
- a) > (30 % = 63, 10 % = 63/3 = 21, 100 % = 10 · 21 = 210. 70 % = 140, 10 % = 140/7 = 20, 100 % = 10 · 20 = 200.)
- b) = (90 % = 162, 10 % = 162/9 = 18, 100 % = 10 · 18 = 180. 60 % = 108, 10 % = 108/6 = 18, 100 % = 10 · 18 = 180.)
- c) < (30 % = 66, 10 % = 66/3 = 22, 100 % = 10 · 22 = 220. 90 % = 207, 10 % = 207/9 = 23, 100 % = 10 · 23 = 230.)

**2** C (10 % = 147/7 = 21 kr, 100 % = 10 · 21 = 210 kr)

**3** C. 70 % = 420 elever | 10 % = 420/7 = 60 elever | 100 % = 10 · 60 = 600 elever (även 70 % = 420 elever | 1 % = 420/70 = 6 elever | 100 % = 100 · 6 = 600 elever). Felalternativen: 294 = 70 % av 420, 490 = 420 + 70, 4200 = 10 · 420.

## 10 %-steget, Test 1

Miniräknare: av.

**Svarsraden** är den spegelvända stegraden från bladen:

____ % = ____
____ % = ____ / ____ = ____
100 % = ____ · ____ = ____

**1** 40 % är 88 kr. Hur mycket är 100 %? [Blad 1]

**2** 90 % av platserna på en buss är upptagna. Det är 54 platser. Hur många platser har bussen? [Blad 2]

**3** Vilket tecken ska stå i rutan: <, = eller >? [Blad 3]

Talet där 30 % är 75  □  Talet där 70 % är 175

### Facit Test 1

**1** 40 % = 88 kr | 10 % = 88/4 = 22 kr | 100 % = 10 · 22 = 220 kr (även 40 % = 88 kr | 20 % = 88/2 = 44 kr | 100 % = 5 · 44 = 220 kr)

**2** 90 % = 54 platser | 10 % = 54/9 = 6 platser | 100 % = 10 · 6 = 60 platser

**3** = (30 % = 75, 10 % = 75/3 = 25, 100 % = 10 · 25 = 250. 70 % = 175, 10 % = 175/7 = 25, 100 % = 10 · 25 = 250.)

## Metodträning

Ur grenen "Det hela": H2; H4 nr 1 och 4; H6 nr 4; H7 nr 2. Allt står ordagrant och loggar på momentets löv.

### H2 10 %-steget

**Talregler**
- Uppgiften: "p % är x kr. Hur mycket är 100 %?"
- p är 20, 30, 40, 60, 70, 80 eller 90. 50 % hör till H3.
- x = (p/10) · t, där t är ett heltal 3–70. Då är 10 % = t.
  - När t inte är ett jämnt tiotal är t högst 25.
- Svar: 100 % = 10 · t.
- När p = 20 får mittraden lämnas tom, eftersom 20 % är ett steg.

1. 30 % är 36 kr. Hur mycket är 100 %?
2. 40 % är 64 kr. Hur mycket är 100 %?
3. 70 % är 91 kr. Hur mycket är 100 %?
4. 80 % är 120 kr. Hur mycket är 100 %?
5. 90 % är 72 kr. Hur mycket är 100 %?
6. 60 % är 150 kr. Hur mycket är 100 %?
7. 20 % är 34 kr. Hur mycket är 100 %?
8. 30 % är 210 kr. Hur mycket är 100 %?
9. 40 % är 200 kr. Hur mycket är 100 %?
10. 70 % är 420 kr. Hur mycket är 100 %?

**Facit**
1. 30 % = 36 kr | 10 % = 36/3 = 12 kr | 100 % = 10 · 12 = 120 kr
2. 40 % = 64 kr | 10 % = 64/4 = 16 kr | 100 % = 10 · 16 = 160 kr (även 40 % = 64 kr | 20 % = 64/2 = 32 kr | 100 % = 5 · 32 = 160 kr)
3. 70 % = 91 kr | 10 % = 91/7 = 13 kr | 100 % = 10 · 13 = 130 kr
4. 80 % = 120 kr | 10 % = 120/8 = 15 kr | 100 % = 10 · 15 = 150 kr (även 80 % = 120 kr | 20 % = 120/4 = 30 kr | 100 % = 5 · 30 = 150 kr)
5. 90 % = 72 kr | 10 % = 72/9 = 8 kr | 100 % = 10 · 8 = 80 kr
6. 60 % = 150 kr | 10 % = 150/6 = 25 kr | 100 % = 10 · 25 = 250 kr (även 60 % = 150 kr | 20 % = 150/3 = 50 kr | 100 % = 5 · 50 = 250 kr)
7. 20 % = 34 kr | 10 % = 34/2 = 17 kr | 100 % = 10 · 17 = 170 kr (även 20 % = 34 kr (mittraden tom) | 100 % = 5 · 34 = 170 kr)
8. 30 % = 210 kr | 10 % = 210/3 = 70 kr | 100 % = 10 · 70 = 700 kr (även 30 % = 210 kr | 1 % = 210/30 = 7 kr | 100 % = 100 · 7 = 700 kr)
9. 40 % = 200 kr | 10 % = 200/4 = 50 kr | 100 % = 10 · 50 = 500 kr (även 40 % = 200 kr | 20 % = 200/2 = 100 kr | 100 % = 5 · 100 = 500 kr)
10. 70 % = 420 kr | 10 % = 420/7 = 60 kr | 100 % = 10 · 60 = 600 kr (även 70 % = 420 kr | 1 % = 420/70 = 6 kr | 100 % = 100 · 6 = 600 kr)

### H4 Rabatten i kronor, ordinarie pris söks, uppgifterna för 10 %-steget

Uppgifterna är H4 nr 1 och 4 i den kontrollerade filen, ordagrant och omnumrerade. De loggar på momentets löv.

**Talregler.** Bara författade uppgifter. Rabatten i kronor är delen, och rabatten i procent är procenttalet. Det ordinarie priset är det hela. Stegen ger heltal.

Svarsrad i varje uppgift: stegraden.

1. En cykel säljs med 30 % rabatt. Rabatten är 750 kr. Vad är det ordinarie priset? [G 4193]
2. En ryggsäck säljs med 40 % rabatt. Rabatten är 180 kr. Vad är det ordinarie priset? [G 4205]

**Facit**
1. 30 % = 750 kr | 10 % = 750/3 = 250 kr | 100 % = 10 · 250 = 2500 kr
2. 40 % = 180 kr | 10 % = 180/4 = 45 kr | 100 % = 10 · 45 = 450 kr (även 40 % = 180 kr | 20 % = 180/2 = 90 kr | 100 % = 5 · 90 = 450 kr)

### H6 Figur och sträcka, uppgifterna för 10 %-steget

Uppgifterna är H6 nr 4 i den kontrollerade filen, ordagrant och omnumrerade. De loggar på momentets löv.

**Talregler.** Bara författade uppgifter.
- Staplarna ritas med delStrip:
  - Odelad stapel: delStrip(10, [], { hel: p, text: etikett, skala: true }). Den färgade delen går från 0 % till p % och bär etiketten, och skalan visar 0 % och 100 %.
  - Stapel i lika delar: delStrip(n, färgade delar, { text: etikett }).
- Sträckorna ritas som en linje där en del är markerad.
- Stegen ger heltal.

Svarsrad i varje uppgift: stegraden.

1. (Figur: delStrip(10, [0, 1, 2, 3, 4, 5, 6], { text: '56 kr' }), en stapel delad i 10 lika delar där 7 delar är färgade och märkta 56 kr.) Hur mycket är hela stapeln värd? [G 4196]

**Facit**
1. 70 % = 56 kr | 10 % = 56/7 = 8 kr | 100 % = 10 · 8 = 80 kr

### H7 Jämföra och hitta felet, uppgifterna för 10 %-steget

Uppgifterna är H7 nr 2 i den kontrollerade filen, ordagrant och omnumrerade. De loggar på momentets löv.

**Talregler.** Bara författade uppgifter, alla flerval.
- Felalternativen är vanliga elevfel:
  - räknat p % av x i stället för det hela
  - delat med fel tal
  - adderat i stället för multiplicerat
  - svarat med det hela i stället för resten
- Värdena skiljer sig lite, så att svaret inte går att se utan att räkna.

1. 30 % av en summa är 21 kr. Två elever räknar ut hela summan. [4.3 nr 50]
   Ola: 30 % = 21 kr, 10 % = 21/3 = 7 kr, 100 % = 10 · 7 = 70 kr
   Mia: 30 % = 21 kr, 100 % = 30 · 21 = 630 kr
   Vem har räknat rätt?
   A Ola   B Mia   C Båda

**Facit**
1. A. Mia har multiplicerat med procenttalet i stället för att gå via ett steg.

---

# Moment 3 Procent som bråk

Löv: `proc-helabrak:rakna` (nytt).

## Stöd: Byta form

Procentens stöddokument "Byta form" (k4-procent-stod-byta-form.md) står först under Uppgifter, aldrig låst, som i dag.

## Blad 1A

**1** Procent som bråk [Y exempel s. 73, G 4183–4185, H 5186]

a) 75 % är 60 kr. Hur mycket är 100 %?

b) 40 % är 36 kr. Hur mycket är 100 %?

c) 60 % är 42 kr. Hur mycket är 100 %?

d) 80 % är 48 kr. Hur mycket är 100 %?

Svarsrad i varje deluppgift:
____ % = ____ kr
____ % = ____ / ____ = ____ kr
100 % = ____ · ____ = ____ kr

**2** Hur mycket är 100 %? [4.3 nr 41, G 4191–4192, H 5019]

a) 75 % är 120 kr. Hur mycket är 100 %?

b) 12 % är 60 kr. Hur mycket är 100 %?

c) 24 % är 18 kr. Hur mycket är 100 %?

d) 25 % är 35 kr. Hur mycket är 100 %?

e) 5 % är 35 kr. Hur mycket är 100 %?

f) 20 % är 38 kr. Hur mycket är 100 %?

g) 75 % är 225 kr. Hur mycket är 100 %?

h) 2 % är 18 kr. Hur mycket är 100 %?

i) 50 % är 135 kr. Hur mycket är 100 %?

j) 16 % är 48 kr. Hur mycket är 100 %?

Svarsrad i varje deluppgift:
____ % = ____ kr
____ % = ____ / ____ = ____ kr
100 % = ____ · ____ = ____ kr

**3** 15 % är 33 kr. Hur mycket är 100 %? [G 4192]

____ % = ____
____ % = ____ / ____ = ____
100 % = ____ · ____ = ____

**4** 45 % är 18 kg. Hur mycket är 100 %?

____ % = ____
____ % = ____ / ____ = ____
100 % = ____ · ____ = ____

**5** 35 % är 21 kr. Hur mycket är 100 %? [G 4192]

____ % = ____
____ % = ____ / ____ = ____
100 % = ____ · ____ = ____

## Blad 1B

**1** Procent som bråk [Y exempel s. 73, G 4183–4185, H 5186]

a) 75 % är 66 kr. Hur mycket är 100 %?

b) 40 % är 52 kr. Hur mycket är 100 %?

c) 60 % är 84 kr. Hur mycket är 100 %?

d) 80 % är 68 kr. Hur mycket är 100 %?

Svarsrad i varje deluppgift:
____ % = ____ kr
____ % = ____ / ____ = ____ kr
100 % = ____ · ____ = ____ kr

**2** Hur mycket är 100 %? [4.3 nr 41, G 4191–4192, H 5019]

a) 75 % är 135 kr. Hur mycket är 100 %?

b) 16 % är 72 kr. Hur mycket är 100 %?

c) 36 % är 45 kr. Hur mycket är 100 %?

d) 25 % är 55 kr. Hur mycket är 100 %?

e) 5 % är 45 kr. Hur mycket är 100 %?

f) 20 % är 64 kr. Hur mycket är 100 %?

g) 75 % är 270 kr. Hur mycket är 100 %?

h) 4 % är 26 kr. Hur mycket är 100 %?

i) 50 % är 145 kr. Hur mycket är 100 %?

j) 24 % är 54 kr. Hur mycket är 100 %?

Svarsrad i varje deluppgift:
____ % = ____ kr
____ % = ____ / ____ = ____ kr
100 % = ____ · ____ = ____ kr

**3** 15 % är 39 kr. Hur mycket är 100 %? [G 4192]

____ % = ____
____ % = ____ / ____ = ____
100 % = ____ · ____ = ____

**4** 35 % är 28 kg. Hur mycket är 100 %?

____ % = ____
____ % = ____ / ____ = ____
100 % = ____ · ____ = ____

**5** 45 % är 36 kr. Hur mycket är 100 %? [G 4192]

____ % = ____
____ % = ____ / ____ = ____
100 % = ____ · ____ = ____

### Facit Blad 1

**Blad 1A**

**1**
- a) 75 % = 60 kr | 25 % = 60/3 = 20 kr | 100 % = 4 · 20 = 80 kr (även 75 % = 60 kr | 5 % = 60/15 = 4 kr | 100 % = 20 · 4 = 80 kr)
- b) 40 % = 36 kr | 20 % = 36/2 = 18 kr | 100 % = 5 · 18 = 90 kr (även 40 % = 36 kr | 10 % = 36/4 = 9 kr | 100 % = 10 · 9 = 90 kr)
- c) 60 % = 42 kr | 20 % = 42/3 = 14 kr | 100 % = 5 · 14 = 70 kr (även 60 % = 42 kr | 10 % = 42/6 = 7 kr | 100 % = 10 · 7 = 70 kr)
- d) 80 % = 48 kr | 20 % = 48/4 = 12 kr | 100 % = 5 · 12 = 60 kr (även 80 % = 48 kr | 10 % = 48/8 = 6 kr | 100 % = 10 · 6 = 60 kr)

**2**
- a) 75 % = 120 kr | 25 % = 120/3 = 40 kr | 100 % = 4 · 40 = 160 kr (även 75 % = 120 kr | 5 % = 120/15 = 8 kr | 100 % = 20 · 8 = 160 kr)
- b) 12 % = 60 kr | 4 % = 60/3 = 20 kr | 100 % = 25 · 20 = 500 kr (även 12 % = 60 kr | 1 % = 60/12 = 5 kr | 100 % = 100 · 5 = 500 kr)
- c) 24 % = 18 kr | 4 % = 18/6 = 3 kr | 100 % = 25 · 3 = 75 kr
- d) 25 % = 35 kr (mittraden tom) | 100 % = 4 · 35 = 140 kr (även 25 % = 35 kr | 5 % = 35/5 = 7 kr | 100 % = 20 · 7 = 140 kr)
- e) 5 % = 35 kr (mittraden tom) | 100 % = 20 · 35 = 700 kr
- f) 20 % = 38 kr (mittraden tom) | 100 % = 5 · 38 = 190 kr
- g) 75 % = 225 kr | 25 % = 225/3 = 75 kr | 100 % = 4 · 75 = 300 kr
- h) 2 % = 18 kr (mittraden tom) | 100 % = 50 · 18 = 900 kr
- i) 50 % = 135 kr (mittraden tom) | 100 % = 2 · 135 = 270 kr
- j) 16 % = 48 kr | 4 % = 48/4 = 12 kr | 100 % = 25 · 12 = 300 kr

**3** 15 % = 33 kr | 5 % = 33/3 = 11 kr | 100 % = 20 · 11 = 220 kr

**4** 45 % = 18 kg | 5 % = 18/9 = 2 kg | 100 % = 20 · 2 = 40 kg

**5** 35 % = 21 kr | 5 % = 21/7 = 3 kr | 100 % = 20 · 3 = 60 kr

**Blad 1B**

**1**
- a) 75 % = 66 kr | 25 % = 66/3 = 22 kr | 100 % = 4 · 22 = 88 kr
- b) 40 % = 52 kr | 20 % = 52/2 = 26 kr | 100 % = 5 · 26 = 130 kr (även 40 % = 52 kr | 10 % = 52/4 = 13 kr | 100 % = 10 · 13 = 130 kr)
- c) 60 % = 84 kr | 20 % = 84/3 = 28 kr | 100 % = 5 · 28 = 140 kr (även 60 % = 84 kr | 10 % = 84/6 = 14 kr | 100 % = 10 · 14 = 140 kr)
- d) 80 % = 68 kr | 20 % = 68/4 = 17 kr | 100 % = 5 · 17 = 85 kr

**2**
- a) 75 % = 135 kr | 25 % = 135/3 = 45 kr | 100 % = 4 · 45 = 180 kr (även 75 % = 135 kr | 5 % = 135/15 = 9 kr | 100 % = 20 · 9 = 180 kr)
- b) 16 % = 72 kr | 4 % = 72/4 = 18 kr | 100 % = 25 · 18 = 450 kr (även 16 % = 72 kr | 2 % = 72/8 = 9 kr | 100 % = 50 · 9 = 450 kr)
- c) 36 % = 45 kr | 4 % = 45/9 = 5 kr | 100 % = 25 · 5 = 125 kr
- d) 25 % = 55 kr (mittraden tom) | 100 % = 4 · 55 = 220 kr (även 25 % = 55 kr | 5 % = 55/5 = 11 kr | 100 % = 20 · 11 = 220 kr)
- e) 5 % = 45 kr (mittraden tom) | 100 % = 20 · 45 = 900 kr
- f) 20 % = 64 kr (mittraden tom) | 100 % = 5 · 64 = 320 kr
- g) 75 % = 270 kr | 25 % = 270/3 = 90 kr | 100 % = 4 · 90 = 360 kr
- h) 4 % = 26 kr (mittraden tom) | 100 % = 25 · 26 = 650 kr
- i) 50 % = 145 kr (mittraden tom) | 100 % = 2 · 145 = 290 kr
- j) 24 % = 54 kr | 4 % = 54/6 = 9 kr | 100 % = 25 · 9 = 225 kr

**3** 15 % = 39 kr | 5 % = 39/3 = 13 kr | 100 % = 20 · 13 = 260 kr

**4** 35 % = 28 kg | 5 % = 28/7 = 4 kg | 100 % = 20 · 4 = 80 kg

**5** 45 % = 36 kr | 5 % = 36/9 = 4 kr | 100 % = 20 · 4 = 80 kr

## Blad 2A

Svarsrad i varje uppgift (Resten-raden lämnas tom när uppgiften inte frågar efter det som är kvar):

____ % = ____
____ % = ____ / ____ = ____
100 % = ____ · ____ = ____
Resten = ____ − ____ = ____

**1** Ett par skor säljs med 15 % rabatt. Rabatten är 45 kr. Vad är det ordinarie priset? [Y 58, G 4194]

**2** Ella har cyklat 75 % av vägen till skolan. Det är 6 km. Hur lång är vägen? [4.3 nr 43]

**3** (Figur: en stapel som visar en bondes odlingar. En färgad del av stapeln är jordgubbar, 24 %, och är märkt 96 m².) Hur stora är odlingarna? [4.3 nr 44]

**4** Valter har simmat 18 längder. Det är 75 % av dagens träningssträcka. Hur många längder ska han simma? [4.3 nr 43]

**5** En tank är fylld till 75 %. Den innehåller 45 liter. Hur mycket rymmer tanken? [H 5117]

**6** Under en rea är det 20 % rabatt. En tröja blir 100 kr billigare. Vad kostade tröjan före rean? [4.3 nr 42]

**7** (Figur: en rektangel delad i lika stora rutor, där 6 rutor är färgade.) De färgade rutorna är 15 % av rektangeln. Hur många rutor har rektangeln? [G 4187]

**8** Hanna gjorde sex inlägg på sociala medier med bilder från sin skejtning. Det var 20 % av alla hennes inlägg den dagen. Hur många inlägg gjorde hon sammanlagt? [Y 55]

**9** En mössa säljs med 25 % rabatt. Rabatten är 70 kr. Vad är det ordinarie priset? [G 4193]

**10** 50 % av eleverna i en klass spelar ett instrument. Det är 14 elever. Hur många elever går i klassen? [H 5186, Y 49]

## Blad 2B

Svarsrad i varje uppgift (Resten-raden lämnas tom när uppgiften inte frågar efter det som är kvar):

____ % = ____
____ % = ____ / ____ = ____
100 % = ____ · ____ = ____
Resten = ____ − ____ = ____

**1** Ett par jeans säljs med 15 % rabatt. Rabatten är 54 kr. Vad är det ordinarie priset? [Y 58, G 4194]

**2** Leo har gått 75 % av vägen till sin morfar. Det är 9 km. Hur lång är vägen? [4.3 nr 43]

**3** (Figur: en stapel som visar en bondes odlingar. En färgad del av stapeln är potatis, 16 %, och är märkt 88 m².) Hur stora är odlingarna? [4.3 nr 44]

**4** Moa har cyklat 21 km. Det är 75 % av dagens sträcka. Hur lång är dagens sträcka? [4.3 nr 43]

**5** En vattentunna är fylld till 80 %. Den innehåller 160 liter. Hur mycket rymmer tunnan? [H 5117]

**6** Under en rea är det 25 % rabatt. En jacka blir 160 kr billigare. Vad kostade jackan före rean? [4.3 nr 42]

**7** (Figur: en rektangel delad i lika stora rutor, där 9 rutor är färgade.) De färgade rutorna är 15 % av rektangeln. Hur många rutor har rektangeln? [G 4187]

**8** Elias skickade nio meddelanden till en kompis. Det var 45 % av alla meddelanden han skickade den dagen. Hur många meddelanden skickade han sammanlagt? [Y 55]

**9** En mössa säljs med 25 % rabatt. Rabatten är 85 kr. Vad är det ordinarie priset? [G 4193]

**10** 50 % av eleverna i en klass har en egen dator. Det är 15 elever. Hur många elever går i klassen? [H 5186, Y 49]

### Facit Blad 2

**Blad 2A**

**1** 15 % = 45 kr | 5 % = 45/3 = 15 kr | 100 % = 20 · 15 = 300 kr (även 15 % = 45 kr | 1 % = 45/15 = 3 kr | 100 % = 100 · 3 = 300 kr) (Resten-raden tom)

**2** 75 % = 6 km | 25 % = 6/3 = 2 km | 100 % = 4 · 2 = 8 km (Resten-raden tom)

**3** 24 % = 96 m² | 4 % = 96/6 = 16 m² | 100 % = 25 · 16 = 400 m² (även 24 % = 96 m² | 1 % = 96/24 = 4 m² | 100 % = 100 · 4 = 400 m²) (Resten-raden tom)

**4** 75 % = 18 längder | 25 % = 18/3 = 6 längder | 100 % = 4 · 6 = 24 längder (Resten-raden tom)

**5** 75 % = 45 liter | 25 % = 45/3 = 15 liter | 100 % = 4 · 15 = 60 liter (även 75 % = 45 liter | 5 % = 45/15 = 3 liter | 100 % = 20 · 3 = 60 liter) (Resten-raden tom)

**6** 20 % = 100 kr (mittraden tom) | 100 % = 5 · 100 = 500 kr (även 20 % = 100 kr | 10 % = 100/2 = 50 kr | 100 % = 10 · 50 = 500 kr) (Resten-raden tom)

**7** 15 % = 6 rutor | 5 % = 6/3 = 2 rutor | 100 % = 20 · 2 = 40 rutor (Resten-raden tom)

**8** 20 % = 6 inlägg (mittraden tom) | 100 % = 5 · 6 = 30 inlägg (Resten-raden tom)

**9** 25 % = 70 kr (mittraden tom) | 100 % = 4 · 70 = 280 kr (även 25 % = 70 kr | 5 % = 70/5 = 14 kr | 100 % = 20 · 14 = 280 kr) (Resten-raden tom)

**10** 50 % = 14 elever (mittraden tom) | 100 % = 2 · 14 = 28 elever (Resten-raden tom)

**Blad 2B**

**1** 15 % = 54 kr | 5 % = 54/3 = 18 kr | 100 % = 20 · 18 = 360 kr (Resten-raden tom)

**2** 75 % = 9 km | 25 % = 9/3 = 3 km | 100 % = 4 · 3 = 12 km (Resten-raden tom)

**3** 16 % = 88 m² | 4 % = 88/4 = 22 m² | 100 % = 25 · 22 = 550 m² (även 16 % = 88 m² | 2 % = 88/8 = 11 m² | 100 % = 50 · 11 = 550 m²) (Resten-raden tom)

**4** 75 % = 21 km | 25 % = 21/3 = 7 km | 100 % = 4 · 7 = 28 km (Resten-raden tom)

**5** 80 % = 160 liter | 20 % = 160/4 = 40 liter | 100 % = 5 · 40 = 200 liter (även 80 % = 160 liter | 10 % = 160/8 = 20 liter | 100 % = 10 · 20 = 200 liter) (Resten-raden tom)

**6** 25 % = 160 kr (mittraden tom) | 100 % = 4 · 160 = 640 kr (även 25 % = 160 kr | 5 % = 160/5 = 32 kr | 100 % = 20 · 32 = 640 kr) (Resten-raden tom)

**7** 15 % = 9 rutor | 5 % = 9/3 = 3 rutor | 100 % = 20 · 3 = 60 rutor (Resten-raden tom)

**8** 45 % = 9 meddelanden | 5 % = 9/9 = 1 meddelande | 100 % = 20 · 1 = 20 meddelanden (Resten-raden tom)

**9** 25 % = 85 kr (mittraden tom) | 100 % = 4 · 85 = 340 kr (även 25 % = 85 kr | 5 % = 85/5 = 17 kr | 100 % = 20 · 17 = 340 kr) (Resten-raden tom)

**10** 50 % = 15 elever (mittraden tom) | 100 % = 2 · 15 = 30 elever (Resten-raden tom)

## Blad 3A

**1** 40 % av vikten på en låda är 120 g. Vad väger lådan? [Y 56]

A 48 g   B 300 g   C 30 g   D 3 kg

**2** 20 % av ett tal är 60. Vilket är talet? [Scala 27, G 4183]

A 12   B 80   C 120   D 300

**3** Ida räknade så här: "25 % = 40 kr, 100 % = 25 · 40 = 1000 kr". [H 5041, E 16]

a) Vad är fel?

A Hon har multiplicerat med 25 i stället för med 4.   B Hon har delat med fel tal.   C Inget är fel.

b) Vad är 100 %?

A 1000 kr   B 160 kr   C 10 kr

**4** (Figur: en stapel från 0 % till 100 %. Den färgade delen är 75 % och är 36 cm lång.) Hur lång är hela stapeln? [H 5017]

A 27 cm   B 48 cm   C 144 cm

## Blad 3B

**1** 60 % av vikten på ett paket är 330 g. Vad väger paketet? [Y 56]

A 198 g   B 55 g   C 550 g   D 5,5 kg

**2** 25 % av ett tal är 32. Vilket är talet? [Scala 27, G 4183]

A 8   B 128   C 57   D 800

**3** Omar räknade så här: "20 % = 35 kr, 100 % = 20 · 35 = 700 kr". [H 5041, E 16]

a) Vad är fel?

A Han har multiplicerat med 20 i stället för med 5.   B Han har delat med fel tal.   C Inget är fel.

b) Vad är 100 %?

A 700 kr   B 175 kr   C 7 kr

**4** (Figur: en stapel från 0 % till 100 %. Den färgade delen är 60 % och är 48 cm lång.) Hur lång är hela stapeln? [H 5017]

A 80 cm   B 108 cm   C 288 cm

### Facit Blad 3

**Blad 3A**

**1** B. 40 % = 120 g | 20 % = 120/2 = 60 g | 100 % = 5 · 60 = 300 g (även 40 % = 120 g | 10 % = 120/4 = 30 g | 100 % = 10 · 30 = 300 g). Felalternativen: 48 g = 40 % av 120, 30 g = 120/4, 3 kg = 120/40 i fel enhet.

**2** D. 20 % = 60 (mittraden tom) | 100 % = 5 · 60 = 300 (även 20 % = 60 | 10 % = 60/2 = 30 | 100 % = 10 · 30 = 300). 12 = 20 % av 60.

**3** a) A  b) B. 25 % = 40 kr (mittraden tom) | 100 % = 4 · 40 = 160 kr

**4** B. 75 % = 36 cm | 25 % = 36/3 = 12 cm | 100 % = 4 · 12 = 48 cm

**Blad 3B**

**1** C. 60 % = 330 g | 20 % = 330/3 = 110 g | 100 % = 5 · 110 = 550 g (även 60 % = 330 g | 10 % = 330/6 = 55 g | 100 % = 10 · 55 = 550 g). Felalternativen: 198 g = 60 % av 330, 55 g = 330/6, 5,5 kg = 330/60 i fel enhet.

**2** B. 25 % = 32 (mittraden tom) | 100 % = 4 · 32 = 128. Felalternativen: 8 = 25 % av 32, 57 = 32 + 25, 800 = 25 · 32.

**3** a) A  b) B. 20 % = 35 kr (mittraden tom) | 100 % = 5 · 35 = 175 kr

**4** A. 60 % = 48 cm | 20 % = 48/3 = 16 cm | 100 % = 5 · 16 = 80 cm (även 60 % = 48 cm | 10 % = 48/6 = 8 cm | 100 % = 10 · 8 = 80 cm). Felalternativen: 108 = 48 + 60, 288 = 6 · 48.

## Procent som bråk, Test 1

Miniräknare: av.

**Svarsraden** är den spegelvända stegraden från bladen:

____ % = ____
____ % = ____ / ____ = ____
100 % = ____ · ____ = ____

**1** 75 % är 48 kr. Hur mycket är 100 %? [Blad 1]

**2** Emil har sprungit 60 % av ett lopp. Det är 9 km. Hur långt är loppet? [Blad 2]

**3** En lampa säljs med 20 % rabatt. Rabatten är 46 kr. Vad är det ordinarie priset? [Blad 2]

**4** (Figur: delStrip(10, [], { hel: 45, text: '36 m', skala: true }), en stapel från 0 % till 100 % där den färgade delen är 45 % och märkt 36 m.) Hur lång är hela stapeln? [Blad 2]

**5** Vilket tecken ska stå i rutan: <, = eller >? [Blad 3]

Talet där 75 % är 63  □  Talet där 60 % är 51

### Facit Test 1

**1** 75 % = 48 kr | 25 % = 48/3 = 16 kr | 100 % = 4 · 16 = 64 kr

**2** 60 % = 9 km | 20 % = 9/3 = 3 km | 100 % = 5 · 3 = 15 km

**3** 20 % = 46 kr (mittraden tom) | 100 % = 5 · 46 = 230 kr (även 20 % = 46 kr | 10 % = 46/2 = 23 kr | 100 % = 10 · 23 = 230 kr)

**4** 45 % = 36 m | 5 % = 36/9 = 4 m | 100 % = 20 · 4 = 80 m

**5** < (75 % = 63, 25 % = 63/3 = 21, 100 % = 4 · 21 = 84. 60 % = 51, 20 % = 51/3 = 17, 100 % = 5 · 17 = 85.)

## Metodträning

Ur grenen "Det hela": H3; H4 nr 2, 3, 5, 7 och 8; H6 nr 1, 2, 3, 5, 6, 7 och 8; H7 nr 1, 5 och 6. Allt står ordagrant och loggar på momentets löv.

### H3 Procent som bråk

**Talregler**
- Uppgiften: "p % är x kr. Hur mycket är 100 %?"
- p är 25, 75, 20, 50, 40, 60 eller 80.
- Steget är bråket: 25 % = 1/4, 20 % = 1/5, 50 % = 1/2.
  - 75 %: 25 % = x/3, och 100 % = 4 · (x/3).
  - 40 %, 60 % och 80 %: 20 % = x/2, x/3 eller x/4, och 100 % = 5 · steget.
  - 25 %, 20 % och 50 %: mittraden tom. 100 % = 4 · x, 5 · x eller 2 · x.
- x är delbart med täljarens tal (3, 2, 3 eller 4), så att steget är ett heltal.
- Steget är 3–60, eller ett jämnt tiotal 70–120.

1. 75 % är 90 kr. Hur mycket är 100 %?
2. 25 % är 45 kr. Hur mycket är 100 %?
3. 20 % är 26 kr. Hur mycket är 100 %?
4. 50 % är 55 kr. Hur mycket är 100 %?
5. 40 % är 44 kr. Hur mycket är 100 %?
6. 60 % är 75 kr. Hur mycket är 100 %?
7. 80 % är 64 kr. Hur mycket är 100 %?
8. 75 % är 21 kr. Hur mycket är 100 %?
9. 25 % är 120 kr. Hur mycket är 100 %?
10. 80 % är 200 kr. Hur mycket är 100 %?

**Facit**
1. 75 % = 90 kr | 25 % = 90/3 = 30 kr | 100 % = 4 · 30 = 120 kr
2. 25 % = 45 kr (mittraden tom) | 100 % = 4 · 45 = 180 kr
3. 20 % = 26 kr (mittraden tom) | 100 % = 5 · 26 = 130 kr
4. 50 % = 55 kr (mittraden tom) | 100 % = 2 · 55 = 110 kr
5. 40 % = 44 kr | 20 % = 44/2 = 22 kr | 100 % = 5 · 22 = 110 kr (även 40 % = 44 kr | 10 % = 44/4 = 11 kr | 100 % = 10 · 11 = 110 kr)
6. 60 % = 75 kr | 20 % = 75/3 = 25 kr | 100 % = 5 · 25 = 125 kr
7. 80 % = 64 kr | 20 % = 64/4 = 16 kr | 100 % = 5 · 16 = 80 kr (även 80 % = 64 kr | 10 % = 64/8 = 8 kr | 100 % = 10 · 8 = 80 kr)
8. 75 % = 21 kr | 25 % = 21/3 = 7 kr | 100 % = 4 · 7 = 28 kr
9. 25 % = 120 kr (mittraden tom) | 100 % = 4 · 120 = 480 kr
10. 80 % = 200 kr | 20 % = 200/4 = 50 kr | 100 % = 5 · 50 = 250 kr (även 80 % = 200 kr | 10 % = 200/8 = 25 kr | 100 % = 10 · 25 = 250 kr)

### H4 Rabatten i kronor, ordinarie pris söks, uppgifterna för Procent som bråk

Uppgifterna är H4 nr 2, 3, 5, 7 och 8 i den kontrollerade filen, ordagrant och omnumrerade. De loggar på momentets löv.

**Talregler.** Bara författade uppgifter. Rabatten i kronor är delen, och rabatten i procent är procenttalet. Det ordinarie priset är det hela. Stegen ger heltal.

Svarsrad i varje uppgift: stegraden.

1. Ett par jeans säljs med 25 % rabatt. Rabatten är 95 kr. Vad är det ordinarie priset? [G 4193]
2. Ett par hörlurar säljs med 15 % rabatt. Rabatten är 60 kr. Vad är det ordinarie priset? [Y 58]
3. Ett par skidor säljs med 35 % rabatt. Rabatten är 210 kr. Vad är det ordinarie priset? [G 4205]
4. En klocka säljs med 50 % rabatt. Rabatten är 275 kr. Vad är det ordinarie priset? [4.3 nr 42]
5. Ett tält säljs med 12 % rabatt. Rabatten är 96 kr. Vad är det ordinarie priset? [G 4195]

**Facit**
1. 25 % = 95 kr (mittraden tom) | 100 % = 4 · 95 = 380 kr (även 25 % = 95 kr | 5 % = 95/5 = 19 kr | 100 % = 20 · 19 = 380 kr)
2. 15 % = 60 kr | 5 % = 60/3 = 20 kr | 100 % = 20 · 20 = 400 kr (även 15 % = 60 kr | 1 % = 60/15 = 4 kr | 100 % = 100 · 4 = 400 kr)
3. 35 % = 210 kr | 5 % = 210/7 = 30 kr | 100 % = 20 · 30 = 600 kr (även 35 % = 210 kr | 1 % = 210/35 = 6 kr | 100 % = 100 · 6 = 600 kr)
4. 50 % = 275 kr (mittraden tom) | 100 % = 2 · 275 = 550 kr
5. 12 % = 96 kr | 4 % = 96/3 = 32 kr | 100 % = 25 · 32 = 800 kr (även 12 % = 96 kr | 1 % = 96/12 = 8 kr | 100 % = 100 · 8 = 800 kr)

### H6 Figur och sträcka, uppgifterna för Procent som bråk

Uppgifterna är H6 nr 1, 2, 3, 5, 6, 7 och 8 i den kontrollerade filen, ordagrant och omnumrerade. De loggar på momentets löv.

**Talregler.** Bara författade uppgifter.
- Staplarna ritas med delStrip:
  - Odelad stapel: delStrip(10, [], { hel: p, text: etikett, skala: true }). Den färgade delen går från 0 % till p % och bär etiketten, och skalan visar 0 % och 100 %.
  - Stapel i lika delar: delStrip(n, färgade delar, { text: etikett }).
- Sträckorna ritas som en linje där en del är markerad.
- Stegen ger heltal.

Svarsrad i varje uppgift: stegraden.

1. (Figur: delStrip(10, [], { hel: 20, text: '15 cm', skala: true }), en stapel från 0 % till 100 % där den färgade delen är 20 % och märkt 15 cm.) Hur lång är hela stapeln? [H 5017–5018]
2. (Figur: delStrip(10, [], { hel: 60, text: '48 m', skala: true }).) Hur lång är hela stapeln? [H 5017–5018]
3. (Figur: delStrip(10, [], { hel: 35, text: 'Potatis, 21 m²', skala: true }), en stapel som visar en trädgård, där potatislandet är 35 % och märkt 21 m².) Hur stor är trädgården? [4.3 nr 44]
4. (Figur: delStrip(5, [0, 1], { text: '18 liter' }), en stapel delad i 5 lika delar där 2 delar är färgade och märkta 18 liter.) Hur mycket är hela stapeln? [G 4196]
5. (Figur: en sträcka. Den blå delen är 25 % av sträckan och är 13 mm.) Hur lång är hela sträckan? [H 5017]
6. (Figur: en sträcka. Den blå delen är 15 % av sträckan och är 27 mm.) Hur lång är hela sträckan? [H 5017]
7. (Figur: delStrip(10, [], { hel: 80, text: 'Skog, 1 200 m²', skala: true }), en stapel som visar en tomt, där skogen är 80 % och märkt 1 200 m².) Hur stor är tomten? [4.3 nr 44]

**Facit**
1. 20 % = 15 cm (mittraden tom) | 100 % = 5 · 15 = 75 cm
2. 60 % = 48 m | 20 % = 48/3 = 16 m | 100 % = 5 · 16 = 80 m (även 60 % = 48 m | 10 % = 48/6 = 8 m | 100 % = 10 · 8 = 80 m)
3. 35 % = 21 m² | 5 % = 21/7 = 3 m² | 100 % = 20 · 3 = 60 m²
4. 40 % = 18 liter | 20 % = 18/2 = 9 liter | 100 % = 5 · 9 = 45 liter
5. 25 % = 13 mm (mittraden tom) | 100 % = 4 · 13 = 52 mm
6. 15 % = 27 mm | 5 % = 27/3 = 9 mm | 100 % = 20 · 9 = 180 mm
7. 80 % = 1200 m² | 20 % = 1200/4 = 300 m² | 100 % = 5 · 300 = 1500 m² (även 80 % = 1200 m² | 10 % = 1200/8 = 150 m² | 100 % = 10 · 150 = 1500 m²)

### H7 Jämföra och hitta felet, uppgifterna för Procent som bråk

Uppgifterna är H7 nr 1, 5 och 6 i den kontrollerade filen, ordagrant och omnumrerade. De loggar på momentets löv.

**Talregler.** Bara författade uppgifter, alla flerval.
- Felalternativen är vanliga elevfel:
  - räknat p % av x i stället för det hela
  - delat med fel tal
  - adderat i stället för multiplicerat
  - svarat med det hela i stället för resten
- Värdena skiljer sig lite, så att svaret inte går att se utan att räkna.

1. 20 % av ett tal är 14. Vilket är talet? [Scala 27]
   A 2,8   B 28   C 70   D 280
2. En jacka säljs med 60 % rabatt. Rabatten är 84 kr. Vad är det ordinarie priset? [G 4205]
   A 140 kr   B 144 kr   C 210 kr   D 56 kr
3. 25 % av bollarna i en låda är röda. Det är 9 bollar. Hur många bollar är inte röda? [G 4209]
   A 36   B 27   C 34   D 225

**Facit**
1. C. 20 % = 14 (mittraden tom) | 100 % = 5 · 14 = 70. Felalternativen: 2,8 = 20 % av 14, 28 = 2 · 14, 280 = 20 · 14.
2. A. 60 % = 84 kr | 20 % = 84/3 = 28 kr | 100 % = 5 · 28 = 140 kr. Felalternativen:
   - 144 kr = 60 + 84, adderat.
   - 210 kr = 84 räknat som 40 %, alltså det man betalar: 10 % = 84/4 = 21 kr, 100 % = 210 kr.
   - 56 kr = 140 − 84, resten i stället för det hela.
3. B. 25 % = 9 bollar (mittraden tom) | 100 % = 4 · 9 = 36 bollar | Resten = 36 − 9 = 27 bollar. Felalternativen:
   - 36 = det hela i stället för resten.
   - 34 = 9 + 25, adderat.
   - 225 = 25 · 9, multiplicerat med procenttalet.

---

# Moment 4 Lästal

Löv: `proc-hela:rakna` (finns; pluggen inför slutprovet i åk 8 loggar dit).

## Stöd: Byta form

Procentens stöddokument "Byta form" (k4-procent-stod-byta-form.md) står först under Uppgifter, aldrig låst, som i dag.

## Blad 1A

Svarsrad i varje uppgift (Resten-raden lämnas tom när uppgiften inte frågar efter det som är kvar):

____ % = ____
____ % = ____ / ____ = ____
100 % = ____ · ____ = ____
Resten = ____ − ____ = ____

**1** 30 % av eleverna i en klass åker buss. Det är 12 elever. Hur många elever åker inte buss? [4.3 Starter]

**2** Noah har läst 75 sidor. Det är 60 % av boken. Hur många sidor har han kvar att läsa? [4.3 nr 51]

**3** 8 % av lamporna i en leverans var trasiga. Det var 24 lampor. Hur många lampor var hela? [4.3 Starter]

**4** 40 % av medlemmarna i en klubb är pojkar. Det är 18 pojkar. Hur många flickor finns i klubben? [G 4209]

**5** 15 % av godiset i en påse är rött. Det är 12 godisbitar. Hur många godisbitar är inte röda? [G 4209]

**6** Mira har betalat 70 % av en resa. Hon har betalat 350 kr. Hur mycket har hon kvar att betala? [4.3 nr 49]

**7** 16 % av bilarna i en kontroll körde för fort. Det var 32 bilar. Hur många bilar körde inte för fort? [G 4220]

**8** I en låda är 5 äpplen ruttna. Det motsvarar 20 % av alla äpplen i lådan. Hur många friska äpplen finns det i lådan? [4.3 Starter]

A 100   B 25   C 20   D 4

## Blad 1B

Svarsrad i varje uppgift (Resten-raden lämnas tom när uppgiften inte frågar efter det som är kvar):

____ % = ____
____ % = ____ / ____ = ____
100 % = ____ · ____ = ____
Resten = ____ − ____ = ____

**1** 60 % av eleverna i en klass har syskon. Det är 15 elever. Hur många elever har inga syskon? [4.3 Starter]

**2** Ida har läst 135 sidor. Det är 45 % av boken. Hur många sidor har hon kvar att läsa? [4.3 nr 51]

**3** 6 % av glasen i en leverans var trasiga. Det var 30 glas. Hur många glas var hela? [4.3 Starter]

**4** 30 % av medlemmarna i en kör är män. Det är 21 män. Hur många kvinnor finns i kören? [G 4209]

**5** 35 % av kulorna i en påse är blå. Det är 14 kulor. Hur många kulor är inte blå? [G 4209]

**6** Leo har betalat 40 % av en gitarr. Han har betalat 360 kr. Hur mycket har han kvar att betala? [4.3 nr 49]

**7** 12 % av bilarna i en kontroll hade fel på lamporna. Det var 27 bilar. Hur många bilar hade inte fel på lamporna? [G 4220]

**8** I en korg är 6 bananer bruna. Det motsvarar 25 % av alla bananer i korgen. Hur många bananer är inte bruna? [4.3 Starter]

A 18   B 24   C 150   D 19

### Facit Blad 1

**Blad 1A**

**1** 30 % = 12 elever | 10 % = 12/3 = 4 elever | 100 % = 10 · 4 = 40 elever (även 30 % = 12 elever | 5 % = 12/6 = 2 elever | 100 % = 20 · 2 = 40 elever) | Resten = 40 − 12 = 28 elever

**2** 60 % = 75 sidor | 20 % = 75/3 = 25 sidor | 100 % = 5 · 25 = 125 sidor (även 60 % = 75 sidor | 4 % = 75/15 = 5 sidor | 100 % = 25 · 5 = 125 sidor) | Resten = 125 − 75 = 50 sidor

**3** 8 % = 24 lampor | 1 % = 24/8 = 3 lampor | 100 % = 100 · 3 = 300 lampor (även 8 % = 24 lampor | 4 % = 24/2 = 12 lampor | 100 % = 25 · 12 = 300 lampor) | Resten = 300 − 24 = 276 lampor

**4** 40 % = 18 medlemmar | 20 % = 18/2 = 9 medlemmar | 100 % = 5 · 9 = 45 medlemmar | Resten = 45 − 18 = 27 medlemmar

**5** 15 % = 12 godisbitar | 5 % = 12/3 = 4 godisbitar | 100 % = 20 · 4 = 80 godisbitar | Resten = 80 − 12 = 68 godisbitar

**6** 70 % = 350 kr | 10 % = 350/7 = 50 kr | 100 % = 10 · 50 = 500 kr (även 70 % = 350 kr | 1 % = 350/70 = 5 kr | 100 % = 100 · 5 = 500 kr) | Resten = 500 − 350 = 150 kr

**7** 16 % = 32 bilar | 4 % = 32/4 = 8 bilar | 100 % = 25 · 8 = 200 bilar (även 16 % = 32 bilar | 1 % = 32/16 = 2 bilar | 100 % = 100 · 2 = 200 bilar) | Resten = 200 − 32 = 168 bilar

**8** C. 20 % = 5 äpplen (mittraden tom) | 100 % = 5 · 5 = 25 äpplen | Resten = 25 − 5 = 20 friska äpplen. Felalternativen: 100 = 5 · 20, 25 = det hela, 4 = 20/5.

**Blad 1B**

**1** 60 % = 15 elever | 20 % = 15/3 = 5 elever | 100 % = 5 · 5 = 25 elever | Resten = 25 − 15 = 10 elever

**2** 45 % = 135 sidor | 5 % = 135/9 = 15 sidor | 100 % = 20 · 15 = 300 sidor (även 45 % = 135 sidor | 1 % = 135/45 = 3 sidor | 100 % = 100 · 3 = 300 sidor) | Resten = 300 − 135 = 165 sidor

**3** 6 % = 30 glas | 1 % = 30/6 = 5 glas | 100 % = 100 · 5 = 500 glas (även 6 % = 30 glas | 2 % = 30/3 = 10 glas | 100 % = 50 · 10 = 500 glas) | Resten = 500 − 30 = 470 glas

**4** 30 % = 21 medlemmar | 10 % = 21/3 = 7 medlemmar | 100 % = 10 · 7 = 70 medlemmar | Resten = 70 − 21 = 49 kvinnor

**5** 35 % = 14 kulor | 5 % = 14/7 = 2 kulor | 100 % = 20 · 2 = 40 kulor | Resten = 40 − 14 = 26 kulor

**6** 40 % = 360 kr | 10 % = 360/4 = 90 kr | 100 % = 10 · 90 = 900 kr (även 40 % = 360 kr | 20 % = 360/2 = 180 kr | 100 % = 5 · 180 = 900 kr) | Resten = 900 − 360 = 540 kr

**7** 12 % = 27 bilar | 4 % = 27/3 = 9 bilar | 100 % = 25 · 9 = 225 bilar | Resten = 225 − 27 = 198 bilar

**8** A. 25 % = 6 bananer (mittraden tom) | 100 % = 4 · 6 = 24 bananer | Resten = 24 − 6 = 18 bananer. Felalternativen: 24 = det hela, 150 = 6 · 25, 19 = 25 − 6.

## Blad 2A

Svarsrad i varje uppgift (Resten-raden lämnas tom när uppgiften inte frågar efter det som är kvar):

____ % = ____
____ % = ____ / ____ = ____
100 % = ____ · ____ = ____
Resten = ____ − ____ = ____

**1** (Figur: en stapel från 0 % till 100 %. Den färgade delen går från 0 % till 30 % och är 24 cm lång.) Hur lång är hela stapeln? [H 5017–5018]

**2** En jacka säljs med 40 % rabatt. Rabatten är 160 kr. Vad är det ordinarie priset? [G 4205]

**3** En kamera säljs med 12 % rabatt. Rabatten är 72 kr. Vad är det ordinarie priset? [Y 58, G 4195]

**4** 3 % av äpplena i en låda är ruttna. Det är 15 äpplen. Hur många äpplen finns i lådan? [G 4189]

**5** På en konsert var 210 av besökarna barn. Det var 70 % av alla besökare. Hur många besökare var det? [G 4216]

**6** 90 % av platserna på ett tåg är bokade. Det är 180 platser. Hur många platser har tåget? [G 4216]

## Blad 2B

Svarsrad i varje uppgift (Resten-raden lämnas tom när uppgiften inte frågar efter det som är kvar):

____ % = ____
____ % = ____ / ____ = ____
100 % = ____ · ____ = ____
Resten = ____ − ____ = ____

**1** (Figur: en stapel från 0 % till 100 %. Den färgade delen går från 0 % till 35 % och är 42 cm lång.) Hur lång är hela stapeln? [H 5017–5018]

**2** En jacka säljs med 35 % rabatt. Rabatten är 210 kr. Vad är det ordinarie priset? [G 4205]

**3** En cykel säljs med 8 % rabatt. Rabatten är 128 kr. Vad är det ordinarie priset? [Y 58, G 4195]

**4** 2 % av äggen på en äggfarm var spruckna. Det var 14 ägg. Hur många ägg fanns det på äggfarmen? [G 4189]

**5** På en konsert var 240 av besökarna vuxna. Det var 60 % av alla besökare. Hur många besökare var det? [G 4216]

**6** 95 % av platserna på ett tåg är bokade. Det är 380 platser. Hur många platser har tåget? [G 4216]

### Facit Blad 2

**Blad 2A**

**1** 30 % = 24 cm | 10 % = 24/3 = 8 cm | 100 % = 10 · 8 = 80 cm (även 30 % = 24 cm | 5 % = 24/6 = 4 cm | 100 % = 20 · 4 = 80 cm) (Resten-raden tom)

**2** 40 % = 160 kr | 10 % = 160/4 = 40 kr | 100 % = 10 · 40 = 400 kr (även 40 % = 160 kr | 1 % = 160/40 = 4 kr | 100 % = 100 · 4 = 400 kr) (Resten-raden tom)

**3** 12 % = 72 kr | 4 % = 72/3 = 24 kr | 100 % = 25 · 24 = 600 kr (även 12 % = 72 kr | 1 % = 72/12 = 6 kr | 100 % = 100 · 6 = 600 kr) (Resten-raden tom)

**4** 3 % = 15 äpplen | 1 % = 15/3 = 5 äpplen | 100 % = 100 · 5 = 500 äpplen (Resten-raden tom)

**5** 70 % = 210 besökare | 10 % = 210/7 = 30 besökare | 100 % = 10 · 30 = 300 besökare (även 70 % = 210 besökare | 1 % = 210/70 = 3 besökare | 100 % = 100 · 3 = 300 besökare) (Resten-raden tom)

**6** 90 % = 180 platser | 10 % = 180/9 = 20 platser | 100 % = 10 · 20 = 200 platser (även 90 % = 180 platser | 1 % = 180/90 = 2 platser | 100 % = 100 · 2 = 200 platser) (Resten-raden tom)

**Blad 2B**

**1** 35 % = 42 cm | 5 % = 42/7 = 6 cm | 100 % = 20 · 6 = 120 cm (Resten-raden tom)

**2** 35 % = 210 kr | 5 % = 210/7 = 30 kr | 100 % = 20 · 30 = 600 kr (även 35 % = 210 kr | 1 % = 210/35 = 6 kr | 100 % = 100 · 6 = 600 kr) (Resten-raden tom)

**3** 8 % = 128 kr | 1 % = 128/8 = 16 kr | 100 % = 100 · 16 = 1600 kr (även 8 % = 128 kr | 4 % = 128/2 = 64 kr | 100 % = 25 · 64 = 1600 kr) (Resten-raden tom)

**4** 2 % = 14 ägg (mittraden tom) | 100 % = 50 · 14 = 700 ägg (Resten-raden tom)

**5** 60 % = 240 besökare | 20 % = 240/3 = 80 besökare | 100 % = 5 · 80 = 400 besökare (även 60 % = 240 besökare | 10 % = 240/6 = 40 besökare | 100 % = 10 · 40 = 400 besökare) (Resten-raden tom)

**6** 95 % = 380 platser | 5 % = 380/19 = 20 platser | 100 % = 20 · 20 = 400 platser (Resten-raden tom)

## Blad 3A

Svarsrad i varje uppgift (Resten-raden lämnas tom när uppgiften inte frågar efter det som är kvar):

____ % = ____
____ % = ____ / ____ = ____
100 % = ____ · ____ = ____
Resten = ____ − ____ = ____

**1** Ella har sparat 120 kr och får 30 kr till av sin mormor. Då har hon sparat 25 % av priset på en jacka. Vad kostar jackan? [författad, G 4190]

**2** I klass 7A är 20 % av eleverna med i en kör. Det är 5 elever. I klass 7B är 10 % med i kören. Det är 3 elever. Hur många elever går i de två klasserna tillsammans? [författad, H 5019]

**3** Ella har sprungit 600 m. Det är 30 % av sträckan. Hur många kilometer är hela sträckan? [4.3 nr 43]

**4** Noah läste 45 sidor på måndagen och 27 sidor på tisdagen. Då har han läst 24 % av boken. Hur många sidor har boken? [författad, 4.3 nr 51]

**5** Mira har betalat en cykel i två delar, 150 kr och 130 kr. Det är 40 % av priset. Vad kostar cykeln? [4.3 nr 49]

**6** I lag A är 18 spelare med på träningen. Det är 60 % av lagets spelare. Lag B har 5 spelare färre än lag A. Hur många spelare har lag B? [författad, Y 49]

**7** 35 % av eleverna på en skola åker buss. Det är 140 elever. Efter sommaren börjar 50 nya elever på skolan. Hur många elever går på skolan då? [författad, G 4216]

## Blad 3B

Svarsrad i varje uppgift (Resten-raden lämnas tom när uppgiften inte frågar efter det som är kvar):

____ % = ____
____ % = ____ / ____ = ____
100 % = ____ · ____ = ____
Resten = ____ − ____ = ____

**1** Leo har sparat 260 kr och får 40 kr till av sin farfar. Då har han sparat 20 % av priset på en cykel. Vad kostar cykeln? [författad, G 4190]

**2** I klass 7C är 25 % av eleverna med i skolorkestern. Det är 7 elever. I klass 7D är 50 % med i skolorkestern. Det är 13 elever. Hur många elever går i de två klasserna tillsammans? [författad, H 5019]

**3** Moa har cyklat 2 250 m. Det är 75 % av sträckan. Hur många kilometer är hela sträckan? [4.3 nr 43]

**4** Ida löste 58 uppgifter på måndagen och 54 uppgifter på tisdagen. Då har hon löst 28 % av uppgifterna i boken. Hur många uppgifter finns i boken? [författad, 4.3 nr 51]

**5** Leo har betalat en resa i två delar, 230 kr och 190 kr. Det är 30 % av priset. Vad kostar resan? [4.3 nr 49]

**6** I en kör sjunger 24 personer på konserten. Det är 75 % av körens medlemmar. Orkestern har 9 medlemmar färre än kören. Hur många medlemmar har orkestern? [författad, Y 49]

**7** 45 % av medlemmarna i en idrottsklubb spelar fotboll. Det är 180 medlemmar. Under året går 60 nya medlemmar med i klubben. Hur många medlemmar har klubben då? [författad, G 4216]

### Facit Blad 3

**Blad 3A**

**1** 120 + 30 = 150 kr. 25 % = 150 kr (mittraden tom) | 100 % = 4 · 150 = 600 kr (Resten-raden tom)

**2** 7A: 20 % = 5 elever (mittraden tom) | 100 % = 5 · 5 = 25 elever. 7B: 10 % = 3 elever (mittraden tom) | 100 % = 10 · 3 = 30 elever. 25 + 30 = 55 elever (Resten-raden tom)

**3** 30 % = 600 m | 10 % = 600/3 = 200 m | 100 % = 10 · 200 = 2000 m. 2000 m = 2 km (Resten-raden tom)

**4** 45 + 27 = 72 sidor. 24 % = 72 sidor | 4 % = 72/6 = 12 sidor | 100 % = 25 · 12 = 300 sidor (även 1 % = 72/24 = 3 sidor | 100 % = 100 · 3 = 300 sidor) (Resten-raden tom)

**5** 150 + 130 = 280 kr. 40 % = 280 kr | 10 % = 280/4 = 70 kr | 100 % = 10 · 70 = 700 kr (Resten-raden tom)

**6** 60 % = 18 spelare | 20 % = 18/3 = 6 spelare | 100 % = 5 · 6 = 30 spelare (även 10 % = 18/6 = 3 spelare | 100 % = 10 · 3 = 30 spelare) | Resten = 30 − 5 = 25 spelare

**7** 35 % = 140 elever | 5 % = 140/7 = 20 elever | 100 % = 20 · 20 = 400 elever (även 1 % = 140/35 = 4 elever | 100 % = 100 · 4 = 400 elever). 400 + 50 = 450 elever (Resten-raden tom)

**Blad 3B**

**1** 260 + 40 = 300 kr. 20 % = 300 kr (mittraden tom) | 100 % = 5 · 300 = 1500 kr (även 20 % = 300 kr | 10 % = 300/2 = 150 kr | 100 % = 10 · 150 = 1500 kr) (Resten-raden tom)

**2** 7C: 25 % = 7 elever (mittraden tom) | 100 % = 4 · 7 = 28 elever. 7D: 50 % = 13 elever (mittraden tom) | 100 % = 2 · 13 = 26 elever. 28 + 26 = 54 elever (Resten-raden tom)

**3** 75 % = 2250 m | 25 % = 2250/3 = 750 m | 100 % = 4 · 750 = 3000 m. 3000 m = 3 km (Resten-raden tom)

**4** 58 + 54 = 112 uppgifter. 28 % = 112 uppgifter | 4 % = 112/7 = 16 uppgifter | 100 % = 25 · 16 = 400 uppgifter (även 28 % = 112 uppgifter | 1 % = 112/28 = 4 uppgifter | 100 % = 100 · 4 = 400 uppgifter) (Resten-raden tom)

**5** 230 + 190 = 420 kr. 30 % = 420 kr | 10 % = 420/3 = 140 kr | 100 % = 10 · 140 = 1400 kr (även 30 % = 420 kr | 1 % = 420/30 = 14 kr | 100 % = 100 · 14 = 1400 kr) (Resten-raden tom)

**6** 75 % = 24 medlemmar | 25 % = 24/3 = 8 medlemmar | 100 % = 4 · 8 = 32 medlemmar | Resten = 32 − 9 = 23 medlemmar

**7** 45 % = 180 medlemmar | 5 % = 180/9 = 20 medlemmar | 100 % = 20 · 20 = 400 medlemmar (även 45 % = 180 medlemmar | 1 % = 180/45 = 4 medlemmar | 100 % = 100 · 4 = 400 medlemmar). 400 + 60 = 460 medlemmar (Resten-raden tom)

## Lästal, Test 1

Miniräknare: av.

**Svarsraden** är den spegelvända stegraden från bladen:

____ % = ____
____ % = ____ / ____ = ____
100 % = ____ · ____ = ____

**1** 35 % av sidorna i en tidning är reklam. Det är 14 sidor. Hur många sidor är inte reklam? [Blad 1]

Svarsrad:

____ % = ____
____ % = ____ / ____ = ____
100 % = ____ · ____ = ____
Resten = ____ − ____ = ____

**2** 30 % av eleverna i en klubb spelar fotboll. Det är 120 elever. Hur många elever spelar inte fotboll? [Blad 1]

A 36   B 180   C 280   D 400

**3** Noah har sparat 135 kr och får 45 kr till av sin moster. Då har han sparat 60 % av priset på en skateboard. Vad kostar skateboarden? [Blad 3]

### Facit Test 1

**1** 35 % = 14 sidor | 5 % = 14/7 = 2 sidor | 100 % = 20 · 2 = 40 sidor | Resten = 40 − 14 = 26 sidor

**2**
C. 30 % = 120 elever | 10 % = 120/3 = 40 elever | 100 % = 10 · 40 = 400 elever (även 30 % = 120 elever | 1 % = 120/30 = 4 elever | 100 % = 100 · 4 = 400 elever) | Resten = 400 − 120 = 280 elever. Felalternativen är vanliga elevfel:
- A 36: räknat 30 % av 120 i stället för det hela.
- B 180: delat med fel tal (10 % = 120/4 = 30, 100 % = 300) och sedan räknat resten 300 − 120.
- D 400: svarat med det hela i stället för resten.

**3** 135 + 45 = 180 kr. 60 % = 180 kr | 20 % = 180/3 = 60 kr | 100 % = 5 · 60 = 300 kr (även 60 % = 180 kr | 10 % = 180/6 = 30 kr | 100 % = 10 · 30 = 300 kr)

## Metodträning

Ur grenen "Det hela": H5. Allt står ordagrant och loggar på momentets löv.

### H5 Delen är det som är kvar

**Talregler.** Bara författade uppgifter. Eleven räknar först ut det hela med stegraden och sedan resten. Stegen ger heltal.

Svarsrad i varje uppgift:

____ % = ____
____ % = ____ / ____ = ____
100 % = ____ · ____ = ____
Resten = ____ − ____ = ____

1. 20 % av eleverna i en klass har glasögon. Det är 7 elever. Hur många elever har inte glasögon? [4.3 Starter]
2. Leo har läst 40 % av en bok. Det är 96 sidor. Hur många sidor har han kvar att läsa? [4.3 nr 51]
3. 5 % av äggen i en leverans är trasiga. Det är 3 ägg. Hur många ägg är hela? [4.3 Starter]
4. Ella har sparat 75 % av priset på en cykel. Hon har sparat 270 kr. Hur mycket fattas? [4.3 nr 49]
5. 12 % av medlemmarna i en kör är tenorer. Det är 9 tenorer. Hur många medlemmar är inte tenorer? [G 4209]
6. 60 % av platserna på en buss är upptagna. Det är 33 platser. Hur många platser är lediga? [G 4209]
7. 35 % av eleverna på en skola cyklar till skolan. Det är 63 elever. Hur många elever cyklar inte? [4.3 Starter]
8. Sam har betalat 90 % av en telefon. Han har betalat 2 700 kr. Hur mycket har han kvar att betala? [4.3 nr 49]

**Facit**
1. 20 % = 7 elever (mittraden tom) | 100 % = 5 · 7 = 35 elever | Resten = 35 − 7 = 28 elever
2. 40 % = 96 sidor | 10 % = 96/4 = 24 sidor | 100 % = 10 · 24 = 240 sidor (även 40 % = 96 sidor | 20 % = 96/2 = 48 sidor | 100 % = 5 · 48 = 240 sidor) | Resten = 240 − 96 = 144 sidor
3. 5 % = 3 ägg (mittraden tom) | 100 % = 20 · 3 = 60 ägg | Resten = 60 − 3 = 57 ägg
4. 75 % = 270 kr | 25 % = 270/3 = 90 kr | 100 % = 4 · 90 = 360 kr | Resten = 360 − 270 = 90 kr
5. 12 % = 9 tenorer | 4 % = 9/3 = 3 tenorer | 100 % = 25 · 3 = 75 medlemmar | Resten = 75 − 9 = 66 medlemmar
6. 60 % = 33 platser | 20 % = 33/3 = 11 platser | 100 % = 5 · 11 = 55 platser | Resten = 55 − 33 = 22 platser
7. 35 % = 63 elever | 5 % = 63/7 = 9 elever | 100 % = 20 · 9 = 180 elever | Resten = 180 − 63 = 117 elever
8. 90 % = 2700 kr | 10 % = 2700/9 = 300 kr | 100 % = 10 · 300 = 3000 kr (även 90 % = 2700 kr | 1 % = 2700/90 = 30 kr | 100 % = 100 · 30 = 3000 kr) | Resten = 3000 − 2700 = 300 kr

---

# Moment 5 Jämföra och hitta felet

Löv: `proc-helajamfor:rakna` (nytt).

## Stöd: Byta form

Procentens stöddokument "Byta form" (k4-procent-stod-byta-form.md) står först under Uppgifter, aldrig låst, som i dag.

## Blad 1A

**1** Vilket tecken ska stå i rutan: <, = eller >? [Y 60]

a) Talet där 20 % är 44  □  Talet där 80 % är 176

b) Talet där 12 % är 24  □  Talet där 75 % är 153

c) Talet där 70 % är 112  □  Talet där 25 % är 39

**2** Vilket hela är störst? [Y 60]

A. 15 % är 30 kr   B. 60 % är 126 kr   C. 25 % är 52 kr

## Blad 1B

**1** Vilket tecken ska stå i rutan: <, = eller >? [Y 60]

a) Talet där 25 % är 41  □  Talet där 80 % är 128

b) Talet där 19 % är 76  □  Talet där 80 % är 320

c) Talet där 30 % är 69  □  Talet där 75 % är 177

**2** Vilket hela är störst? [Y 60]

A. 75 % är 156 kr   B. 14 % är 28 kr   C. 40 % är 84 kr

### Facit Blad 1

**Blad 1A**

**1**
- a) = (20 % = 44, 100 % = 5 · 44 = 220. 80 % = 176, 10 % = 176/8 = 22, 100 % = 10 · 22 = 220.)
- b) < (12 % = 24, 1 % = 24/12 = 2, 100 % = 100 · 2 = 200. 75 % = 153, 25 % = 153/3 = 51, 100 % = 4 · 51 = 204.)
- c) > (70 % = 112, 10 % = 112/7 = 16, 100 % = 10 · 16 = 160. 25 % = 39, 100 % = 4 · 39 = 156.)

**2** B (A: 15 % = 30 kr, 5 % = 30/3 = 10 kr, 100 % = 20 · 10 = 200 kr. B: 60 % = 126 kr, 10 % = 126/6 = 21 kr, 100 % = 10 · 21 = 210 kr. C: 25 % = 52 kr, 100 % = 4 · 52 = 208 kr.)

**Blad 1B**

**1**
- a) > (25 % = 41, 100 % = 4 · 41 = 164. 80 % = 128, 10 % = 128/8 = 16, 100 % = 10 · 16 = 160.)
- b) = (19 % = 76, 1 % = 76/19 = 4, 100 % = 100 · 4 = 400. 80 % = 320, 10 % = 320/8 = 40, 100 % = 10 · 40 = 400.)
- c) < (30 % = 69, 10 % = 69/3 = 23, 100 % = 10 · 23 = 230. 75 % = 177, 25 % = 177/3 = 59, 100 % = 4 · 59 = 236.)

**2** C (A: 75 % = 156 kr, 25 % = 156/3 = 52 kr, 100 % = 4 · 52 = 208 kr. B: 14 % = 28 kr, 1 % = 28/14 = 2 kr, 100 % = 100 · 2 = 200 kr. C: 40 % = 84 kr, 10 % = 84/4 = 21 kr, 100 % = 10 · 21 = 210 kr.)

## Blad 2A

**1** Agnes köper ett par byxor med 40 % rabatt. Hon betalar 360 kr. Tre kompisar räknar ut vad byxorna kostade före rabatten. [4.3 nr 50]

Pella: 60 % = 360 kr, 10 % = 360/6 = 60 kr, 100 % = 10 · 60 = 600 kr

Fia: 40 % = 360 kr, 10 % = 360/4 = 90 kr, 100 % = 10 · 90 = 900 kr

Ali: 40 % av 360 kr = 144 kr, 360 + 144 = 504 kr

Vem har räknat rätt?

A Pella   B Fia   C Ali

**2** 10 % av lotterna i ett lotteri ger vinst. Det är 8 lotter. Hur många lotter ger inte vinst? [4.3 Starter]

A 72   B 80   C 18

**3** Moa har sparat 30 % av priset på en cykel. Det är 240 kr. Elias har sparat 25 % av priset på en annan cykel. Det är 205 kr. Vems cykel kostar mest? [Y 60, G 4190]

A. Moas   B. Elias   C. De kostar lika mycket

## Blad 2B

**1** Sam köper en jacka med 20 % rabatt. Han betalar 480 kr. Tre kompisar räknar ut vad jackan kostade före rabatten. [4.3 nr 50]

Nora: 20 % = 480 kr, 100 % = 5 · 480 = 2400 kr

Vilma: 20 % av 480 kr = 96 kr, 480 + 96 = 576 kr

Elsa: 80 % = 480 kr, 20 % = 480/4 = 120 kr, 100 % = 5 · 120 = 600 kr

Vem har räknat rätt?

A Nora   B Vilma   C Elsa

**2** 20 % av lotterna i ett lotteri ger vinst. Det är 12 lotter. Hur många lotter ger inte vinst? [4.3 Starter]

A 60   B 48   C 32

**3** Ida har läst 60 % av sin bok. Det är 147 sidor. Omar har läst 35 % av sin bok. Det är 84 sidor. Vems bok har flest sidor? [Y 60, 4.3 nr 51]

A. Idas   B. Omars   C. Lika många

### Facit Blad 2

**Blad 2A**

**1** A. Agnes betalar 100 % − 40 % = 60 %. Fia har räknat med att 360 kr är rabatten, och Ali har räknat 40 % av det hon betalade.

**2** A. 10 % = 8 lotter (mittraden tom) | 100 % = 10 · 8 = 80 lotter | Resten = 80 − 8 = 72 lotter

**3** B (Moa: 30 % = 240 kr, 10 % = 240/3 = 80 kr, 100 % = 10 · 80 = 800 kr. Elias: 25 % = 205 kr, 100 % = 4 · 205 = 820 kr.)

**Blad 2B**

**1** C. Sam betalar 100 % − 20 % = 80 %. 80 % = 480 kr | 20 % = 480/4 = 120 kr | 100 % = 5 · 120 = 600 kr. Nora har räknat med att 480 kr är rabatten, och Vilma har räknat 20 % av det han betalade.

**2** B. 20 % = 12 lotter (mittraden tom) | 100 % = 5 · 12 = 60 lotter | Resten = 60 − 12 = 48 lotter

**3** A (Ida: 60 % = 147 sidor, 20 % = 147/3 = 49 sidor, 100 % = 5 · 49 = 245 sidor. Omar: 35 % = 84 sidor, 5 % = 84/7 = 12 sidor, 100 % = 20 · 12 = 240 sidor.)

## Blad 3A

**1** Tre jackor säljs med rabatt. [Y 60]

Jacka A: 20 % rabatt, rabatten är 80 kr.

Jacka B: 30 % rabatt, rabatten är 105 kr.

Jacka C: 10 % rabatt, rabatten är 45 kr.

Räkna ut det ordinarie priset för varje jacka.

Jacka A:
____ % = ____
____ % = ____ / ____ = ____
100 % = ____ · ____ = ____

Jacka B:
____ % = ____
____ % = ____ / ____ = ____
100 % = ____ · ____ = ____

Jacka C:
____ % = ____
____ % = ____ / ____ = ____
100 % = ____ · ____ = ____

Vilken jacka hade högst ordinarie pris?

A Jacka A   B Jacka B   C Jacka C

**2** Ella räknade så här: "75 % = 69 kr, 100 % = 69 + 25 = 94 kr". Vad är fel? [H 5041, E 16]

A. Inget är fel.   B. Hon har adderat 25 i stället för att räkna ut 25 %.   C. Hon borde ha delat med 75.

**3** Vilket påstående stämmer? [H 5041]

A. Om 90 % är 117 kr är 100 % 127 kr.

B. Om 8 % är 40 kr är 100 % 500 kr.

C. Om 75 % är 57 kr är 100 % 72 kr.

## Blad 3B

**1** Tre cyklar säljs med rabatt. [Y 60]

Cykel A: 25 % rabatt, rabatten är 350 kr.

Cykel B: 40 % rabatt, rabatten är 440 kr.

Cykel C: 15 % rabatt, rabatten är 195 kr.

Räkna ut det ordinarie priset för varje cykel.

Cykel A:
____ % = ____
____ % = ____ / ____ = ____
100 % = ____ · ____ = ____

Cykel B:
____ % = ____
____ % = ____ / ____ = ____
100 % = ____ · ____ = ____

Cykel C:
____ % = ____
____ % = ____ / ____ = ____
100 % = ____ · ____ = ____

Vilken cykel hade högst ordinarie pris?

A Cykel A   B Cykel B   C Cykel C

**2** Leo räknade så här: "80 % = 52 kr, 100 % = 52 + 20 = 72 kr". Vad är fel? [H 5041, E 16]

A. Han har adderat 20 i stället för att räkna ut 20 %.   B. Inget är fel.   C. Han borde ha multiplicerat med 80.

**3** Vilket påstående stämmer? [H 5041]

A. Om 60 % är 39 kr är 100 % 65 kr.

B. Om 16 % är 64 kr är 100 % 300 kr.

C. Om 90 % är 63 kr är 100 % 72 kr.

### Facit Blad 3

**Blad 3A**

**1** Jacka A: 20 % = 80 kr (mittraden tom) | 100 % = 5 · 80 = 400 kr (även 20 % = 80 kr | 10 % = 80/2 = 40 kr | 100 % = 10 · 40 = 400 kr). Jacka B: 30 % = 105 kr | 10 % = 105/3 = 35 kr | 100 % = 10 · 35 = 350 kr. Jacka C: 10 % = 45 kr (mittraden tom) | 100 % = 10 · 45 = 450 kr. Svar: C (450 kr, jämfört med 400 kr och 350 kr).

**2** B (25 % = 69/3 = 23 kr, 100 % = 4 · 23 = 92 kr)

**3** B (A: 90 % = 117 kr, 10 % = 117/9 = 13 kr, 100 % = 10 · 13 = 130 kr. B: 8 % = 40 kr, 1 % = 40/8 = 5 kr, 100 % = 100 · 5 = 500 kr. C: 75 % = 57 kr, 25 % = 57/3 = 19 kr, 100 % = 4 · 19 = 76 kr.)

**Blad 3B**

**1** Cykel A: 25 % = 350 kr (mittraden tom) | 100 % = 4 · 350 = 1400 kr (även 25 % = 350 kr | 5 % = 350/5 = 70 kr | 100 % = 20 · 70 = 1400 kr). Cykel B: 40 % = 440 kr | 10 % = 440/4 = 110 kr | 100 % = 10 · 110 = 1100 kr (även 40 % = 440 kr | 20 % = 440/2 = 220 kr | 100 % = 5 · 220 = 1100 kr). Cykel C: 15 % = 195 kr | 5 % = 195/3 = 65 kr | 100 % = 20 · 65 = 1300 kr. Svar: A (1400 kr, jämfört med 1100 kr och 1300 kr).

**2** A (20 % = 52/4 = 13 kr, 100 % = 5 · 13 = 65 kr)

**3** A (A: 60 % = 39 kr, 20 % = 39/3 = 13 kr, 100 % = 5 · 13 = 65 kr. B: 16 % = 64 kr, 1 % = 64/16 = 4 kr, 100 % = 100 · 4 = 400 kr. C: 90 % = 63 kr, 10 % = 63/9 = 7 kr, 100 % = 10 · 7 = 70 kr.)

## Jämföra och hitta felet, Test 1

Miniräknare: av.

**1** Vilket tecken ska stå i rutan: <, = eller >? [Blad 1]

Talet där 10 % är 13  □  Talet där 25 % är 32

**2** Sara har betalat 20 % av en resa. Det är 110 kr. Liam har betalat 13 % av en annan resa. Det är 65 kr. Vems resa kostar mest? [Blad 2]

A. Saras   B. Liams   C. De kostar lika mycket

**3** Noah räknade så här: "60 % = 57 kr, 20 % = 57/2 = 28,5 kr, 100 % = 5 · 28,5 = 142,5 kr". Vad är fel? [Blad 3]

A. Han borde ha delat med 3, eftersom 60 % är 3 gånger 20 %.   B. Inget är fel.   C. Han borde ha multiplicerat med 3.

### Facit Test 1

**1** > (10 % = 13, 100 % = 10 · 13 = 130. 25 % = 32, 100 % = 4 · 32 = 128.)

**2** A (Sara: 20 % = 110 kr, 100 % = 5 · 110 = 550 kr. Liam: 13 % = 65 kr, 1 % = 65/13 = 5 kr, 100 % = 100 · 5 = 500 kr.)

**3** A (20 % = 57/3 = 19 kr, 100 % = 5 · 19 = 95 kr)

## Metodträning

Ur grenen "Det hela": H7 nr 3, 4, 7 och 8. Allt står ordagrant och loggar på momentets löv.

### H7 Jämföra och hitta felet, uppgifterna för Jämföra och hitta felet

Uppgifterna är H7 nr 3, 4, 7 och 8 i den kontrollerade filen, ordagrant och omnumrerade (nr 8 som sant eller falskt för varje påstående, Joachims beslut 2026-12-22). De loggar på momentets löv.

**Talregler.** Bara författade uppgifter, alla flerval.
- Felalternativen är vanliga elevfel:
  - räknat p % av x i stället för det hela
  - delat med fel tal
  - adderat i stället för multiplicerat
  - svarat med det hela i stället för resten
- Värdena skiljer sig lite, så att svaret inte går att se utan att räkna.

1. Vilket påstående stämmer? [H 5041]
   A Om 25 % är 30 kr är 100 % 120 kr.
   B Om 10 % är 6 kr är 100 % 16 kr.
   C Om 4 % är 8 kr är 100 % 32 kr.
2. Vilket hela är störst? [Y 60]
   A 5 % är 7 kr   B 40 % är 60 kr   C 75 % är 105 kr
3. Vilket tecken ska stå i rutan: <, = eller >? [Y 60]
   Talet där 20 % är 18  □  Talet där 30 % är 27
4. Sant eller falskt? [H 5041]
   a) Om 50 % är 35 kr är 100 % 70 kr.   Sant   Falskt
   b) Om 75 % är 33 kr är 100 % 44 kr.   Sant   Falskt
   c) Om 20 % är 9 kr är 100 % 180 kr.   Sant   Falskt

**Facit**
1. A. (A: 4 · 30 = 120. B: 10 · 6 = 60. C: 4 % = 8 kr, 1 % = 2 kr, 100 % = 200 kr.)
2. B. (A: 5 % = 7 kr (mittraden tom), 100 % = 20 · 7 = 140 kr. B: 10 % = 60/4 = 15 kr, 100 % = 150 kr. C: 25 % = 105/3 = 35 kr, 100 % = 4 · 35 = 140 kr.)
3. =. (20 % = 18, 100 % = 5 · 18 = 90. 30 % = 27, 10 % = 9, 100 % = 90.)
4. a) Sant (2 · 35 = 70)  b) Sant (25 % = 33/3 = 11 kr, 100 % = 4 · 11 = 44 kr)  c) Falskt (100 % = 5 · 9 = 45 kr)

---

# Moment 6 Det hela med miniräknare (F i åk 7, kärna i åk 8)

Löv: `proc-helamr:rakna` (nytt; bladen loggar i dag på `proc-hela:rakna`).

## Stöd: Byta form

Procentens stöddokument "Byta form" (k4-procent-stod-byta-form.md) står först under Uppgifter, aldrig låst, som i dag.

## Blad 1A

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

## Blad 1B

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

### Facit Blad 1

**Blad 1A**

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

**Blad 1B**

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

## Blad 2A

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

## Blad 2B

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

### Facit Blad 2

**Blad 2A**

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

**Blad 2B**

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

## Blad 3A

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

## Blad 3B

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

### Facit Blad 3

**Blad 3A**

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

**Blad 3B**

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

## Det hela med miniräknare, Test 1

Miniräknare: på.

**1** 27 % är 146 kr. Hur mycket är 100 %? Svara i hela kronor. Använd miniräknaren. [Blad 1]

____ % = ____ kr
100 % = ____ / ____ ≈ ____ kr

**2** 6,5 % är 83 kr. Hur mycket är 100 %? Svara i hela kronor. Använd miniräknaren. [Blad 1]

____ % = ____ kr
100 % = ____ / ____ ≈ ____ kr

**3** 17 elever i en årskurs har glasögon. Det är 23 % av eleverna. Hur många elever går i årskursen? Svara i hela elever. Använd miniräknaren. [Blad 2]

____ % = ____ elever
100 % = ____ / ____ ≈ ____ elever
Resten = ____ − ____ = ____ elever

**4** Räkna exakt. Sätt sedan ut rätt tecken. Använd miniräknaren. [Blad 3]

Talet där 18 % är 63  ▢  Talet där 14 % är 49

Vänster: ____ % = ____
100 % = ____ / ____ = ____

Höger: ____ % = ____
100 % = ____ / ____ = ____

A. <   B. >   C. =

### Facit Test 1

**1** 27 % = 146 kr  
100 % = 146 / 0,27 = 540,740… ≈ 541 kr

**2** 6,5 % = 83 kr  
100 % = 83 / 0,065 = 1 276,923… ≈ 1 277 kr

**3** 23 % = 17 elever  
100 % = 17 / 0,23 = 73,913… ≈ 74 elever  
(Resten-raden tom)

**4** Vänster: 18 % = 63  
100 % = 63 / 0,18 = 350  
Höger: 14 % = 49  
100 % = 49 / 0,14 = 350  
C

## Metodträning

Ingen metodträning finns för miniräknarbladen i dag, som i Andelen och Delen med miniräknare.

---

## Kontroll med skript

- Facit: alla rader i blad (A och B), test och metodträning är räknade med exakta bråk, 1 014 kontroller: stegraden (procenttalet delat med delningstalet är steget, steget gånger faktorn är 100 %), raden med tom mittrad, miniräknarraderna med avkortning och avrundning, och summor, skillnader och Resten-raden. Fel: inga.
- Svaren i välj tecken, vilket hela är störst, vems är mest och vilket påstående stämmer är räknade med skript ur talen. Felalternativens förklaringar, enhetsbytena ("2000 m = 2 km") och miniräknarradernas första rad kommer ordagrant ur de kontrollerade filerna.
- De flyttade uppgifterna står ordagrant med samma facit som i de kontrollerade filerna, utom ordningen i facit för 4:1, 4:4, 4:6, 4:10, 4:11, 4:12 och 1:4 d, och 1 %-vägen i B:s 2 i (Beslut 2 och 3). Allt från dagens blad 1–7 (A och B), test 1, H1–H7 och miniräknarbladen finns kvar, och ingenting stryks (kontrollerat med skript: varje uppgift och deluppgift står en gång).
- Nya tal: inget nytt talpar (procenttal, del) finns någon annanstans i procentkapitlet (sjuans blad, test, metodträning, miniräknarblad och plugg, åttans moment, Delen och Andelen i k1-formatet), och inget upprepas i filen.
- Talreglerna: de nya talen i 1 %-steget följer H1, i 10 %-steget H2 och i Procent som bråk H3. I miniräknartestet är inget procenttal ett huvudräkningssteg, och svaren i uppgift 1–3 ändras av avrundningen utan att hamna nära mitten. Uppgift 4 går jämnt ut ("Räkna exakt"), som dagens jämförelse "samma ordinarie pris?".

## Nytt och flyttat

**Nytt** (A och B i bladen, en version i testen; förlaga i hakparentes):
- M1 Blad 3 uppgift 1
- M1 Blad 3 uppgift 2
- M1 Blad 3 uppgift 3
- M1 Test 1 uppgift 3
- M2 Blad 3 uppgift 1
- M2 Blad 3 uppgift 2
- M2 Test 1 uppgift 2
- M2 Test 1 uppgift 3
- M3 Test 1 uppgift 5
- M4 Test 1 uppgift 3
- M5 Blad 1 uppgift 1
- M5 Blad 1 uppgift 2
- M5 Blad 2 uppgift 3
- M5 Blad 3 uppgift 2
- M5 Blad 3 uppgift 3
- M5 Test 1 uppgift 2
- M5 Test 1 uppgift 3
- M6 Test 1 uppgift 1
- M6 Test 1 uppgift 2
- M6 Test 1 uppgift 3
- M6 Test 1 uppgift 4

Vad de nya uppgifterna är:
- **Välj tecken** ("Talet där 3 % är 21 □ Talet där 8 % är 64"), som dagens test 7: i stegmomenten med stegets tal, i Jämföra och hitta felet med blandade steg.
- **Vilket hela är störst**, som H7 nr 4.
- **Hitta felet** med tre alternativ, som dagens 7:4: multiplicerat i stället för delat, adderat i stället för multiplicerat, delat med fel tal (10 %-steget och testet i Jämföra), adderat procenttalet (Jämföra Blad 3).
- **Vems är mest** (Jämföra Blad 2 och test): två lästal med olika steg.
- **Vilket påstående stämmer** (Jämföra Blad 3), med ett rätt svar, som H7 nr 3.
- **Lästal:** 10 %-stegets test (platser på en buss) och Lästals test (tvåsteg, summan först, som dagens 6:1).
- **Testet i Det hela med miniräknare:** hela procent, procent med decimal, ett lästal, räkna exakt och välj tecken.

**Flyttat** (variant A; variant B har samma fördelning):
- M1 Blad 1 uppgift 1 ← dagens 1:1
- M1 Blad 1 uppgift 2 ← dagens blad 1 nr 4 och blad 2 (1:4a, 2c, 2i)
- M1 Blad 1 uppgift 3 ← dagens 4:13
- M1 Blad 2 uppgift 1 ← dagens 3:5
- M1 Blad 2 uppgift 2 ← dagens 4:6
- M1 Blad 2 uppgift 3 ← dagens 4:11
- M1 Blad 2 uppgift 4 ← dagens 4:12
- M1 Test 1 uppgift 1 ← dagens T1a
- M1 Test 1 uppgift 2 ← dagens T2
- M2 Blad 1 uppgift 1 ← dagens 1:2
- M2 Blad 1 uppgift 2 ← dagens blad 1 nr 4 och blad 2 (1:4b, 1:4f, 1:4h, 2d, 2g, 2j, 2l)
- M2 Blad 1 uppgift 3 ← dagens 5:14
- M2 Blad 2 uppgift 1 ← dagens 3:1
- M2 Blad 2 uppgift 2 ← dagens 3:3
- M2 Blad 2 uppgift 3 ← dagens 3:11
- M2 Blad 2 uppgift 4 ← dagens 4:1
- M2 Blad 2 uppgift 5 ← dagens 4:4
- M2 Blad 2 uppgift 6 ← dagens 4:10
- M2 Blad 2 uppgift 7 ← dagens 5:8
- M2 Blad 2 uppgift 8 ← dagens 5:11
- M2 Blad 3 uppgift 3 ← dagens 7:6
- M2 Test 1 uppgift 1 ← dagens T1b
- M3 Blad 1 uppgift 1 ← dagens 1:3
- M3 Blad 1 uppgift 2 ← dagens blad 1 nr 4 och blad 2 (1:4c, 1:4d, 1:4e, 1:4g, 2a, 2b, 2e, 2f, 2h, 2k)
- M3 Blad 1 uppgift 3 ← dagens 4:14
- M3 Blad 1 uppgift 4 ← dagens 5:13
- M3 Blad 1 uppgift 5 ← dagens 6:8
- M3 Blad 2 uppgift 1 ← dagens 3:6
- M3 Blad 2 uppgift 2 ← dagens 3:8
- M3 Blad 2 uppgift 3 ← dagens 3:9
- M3 Blad 2 uppgift 4 ← dagens 4:8
- M3 Blad 2 uppgift 5 ← dagens 4:9
- M3 Blad 2 uppgift 6 ← dagens 5:3
- M3 Blad 2 uppgift 7 ← dagens 5:4
- M3 Blad 2 uppgift 8 ← dagens 5:5
- M3 Blad 2 uppgift 9 ← dagens 5:7
- M3 Blad 2 uppgift 10 ← dagens 5:9
- M3 Blad 3 uppgift 1 ← dagens 7:1
- M3 Blad 3 uppgift 2 ← dagens 7:3
- M3 Blad 3 uppgift 3 ← dagens 7:4
- M3 Blad 3 uppgift 4 ← dagens 7:8
- M3 Test 1 uppgift 1 ← dagens T1c
- M3 Test 1 uppgift 2 ← dagens T3
- M3 Test 1 uppgift 3 ← dagens T4
- M3 Test 1 uppgift 4 ← dagens T6
- M4 Blad 1 uppgift 1 ← dagens 3:2
- M4 Blad 1 uppgift 2 ← dagens 3:7
- M4 Blad 1 uppgift 3 ← dagens 4:3
- M4 Blad 1 uppgift 4 ← dagens 4:7
- M4 Blad 1 uppgift 5 ← dagens 5:2
- M4 Blad 1 uppgift 6 ← dagens 5:6
- M4 Blad 1 uppgift 7 ← dagens 5:10
- M4 Blad 1 uppgift 8 ← dagens 3:12
- M4 Blad 2 uppgift 1 ← dagens 3:4
- M4 Blad 2 uppgift 2 ← dagens 3:10
- M4 Blad 2 uppgift 3 ← dagens 4:2
- M4 Blad 2 uppgift 4 ← dagens 4:5
- M4 Blad 2 uppgift 5 ← dagens 5:1
- M4 Blad 2 uppgift 6 ← dagens 5:12
- M4 Blad 3 uppgift 1 ← dagens 6:1
- M4 Blad 3 uppgift 2 ← dagens 6:2
- M4 Blad 3 uppgift 3 ← dagens 6:3
- M4 Blad 3 uppgift 4 ← dagens 6:4
- M4 Blad 3 uppgift 5 ← dagens 6:5
- M4 Blad 3 uppgift 6 ← dagens 6:6
- M4 Blad 3 uppgift 7 ← dagens 6:7
- M4 Test 1 uppgift 1 ← dagens T5
- M4 Test 1 uppgift 2 ← dagens T8
- M5 Blad 2 uppgift 1 ← dagens 7:2
- M5 Blad 2 uppgift 2 ← dagens 7:7
- M5 Blad 3 uppgift 1 ← dagens 7:5
- M5 Test 1 uppgift 1 ← dagens T7
- M6 Blad 1–3 A och B ← miniräknarbladen 1–3 A och B, oförändrade

## Beslut (Joachim 2026-12-22)

Beslut 1–8 för Delen gäller Det hela. För Det hela dessutom:

1. Löven: `proc-helaenprocent:rakna`, `proc-helatioprocent:rakna`, `proc-helabrak:rakna`, `proc-helajamfor:rakna` och `proc-helamr:rakna`. `proc-hela:rakna` behålls för Lästal.
2. Lästalen 4:6, 4:11 och 4:12 står i 1 %-steget och 4:1, 4:4 och 4:10 i 10 %-steget. Facit har momentets steg först och bråkvägen inom parentes. Samma sak gäller 1:4 d i Procent som bråk (4 %-vägen först).
3. 1:4 d står i Procent som bråk och 2 i i 1 %-steget.
4. Jämföra och hitta felet Blad 1 har två nya uppgifter.
5. Procent som bråk Test 1 har fem uppgifter.
6. Dagens 3:12 och test 8 står i Lästal och 7:7 i Jämföra och hitta felet.

