<!--
KÄLLA: procentchatten 2026-12-14, Plugg till slutprov åk 8, del 3 Procent (plugg-slutprov-ak8-procent-2-huvudrakning-B-v2.md). Facit kontrollräknat av ramverkschatten 2026-12-14: 681 led i kedjorna med exakta bråk (= exakt, ≈ mot avrundningsregeln, … som avkortning), 64 ekvationsrader i bok 9 med sympy, talen i varje kedja mot uppgiftstexten, och lästalens uppställning i bok 3–9 för hand (A och B i bok 9). Fel: inga.
ÄNDRINGAR: inga (filnamnet utan -v2).
PLACERING: doc/innehall/plugg-slutprov-ak8-procent-2-huvudrakning-B.md
-->

# Plugg till slutprov åk 8 · Procent · 2 Huvudräkningsmetoderna · variant B

Bok 2 av nio i Plugg till slutprov åk 8, del 3 Procent. Den testar huvudräkningsmetoderna för andelen, delen och det hela, med sjuans metoder och talregler (sjuans moment 2–4, åttans moment 2). Analysen står i `plugg-slutprov-ak8-procent-analys.md`.

- **Miniräknare:** av (provets flagga `miniraknare: false`).
- **Knappsatsen:** keypadOps `%`, tillagd för boken (beslut 2026-12-14).
- **Formen:** repetitionsprovets bok och fria ruta (KONVENTIONER, REPETITIONSPROV), som del 1 Taluppfattning och del 2 Algebra. En ruta per deluppgift (i lästal med två led en ruta per led, med etikett), inga givna svarsrader och ingen kontrollknapp. Rättas vid avslut.
- **Rättningen och svarsformen** står per deluppgift i facit: `form` (tal, procent, decimalform, enklaste form, ord), `enhet`, `metodled: true` där uppgiften säger "Skriv mellanleden." och avrundningsregeln där uppgiften säger hur svaret ska avrundas. Formen `procent` (ett tal med procenttecken; kärnan läser "p %" som p/100 i kedjan) och ≈ i kedjan med avrundningsregeln är beslutade (Joachim 2026-12-14, analysens avsnitt 4).
- **Stegringen:** varje avsnitt börjar med en grundläggande deluppgift, sedan en eller två på provets nivå och sist högst en svårare. Raden per avsnitt står i Täckning.
- **Talen** är nya: inga uttryck finns i sjuans procentplugg (k4-d3), i sjuans och åttans blad, banker eller test, eller två gånger i de nio böckerna. Undantagen står i analysen. Nämnaren är högst 96 (regeln från v2b, beslut 2026-12-14).

## Täckning

| Avsnitt | Löv | Grund | Provnivå | Svårare |
|---|---|---|---|---|
| Andelen: förlänga | `proc-andelen:rakna` | 1a 63 av 75 | 1b 20 av 125 · 1c 132 av 150 | 1d 145 av 250 |
| Andelen: förkorta | `proc-andelen:rakna` | 2a 126 av 200 | 2b 369 av 900 · 2c 153 av 300 | – |
| Andelen: förenkla först | `proc-andelen:rakna` | 3a 26 av 52 | 3b 51 av 85 · 3c 24 av 48 | – |
| Delen: via 1 % | `proc-delen:rakna` | 4a 4 % av 400 kr | 4b 6 % av 300 kr · 4c 13 % av 200 kr | 4d 7 % av 550 kr |
| Delen: via 10 % | `proc-delen:rakna` | 5a 30 % av 40 kr | 5b 40 % av 500 kr · 5c 80 % av 200 kr | – |
| Delen: procent som bråk | `proc-delen:rakna` | 6a 50 % av 76 kr | 6b 25 % av 164 kr · 6c 20 % av 75 kr | 6d 75 % av 480 kr |
| Det hela: via 1 % | `proc-hela:rakna` | 7a 3 % är 30 kr | 7b 16 % är 96 kr · 7c 17 % är 34 kr | – |
| Det hela: via 10 % | `proc-hela:rakna` | 8a 30 % är 57 kr | 8b 40 % är 100 kr · 8c 90 % är 135 kr | – |
| Det hela: procent som bråk | `proc-hela:rakna` | 9a 50 % är 49 kr | 9b 25 % är 56 kr · 9c 75 % är 102 kr | 9d 40 % är 62 kr |
| – | Typvalet "Vad söks?" | – | – | stryks: hör till åttans moment 3 (blandat blad) och bok 4–5; här står metoden i avsnittets rubrik |
| – | Förkorta och sedan förlänga som egen metod | – | – | stryks: ingår i Andelen: förlänga (talregeln godkänd 2026-12-08) |

## Momenten (staplarna)

| Moment | Löv |
|---|---|
| Andelen | `proc-andelen:rakna` |
| Delen | `proc-delen:rakna` |
| Det hela | `proc-hela:rakna` |

---

## Uppgifterna

### Andelen: förlänga

**1** Hur många procent är …? Skriv mellanleden. [sjuans Andelen Blad 1:1; k4-d3 andelen nr 1; F 999, 1010; G A5; H K1] ‹proc-andelen:rakna›

a) 63 av 75   ____

b) 20 av 125   ____

c) 132 av 150   ____

d) 145 av 250   ____

### Andelen: förkorta

**2** Hur många procent är …? Skriv mellanleden. [sjuans Andelen Blad 1:2; k4-d3 andelen nr 1; F 1031, 1032] ‹proc-andelen:rakna›

a) 126 av 200   ____

b) 369 av 900   ____

c) 153 av 300   ____

### Andelen: förenkla först

**3** Hur många procent är …? Skriv mellanleden. [sjuans Andelen Blad 1:3; k4-d3 andelen nr 2; F 999] ‹proc-andelen:rakna›

a) 26 av 52   ____

b) 51 av 85   ____

c) 24 av 48   ____

### Delen: via 1 %

**4** Hur mycket är …? Skriv mellanleden. [sjuans Delen Blad 1:1; k4-d3 delen nr 1; F 998, 1008; G 4253; H K3] ‹proc-delen:rakna›

a) 4 % av 400 kr   ____ kr

b) 6 % av 300 kr   ____ kr

c) 13 % av 200 kr   ____ kr

d) 7 % av 550 kr   ____ kr

### Delen: via 10 %

**5** Hur mycket är …? Skriv mellanleden. [sjuans Delen Blad 1:2; k4-d3 delen nr 1; F 1027–1030; G 4271] ‹proc-delen:rakna›

a) 30 % av 40 kr   ____ kr

b) 40 % av 500 kr   ____ kr

c) 80 % av 200 kr   ____ kr

### Delen: procent som bråk

**6** Hur mycket är …? Skriv mellanleden. [sjuans Delen Blad 1:3; k4-d3 delen nr 2] ‹proc-delen:rakna›

a) 50 % av 76 kr   ____ kr

b) 25 % av 164 kr   ____ kr

c) 20 % av 75 kr   ____ kr

d) 75 % av 480 kr   ____ kr

### Det hela: via 1 %

**7** Hur mycket är 100 %? Skriv mellanleden. [sjuans Det hela Blad 1:1; k4-d3 hela nr 1; G A7, 4255; H K6] ‹proc-hela:rakna›

a) 3 % är 30 kr   ____ kr

b) 16 % är 96 kr   ____ kr

c) 17 % är 34 kr   ____ kr

### Det hela: via 10 %

**8** Hur mycket är 100 %? Skriv mellanleden. [sjuans Det hela Blad 1:2; k4-d3 hela nr 1; G B7, 4273] ‹proc-hela:rakna›

a) 30 % är 57 kr   ____ kr

b) 40 % är 100 kr   ____ kr

c) 90 % är 135 kr   ____ kr

### Det hela: procent som bråk

**9** Hur mycket är 100 %? Skriv mellanleden. [sjuans Det hela Blad 1:3; k4-d3 hela nr 1; H K6] ‹proc-hela:rakna›

a) 50 % är 49 kr   ____ kr

b) 25 % är 56 kr   ____ kr

c) 75 % är 102 kr   ____ kr

d) 40 % är 62 kr   ____ kr

---

## Facit

**1** a) 63/75 = 21/25 = 84/100 = 84 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   b) 20/125 = 4/25 = 16/100 = 16 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   c) 132/150 = 22/25 = 88/100 = 88 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   d) 145/250 = 29/50 = 58/100 = 58 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

**2** a) 126/200 = 63/100 = 63 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   b) 369/900 = 41/100 = 41 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   c) 153/300 = 51/100 = 51 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

**3** a) 26/52 = 1/2 = 0,5 = 50 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   b) 51/85 = 3/5 = 0,6 = 60 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   c) 24/48 = 1/2 = 0,5 = 50 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

**4** a) 400/100 · 4 = 4 · 4 = 16  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   b) 300/100 · 6 = 3 · 6 = 18  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   c) 200/100 · 13 = 2 · 13 = 26  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   d) 550/100 · 7 = 5,5 · 7 = 38,5  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

**5** a) 40/10 · 3 = 4 · 3 = 12  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   b) 500/10 · 4 = 50 · 4 = 200  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   c) 200/10 · 8 = 20 · 8 = 160  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

**6** a) 76/2 = 38  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   b) 164/4 = 41  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   c) 75/5 = 15  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   d) 3/4 · 480 = 3 · 120 = 360  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

**7** a) 30/3 · 100 = 10 · 100 = 1 000  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   b) 96/16 · 100 = 6 · 100 = 600  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   c) 34/17 · 100 = 2 · 100 = 200  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

**8** a) 57/3 · 10 = 19 · 10 = 190  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   b) 100/4 · 10 = 25 · 10 = 250  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   c) 135/9 · 10 = 15 · 10 = 150  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

**9** a) 49 · 2 = 98  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   b) 56 · 4 = 224  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   c) 102/3 · 4 = 34 · 4 = 136  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   d) 62/2 · 5 = 31 · 5 = 155  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)
