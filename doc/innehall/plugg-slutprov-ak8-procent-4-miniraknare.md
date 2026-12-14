<!--
KÄLLA: procentchatten 2026-12-14, Plugg till slutprov åk 8, del 3 Procent (plugg-slutprov-ak8-procent-4-miniraknare-v2.md). Facit kontrollräknat av ramverkschatten 2026-12-14: 681 led i kedjorna med exakta bråk (= exakt, ≈ mot avrundningsregeln, … som avkortning), 64 ekvationsrader i bok 9 med sympy, talen i varje kedja mot uppgiftstexten, och lästalens uppställning i bok 3–9 för hand (A och B i bok 9). Fel: inga.
ÄNDRINGAR: inga (filnamnet utan -v2).
PLACERING: doc/innehall/plugg-slutprov-ak8-procent-4-miniraknare.md
-->

# Plugg till slutprov åk 8 · Procent · 4 Andel, del och hela med miniräknare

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
| Andelen med miniräknare | `proc-andelen:rakna` | 1a 23 av 41? Svara i hela procent. | 1b 17 av 58? Svara i procent med en decimal. · 1c 385 g av 2,4 kg? Svara i hela procent. | 1d 1 347 av 8 920? Svara i procent med en dec… |
| Delen med miniräknare | `proc-delen:rakna` | 2a 19 % av 437 kr? Svara i hela kronor. | 2b 4,5 % av 1 268 kr? Svara i hela kronor. · 2c 23 % av 87,5 kg? Svara med en decimal. | 2d 0,8 % av 34 650 kr? Svara i hela kronor. |
| Det hela med miniräknare | `proc-hela:rakna` | 3a 23 % är 194 kr. Svara i hela kronor. | 3b 6,5 % är 47 kr. Svara i hela kronor. · 3c 38 % är 91 kg. Svara med en decimal. | 3d 0,3 % är 13 kr. Svara i hela kronor. |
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

a) 23 av 41? Svara i hela procent.   ____

b) 17 av 58? Svara i procent med en decimal.   ____

c) 385 g av 2,4 kg? Svara i hela procent.   ____

d) 1 347 av 8 920? Svara i procent med en decimal.   ____

### Delen med miniräknare

**2** Hur mycket är …? Skriv uträkningen. [ak8 moment 3 Delen Blad 1; 7:G 4161–4162, 4171; 7:H 5110; L 7–12] ‹proc-delen:rakna›

a) 19 % av 437 kr? Svara i hela kronor.   ____ kr

b) 4,5 % av 1 268 kr? Svara i hela kronor.   ____ kr

c) 23 % av 87,5 kg? Svara med en decimal.   ____ kg

d) 0,8 % av 34 650 kr? Svara i hela kronor.   ____ kr

### Det hela med miniräknare

**3** Hur mycket är 100 %? Skriv uträkningen. [ak8 moment 3 Det hela Blad 1; 7:G 4201–4203; J 887–889; K 4507–4514] ‹proc-hela:rakna›

a) 23 % är 194 kr. Svara i hela kronor.   ____ kr

b) 6,5 % är 47 kr. Svara i hela kronor.   ____ kr

c) 38 % är 91 kg. Svara med en decimal.   ____ kg

d) 0,3 % är 13 kr. Svara i hela kronor.   ____ kr

### Lästal i ett steg

**4** Lös uppgiften. Skriv uträkningen. [ak8 moment 3 Blad 2 (Andelen, Delen, Det hela); 7:G 4136, 4156; K 4521] ‹proc-andelen:rakna, proc-delen:rakna, proc-hela:rakna›

a) På en skola går 537 elever. 214 av dem har lunch i första sittningen. Hur många procent av eleverna har lunch i första sittningen? Svara i hela procent.   ____

b) En lägenhet kostar 8 470 kr i månaden. 13 % av hyran är för värme. Hur många kronor är det? Svara i hela kronor.   ____ kr

c) Ali får 268 kr i rabatt på en cykel. Rabatten är 17 % av ordinarie pris. Vad är ordinarie pris? Svara i hela kronor.   ____ kr

### Lästal i två steg

**5** Lös uppgiften. Skriv uträkningen. [ak8 moment 3 Blad 3 (Andelen 1, Delen 2, Det hela 1–2); J 810, 845; K 4518–4519] ‹proc-delen:rakna, proc-hela:rakna, proc-andelen:rakna›

a) En tank rymmer 63 liter. 37 % av bensinen har gått åt. Hur många liter finns kvar? Svara med en decimal.

Gått åt:   ____ liter

Kvar:   ____ liter

b) Efter 23 % rabatt kostar en mobil 2 945 kr. Vad var ordinarie pris? Svara i hela kronor.   ____ kr

c) I en klass finns 11 elever som cyklar, 14 som åker buss och 6 som går till skolan. Hur många procent av eleverna åker buss? Svara i procent med en decimal.

Det hela:   ____ elever

Andelen:   ____

---

## Facit

**1** a) 23/41 ≈ 0,56 = 56 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret, = mellan lika värden och ≈ med avrundningsregeln; 0 decimaler, avrundningsregeln; ≈-led tillåtet)   b) 17/58 ≈ 0,293 = 29,3 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret, = mellan lika värden och ≈ med avrundningsregeln; 1 decimal, avrundningsregeln; ≈-led tillåtet)   c) 385/2 400 ≈ 0,16 = 16 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret, = mellan lika värden och ≈ med avrundningsregeln; 0 decimaler, avrundningsregeln; ≈-led tillåtet)   d) 1 347/8 920 ≈ 0,151 = 15,1 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret, = mellan lika värden och ≈ med avrundningsregeln; 1 decimal, avrundningsregeln; ≈-led tillåtet)

**2** a) 0,19 · 437 = 83,03 ≈ 83  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret, = mellan lika värden och ≈ med avrundningsregeln; 0 decimaler, avrundningsregeln; ≈-led tillåtet)   b) 0,045 · 1 268 = 57,06 ≈ 57  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret, = mellan lika värden och ≈ med avrundningsregeln; 0 decimaler, avrundningsregeln; ≈-led tillåtet)   c) 0,23 · 87,5 = 20,125 ≈ 20,1  (form: tal; enhet: kg; metodled: true; metodledsregeln, minst ett led före svaret, = mellan lika värden och ≈ med avrundningsregeln; 1 decimal, avrundningsregeln; ≈-led tillåtet)   d) 0,008 · 34 650 = 277,2 ≈ 277  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret, = mellan lika värden och ≈ med avrundningsregeln; 0 decimaler, avrundningsregeln; ≈-led tillåtet)

**3** a) 194/0,23 = 843,478… ≈ 843  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret, = mellan lika värden och ≈ med avrundningsregeln; 0 decimaler, avrundningsregeln; ≈-led tillåtet)   b) 47/0,065 = 723,076… ≈ 723  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret, = mellan lika värden och ≈ med avrundningsregeln; 0 decimaler, avrundningsregeln; ≈-led tillåtet)   c) 91/0,38 = 239,473… ≈ 239,5  (form: tal; enhet: kg; metodled: true; metodledsregeln, minst ett led före svaret, = mellan lika värden och ≈ med avrundningsregeln; 1 decimal, avrundningsregeln; ≈-led tillåtet)   d) 13/0,003 = 4 333,333… ≈ 4 333  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret, = mellan lika värden och ≈ med avrundningsregeln; 0 decimaler, avrundningsregeln; ≈-led tillåtet)

**4** a) 214/537 ≈ 0,40 = 40 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret, = mellan lika värden och ≈ med avrundningsregeln; 0 decimaler, avrundningsregeln; ≈-led tillåtet)   b) 0,13 · 8 470 = 1 101,1 ≈ 1 101  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret, = mellan lika värden och ≈ med avrundningsregeln; 0 decimaler, avrundningsregeln; ≈-led tillåtet)   c) 268/0,17 = 1 576,470… ≈ 1 576  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret, = mellan lika värden och ≈ med avrundningsregeln; 0 decimaler, avrundningsregeln; ≈-led tillåtet)

**5** a) Gått åt: 0,37 · 63 = 23,31  (form: tal; enhet: liter; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)  
   Kvar: 63 − 23,31 = 39,69 ≈ 39,7  (form: tal; enhet: liter; metodled: true; metodledsregeln, minst ett led före svaret, = mellan lika värden och ≈ med avrundningsregeln; 1 decimal, avrundningsregeln; ≈-led tillåtet)

b) 2 945/0,77 = 3 824,675… ≈ 3 825  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret, = mellan lika värden och ≈ med avrundningsregeln; 0 decimaler, avrundningsregeln; ≈-led tillåtet)

c) Det hela: 11 + 14 + 6 = 31  (form: tal; enhet: elever; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)  
   Andelen: 14/31 ≈ 0,452 = 45,2 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret, = mellan lika värden och ≈ med avrundningsregeln; 1 decimal, avrundningsregeln; ≈-led tillåtet)
