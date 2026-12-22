<!--
KÄLLA: procentchatten 2026-12-14, Plugg till slutprov åk 8, del 3 Procent (plugg-slutprov-ak8-procent-5-problemlosning-B-v2.md). Facit kontrollräknat av ramverkschatten 2026-12-14: 681 led i kedjorna med exakta bråk (= exakt, ≈ mot avrundningsregeln, … som avkortning), 64 ekvationsrader i bok 9 med sympy, talen i varje kedja mot uppgiftstexten, och lästalens uppställning i bok 3–9 för hand (A och B i bok 9). Fel: inga.
ÄNDRINGAR: inga (filnamnet utan -v2).
PLACERING: doc/innehall/plugg-slutprov-ak8-procent-5-problemlosning-B.md
-->

# Plugg till slutprov åk 8 · Procent · 5 Problemlösning med miniräknare · variant B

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
| Mer än 100 % | `proc-andelen:rakna` | 1a Hur många procent är 234 av 180? | 1b En vara kostade 70 kr. Nu kostar den 119 k… · 1c Hur många procent mer är 312 än 240? | 1d mer än 100 %, en decimal |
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

a) Hur många procent är 234 av 180?   ____

b) En vara kostade 70 kr. Nu kostar den 119 kr. Hur många procent av det gamla priset är det nya priset?   ____

c) Hur många procent mer är 312 än 240?

Skillnaden:   ____

Procent:   ____

d) En planta var 17 cm. Nu är den 41 cm. Hur många procent längre är den nu? Svara med en decimal.

Skillnaden:   ____ cm

Procent:   ____

### Förändring över 100 %

**2** Lös uppgiften. Skriv uträkningen. [procent-ak8-plan moment 4 Blad 4: L 26–29; G 108–116; K 4325–4331] ‹proc-andelen:rakna›

a) Antalet besökare ökade från 360 till 828. Hur många procent ökade antalet?

Ökningen:   ____

Procent:   ____

b) Priset på en aktie steg från 65 kr till fyra gånger så mycket. Hur många procent steg priset?

Ökningen:   ____ kr

Procent:   ____

c) Antalet följare ökade från 1 450 till 5 210. Hur många procent ökade antalet? Svara med en decimal.

Ökningen:   ____

Procent:   ____

### Upprepade förändringar steg för steg

**3** Lös uppgiften. Skriv uträkningen. [procent-ak8-plan moment 4 Blad 5: G 90–93; G spår 1 187; L röd 18; A 29–35] ‹proc-delen:rakna›

a) En väska kostar 600 kr. Priset höjs med 20 %, och sedan sänks det nya priset med 20 %. Vad kostar väskan då?

Efter höjningen:   ____ kr

Efter sänkningen:   ____ kr

b) En soffa kostar 2 500 kr. Priset sänks med 30 %, och sedan sänks det nya priset med 10 %. Vad kostar soffan då, och hur många procent har priset sänkts totalt?

Efter den första sänkningen:   ____ kr

Efter den andra sänkningen:   ____ kr

Sänkningen totalt:   ____

### Dyrare och billigare

**4** Lös uppgiften. Skriv uträkningen. [procent-ak8-plan moment 5 Blad 2: H avs. 8; L Arbeta tillsammans A; J Problem 4; I 2169] ‹proc-andelen:rakna›

a) En mössa kostar 450 kr i butik A och 360 kr i butik B. Hur många procent dyrare är mössan i A än i B, och hur många procent billigare är den i B än i A?

Dyrare:   ____

Billigare:   ____

b) En vara kostar 25 % mer i butik A än i butik B. I butik B kostar den 640 kr. Vad kostar den i A, och hur många procent billigare är den i B än i A?

Pris i A:   ____ kr

Billigare:   ____

c) Ett pris höjs med 100 %. Hur många procent måste det nya priset sänkas för att bli som förut?   ____

### Procentuell förändring med miniräknare

**5** Lös uppgiften. Skriv uträkningen. [procent-ak8-plan moment 4 Blad 1 med miniräknare; 7:G 4291; H K7, 5160; F 1013–1014] ‹proc-andelen:rakna›

a) En vara kostade 286 kr. Nu kostar den 339 kr. Hur många procent har priset höjts? Svara med en decimal.

Förändringen:   ____ kr

Procent:   ____

b) Ett pris sänktes från 2 145 kr till 1 765 kr. Hur många procent sänktes priset? Svara i hela procent.

Förändringen:   ____ kr

Procent:   ____

---

## Facit

**1** a) 234/180 = 130/100 = 130 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

b) 119/70 = 170/100 = 170 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

c) Skillnaden: 312 − 240 = 72  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)  
   Procent: 72/240 = 30/100 = 30 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

d) Skillnaden: 41 − 17 = 24  (form: tal; enhet: cm; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)  
   Procent: 24/17 ≈ 1,412 = 141,2 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret, = mellan lika värden och ≈ med avrundningsregeln; 1 decimal, avrundningsregeln; ≈-led tillåtet)

**2** a) Ökningen: 828 − 360 = 468  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)  
   Procent: 468/360 = 130 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

b) Ökningen: 260 − 65 = 195  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)  
   Procent: 195/65 = 300 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

c) Ökningen: 5 210 − 1 450 = 3 760  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)  
   Procent: 3 760/1 450 ≈ 2,593 = 259,3 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret, = mellan lika värden och ≈ med avrundningsregeln; 1 decimal, avrundningsregeln; ≈-led tillåtet)

**3** a) Efter höjningen: 600 + 0,2 · 600 = 600 + 120 = 720  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)  
   Efter sänkningen: 720 − 0,2 · 720 = 720 − 144 = 576  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

b) Efter den första sänkningen: 2 500 − 0,3 · 2 500 = 2 500 − 750 = 1 750  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)  
   Efter den andra sänkningen: 1 750 − 0,1 · 1 750 = 1 750 − 175 = 1 575  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)  
   Sänkningen totalt: 925/2 500 = 37/100 = 37 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

**4** a) Dyrare: 90/360 = 25/100 = 25 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)  
   Billigare: 90/450 = 20/100 = 20 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

b) Pris i A: 640 + 0,25 · 640 = 640 + 160 = 800  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)  
   Billigare: 160/800 = 20/100 = 20 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

c) 100/200 = 0,5 = 50 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

**5** a) Förändringen: 339 − 286 = 53  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)  
   Procent: 53/286 ≈ 0,185 = 18,5 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret, = mellan lika värden och ≈ med avrundningsregeln; 1 decimal, avrundningsregeln; ≈-led tillåtet)

b) Förändringen: 2 145 − 1 765 = 380  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)  
   Procent: 380/2 145 ≈ 0,18 = 18 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret, = mellan lika värden och ≈ med avrundningsregeln; 0 decimaler, avrundningsregeln; ≈-led tillåtet)
