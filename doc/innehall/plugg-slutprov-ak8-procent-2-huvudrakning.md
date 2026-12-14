<!--
KÄLLA: procentchatten 2026-12-14, Plugg till slutprov åk 8, del 3 Procent (plugg-slutprov-ak8-procent-2-huvudrakning-v2.md). Facit kontrollräknat av ramverkschatten 2026-12-14: 681 led i kedjorna med exakta bråk (= exakt, ≈ mot avrundningsregeln, … som avkortning), 64 ekvationsrader i bok 9 med sympy, talen i varje kedja mot uppgiftstexten, och lästalens uppställning i bok 3–9 för hand (A och B i bok 9). Fel: inga.
ÄNDRINGAR: inga (filnamnet utan -v2).
PLACERING: doc/innehall/plugg-slutprov-ak8-procent-2-huvudrakning.md
-->

# Plugg till slutprov åk 8 · Procent · 2 Huvudräkningsmetoderna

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
| Andelen: förlänga | `proc-andelen:rakna` | 1a 42 av 75 | 1b 65 av 125 · 1c 48 av 75 | 1d 165 av 250 |
| Andelen: förkorta | `proc-andelen:rakna` | 2a 124 av 200 | 2b 427 av 700 · 2c 126 av 300 | – |
| Andelen: förenkla först | `proc-andelen:rakna` | 3a 28 av 56 | 3b 17 av 68 · 3c 38 av 95 | – |
| Delen: via 1 % | `proc-delen:rakna` | 4a 8 % av 200 kr | 4b 14 % av 200 kr · 4c 12 % av 200 kr | 4d 9 % av 350 kr |
| Delen: via 10 % | `proc-delen:rakna` | 5a 30 % av 210 kr | 5b 60 % av 190 kr · 5c 40 % av 180 kr | – |
| Delen: procent som bråk | `proc-delen:rakna` | 6a 50 % av 400 kr | 6b 25 % av 152 kr · 6c 20 % av 200 kr | 6d 75 % av 640 kr |
| Det hela: via 1 % | `proc-hela:rakna` | 7a 3 % är 18 kr | 7b 15 % är 75 kr · 7c 9 % är 81 kr | – |
| Det hela: via 10 % | `proc-hela:rakna` | 8a 20 % är 8 kr | 8b 90 % är 198 kr · 8c 40 % är 56 kr | – |
| Det hela: procent som bråk | `proc-hela:rakna` | 9a 50 % är 10 kr | 9b 25 % är 131 kr · 9c 75 % är 144 kr | 9d 80 % är 148 kr |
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

a) 42 av 75   ____

b) 65 av 125   ____

c) 48 av 75   ____

d) 165 av 250   ____

### Andelen: förkorta

**2** Hur många procent är …? Skriv mellanleden. [sjuans Andelen Blad 1:2; k4-d3 andelen nr 1; F 1031, 1032] ‹proc-andelen:rakna›

a) 124 av 200   ____

b) 427 av 700   ____

c) 126 av 300   ____

### Andelen: förenkla först

**3** Hur många procent är …? Skriv mellanleden. [sjuans Andelen Blad 1:3; k4-d3 andelen nr 2; F 999] ‹proc-andelen:rakna›

a) 28 av 56   ____

b) 17 av 68   ____

c) 38 av 95   ____

### Delen: via 1 %

**4** Hur mycket är …? Skriv mellanleden. [sjuans Delen Blad 1:1; k4-d3 delen nr 1; F 998, 1008; G 4253; H K3] ‹proc-delen:rakna›

a) 8 % av 200 kr   ____ kr

b) 14 % av 200 kr   ____ kr

c) 12 % av 200 kr   ____ kr

d) 9 % av 350 kr   ____ kr

### Delen: via 10 %

**5** Hur mycket är …? Skriv mellanleden. [sjuans Delen Blad 1:2; k4-d3 delen nr 1; F 1027–1030; G 4271] ‹proc-delen:rakna›

a) 30 % av 210 kr   ____ kr

b) 60 % av 190 kr   ____ kr

c) 40 % av 180 kr   ____ kr

### Delen: procent som bråk

**6** Hur mycket är …? Skriv mellanleden. [sjuans Delen Blad 1:3; k4-d3 delen nr 2] ‹proc-delen:rakna›

a) 50 % av 400 kr   ____ kr

b) 25 % av 152 kr   ____ kr

c) 20 % av 200 kr   ____ kr

d) 75 % av 640 kr   ____ kr

### Det hela: via 1 %

**7** Hur mycket är 100 %? Skriv mellanleden. [sjuans Det hela Blad 1:1; k4-d3 hela nr 1; G A7, 4255; H K6] ‹proc-hela:rakna›

a) 3 % är 18 kr   ____ kr

b) 15 % är 75 kr   ____ kr

c) 9 % är 81 kr   ____ kr

### Det hela: via 10 %

**8** Hur mycket är 100 %? Skriv mellanleden. [sjuans Det hela Blad 1:2; k4-d3 hela nr 1; G B7, 4273] ‹proc-hela:rakna›

a) 20 % är 8 kr   ____ kr

b) 90 % är 198 kr   ____ kr

c) 40 % är 56 kr   ____ kr

### Det hela: procent som bråk

**9** Hur mycket är 100 %? Skriv mellanleden. [sjuans Det hela Blad 1:3; k4-d3 hela nr 1; H K6] ‹proc-hela:rakna›

a) 50 % är 10 kr   ____ kr

b) 25 % är 131 kr   ____ kr

c) 75 % är 144 kr   ____ kr

d) 80 % är 148 kr   ____ kr

---

## Facit

**1** a) 42/75 = 14/25 = 56/100 = 56 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   b) 65/125 = 13/25 = 52/100 = 52 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   c) 48/75 = 16/25 = 64/100 = 64 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   d) 165/250 = 33/50 = 66/100 = 66 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

**2** a) 124/200 = 62/100 = 62 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   b) 427/700 = 61/100 = 61 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   c) 126/300 = 42/100 = 42 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

**3** a) 28/56 = 1/2 = 0,5 = 50 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   b) 17/68 = 1/4 = 0,25 = 25 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   c) 38/95 = 2/5 = 0,4 = 40 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

**4** a) 200/100 · 8 = 2 · 8 = 16  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   b) 200/100 · 14 = 2 · 14 = 28  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   c) 200/100 · 12 = 2 · 12 = 24  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   d) 350/100 · 9 = 3,5 · 9 = 31,5  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

**5** a) 210/10 · 3 = 21 · 3 = 63  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   b) 190/10 · 6 = 19 · 6 = 114  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   c) 180/10 · 4 = 18 · 4 = 72  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

**6** a) 400/2 = 200  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   b) 152/4 = 38  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   c) 200/5 = 40  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   d) 3/4 · 640 = 3 · 160 = 480  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

**7** a) 18/3 · 100 = 6 · 100 = 600  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   b) 75/15 · 100 = 5 · 100 = 500  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   c) 81/9 · 100 = 9 · 100 = 900  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

**8** a) 8/2 · 10 = 4 · 10 = 40  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   b) 198/9 · 10 = 22 · 10 = 220  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   c) 56/4 · 10 = 14 · 10 = 140  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

**9** a) 10 · 2 = 20  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   b) 131 · 4 = 524  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   c) 144/3 · 4 = 48 · 4 = 192  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   d) 148/4 · 5 = 37 · 5 = 185  (form: tal; enhet: kr; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)
