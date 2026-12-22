<!--
KÄLLA: procentchatten 2026-12-14, Plugg till slutprov åk 8, del 3 Procent (plugg-slutprov-ak8-procent-5-problemlosning-v2.md). Facit kontrollräknat av ramverkschatten 2026-12-14: 681 led i kedjorna med exakta bråk (= exakt, ≈ mot avrundningsregeln, … som avkortning), 64 ekvationsrader i bok 9 med sympy, talen i varje kedja mot uppgiftstexten, och lästalens uppställning i bok 3–9 för hand (A och B i bok 9). Fel: inga.
ÄNDRINGAR: inga (filnamnet utan -v2).
PLACERING: doc/innehall/plugg-slutprov-ak8-procent-5-problemlosning.md
-->

# Plugg till slutprov åk 8 · Procent · 5 Problemlösning med miniräknare

Bok 5 av nio i Plugg till slutprov åk 8, del 3 Procent. Den testar förändring över 100 %, upprepade förändringar steg för steg, asymmetrin (25 % dyrare men 20 % billigare) och procentuell förändring med miniräknare (planens moment 4 typ 3–5 och moment 5 blad 2). Analysen står i `plugg-slutprov-ak8-procent-analys.md`.

- **Miniräknare:** på (provets flagga `miniraknare: true`).
- **Knappsatsen:** keypadOps `%` och `≈`, tillagda för boken (beslut 2026-12-14).
- **Formen:** repetitionsprovets bok och fria ruta (KONVENTIONER, REPETITIONSPROV), som del 1 Taluppfattning och del 2 Algebra. En ruta per deluppgift (i lästal med två led en ruta per led, med etikett), inga givna svarsrader och ingen kontrollknapp. Rättas vid avslut.
- **Rättningen och svarsformen** står per deluppgift i facit: `form` (tal, procent, decimalform, enklaste form, ord), `enhet`, `metodled: true` där uppgiften säger "Skriv mellanleden." eller "Skriv uträkningen." (också där ≈-led är tillåtet, Joachim 2026-12-14) och avrundningsregeln där uppgiften säger hur svaret ska avrundas. Formen `procent` (ett tal med procenttecken; kärnan läser "p %" som p/100 i kedjan) och ≈ i kedjan med avrundningsregeln är beslutade (Joachim 2026-12-14, analysens avsnitt 4).
- **Stegringen:** varje avsnitt börjar med en grundläggande deluppgift, sedan en eller två på provets nivå och sist högst en svårare. Raden per avsnitt står i Täckning.
- **Talen** är nya: inga uttryck finns i sjuans procentplugg (k4-d3), i sjuans och åttans blad, banker eller test, eller två gånger i de nio böckerna. Undantagen står i analysen. Nämnaren är högst 96 (regeln från v2b, beslut 2026-12-14).

## Täckning

| Avsnitt | Löv | Grund | Provnivå | Svårare |
|---|---|---|---|---|
| Mer än 100 % | `proc-andelen:rakna` | 1a Hur många procent är 168 av 120? | 1b En vara kostade 85 kr. Nu kostar den 102 k… · 1c Hur många procent mer är 196 än 140? | 1d mer än 100 %, en decimal |
| Förändring över 100 % | `proc-andelen:rakna` | 2a ökning över 100 % | 2b tre gånger så mycket | 2c en decimal |
| Upprepade förändringar steg för steg | `proc-delen:rakna` | 3a höjning, sedan sänkning | 3b två sänkningar och totalt | – |
| Dyrare och billigare | `proc-andelen:rakna` | 4a två priser ges | 4b ett pris och procent ges | 4c utan priser |
| Procentuell förändring med miniräknare | `proc-andelen:rakna` | 5a höjning, en decimal | 5b sänkning, hela procent | – |
| – | Upprepade förändringar med förändringsfaktor | – | – | stryks: i bok 8 b |
| – | Missuppfattningar och hitta felet (moment 4 Blad 6) | – | – | stryks: flerval och förklara finns inte i fria rutan |

## Momenten (staplarna)

| Moment | Löv |
|---|---|
| Procentuell förändring | `proc-andelen:rakna` |
| Upprepade förändringar | `proc-delen:rakna` |

---

## Uppgifterna

### Mer än 100 %

**1** Lös uppgiften. Skriv uträkningen. [procent-ak8-plan moment 4 Blad 3: L blå 27–32; K 4307–4321] ‹proc-andelen:rakna›

a) Hur många procent är 168 av 120?   ____

b) En vara kostade 85 kr. Nu kostar den 102 kr. Hur många procent av det gamla priset är det nya priset?   ____

c) Hur många procent mer är 196 än 140?

Skillnaden:   ____

Procent:   ____

d) En planta var 14 cm. Nu är den 37 cm. Hur många procent längre är den nu? Svara med en decimal.

Skillnaden:   ____ cm

Procent:   ____

### Förändring över 100 %

**2** Lös uppgiften. Skriv uträkningen. [procent-ak8-plan moment 4 Blad 4: L 26–29; G 108–116; K 4325–4331] ‹proc-andelen:rakna›

a) Antalet besökare ökade från 240 till 612. Hur många procent ökade antalet?

Ökningen:   ____

Procent:   ____

b) Priset på en aktie steg från 45 kr till tre gånger så mycket. Hur många procent steg priset?

Ökningen:   ____ kr

Procent:   ____

c) Antalet följare ökade från 1 250 till 4 380. Hur många procent ökade antalet? Svara med en decimal.

Ökningen:   ____

Procent:   ____

### Upprepade förändringar steg för steg

**3** Lös uppgiften. Skriv uträkningen. [procent-ak8-plan moment 4 Blad 5: G 90–93; G spår 1 187; L röd 18; A 29–35] ‹proc-delen:rakna›

a) En jacka kostar 800 kr. Priset höjs med 10 %, och sedan sänks det nya priset med 10 %. Vad kostar jackan då?

Efter höjningen:   ____ kr

Efter sänkningen:   ____ kr

b) En cykel kostar 1 250 kr. Priset sänks med 20 %, och sedan sänks det nya priset med 15 %. Vad kostar cykeln då, och hur många procent har priset sänkts totalt?

Efter den första sänkningen:   ____ kr

Efter den andra sänkningen:   ____ kr

Sänkningen totalt:   ____

### Dyrare och billigare

**4** Lös uppgiften. Skriv uträkningen. [procent-ak8-plan moment 5 Blad 2: H avs. 8; L Arbeta tillsammans A; J Problem 4; I 2169] ‹proc-andelen:rakna›

a) En tröja kostar 500 kr i butik A och 400 kr i butik B. Hur många procent dyrare är tröjan i A än i B, och hur många procent billigare är den i B än i A?

Dyrare:   ____

Billigare:   ____

b) En vara kostar 25 % mer i butik A än i butik B. I butik B kostar den 280 kr. Vad kostar den i A, och hur många procent billigare är den i B än i A?

Pris i A:   ____ kr

Billigare:   ____

c) Ett pris höjs med 25 %. Hur många procent måste det nya priset sänkas för att bli som förut?   ____

### Procentuell förändring med miniräknare

**5** Lös uppgiften. Skriv uträkningen. [procent-ak8-plan moment 4 Blad 1 med miniräknare; 7:G 4291; H K7, 5160; F 1013–1014] ‹proc-andelen:rakna›

a) En vara kostade 347 kr. Nu kostar den 412 kr. Hur många procent har priset höjts? Svara med en decimal.

Förändringen:   ____ kr

Procent:   ____

b) Ett pris sänktes från 1 895 kr till 1 549 kr. Hur många procent sänktes priset? Svara i hela procent.

Förändringen:   ____ kr

Procent:   ____

---

## Facit

**1** a) 168/120 = 140/100 = 140 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

b) 102/85 = 120/100 = 120 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

c) Skillnaden: 196 − 140 = 56  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)  
   Procent: 56/140 = 40/100 = 40 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

d) Skillnaden: 37 − 14 = 23  (form: tal; enhet: cm; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)  
   Procent: 23/14 ≈ 1,643 = 164,3 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret, = mellan lika värden och ≈ med avrundningsregeln; 1 decimal, avrundningsregeln; ≈-led tillåtet)

**2** a) Ökningen: 612 − 240 = 372  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)  
   Procent: 372/240 = 155 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

b) Ökningen: 135 − 45 = 90  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)  
   Procent: 90/45 = 200 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

c) Ökningen: 4 380 − 1 250 = 3 130  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)  
   Procent: 3 130/1 250 ≈ 2,504 = 250,4 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret, = mellan lika värden och ≈ med avrundningsregeln; 1 decimal, avrundningsregeln; ≈-led tillåtet)

**3** a) Efter höjningen: 800 + 0,1 · 800 = 800 + 80 = 880  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)  
   Efter sänkningen: 880 − 0,1 · 880 = 880 − 88 = 792  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

b) Efter den första sänkningen: 1 250 − 0,2 · 1 250 = 1 250 − 250 = 1 000  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)  
   Efter den andra sänkningen: 1 000 − 0,15 · 1 000 = 1 000 − 150 = 850  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)  
   Sänkningen totalt: 400/1 250 = 32/100 = 32 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

**4** a) Dyrare: 100/400 = 25/100 = 25 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)  
   Billigare: 100/500 = 20/100 = 20 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

b) Pris i A: 280 + 0,25 · 280 = 280 + 70 = 350  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)  
   Billigare: 70/350 = 20/100 = 20 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

c) 25/125 = 0,2 = 20 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

**5** a) Förändringen: 412 − 347 = 65  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)  
   Procent: 65/347 ≈ 0,187 = 18,7 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret, = mellan lika värden och ≈ med avrundningsregeln; 1 decimal, avrundningsregeln; ≈-led tillåtet)

b) Förändringen: 1 895 − 1 549 = 346  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)  
   Procent: 346/1 895 ≈ 0,18 = 18 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret, = mellan lika värden och ≈ med avrundningsregeln; 0 decimaler, avrundningsregeln; ≈-led tillåtet)
