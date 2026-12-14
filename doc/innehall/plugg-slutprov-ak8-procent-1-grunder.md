<!--
KÄLLA: procentchatten 2026-12-14, Plugg till slutprov åk 8, del 3 Procent (plugg-slutprov-ak8-procent-1-grunder-v2.md). Facit kontrollräknat av ramverkschatten 2026-12-14: 681 led i kedjorna med exakta bråk (= exakt, ≈ mot avrundningsregeln, … som avkortning), 64 ekvationsrader i bok 9 med sympy, talen i varje kedja mot uppgiftstexten, och lästalens uppställning i bok 3–9 för hand (A och B i bok 9). Fel: inga.
ÄNDRINGAR: inga (filnamnet utan -v2).
PLACERING: doc/innehall/plugg-slutprov-ak8-procent-1-grunder.md
-->

# Plugg till slutprov åk 8 · Procent · 1 Grunder

Bok 1 av nio i Plugg till slutprov åk 8, del 3 Procent. Den testar förståelsen och byta form mellan bråk, decimalform och procentform, med sjuans metoder (sjuans moment 1 och åttans moment 1–2). Analysen står i `plugg-slutprov-ak8-procent-analys.md`.

- **Miniräknare:** av (provets flagga `miniraknare: false`).
- **Knappsatsen:** keypadOps `%` och `≈`, tillagda för boken (beslut 2026-12-14; inte på π:s plats i den gemensamma knappsatsen).
- **Formen:** repetitionsprovets bok och fria ruta (KONVENTIONER, REPETITIONSPROV), som del 1 Taluppfattning och del 2 Algebra. En ruta per deluppgift (i lästal med två led en ruta per led, med etikett), inga givna svarsrader och ingen kontrollknapp. Rättas vid avslut.
- **Rättningen och svarsformen** står per deluppgift i facit: `form` (tal, procent, decimalform, enklaste form, ord), `enhet`, `metodled: true` där uppgiften säger "Skriv mellanleden." och avrundningsregeln där uppgiften säger hur svaret ska avrundas. Formen `procent` (ett tal med procenttecken; kärnan läser "p %" som p/100 i kedjan) och ≈ i kedjan med avrundningsregeln är beslutade (Joachim 2026-12-14, analysens avsnitt 4).
- **Stegringen:** varje avsnitt börjar med en grundläggande deluppgift, sedan en eller två på provets nivå och sist högst en svårare. Raden per avsnitt står i Täckning.
- **Talen** är nya: inga uttryck finns i sjuans procentplugg (k4-d3), i sjuans och åttans blad, banker eller test, eller två gånger i de nio böckerna. Undantagen står i analysen. Nämnaren är högst 96 (regeln från v2b, beslut 2026-12-14).

## Täckning

| Avsnitt | Löv | Grund | Provnivå | Svårare |
|---|---|---|---|---|
| Decimalform till procentform | `proc-tillprocent:rakna` | 1a 0,49 | 1b 0,07 · 1c 1,35 | 1d 0,275 |
| Standardbråk | `proc-tillprocent:rakna` | 2a 1/4 | 2b 3/10 · 2c 2/5 | 2d 2/3 (svara i hela procent) |
| Förlänga till hundradelar | `proc-tillprocent:rakna` | 3a 6/75 | 3b 70/125 · 3c 24/150 | 3d 115/250 |
| Förkorta till hundradelar | `proc-tillprocent:rakna` | 4a 86/200 | 4b 549/900 · 4c 84/400 | – |
| Förenkla först | `proc-tillprocent:rakna` | 5a 30/60 | 5b 72/90 · 5c 20/80 | – |
| Procentform till bråkform och decimalform | `proc-franprocent:rakna` | 6a 22 % i decimalform | 6b 62 % i bråkform i enklaste form · 6c 92 % i bråkform i enklaste form | 6d 12,5 % i bråkform i enklaste form |
| Det hela är 100 % | `proc-tillprocent:rakna` | 7a en del | 7b två delar | 7c bråk och decimaltal |
| Jämföra tal i olika former | `proc-tillprocent:rakna` | 8a större än 50 % | 8b lika med | – |
| – | Andel av en figur i tre former (G A4, 4251; H 5091) | – | – | stryks: figurerna finns inte som bild i fria rutan; förståelsen prövas i avsnitt 1–2 |
| – | Para ihop och fylla i tabell (G 4250, 4267) | – | – | stryks: para ihop och tabell finns inte i fria rutan; markera i avsnitt 8 i stället |
| – | Tal över 100 % i bråkform (F 885–887) | – | – | stryks: i bok 5 (mer än 100 %) |

## Momenten (staplarna)

| Moment | Löv |
|---|---|
| Till procentform | `proc-tillprocent:rakna` |
| Från procentform | `proc-franprocent:rakna` |

---

## Uppgifterna

### Decimalform till procentform

**1** Skriv talet i procentform. [sjuans plugg Byta form nr 1; k4-d3 byta form; F 994–997, 1023–1026; G B4; H K2] ‹proc-tillprocent:rakna›

a) 0,49   ____

b) 0,07   ____

c) 1,35   ____

d) 0,275   ____

### Standardbråk

**2** Skriv bråket i procentform. [sjuans Byta form Blad 2; G 4249, A2; H K2] ‹proc-tillprocent:rakna›

a) 1/4   ____

b) 3/10   ____

c) 2/5   ____

d) 2/3 (svara i hela procent)   ____

### Förlänga till hundradelar

**3** Skriv bråket i procentform. Skriv mellanleden. [sjuans Byta form Blad 4:1–3; ak8 moment 2 v2 Blad 1:3 (talregeln godkänd 2026-12-08)] ‹proc-tillprocent:rakna›

a) 6/75   ____

b) 70/125   ____

c) 24/150   ____

d) 115/250   ____

### Förkorta till hundradelar

**4** Skriv bråket i procentform. Skriv mellanleden. [sjuans Byta form Blad 4:4–5, 4:7; ak8 moment 2 v2 Blad 1:4] ‹proc-tillprocent:rakna›

a) 86/200   ____

b) 549/900   ____

c) 84/400   ____

### Förenkla först

**5** Skriv bråket i procentform. Skriv mellanleden. [sjuans Byta form Blad 3:1–3; ak8 moment 2 v2 Blad 1:2] ‹proc-tillprocent:rakna›

a) 30/60   ____

b) 72/90   ____

c) 20/80   ____

### Procentform till bråkform och decimalform

**6** Skriv procenten i den form som står. Skriv mellanleden. [sjuans Byta form Blad 5:1–2; G 4249, 4250; ak8 moment 2 v2 Blad 1:5] ‹proc-franprocent:rakna›

a) 22 % i decimalform   ____

b) 62 % i bråkform i enklaste form   ____

c) 92 % i bråkform i enklaste form   ____

d) 12,5 % i bråkform i enklaste form   ____

### Det hela är 100 %

**7** Lös uppgiften. Skriv mellanleden. [k4-d3 byta form (procent som är kvar); G 4268, 4289; F 1000] ‹proc-tillprocent:rakna›

a) Av eleverna i en klass har 38 % en katt. Hur många procent har ingen katt?   ____

b) På en skolgård är 26 % av eleverna i åk 7 och 41 % i åk 8. Resten går i åk 9. Hur många procent går i åk 9?   ____

c) Av en tårta äter Ali 1/4 och Ella 0,3. Hur många procent av tårtan är kvar?   ____

### Jämföra tal i olika former

**8** Markera talen. [H 5093–5095; G 4250, 4267] ‹proc-tillprocent:rakna›

a) Markera alla tal som är större än 50 %.

3/5 · 0,48 · 52 % · 9/20 · 0,7

b) Markera alla tal som är lika med 40 %.

2/5 · 0,04 · 4/10 · 40/1000 · 0,40

---

## Facit

**1** a) 0,49 = 49/100 = 49 %  (form: procent)   b) 0,07 = 7/100 = 7 %  (form: procent)   c) 1,35 = 135/100 = 135 %  (form: procent)   d) 0,275 = 27,5 %  (form: procent)

**2** a) 1/4 = 25/100 = 25 %  (form: procent)   b) 3/10 = 30/100 = 30 %  (form: procent)   c) 2/5 = 40/100 = 40 %  (form: procent)   d) 2/3 ≈ 0,67 = 67 %  (form: procent; 0 decimaler, avrundningsregeln)

**3** a) 6/75 = 2/25 = 8/100 = 8 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   b) 70/125 = 14/25 = 56/100 = 56 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   c) 24/150 = 4/25 = 16/100 = 16 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   d) 115/250 = 23/50 = 46/100 = 46 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

**4** a) 86/200 = 43/100 = 43 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   b) 549/900 = 61/100 = 61 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   c) 84/400 = 21/100 = 21 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

**5** a) 30/60 = 1/2 = 0,5 = 50 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   b) 72/90 = 4/5 = 0,8 = 80 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   c) 20/80 = 1/4 = 0,25 = 25 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

**6** a) 22 % = 0,22  (form: decimalform)   b) 62 % = 62/100 = 31/50  (form: enklaste form; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   c) 92 % = 92/100 = 23/25  (form: enklaste form; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   d) 12,5 % = 0,125 = 1/8  (form: enklaste form; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

**7** a) 100 % − 38 % = 62 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   b) 100 % − 26 % − 41 % = 33 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   c) 100 % − 25 % − 30 % = 45 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

**8** a) rätt: 3/5, 52 %, 0,7  (markera: [3/5, 0,48, 52 %, 9/20, 0,7]; rätt: [3/5, 52 %, 0,7])   b) rätt: 2/5, 4/10, 0,40  (markera: [2/5, 0,04, 4/10, 40/1000, 0,40]; rätt: [2/5, 4/10, 0,40])
