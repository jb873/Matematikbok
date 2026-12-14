<!--
KÄLLA: procentchatten 2026-12-14, Plugg till slutprov åk 8, del 3 Procent (plugg-slutprov-ak8-procent-7-ranta.md). Facit kontrollräknat av ramverkschatten 2026-12-14: 681 led i kedjorna med exakta bråk (= exakt, ≈ mot avrundningsregeln, … som avkortning), 64 ekvationsrader i bok 9 med sympy, talen i varje kedja mot uppgiftstexten, och lästalens uppställning i bok 3–9 för hand (A och B i bok 9). Fel: inga.
ÄNDRINGAR: inga (filnamnet utan -v2).
PLACERING: doc/innehall/plugg-slutprov-ak8-procent-7-ranta.md
-->

# Plugg till slutprov åk 8 · Procent · 7 Ränta

Bok 7 av nio i Plugg till slutprov åk 8, del 3 Procent. Den testar ränta för ett år, kortare tid, kapital och ränta, baklänges och ränta på ränta (planens moment 7). Analysen står i `plugg-slutprov-ak8-procent-analys.md`.

- **Miniräknare:** på (provets flagga `miniraknare: true`).
- **Knappsatsen:** keypadOps `%` och `≈`, tillagda för boken (beslut 2026-12-14); potensknappen (som del 1, `potenser: true`) för ränta på ränta.
- **Formen:** repetitionsprovets bok och fria ruta (KONVENTIONER, REPETITIONSPROV), som del 1 Taluppfattning och del 2 Algebra. En ruta per deluppgift (i lästal med två led en ruta per led, med etikett), inga givna svarsrader och ingen kontrollknapp. Rättas vid avslut.
- **Rättningen och svarsformen** står per deluppgift i facit: `form` (tal, procent, decimalform, enklaste form, ord), `enhet`, `metodled: true` där uppgiften säger "Skriv mellanleden." eller "Skriv uträkningen." (också där ≈-led är tillåtet, Joachim 2026-12-14) och avrundningsregeln där uppgiften säger hur svaret ska avrundas. Formen `procent` (ett tal med procenttecken; kärnan läser "p %" som p/100 i kedjan) och ≈ i kedjan med avrundningsregeln är beslutade (Joachim 2026-12-14, analysens avsnitt 4).
- **Stegringen:** varje avsnitt börjar med en grundläggande deluppgift, sedan en eller två på provets nivå och sist högst en svårare. Raden per avsnitt står i Täckning.
- **Talen** är nya: inga uttryck finns i sjuans procentplugg (k4-d3), i sjuans och åttans blad, banker eller test, eller två gånger i de nio böckerna. Undantagen står i analysen. Nämnaren är högst 96 (regeln från v2b, beslut 2026-12-14).

## Täckning

| Avsnitt | Löv | Grund | Provnivå | Svårare |
|---|---|---|---|---|
| Ränta för ett år | `proc-ranta:rakna` | 1a sparande | 1b decimal i räntesatsen · 1c decimal i räntesatsen | 1d lån |
| Kortare tid än ett år | `proc-ranta:rakna` | 2a 4 månader | 2b 9 månader | 2c 73 dagar |
| Kapital och ränta | `proc-ranta:rakna` | 3a sparande | 3b decimal i räntesatsen | 3c amortering |
| Baklänges: räntesats eller kapital | `proc-ranta:rakna` | 4a räntesatsen | 4b insatt belopp | 4c räntesatsen, en decimal |
| Ränta på ränta | `proc-ranta:rakna` | 5a 2 år |  | 5b 5 år, avrunda |
| – | SMS-lån och välj rätt uttryck (moment 7 Blad 6) | – | – | stryks: flerval finns inte i fria rutan |
| – | Ränta och procentenheter (K 4119) | – | – | stryks: i bok 6 |
| – | Tiden söks (F 2045–2050) | – | – | stryks: kräver ekvation eller pröva; i bok 9 som ekvation vid behov |

## Momenten (staplarna)

| Moment | Löv |
|---|---|
| Ränta | `proc-ranta:rakna` |

---

## Uppgifterna

### Ränta för ett år

**1** Lös uppgiften. Skriv uträkningen. [procent-ak8-plan moment 7 Blad 1: B 49–54; J 821; G metod 1] ‹proc-ranta:rakna›

a) Du sätter in 4 000 kr på ett konto. Räntesatsen är 2 %. Hur mycket ränta får du efter ett år?   ____ kr

b) Du sätter in 12 500 kr på ett konto. Räntesatsen är 1,5 %. Hur mycket ränta får du efter ett år?   ____ kr

c) Du sätter in 7 850 kr på ett konto. Räntesatsen är 3,2 %. Hur mycket ränta får du efter ett år?   ____ kr

d) Du lånar 25 000 kr. Räntesatsen är 6,5 %. Hur mycket ränta betalar du för ett år?   ____ kr

### Kortare tid än ett år

**2** Lös uppgiften. Skriv uträkningen. [procent-ak8-plan moment 7 Blad 2: J s. 164, 822, 826, 829; F 2034–2035] ‹proc-ranta:rakna›

a) Du sätter in 8 000 kr. Räntesatsen är 3 %. Hur mycket ränta får du efter 4 månader?

Ränta för ett år:   ____ kr

Ränta för 4 månader:   ____ kr

b) Du sätter in 12 000 kr. Räntesatsen är 2,5 %. Hur mycket ränta får du efter 9 månader?

Ränta för ett år:   ____ kr

Ränta för 9 månader:   ____ kr

c) Du sätter in 10 000 kr. Räntesatsen är 4 %. Hur mycket ränta får du efter 73 dagar? Ett år har 365 dagar.

Ränta för ett år:   ____ kr

Ränta för 73 dagar:   ____ kr

### Kapital och ränta

**3** Lös uppgiften. Skriv uträkningen. [procent-ak8-plan moment 7 Blad 3: B 51; J 823–828] ‹proc-ranta:rakna›

a) Du sätter in 6 500 kr. Räntesatsen är 2,4 %. Hur mycket finns på kontot efter ett år?

Räntan:   ____ kr

På kontot:   ____ kr

b) Du sätter in 15 200 kr. Räntesatsen är 1,25 %. Hur mycket finns på kontot efter ett år?

Räntan:   ____ kr

På kontot:   ____ kr

c) Du lånar 30 000 kr. Efter ett år amorterar du 5 000 kr. Räntesatsen är 5 % på det du har kvar att betala. Hur mycket ränta betalar du det andra året?

Kvar att betala:   ____ kr

Räntan:   ____ kr

### Baklänges: räntesats eller kapital

**4** Lös uppgiften. Skriv uträkningen. [procent-ak8-plan moment 7 Blad 4: F 2045–2050; J 834, 840, 847] ‹proc-ranta:rakna›

a) Du har 8 000 kr på ett konto och får 180 kr i ränta efter ett år. Vilken är räntesatsen?   ____

b) Räntesatsen är 3 %. Efter ett år har du fått 270 kr i ränta. Hur mycket satte du in?   ____ kr

c) Du har 4 800 kr på ett konto och får 115 kr i ränta efter ett år. Vilken är räntesatsen? Svara i procent med en decimal.   ____

### Ränta på ränta

**5** Lös uppgiften. Använd förändringsfaktorn. Skriv uträkningen. [procent-ak8-plan moment 7 Blad 5: B ex. 2; J 832–833; K 4440] ‹proc-ranta:rakna›

a) Du sätter in 10 000 kr. Räntesatsen är 3 %. Hur mycket finns på kontot efter 2 år?   ____ kr

b) Du sätter in 5 000 kr. Räntesatsen är 4 %. Hur mycket finns på kontot efter 5 år? Svara i hela kronor.   ____ kr

---

## Facit

**1** a) 0,02 · 4 000 = 80  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   b) 0,015 · 12 500 = 187,5  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   c) 0,032 · 7 850 = 251,2  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   d) 0,065 · 25 000 = 1 625  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

**2** a) Ränta för ett år: 0,03 · 8 000 = 240  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)  
   Ränta för 4 månader: 240 · 4/12 = 80  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

b) Ränta för ett år: 0,025 · 12 000 = 300  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)  
   Ränta för 9 månader: 300 · 9/12 = 225  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

c) Ränta för ett år: 0,04 · 10 000 = 400  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)  
   Ränta för 73 dagar: 400 · 73/365 = 80  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

**3** a) Räntan: 0,024 · 6 500 = 156  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)  
   På kontot: 6 500 + 156 = 6 656  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

b) Räntan: 0,0125 · 15 200 = 190  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)  
   På kontot: 15 200 + 190 = 15 390  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

c) Kvar att betala: 30 000 − 5 000 = 25 000  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)  
   Räntan: 0,05 · 25 000 = 1 250  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

**4** a) 180/8 000 = 0,0225 = 2,25 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   b) 270/0,03 = 9 000  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   c) 115/4 800 ≈ 0,024 = 2,4 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret, = mellan lika värden och ≈ med avrundningsregeln; 1 decimal, avrundningsregeln; ≈-led tillåtet)

**5** a) 10 000 · 1,03 · 1,03 = 10 609  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   b) 5 000 · 1,04⁵ = 6 083,264… ≈ 6 083  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret, = mellan lika värden och ≈ med avrundningsregeln; 0 decimaler, avrundningsregeln; ≈-led tillåtet; potens med potensknappen)
