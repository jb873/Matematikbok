<!--
KÄLLA: procentchatten 2026-12-14, Plugg till slutprov åk 8, del 3 Procent (plugg-slutprov-ak8-procent-8-forandringsfaktor-B.md). Facit kontrollräknat av ramverkschatten 2026-12-14: 681 led i kedjorna med exakta bråk (= exakt, ≈ mot avrundningsregeln, … som avkortning), 64 ekvationsrader i bok 9 med sympy, talen i varje kedja mot uppgiftstexten, och lästalens uppställning i bok 3–9 för hand (A och B i bok 9). Fel: inga.
ÄNDRINGAR: inga (filnamnet utan -v2).
PLACERING: doc/innehall/plugg-slutprov-ak8-procent-8-forandringsfaktor-B.md
-->

# Plugg till slutprov åk 8 · Procent · 8 Förändringsfaktor · variant B

Bok 8 av nio i Plugg till slutprov åk 8, del 3 Procent. Den testar förändringsfaktorn: a) räkna ut den (100 % + 20 % = 120 % = 1,2) och läsa den åt båda hållen (0,8: priset blir 80 % och sänkningen är 20 %), b) upprepad förändringsfaktor, c) nytt och gammalt värde, d) förändringsfaktorn ur nytt pris / gamla priset (planens moment 6). Analysen står i `plugg-slutprov-ak8-procent-analys.md`.

- **Miniräknare:** på (provets flagga `miniraknare: true`).
- **Knappsatsen:** keypadOps `%`, tillagd för boken (beslut 2026-12-14).
- **Formen:** repetitionsprovets bok och fria ruta (KONVENTIONER, REPETITIONSPROV), som del 1 Taluppfattning och del 2 Algebra. En ruta per deluppgift (i lästal med två led en ruta per led, med etikett), inga givna svarsrader och ingen kontrollknapp. Rättas vid avslut.
- **Rättningen och svarsformen** står per deluppgift i facit: `form` (tal, procent, decimalform, enklaste form, ord), `enhet`, `metodled: true` där uppgiften säger "Skriv mellanleden." och avrundningsregeln där uppgiften säger hur svaret ska avrundas. Formen `procent` (ett tal med procenttecken; kärnan läser "p %" som p/100 i kedjan) och ≈ i kedjan med avrundningsregeln är beslutade (Joachim 2026-12-14, analysens avsnitt 4).
- **Stegringen:** varje avsnitt börjar med en grundläggande deluppgift, sedan en eller två på provets nivå och sist högst en svårare. Raden per avsnitt står i Täckning.
- **Talen** är nya: inga uttryck finns i sjuans procentplugg (k4-d3), i sjuans och åttans blad, banker eller test, eller två gånger i de nio böckerna. Undantagen står i analysen. Nämnaren är högst 96 (regeln från v2b, beslut 2026-12-14).

## Täckning

| Avsnitt | Löv | Grund | Provnivå | Svårare |
|---|---|---|---|---|
| Förändringsfaktorn ur procent | `proc-forandringsfaktor:rakna` | 1a höjning | 1b sänkning · 1c höjning, decimal | 1d sänkning under 10 % |
| Procent ur förändringsfaktorn | `proc-forandringsfaktor:rakna` | 2a sänkning | 2b höjning | 2c liten sänkning |
| Upprepad förändringsfaktor | `proc-forandringsfaktor:rakna` | 3a två höjningar | 3b två sänkningar | 3c höjning och sänkning |
| Räkna med förändringsfaktorn | `proc-forandringsfaktor:rakna` | 4a nytt värde, höjning | 4b nytt värde, rabatt · 4c gamla värdet | 4d moms baklänges |
| Förändringsfaktorn ur nytt och gammalt värde | `proc-forandringsfaktor:rakna` | 5a höjning | 5b sänkning | 5c över 100 % |
| – | Välj rätt uttryck (moment 6 Blad 2) | – | – | stryks: flerval finns inte i fria rutan |
| – | Missuppfattningar och hitta felet (moment 6 Blad 6) | – | – | stryks: flerval och förklara finns inte i fria rutan |
| – | Potenser, index och KPI, procent och fast belopp | – | – | stryks: F inom momentet; procent och fast belopp finns i bok 9 |

## Momenten (staplarna)

| Moment | Löv |
|---|---|
| Förändringsfaktor | `proc-forandringsfaktor:rakna` |

---

## Uppgifterna

### Förändringsfaktorn ur procent

**1** Skriv förändringsfaktorn. Skriv mellanleden. [procent-ak8-plan moment 6 Blad 1: C 83–84, 87; F 2001–2003; K 4405–4407; B 34] ‹proc-forandringsfaktor:rakna›

a) Ett pris höjs med 30 %. Vilken är förändringsfaktorn?   ____

b) Ett pris sänks med 25 %. Vilken är förändringsfaktorn?   ____

c) Ett pris höjs med 2,5 %. Vilken är förändringsfaktorn?   ____

d) Ett pris sänks med 6 %. Vilken är förändringsfaktorn?   ____

### Procent ur förändringsfaktorn

**2** Lös uppgiften. Skriv mellanleden. [procent-ak8-plan moment 6 Blad 1: C 83–84, 87; F 2001–2003; K 4405–4407] ‹proc-forandringsfaktor:rakna›

a) Förändringsfaktorn är 0,7. Hur många procent av det gamla priset är det nya priset, och hur många procent har priset sänkts?

Nya priset:   ____

Sänkningen:   ____

b) Förändringsfaktorn är 1,45. Hur många procent av det gamla priset är det nya priset, och hur många procent har priset höjts?

Nya priset:   ____

Höjningen:   ____

c) Förändringsfaktorn är 0,93. Hur många procent av det gamla priset är det nya priset, och hur många procent har priset sänkts?

Nya priset:   ____

Sänkningen:   ____

### Upprepad förändringsfaktor

**3** Lös uppgiften. Skriv mellanleden. [procent-ak8-plan moment 6 Blad 5: A 29–35; L röd 16–20; K 4403, 4429–4433] ‹proc-forandringsfaktor:rakna›

a) Ett pris höjs först med 20 % och sedan med 10 %. Vilken är förändringsfaktorn för båda förändringarna tillsammans, och hur många procent är förändringen totalt?

Förändringsfaktorn:   ____

Höjningen totalt:   ____

b) Ett pris sänks två gånger med 20 %. Vilken är förändringsfaktorn för båda förändringarna tillsammans, och hur många procent är förändringen totalt?

Förändringsfaktorn:   ____

Sänkningen totalt:   ____

c) Ett pris höjs först med 50 % och sänks sedan med 40 %. Vilken är förändringsfaktorn för båda förändringarna tillsammans, och hur många procent är förändringen totalt?

Förändringsfaktorn:   ____

Sänkningen totalt:   ____

### Räkna med förändringsfaktorn

**4** Lös uppgiften. Använd förändringsfaktorn. Skriv uträkningen. [procent-ak8-plan moment 6 Blad 2 och 4: A 20–26, 36–40, 69–80; K 4409, 4434; L röd 10–15; B 46–47] ‹proc-forandringsfaktor:rakna›

a) En väska kostar 650 kr. Priset höjs med 14 %. Vad blir det nya priset?   ____ kr

b) En soffa kostar 4 260 kr. Den säljs med 45 % rabatt. Vad blir det nya priset?   ____ kr

c) Efter en höjning med 25 % kostar en lampa 875 kr. Vad kostade den före höjningen?   ____ kr

d) Ett pris med 25 % moms är 1 499 kr. Vad är priset utan moms?   ____ kr

### Förändringsfaktorn ur nytt och gammalt värde

**5** Lös uppgiften. Skriv mellanleden. [procent-ak8-plan moment 6 Blad 3: A 7–12; G 36–37; K 4402, 4411] ‹proc-forandringsfaktor:rakna›

a) Priset höjdes från 260 kr till 299 kr. Vilken är förändringsfaktorn, och hur många procent är förändringen?

Förändringsfaktorn:   ____

Höjningen:   ____

b) Priset sänktes från 420 kr till 336 kr. Vilken är förändringsfaktorn, och hur många procent är förändringen?

Förändringsfaktorn:   ____

Sänkningen:   ____

c) Antalet besökare ökade från 120 till 336. Vilken är förändringsfaktorn, och hur många procent är förändringen?

Förändringsfaktorn:   ____

Höjningen:   ____

---

## Facit

**1** a) 100 % + 30 % = 130 % = 1,3  (form: decimalform; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   b) 100 % − 25 % = 75 % = 0,75  (form: decimalform; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   c) 100 % + 2,5 % = 102,5 % = 1,025  (form: decimalform; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   d) 100 % − 6 % = 94 % = 0,94  (form: decimalform; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

**2** a) Nya priset: 0,7 = 70 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)  
   Sänkningen: 100 % − 70 % = 30 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

b) Nya priset: 1,45 = 145 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)  
   Höjningen: 145 % − 100 % = 45 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

c) Nya priset: 0,93 = 93 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)  
   Sänkningen: 100 % − 93 % = 7 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

**3** a) Förändringsfaktorn: 1,2 · 1,1 = 1,32  (form: decimalform; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)  
   Höjningen totalt: 132 % − 100 % = 32 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

b) Förändringsfaktorn: 0,8 · 0,8 = 0,64  (form: decimalform; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)  
   Sänkningen totalt: 100 % − 64 % = 36 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

c) Förändringsfaktorn: 1,5 · 0,6 = 0,9  (form: decimalform; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)  
   Sänkningen totalt: 100 % − 90 % = 10 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

**4** a) 1,14 · 650 = 741  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   b) 0,55 · 4 260 = 2 343  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   c) 875/1,25 = 700  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   d) 1 499/1,25 = 1 199,2  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

**5** a) Förändringsfaktorn: 299/260 = 1,15  (form: decimalform; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)  
   Höjningen: 115 % − 100 % = 15 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

b) Förändringsfaktorn: 336/420 = 0,8  (form: decimalform; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)  
   Sänkningen: 100 % − 80 % = 20 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

c) Förändringsfaktorn: 336/120 = 2,8  (form: decimalform; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)  
   Höjningen: 280 % − 100 % = 180 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)
