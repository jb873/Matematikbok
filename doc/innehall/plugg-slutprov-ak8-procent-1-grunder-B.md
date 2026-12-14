<!--
KÄLLA: procentchatten 2026-12-14, Plugg till slutprov åk 8, del 3 Procent (plugg-slutprov-ak8-procent-1-grunder-B-v2.md). Facit kontrollräknat av ramverkschatten 2026-12-14: 681 led i kedjorna med exakta bråk (= exakt, ≈ mot avrundningsregeln, … som avkortning), 64 ekvationsrader i bok 9 med sympy, talen i varje kedja mot uppgiftstexten, och lästalens uppställning i bok 3–9 för hand (A och B i bok 9). Fel: inga.
ÄNDRINGAR: inga (filnamnet utan -v2).
PLACERING: doc/innehall/plugg-slutprov-ak8-procent-1-grunder-B.md
-->

# Plugg till slutprov åk 8 · Procent · 1 Grunder · variant B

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
| Decimalform till procentform | `proc-tillprocent:rakna` | 1a 0,93 | 1b 0,03 · 1c 1,08 | 1d 0,625 |
| Standardbråk | `proc-tillprocent:rakna` | 2a 3/4 | 2b 7/10 · 2c 4/5 | 2d 1/3 (svara i hela procent) |
| Förlänga till hundradelar | `proc-tillprocent:rakna` | 3a 66/75 | 3b 9/150 · 3c 42/150 | 3d 105/250 |
| Förkorta till hundradelar | `proc-tillprocent:rakna` | 4a 82/200 | 4b 204/400 · 4c 159/300 | – |
| Förenkla först | `proc-tillprocent:rakna` | 5a 22/44 | 5b 18/90 · 5c 68/85 | – |
| Procentform till bråkform och decimalform | `proc-franprocent:rakna` | 6a 56 % i decimalform | 6b 14 % i bråkform i enklaste form · 6c 48 % i bråkform i enklaste form | 6d 37,5 % i bråkform i enklaste form |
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

a) 0,93   ____

b) 0,03   ____

c) 1,08   ____

d) 0,625   ____

### Standardbråk

**2** Skriv bråket i procentform. [sjuans Byta form Blad 2; G 4249, A2; H K2] ‹proc-tillprocent:rakna›

a) 3/4   ____

b) 7/10   ____

c) 4/5   ____

d) 1/3 (svara i hela procent)   ____

### Förlänga till hundradelar

**3** Skriv bråket i procentform. Skriv mellanleden. [sjuans Byta form Blad 4:1–3; ak8 moment 2 v2 Blad 1:3 (talregeln godkänd 2026-12-08)] ‹proc-tillprocent:rakna›

a) 66/75   ____

b) 9/150   ____

c) 42/150   ____

d) 105/250   ____

### Förkorta till hundradelar

**4** Skriv bråket i procentform. Skriv mellanleden. [sjuans Byta form Blad 4:4–5, 4:7; ak8 moment 2 v2 Blad 1:4] ‹proc-tillprocent:rakna›

a) 82/200   ____

b) 204/400   ____

c) 159/300   ____

### Förenkla först

**5** Skriv bråket i procentform. Skriv mellanleden. [sjuans Byta form Blad 3:1–3; ak8 moment 2 v2 Blad 1:2] ‹proc-tillprocent:rakna›

a) 22/44   ____

b) 18/90   ____

c) 68/85   ____

### Procentform till bråkform och decimalform

**6** Skriv procenten i den form som står. Skriv mellanleden. [sjuans Byta form Blad 5:1–2; G 4249, 4250; ak8 moment 2 v2 Blad 1:5] ‹proc-franprocent:rakna›

a) 56 % i decimalform   ____

b) 14 % i bråkform i enklaste form   ____

c) 48 % i bråkform i enklaste form   ____

d) 37,5 % i bråkform i enklaste form   ____

### Det hela är 100 %

**7** Lös uppgiften. Skriv mellanleden. [k4-d3 byta form (procent som är kvar); G 4268, 4289; F 1000] ‹proc-tillprocent:rakna›

a) Av eleverna i en klass har 43 % en hund. Hur många procent har ingen hund?   ____

b) Av pengarna i en klasskassa går 37 % till en resa och 22 % till ett disco. Resten sparas. Hur många procent sparas?   ____

c) Av en pizza äter Omar 1/5 och Maja 0,35. Hur många procent av pizzan är kvar?   ____

### Jämföra tal i olika former

**8** Markera talen. [H 5093–5095; G 4250, 4267] ‹proc-tillprocent:rakna›

a) Markera alla tal som är större än 50 %.

4/5 · 0,46 · 55 % · 11/25 · 0,6

b) Markera alla tal som är lika med 75 %.

3/4 · 0,075 · 75/100 · 7,5/10 · 0,57

---

## Facit

**1** a) 0,93 = 93/100 = 93 %  (form: procent)   b) 0,03 = 3/100 = 3 %  (form: procent)   c) 1,08 = 108/100 = 108 %  (form: procent)   d) 0,625 = 62,5 %  (form: procent)

**2** a) 3/4 = 75/100 = 75 %  (form: procent)   b) 7/10 = 70/100 = 70 %  (form: procent)   c) 4/5 = 80/100 = 80 %  (form: procent)   d) 1/3 ≈ 0,33 = 33 %  (form: procent; 0 decimaler, avrundningsregeln)

**3** a) 66/75 = 22/25 = 88/100 = 88 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   b) 9/150 = 3/50 = 6/100 = 6 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   c) 42/150 = 7/25 = 28/100 = 28 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   d) 105/250 = 21/50 = 42/100 = 42 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

**4** a) 82/200 = 41/100 = 41 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   b) 204/400 = 51/100 = 51 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   c) 159/300 = 53/100 = 53 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

**5** a) 22/44 = 1/2 = 0,5 = 50 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   b) 18/90 = 1/5 = 0,2 = 20 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   c) 68/85 = 4/5 = 0,8 = 80 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

**6** a) 56 % = 0,56  (form: decimalform)   b) 14 % = 14/100 = 7/50  (form: enklaste form; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   c) 48 % = 48/100 = 12/25  (form: enklaste form; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   d) 37,5 % = 0,375 = 3/8  (form: enklaste form; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

**7** a) 100 % − 43 % = 57 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   b) 100 % − 37 % − 22 % = 41 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   c) 100 % − 20 % − 35 % = 45 %  (form: procent; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

**8** a) rätt: 4/5, 55 %, 0,6  (markera: [4/5, 0,46, 55 %, 11/25, 0,6]; rätt: [4/5, 55 %, 0,6])   b) rätt: 3/4, 75/100, 7,5/10  (markera: [3/4, 0,075, 75/100, 7,5/10, 0,57]; rätt: [3/4, 75/100, 7,5/10])
