<!--
KÄLLA: taluppfattningschatten 2026-12-13, Plugg till slutprov åk 8 Taluppfattning (plugg-slutprov-ak8-taluppfattning-4-negativa-prio-B). Facit kontrollräknat av ramverkschatten 2026-12-13: 288 kedjor och svar med skript (potenser, tiopotenser, grundpotensform, kvadratrötter exakt), bok 6–7 (gamla bok 6) och problemlösningen för hand. Fel: inga.
ÄNDRINGAR (ramverkschatten): "av sju" ändrat till "av åtta".
PLACERING: doc/innehall/plugg-slutprov-ak8-taluppfattning-4-negativa-prio-B.md
-->

# Plugg till slutprov åk 8 · Taluppfattning · 4 Negativa tal och prioriteringsregeln · variant B

Variant B har samma typer, samma ordning, samma stegring, samma svarsformer och samma märkning (`mellanled`, `metodled`) som variant A, med nya tal.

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
| Negativa tal: storlek | `neg-begrepp:begrepp` | 1a −3 4 −8 | 1b −5 2 −7 0 −1,5 | 1c −0,6 −0,06 −6 0,6 −0,66 |
| Mitt emellan | `neg-begrepp:begrepp` | 2a −4 och 4 | 2b −9 och 5 | 2c −7,5 och −1,5 |
| Addition och subtraktion | `neg-rakna:addsub` | 3a −9 + 5 | 3b 4 − 13 · 3c −6 − 8 | 3d −4,6 + 2,8 |
| Två tecken i rad | `neg-rakna:addsub` | 4a 9 + (−3) | 4b 4 + (−15) · 4c −5 − (−13) | 4d −3,5 − (−5,75) |
| Multiplikation med negativa tal | `neg-rakna:multdiv` | 5a −4 · 6 | 5b (−6) · (−9) · 5c 6 · (−2,5) | 5d −4 · (−0,25) · (−7) |
| Division med negativa tal | `neg-rakna:multdiv` | 6a −35 / 7 | 6b −56 / (−8) · 6c 3,6 / (−0,4) | 6d (−48) / (−6) / (−2) |
| Parentes först | `prio-prioritering:rakna` | 7a (8 + 2) · 7 | 7b 56 / (11 − 4) | 7c (16 − 6) · (2 + 3,5) |
| Multiplikation och division före addition och subtraktion | `prio-prioritering:rakna` | 8a 9 + 4 · 5 | 8b 52 − 35 / 7 · 8c 7 · 9 − 4 · 8 | 8d 54 / 6 + 8 · 1,5 |
| Alla stegen | `prio-prioritering:metod` | 9a 5 · (2 + 4) − 12 | 9b 70 − 4 · (6 + 9) · 9c (42 − 6) / 4 + 2 · 9 | 9d 2,5 · (9 − 3) + 3,5 |
| Prioriteringsregeln med negativa tal | `prio-negativt` | 10a 2 · 6 − 18 | 10b 3 · 2 − 5 · 4 · 10c −4 · 7 + 9 | 10d 7 − 3 · (−2) · 4 |
| Vilket tal saknas? | `prio-prioritering:rakna` | 11a ☐ + 4 · 10 = 65 | 11b (☐ − 3) · 7 = 56 | 11c 3 · ☐ − 20 = −2 |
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

a) −3   4   −8   →   ____   ____   ____

b) −5   2   −7   0   −1,5   →   ____   ____   ____   ____   ____

c) −0,6   −0,06   −6   0,6   −0,66   →   ____   ____   ____   ____   ____

### Mitt emellan

**2** Vilket tal ligger mitt emellan? [S8 1.3:17, P8 17, RR 6:2] ‹neg-begrepp:begrepp›

a) −4 och 4   ____

b) −9 och 5   ____

c) −7,5 och −1,5   ____

### Addition och subtraktion

**3** Beräkna. [S8 1.3:24, S8 1.3:25, S8 1.3:29, P8 11, P8 20, åk8 Negativa tal Blad 2] ‹neg-rakna:addsub›

a) −9 + 5   ____

b) 4 − 13   ____

c) −6 − 8   ____

d) −4,6 + 2,8   ____

### Två tecken i rad

**4** Beräkna. [S8 1.3:38, S8 1.3:39, P8 26–28, P8 31, åk8 Negativa tal Blad 2] ‹neg-rakna:addsub›

a) 9 + (−3)   ____

b) 4 + (−15)   ____

c) −5 − (−13)   ____

d) −3,5 − (−5,75)   ____

### Multiplikation med negativa tal

**5** Beräkna. [S8 1.3:49, S8 1.3:53, S8 1.3:56, P8 52, P8 55, åk8 Negativa tal Blad 3] ‹neg-rakna:multdiv›

a) −4 · 6   ____

b) (−6) · (−9)   ____

c) 6 · (−2,5)   ____

d) −4 · (−0,25) · (−7)   ____

### Division med negativa tal

**6** Beräkna. [S8 1.3:62, S8 1.3:65, P8 53, P8 56, åk8 Negativa tal Blad 3] ‹neg-rakna:multdiv›

a) −35 / 7   ____

b) −56 / (−8)   ____

c) 3,6 / (−0,4)   ____

d) (−48) / (−6) / (−2)   ____

### Parentes först

**7** Beräkna. Skriv mellanleden. [MY 67, MY 69, II D15, JJ KT18] ‹prio-prioritering:rakna›

a) (8 + 2) · 7   ____

b) 56 / (11 − 4)   ____

c) (16 − 6) · (2 + 3,5)   ____

### Multiplikation och division före addition och subtraktion

**8** Beräkna. Skriv mellanleden. [MY 71, MY 72, MY 144, JJ KT19] ‹prio-prioritering:rakna›

a) 9 + 4 · 5   ____

b) 52 − 35 / 7   ____

c) 7 · 9 − 4 · 8   ____

d) 54 / 6 + 8 · 1,5   ____

### Alla stegen

**9** Beräkna. Skriv mellanleden. [MY 128a, MY 166, LL 2211, JJ KT21] ‹prio-prioritering:metod›

a) 5 · (2 + 4) − 12   ____

b) 70 − 4 · (6 + 9)   ____

c) (42 − 6) / 4 + 2 · 9   ____

d) 2,5 · (9 − 3) + 3,5   ____

### Prioriteringsregeln med negativa tal

**10** Beräkna. Skriv mellanleden. [MY 192, MY 193, P8 60, P8 66, P8 71, åk8 Negativa tal Blad 3] ‹prio-negativt›

a) 2 · 6 − 18   ____

b) 3 · 2 − 5 · 4   ____

c) −4 · 7 + 9   ____

d) 7 − 3 · (−2) · 4   ____

### Vilket tal saknas?

**11** Vad ska stå i rutan? [S8 1.3:43, P8 58, LL 2148, LL K2-1–K2-8] ‹prio-prioritering:rakna›

a) ☐ + 4 · 10 = 65

b) (☐ − 3) · 7 = 56

c) 3 · ☐ − 20 = −2

---

## Facit

**1** a) −8   −3   4  (form: tal)   b) −7   −5   −1,5   0   2  (form: tal)   c) −6   −0,66   −0,6   −0,06   0,6  (form: tal)

**2** a) 0  (form: tal)   b) −2  (form: tal)   c) −4,5  (form: tal)

**3** a) −4  (form: tal)   b) −9  (form: tal)   c) −14  (form: tal)   d) −1,8  (form: tal)

**4** a) 6  (form: tal)   b) −11  (form: tal)   c) 8  (form: tal)   d) 2,25  (form: tal)

**5** a) −24  (form: tal)   b) 54  (form: tal)   c) −15  (form: tal)   d) −7  (form: tal)

**6** a) −5  (form: tal)   b) 7  (form: tal)   c) −9  (form: tal)   d) −4  (form: tal)

**7** a) (8 + 2) · 7 = 10 · 7 = 70  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   b) 56 / (11 − 4) = 56 / 7 = 8  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   c) (16 − 6) · (2 + 3,5) = 10 · 5,5 = 55  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

**8** a) 9 + 4 · 5 = 9 + 20 = 29  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   b) 52 − 35 / 7 = 52 − 5 = 47  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   c) 7 · 9 − 4 · 8 = 63 − 32 = 31  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   d) 54 / 6 + 8 · 1,5 = 9 + 12 = 21  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

**9** a) 5 · (2 + 4) − 12 = 5 · 6 − 12 = 30 − 12 = 18  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   b) 70 − 4 · (6 + 9) = 70 − 4 · 15 = 70 − 60 = 10  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   c) (42 − 6) / 4 + 2 · 9 = 36 / 4 + 2 · 9 = 9 + 18 = 27  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   d) 2,5 · (9 − 3) + 3,5 = 2,5 · 6 + 3,5 = 15 + 3,5 = 18,5  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

**10** a) 2 · 6 − 18 = 12 − 18 = −6  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   b) 3 · 2 − 5 · 4 = 6 − 20 = −14  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   c) −4 · 7 + 9 = −28 + 9 = −19  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   d) 7 − 3 · (−2) · 4 = 7 − (−24) = 31  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

**11** a) 25  (form: tal)   b) 11  (form: tal)   c) 6  (form: tal)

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
