<!--
KÄLLA: taluppfattningschatten 2026-12-13, Plugg till slutprov åk 8 Taluppfattning (plugg-slutprov-ak8-taluppfattning-4-negativa-prio). Facit kontrollräknat av ramverkschatten 2026-12-13: 288 kedjor och svar med skript (potenser, tiopotenser, grundpotensform, kvadratrötter exakt), bok 6–7 (gamla bok 6) och problemlösningen för hand. Fel: inga.
ÄNDRINGAR (ramverkschatten): "av sju" ändrat till "av åtta".
PLACERING: doc/innehall/plugg-slutprov-ak8-taluppfattning-4-negativa-prio.md
-->

# Plugg till slutprov åk 8 · Taluppfattning · 4 Negativa tal och prioriteringsregeln · variant A

Bok 4 av åtta i Plugg till slutprov åk 8, del 1 Taluppfattning. Den testar åttans Negativa tal (Grunder, Addition och subtraktion, Multiplikation och division) och prioriteringsregeln. Analysen av böckerna står i `plugg-slutprov-ak8-taluppfattning-analys.md`.

- **Formen:** repetitionsprovets bok och fria ruta (KONVENTIONER, REPETITIONSPROV), som sjuans plugg. En ruta per deluppgift, inga givna mellanled, inga svarsrader och ingen kontrollknapp. Rättas vid avslut.
- **Rättningen:** slutsvaret med provbyggarens rättning (likvärdiga svar godtas). Mellanledsregeln (`mellanled: true`) och metodledsregeln (`metodled: true`) där facit är märkt och uppgiften säger "Beräkna. Skriv mellanleden.", överslagsregeln vid "Gör en överslagsräkning" och avrundningsregeln där uppgiften säger hur svaret ska avrundas.
- **Svarsformen** står per deluppgift i facit (`form`): tal, ord, potens, grundpotensform eller primtalsfaktorer i potensform. Rätt värde i fel form är fel.
- **Stegringen:** varje avsnitt börjar med en grundläggande deluppgift (ett steg, enkla tal), sedan en eller två på provets nivå och sist högst en svårare. Raden per avsnitt står i Täckning.
- **Potenser** skrivs med upphöjt tal (2³), grundpotensform som 4,7 · 10⁵.
- **Talen** är nya: inga uttryck finns i sjuans plugg, i åttans blad, banker eller test, eller två gånger i de åtta böckerna (avsnittet Kontroll).

## Täckning

| Avsnitt | Löv | Grund | Provnivå | Svårare |
|---|---|---|---|---|
| Negativa tal: storlek | `neg-begrepp:begrepp` | 1a −2 5 −6 | 1b −4 1 −9 0 −2,5 | 1c −0,3 −0,03 −3 0,3 −0,33 |
| Mitt emellan | `neg-begrepp:begrepp` | 2a −2 och 2 | 2b −7 och 3 | 2c −8,5 och −2,5 |
| Addition och subtraktion | `neg-rakna:addsub` | 3a −11 + 6 | 3b 2 − 11 · 3c −7 − 9 | 3d −3,7 + 1,9 |
| Två tecken i rad | `neg-rakna:addsub` | 4a 6 + (−2) | 4b 5 + (−14) · 4c −6 − (−14) | 4d −2,5 − (−6,25) |
| Multiplikation med negativa tal | `neg-rakna:multdiv` | 5a −7 · 3 | 5b (−7) · (−8) · 5c 4 · (−1,5) | 5d −2 · (−0,5) · (−6) |
| Division med negativa tal | `neg-rakna:multdiv` | 6a −20 / 4 | 6b −63 / (−9) · 6c 4,8 / (−0,6) | 6d (−36) / (−4) / (−3) |
| Parentes först | `prio-prioritering:rakna` | 7a (9 + 3) · 4 | 7b 72 / (15 − 6) | 7c (17 − 9) · (3 + 4,5) |
| Multiplikation och division före addition och subtraktion | `prio-prioritering:rakna` | 8a 7 + 3 · 5 | 8b 45 − 24 / 6 · 8c 6 · 8 − 3 · 7 | 8d 63 / 9 + 4 · 2,5 |
| Alla stegen | `prio-prioritering:metod` | 9a 4 · (5 + 3) − 10 | 9b 60 − 3 · (8 + 7) · 9c (48 − 8) / 5 + 3 · 6 | 9d 1,5 · (12 − 4) + 2,5 |
| Prioriteringsregeln med negativa tal | `prio-negativt` | 10a 3 · 4 − 20 | 10b 2 · 5 − 4 · 6 · 10c −3 · 6 + 8 | 10d 5 − 2 · (−4) · 3 |
| Vilket tal saknas? | `prio-prioritering:rakna` | 11a ☐ + 3 · 10 = 50 | 11b (☐ − 4) · 6 = 42 | 11c 2 · ☐ − 15 = −3 |
| – | prio-lagar – Räknelagarna | – | – | stryks: att namnge en lag är text; lagarna används i bok 2 (räkna smart) |
| – | prio-potenser – Prioriteringsregeln med potenser | – | – | i bok 6 |

Böckernas typer för den här delen står i analysfilen.

## Momenten (staplarna)

| Moment | Löv |
|---|---|
| Negativa tal: storlek | `neg-begrepp:begrepp` |
| Addition och subtraktion med negativa tal | `neg-rakna:addsub` |
| Multiplikation och division med negativa tal | `neg-rakna:multdiv` |
| Prioriteringsregeln | `prio-prioritering:rakna`, `prio-prioritering:metod` |
| Prioriteringsregeln med negativa tal | `prio-negativt` |

---

## Uppgifterna

### Negativa tal: storlek

**1** Skriv talen i storleksordning. Börja med det minsta. [S8 1.3:14, S8 1.3:18, P8 4, P8 15, RR 6:7] ‹neg-begrepp:begrepp›

a) −2   5   −6   →   ____   ____   ____

b) −4   1   −9   0   −2,5   →   ____   ____   ____   ____   ____

c) −0,3   −0,03   −3   0,3   −0,33   →   ____   ____   ____   ____   ____

### Mitt emellan

**2** Vilket tal ligger mitt emellan? [S8 1.3:17, P8 17, RR 6:2] ‹neg-begrepp:begrepp›

a) −2 och 2   ____

b) −7 och 3   ____

c) −8,5 och −2,5   ____

### Addition och subtraktion

**3** Beräkna. [S8 1.3:24, S8 1.3:25, S8 1.3:29, P8 11, P8 20, åk8 Negativa tal Blad 2] ‹neg-rakna:addsub›

a) −11 + 6   ____

b) 2 − 11   ____

c) −7 − 9   ____

d) −3,7 + 1,9   ____

### Två tecken i rad

**4** Beräkna. [S8 1.3:38, S8 1.3:39, P8 26–28, P8 31, åk8 Negativa tal Blad 2] ‹neg-rakna:addsub›

a) 6 + (−2)   ____

b) 5 + (−14)   ____

c) −6 − (−14)   ____

d) −2,5 − (−6,25)   ____

### Multiplikation med negativa tal

**5** Beräkna. [S8 1.3:49, S8 1.3:53, S8 1.3:56, P8 52, P8 55, åk8 Negativa tal Blad 3] ‹neg-rakna:multdiv›

a) −7 · 3   ____

b) (−7) · (−8)   ____

c) 4 · (−1,5)   ____

d) −2 · (−0,5) · (−6)   ____

### Division med negativa tal

**6** Beräkna. [S8 1.3:62, S8 1.3:65, P8 53, P8 56, åk8 Negativa tal Blad 3] ‹neg-rakna:multdiv›

a) −20 / 4   ____

b) −63 / (−9)   ____

c) 4,8 / (−0,6)   ____

d) (−36) / (−4) / (−3)   ____

### Parentes först

**7** Beräkna. Skriv mellanleden. [MY 67, MY 69, II D15, JJ KT18] ‹prio-prioritering:rakna›

a) (9 + 3) · 4   ____

b) 72 / (15 − 6)   ____

c) (17 − 9) · (3 + 4,5)   ____

### Multiplikation och division före addition och subtraktion

**8** Beräkna. Skriv mellanleden. [MY 71, MY 72, MY 144, JJ KT19] ‹prio-prioritering:rakna›

a) 7 + 3 · 5   ____

b) 45 − 24 / 6   ____

c) 6 · 8 − 3 · 7   ____

d) 63 / 9 + 4 · 2,5   ____

### Alla stegen

**9** Beräkna. Skriv mellanleden. [MY 128a, MY 166, LL 2211, JJ KT21] ‹prio-prioritering:metod›

a) 4 · (5 + 3) − 10   ____

b) 60 − 3 · (8 + 7)   ____

c) (48 − 8) / 5 + 3 · 6   ____

d) 1,5 · (12 − 4) + 2,5   ____

### Prioriteringsregeln med negativa tal

**10** Beräkna. Skriv mellanleden. [MY 192, MY 193, P8 60, P8 66, P8 71, åk8 Negativa tal Blad 3] ‹prio-negativt›

a) 3 · 4 − 20   ____

b) 2 · 5 − 4 · 6   ____

c) −3 · 6 + 8   ____

d) 5 − 2 · (−4) · 3   ____

### Vilket tal saknas?

**11** Vad ska stå i rutan? [S8 1.3:43, P8 58, LL 2148, LL K2-1–K2-8] ‹prio-prioritering:rakna›

a) ☐ + 3 · 10 = 50

b) (☐ − 4) · 6 = 42

c) 2 · ☐ − 15 = −3

---

## Facit

**1** a) −6   −2   5  (form: tal)   b) −9   −4   −2,5   0   1  (form: tal)   c) −3   −0,33   −0,3   −0,03   0,3  (form: tal)

**2** a) 0  (form: tal)   b) −2  (form: tal)   c) −5,5  (form: tal)

**3** a) −5  (form: tal)   b) −9  (form: tal)   c) −16  (form: tal)   d) −1,8  (form: tal)

**4** a) 4  (form: tal)   b) −9  (form: tal)   c) 8  (form: tal)   d) 3,75  (form: tal)

**5** a) −21  (form: tal)   b) 56  (form: tal)   c) −6  (form: tal)   d) −6  (form: tal)

**6** a) −5  (form: tal)   b) 7  (form: tal)   c) −8  (form: tal)   d) −3  (form: tal)

**7** a) (9 + 3) · 4 = 12 · 4 = 48  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   b) 72 / (15 − 6) = 72 / 9 = 8  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   c) (17 − 9) · (3 + 4,5) = 8 · 7,5 = 60  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

**8** a) 7 + 3 · 5 = 7 + 15 = 22  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   b) 45 − 24 / 6 = 45 − 4 = 41  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   c) 6 · 8 − 3 · 7 = 48 − 21 = 27  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   d) 63 / 9 + 4 · 2,5 = 7 + 10 = 17  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

**9** a) 4 · (5 + 3) − 10 = 4 · 8 − 10 = 32 − 10 = 22  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   b) 60 − 3 · (8 + 7) = 60 − 3 · 15 = 60 − 45 = 15  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   c) (48 − 8) / 5 + 3 · 6 = 40 / 5 + 3 · 6 = 8 + 18 = 26  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   d) 1,5 · (12 − 4) + 2,5 = 1,5 · 8 + 2,5 = 12 + 2,5 = 14,5  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

**10** a) 3 · 4 − 20 = 12 − 20 = −8  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   b) 2 · 5 − 4 · 6 = 10 − 24 = −14  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   c) −3 · 6 + 8 = −18 + 8 = −10  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   d) 5 − 2 · (−4) · 3 = 5 − (−24) = 29  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

**11** a) 20  (form: tal)   b) 11  (form: tal)   c) 6  (form: tal)

---

## Kontroll med skript

- Facit: varje svar är räknat med exakta bråk ur uppgiftens uttryck (potenser, tiopotenser och kvadratrötter exakt). Varje led i facits kedjor har uttryckets värde. Där mellanledsregeln gäller har ett led fler räknetecken än uppgiften; där metodledsregeln gäller står minst ett led med räknetecken före svaret. Luckorna är kontrollerade genom insättning, talföljderna på samma steg. Överslagens tal är avrundade enligt överslagsregeln, och både ledet och det exakta svaret ligger i intervallet. Avrundningarna har rätt antal decimaler. Svarsformerna är kontrollerade (grundpotensform: 1 ≤ koefficienten < 10; potens: en bas och en exponent; primtalsfaktorer: primtal som baser, varje bas en gång). Svaren som räknas fram ur ett villkor (siffrorna, delbarheten, primtalen, talgåtan, minsta och största tal) är hittade med en genomsökning av alla tal.
- Fel: inga.
- Stegringen: varje avsnitt börjar med grund, har en eller två på provnivå och högst en svårare, i den ordningen (kontrollerat).
- Uttrycken: inget finns i repot i övrigt (sjuans plugg, åttans och nians blad, banker och test, provet Taluppfattning; 12421 uttryck) eller två gånger i de åtta böckerna, A och B räknade var för sig. Faktoriseringstalen finns inte i sjuans bok 1.
- A mot B: samma typer, samma ordning, samma antal deluppgifter, samma stegring, samma svarsformer och samma märkning (kontrollerat).


## 4 Avvikelser och förslag (byggs inte innan du godkänt)

1. **Minustecknet** finns i knappsatsen (beslut 2026-12-10). Ordningen i uppgift 1 och svaren i 2–6 och 10 är negativa tal.
2. **Uppgift 10** (prioriteringsregeln med negativt svar) är ny jämfört med sjuan och loggar på `prio-negativt`.
3. Gemensamma punkter står i analysfilens avsnitt 4.
