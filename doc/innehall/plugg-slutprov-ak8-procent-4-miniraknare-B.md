<!--
KÄLLA: procentchatten 2026-12-14, Plugg till slutprov åk 8, del 3 Procent (plugg-slutprov-ak8-procent-4-miniraknare-B-v2.md). Facit kontrollräknat av ramverkschatten 2026-12-14: 681 led i kedjorna med exakta bråk (= exakt, ≈ mot avrundningsregeln, … som avkortning), 64 ekvationsrader i bok 9 med sympy, talen i varje kedja mot uppgiftstexten, och lästalens uppställning i bok 3–9 för hand (A och B i bok 9). Fel: inga.
ÄNDRINGAR: inga (filnamnet utan -v2).
PLACERING: doc/innehall/plugg-slutprov-ak8-procent-4-miniraknare-B.md
-->

# Plugg till slutprov åk 8 · Procent · 4 Andel, del och hela med miniräknare · variant B

Bok 4 av nio i Plugg till slutprov åk 8, del 3 Procent. Den testar andelen, delen och det hela med miniräknare (planens moment 3) och avrundningsregeln. Kedjorna följer de godkända raderna i KONVENTIONER: "Andelen = ▢ ≈ ▢ = ▢ %", "▢ % = ▢ · ▢ ≈ ▢" och "100 % = ▢/▢ ≈ ▢", skrivna som en kedja i fria rutan. Analysen står i `plugg-slutprov-ak8-procent-analys.md`.

- **Miniräknare:** på (provets flagga `miniraknare: true`).
- **Knappsatsen:** keypadOps `%` och `≈`, tillagda för boken (beslut 2026-12-14).
- **Formen:** repetitionsprovets bok och fria ruta (KONVENTIONER, REPETITIONSPROV), som del 1 Taluppfattning och del 2 Algebra. En ruta per deluppgift (i lästal med två led en ruta per led, med etikett), inga givna svarsrader och ingen kontrollknapp. Rättas vid avslut.
- **Rättningen och svarsformen** står per deluppgift i facit: `form` (tal, procent, decimalform, enklaste form, ord), `enhet`, `metodled: true` där uppgiften säger "Skriv mellanleden." eller "Skriv uträkningen." (också där ≈-led är tillåtet, Joachim 2026-12-14) och avrundningsregeln där uppgiften säger hur svaret ska avrundas. Formen `procent` (ett tal med procenttecken; kärnan läser "p %" som p/100 i kedjan) och ≈ i kedjan med avrundningsregeln är beslutade (Joachim 2026-12-14, analysens avsnitt 4).
- **Stegringen:** varje avsnitt börjar med en grundläggande deluppgift, sedan en eller två på provets nivå och sist högst en svårare. Raden per avsnitt står i Täckning.
- **Talen** är nya: inga uttryck finns i sjuans procentplugg (k4-d3), i sjuans och åttans blad, banker eller test, eller två gånger i de nio böckerna. Undantagen står i analysen. Nämnaren är högst 96 (regeln från v2b, beslut 2026-12-14).

## Täckning

| Avsnitt | Löv | Grund | Provnivå | Svårare |
|---|---|---|---|---|
| Andelen med miniräknare | `proc-andelen:rakna` | 1a 19 av 37? Svara i hela procent. | 1b 23 av 61? Svara i procent med en decimal. · 1c 465 g av 2,8 kg? Svara i hela procent. | 1d 2 381 av 9 470? Svara i procent med en dec… |
| Delen med miniräknare | `proc-delen:rakna` | 2a 21 % av 463 kr? Svara i hela kronor. | 2b 3,5 % av 1 384 kr? Svara i hela kronor. · 2c 27 % av 64,5 kg? Svara med en decimal. | 2d 0,6 % av 47 350 kr? Svara i hela kronor. |
| Det hela med miniräknare | `proc-hela:rakna` | 3a 27 % är 211 kr. Svara i hela kronor. | 3b 4,5 % är 58 kr. Svara i hela kronor. · 3c 43 % är 97 kg. Svara med en decimal. | 3d 0,7 % är 17 kr. Svara i hela kronor. |
| Lästal i ett steg | `proc-andelen:rakna, proc-delen:rakna, proc-hela:rakna` | 4a andelen | 4b delen · 4c det hela | – |
| Lästal i två steg | `proc-delen:rakna, proc-hela:rakna, proc-andelen:rakna` | 5a det som är kvar | 5b det hela via det som är kvar | 5c det hela räknas först |
| – | Hitta felet och vem har räknat rätt (moment 3 Blad 3) | – | – | stryks: flerval finns inte i fria rutan |
| – | Procentuell fördelning med summan nära 100 % (J 849–851) | – | – | stryks: flervalet om varför summan inte blir 100 % finns inte i fria rutan |

## Momenten (staplarna)

| Moment | Löv |
|---|---|
| Andelen | `proc-andelen:rakna` |
| Delen | `proc-delen:rakna` |
| Det hela | `proc-hela:rakna` |

---

## Uppgifterna

### Andelen med miniräknare

**1** Hur många procent är …? Skriv uträkningen. [ak8 moment 3 Andelen Blad 1; J 852–857; L blå 14–16; 7:H 5049–5056] ‹proc-andelen:rakna›

a) 19 av 37? Svara i hela procent.   ____

b) 23 av 61? Svara i procent med en decimal.   ____

c) 465 g av 2,8 kg? Svara i hela procent.   ____

d) 2 381 av 9 470? Svara i procent med en decimal.   ____

### Delen med miniräknare

**2** Hur mycket är …? Skriv uträkningen. [ak8 moment 3 Delen Blad 1; 7:G 4161–4162, 4171; 7:H 5110; L 7–12] ‹proc-delen:rakna›

a) 21 % av 463 kr? Svara i hela kronor.   ____ kr

b) 3,5 % av 1 384 kr? Svara i hela kronor.   ____ kr

c) 27 % av 64,5 kg? Svara med en decimal.   ____ kg

d) 0,6 % av 47 350 kr? Svara i hela kronor.   ____ kr

### Det hela med miniräknare

**3** Hur mycket är 100 %? Skriv uträkningen. [ak8 moment 3 Det hela Blad 1; 7:G 4201–4203; J 887–889; K 4507–4514] ‹proc-hela:rakna›

a) 27 % är 211 kr. Svara i hela kronor.   ____ kr

b) 4,5 % är 58 kr. Svara i hela kronor.   ____ kr

c) 43 % är 97 kg. Svara med en decimal.   ____ kg

d) 0,7 % är 17 kr. Svara i hela kronor.   ____ kr

### Lästal i ett steg

**4** Lös uppgiften. Skriv uträkningen. [ak8 moment 3 Blad 2 (Andelen, Delen, Det hela); 7:G 4136, 4156; K 4521] ‹proc-andelen:rakna, proc-delen:rakna, proc-hela:rakna›

a) På en skola går 619 elever. 251 av dem spelar ett instrument. Hur många procent av eleverna spelar ett instrument? Svara i hela procent.   ____

b) En lägenhet kostar 9 270 kr i månaden. 11 % av hyran är för el. Hur många kronor är det? Svara i hela kronor.   ____ kr

c) Vera får 342 kr i rabatt på en dator. Rabatten är 19 % av ordinarie pris. Vad är ordinarie pris? Svara i hela kronor.   ____ kr

### Lästal i två steg

**5** Lös uppgiften. Skriv uträkningen. [ak8 moment 3 Blad 3 (Andelen 1, Delen 2, Det hela 1–2); J 810, 845; K 4518–4519] ‹proc-delen:rakna, proc-hela:rakna, proc-andelen:rakna›

a) En tunna rymmer 87 liter. 43 % av vattnet har gått åt. Hur många liter finns kvar? Svara med en decimal.

Gått åt:   ____ liter

Kvar:   ____ liter

b) Efter 21 % rabatt kostar en tv 4 385 kr. Vad var ordinarie pris? Svara i hela kronor.   ____ kr

c) I en klass finns 9 elever som cyklar, 13 som åker buss och 7 som går till skolan. Hur många procent av eleverna går till skolan? Svara i procent med en decimal.

Det hela:   ____ elever

Andelen:   ____

---

## Facit

**1** a) 19/37 ≈ 0,51 = 51 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret, = mellan lika värden och ≈ med avrundningsregeln; 0 decimaler, avrundningsregeln; ≈-led tillåtet)   b) 23/61 ≈ 0,377 = 37,7 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret, = mellan lika värden och ≈ med avrundningsregeln; 1 decimal, avrundningsregeln; ≈-led tillåtet)   c) 465/2 800 ≈ 0,17 = 17 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret, = mellan lika värden och ≈ med avrundningsregeln; 0 decimaler, avrundningsregeln; ≈-led tillåtet)   d) 2 381/9 470 ≈ 0,251 = 25,1 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret, = mellan lika värden och ≈ med avrundningsregeln; 1 decimal, avrundningsregeln; ≈-led tillåtet)

**2** a) 0,21 · 463 = 97,23 ≈ 97  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret, = mellan lika värden och ≈ med avrundningsregeln; 0 decimaler, avrundningsregeln; ≈-led tillåtet)   b) 0,035 · 1 384 = 48,44 ≈ 48  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret, = mellan lika värden och ≈ med avrundningsregeln; 0 decimaler, avrundningsregeln; ≈-led tillåtet)   c) 0,27 · 64,5 = 17,415 ≈ 17,4  (form: tal; enhet: kg; metodled: true; metodledsregeln, minst ett led före svaret, = mellan lika värden och ≈ med avrundningsregeln; 1 decimal, avrundningsregeln; ≈-led tillåtet)   d) 0,006 · 47 350 = 284,1 ≈ 284  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret, = mellan lika värden och ≈ med avrundningsregeln; 0 decimaler, avrundningsregeln; ≈-led tillåtet)

**3** a) 211/0,27 = 781,481… ≈ 781  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret, = mellan lika värden och ≈ med avrundningsregeln; 0 decimaler, avrundningsregeln; ≈-led tillåtet)   b) 58/0,045 = 1 288,888… ≈ 1 289  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret, = mellan lika värden och ≈ med avrundningsregeln; 0 decimaler, avrundningsregeln; ≈-led tillåtet)   c) 97/0,43 = 225,581… ≈ 225,6  (form: tal; enhet: kg; metodled: true; metodledsregeln, minst ett led före svaret, = mellan lika värden och ≈ med avrundningsregeln; 1 decimal, avrundningsregeln; ≈-led tillåtet)   d) 17/0,007 = 2 428,571… ≈ 2 429  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret, = mellan lika värden och ≈ med avrundningsregeln; 0 decimaler, avrundningsregeln; ≈-led tillåtet)

**4** a) 251/619 ≈ 0,41 = 41 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret, = mellan lika värden och ≈ med avrundningsregeln; 0 decimaler, avrundningsregeln; ≈-led tillåtet)   b) 0,11 · 9 270 = 1 019,7 ≈ 1 020  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret, = mellan lika värden och ≈ med avrundningsregeln; 0 decimaler, avrundningsregeln; ≈-led tillåtet)   c) 342/0,19 = 1 800,000… ≈ 1 800  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret, = mellan lika värden och ≈ med avrundningsregeln; 0 decimaler, avrundningsregeln; ≈-led tillåtet)

**5** a) Gått åt: 0,43 · 87 = 37,41  (form: tal; enhet: liter; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)  
   Kvar: 87 − 37,41 = 49,59 ≈ 49,6  (form: tal; enhet: liter; metodled: true; metodledsregeln, minst ett led före svaret, = mellan lika värden och ≈ med avrundningsregeln; 1 decimal, avrundningsregeln; ≈-led tillåtet)

b) 4 385/0,79 = 5 550,632… ≈ 5 551  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret, = mellan lika värden och ≈ med avrundningsregeln; 0 decimaler, avrundningsregeln; ≈-led tillåtet)

c) Det hela: 9 + 13 + 7 = 29  (form: tal; enhet: elever; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)  
   Andelen: 7/29 ≈ 0,241 = 24,1 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret, = mellan lika värden och ≈ med avrundningsregeln; 1 decimal, avrundningsregeln; ≈-led tillåtet)
