<!--
KÄLLA: taluppfattningschatten 2026-12-13, Plugg till slutprov åk 8 Taluppfattning (plugg-slutprov-ak8-taluppfattning-7-tiopotenser-kvadratrotter). Facit kontrollräknat av ramverkschatten 2026-12-13: 288 kedjor och svar med skript (potenser, tiopotenser, grundpotensform, kvadratrötter exakt), bok 6–7 (gamla bok 6) och problemlösningen för hand. Fel: inga.
ÄNDRINGAR (ramverkschatten): gamla bok 6 delad i bok 6 Potenser (avsnitt 1–6 och primtalsfaktorer) och bok 7 Tiopotenser och kvadratrötter (avsnitt 7–15), uppgifterna omnumrerade, inget innehåll ändrat; gamla bok 7 Problemlösning är nu bok 8 (Joachims beslut 2026-12-13). "av sju" ändrat till "av åtta".
PLACERING: doc/innehall/plugg-slutprov-ak8-taluppfattning-7-tiopotenser-kvadratrotter.md
-->

# Plugg till slutprov åk 8 · Taluppfattning · 7 Tiopotenser och kvadratrötter

Bok 7 av åtta i Plugg till slutprov åk 8, del 1 Taluppfattning. Den testar tiopotenser, grundpotensform, prefix och kvadratrötter. Boken är bok 6 i första versionen, delad i två efter Joachims beslut 2026-12-13.

- **Formen:** repetitionsprovets bok och fria ruta (KONVENTIONER, REPETITIONSPROV), som sjuans plugg. En ruta per deluppgift, inga givna mellanled, inga svarsrader och ingen kontrollknapp. Rättas vid avslut.
- **Rättningen:** slutsvaret med provbyggarens rättning (likvärdiga svar godtas). Mellanledsregeln (`mellanled: true`) och metodledsregeln (`metodled: true`) där facit är märkt och uppgiften säger "Beräkna. Skriv mellanleden.", överslagsregeln vid "Gör en överslagsräkning" och avrundningsregeln där uppgiften säger hur svaret ska avrundas.
- **Svarsformen** står per deluppgift i facit (`form`): tal, ord, potens, grundpotensform eller primtalsfaktorer i potensform. Rätt värde i fel form är fel.
- **Stegringen:** varje avsnitt börjar med en grundläggande deluppgift (ett steg, enkla tal), sedan en eller två på provets nivå och sist högst en svårare. Raden per avsnitt står i Täckning.
- **Potenser** skrivs med upphöjt tal (2³), grundpotensform som 4,7 · 10⁵.
- **Talen** är nya: inga uttryck finns i sjuans plugg, i åttans blad, banker eller test, eller två gånger i de åtta böckerna (avsnittet Kontroll).

## Täckning

| Avsnitt | Löv | Grund | Provnivå | Svårare |
|---|---|---|---|---|
| Tiopotenser | `tio-rakna:skriva` | 1a 10⁷ som vanligt tal | 1b 10⁻² som vanligt tal · 1c 0,001 som tiopotens | 1d en tiotusendel som tiopotens |
| Räkna med tiopotenser | `tio-rakna:rakna` | 2a 10³ · 10⁵ | 2b 10⁹ / 10⁴ · 2c 10⁶ · 10⁻² | 2d 10² · 10⁻⁵ / 10⁻⁶ |
| Skriv i grundpotensform | `gp-rakna:skriva` | 3a 60 000 | 3b 4 300 000 · 3c 0,0052 | 3d 38 · 10⁵ |
| Skriv som vanligt tal | `gp-rakna:skriva` | 4a 2 · 10³ | 4b 7,05 · 10⁵ · 4c 3,6 · 10⁻² | 4d 9,1 · 10⁻⁴ |
| Multiplikation och division i grundpotensform | `gp-rakna:multdiv` | 5a 3 · 10⁴ · 2 · 10⁵ | 5b 6 · 10⁷ · 4 · 10³ · 5c 8,4 · 10⁹ / (2 · 10³) | 5d 5 · 10⁻³ · 3 · 10⁻⁴ |
| Addition och subtraktion med tiopotenser | `gp-rakna:addsub` | 6a 5 · 10³ + 2 · 10² | 6b 4 · 10⁵ − 3 · 10⁴ | 6c 6,2 · 10⁻² + 5 · 10⁻³ |
| Prefix | `tio-rakna:prefix` | 7a 3 km = ☐ m | 7b 5 mg = ☐ g · 7c 2 MW = 2 · 10☐ W | 7d 45 nm = 4,5 · 10☐ m |
| Kvadratrötter | `rot-berakna:rakna` | 8a √49 | 8b √0,36 · 8c √8 100 | 8d √(5² + 12²) |
| Uppskatta kvadratrötter | `rot-uppskatta:rakna` | 9a √20 ligger mellan ☐ och ☐ | 9b √70 ligger mellan ☐ och ☐ | 9c √150 ligger mellan ☐ och ☐ |

Böckernas typer för den här delen står i analysfilen.

## Momenten (staplarna)

| Moment | Löv |
|---|---|
| Tiopotenser och prefix | `tio-rakna:skriva`, `tio-rakna:rakna`, `tio-rakna:prefix` |
| Grundpotensform | `gp-rakna:skriva`, `gp-rakna:multdiv`, `gp-rakna:addsub` |
| Kvadratrötter | `rot-berakna:rakna`, `rot-uppskatta:rakna` |

---

## Uppgifterna

### Tiopotenser

**1** Skriv talet. [P8 158–160, MY 241, MY 271, MY 272, MY 275, YN 127, YN 128] ‹tio-rakna:skriva›

a) 10⁷ som vanligt tal   ____

b) 10⁻² som vanligt tal   ____

c) 0,001 som tiopotens   ____

d) en tiotusendel som tiopotens   ____

### Räkna med tiopotenser

**2** Skriv som en tiopotens. [MY 257, MY 258, MY 261, P8 207, åk8 Tiopotenser] ‹tio-rakna:rakna›

a) 10³ · 10⁵   ____

b) 10⁹ / 10⁴   ____

c) 10⁶ · 10⁻²   ____

d) 10² · 10⁻⁵ / 10⁻⁶   ____

### Skriv i grundpotensform

**3** Skriv i grundpotensform. [P8 161b, P8 162, MY 243, MY 273, YN 129, YN 137, åk8 Grundpotenser] ‹gp-rakna:skriva›

a) 60 000   ____

b) 4 300 000   ____

c) 0,0052   ____

d) 38 · 10⁵   ____

### Skriv som vanligt tal

**4** Skriv som ett vanligt tal. [P8 158–160, MY 244, MY 247, MY 274, MY 277, åk8 Grundpotenser] ‹gp-rakna:skriva›

a) 2 · 10³   ____

b) 7,05 · 10⁵   ____

c) 3,6 · 10⁻²   ____

d) 9,1 · 10⁻⁴   ____

### Multiplikation och division i grundpotensform

**5** Beräkna. Skriv mellanleden. Svara i grundpotensform. [P8 165, P8 176, P8 177, MY 259, MY 260, MY 263, MY 281, åk8 Grundpotenser] ‹gp-rakna:multdiv›

a) 3 · 10⁴ · 2 · 10⁵   ____

b) 6 · 10⁷ · 4 · 10³   ____

c) 8,4 · 10⁹ / (2 · 10³)   ____

d) 5 · 10⁻³ · 3 · 10⁻⁴   ____

### Addition och subtraktion med tiopotenser

**6** Beräkna. Skriv mellanleden. Svara med ett vanligt tal. [P8 166, P8 178, MY 255, MY 282–285, åk8 Grundpotenser] ‹gp-rakna:addsub›

a) 5 · 10³ + 2 · 10²   ____

b) 4 · 10⁵ − 3 · 10⁴   ____

c) 6,2 · 10⁻² + 5 · 10⁻³   ____

### Prefix

**7** Vad ska stå i rutan? [P8 187, P8 188, P8 189, P8 190, P8 196, P8 BL35–37, YN 151] ‹tio-rakna:prefix›

a) 3 km = ☐ m

b) 5 mg = ☐ g

c) 2 MW = 2 · 10☐ W

d) 45 nm = 4,5 · 10☐ m

### Kvadratrötter

**8** Beräkna. Skriv mellanleden i d. [åk8 Kvadratrötter; typen saknas i de fem böckerna] ‹rot-berakna:rakna›

a) √49   ____

b) √0,36   ____

c) √8 100   ____

d) √(5² + 12²)   ____

### Uppskatta kvadratrötter

**9** Mellan vilka heltal ligger kvadratroten? [åk8 Kvadratrötter] ‹rot-uppskatta:rakna›

a) √20 ligger mellan ☐ och ☐

b) √70 ligger mellan ☐ och ☐

c) √150 ligger mellan ☐ och ☐

## Facit

**1** a) 10 000 000  (form: tal)   b) 0,01  (form: tal)   c) 10⁻³  (form: potens)   d) 10⁻⁴  (form: potens)

**2** a) 10⁸  (form: potens)   b) 10⁵  (form: potens)   c) 10⁴  (form: potens)   d) 10³  (form: potens)

**3** a) 6 · 10⁴  (form: grundpotensform)   b) 4,3 · 10⁶  (form: grundpotensform)   c) 5,2 · 10⁻³  (form: grundpotensform)   d) 3,8 · 10⁶  (form: grundpotensform)

**4** a) 2000  (form: tal)   b) 705 000  (form: tal)   c) 0,036  (form: tal)   d) 0,00091  (form: tal)

**5** a) 3 · 10⁴ · 2 · 10⁵ = 3 · 2 · 10⁴ · 10⁵ = 6 · 10⁹  (form: grundpotensform; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   b) 6 · 10⁷ · 4 · 10³ = 24 · 10¹⁰ = 2,4 · 10¹¹  (form: grundpotensform; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   c) 8,4 · 10⁹ / (2 · 10³) = (8,4 / 2) · (10⁹ / 10³) = 4,2 · 10⁶  (form: grundpotensform; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   d) 5 · 10⁻³ · 3 · 10⁻⁴ = 15 · 10⁻⁷ = 1,5 · 10⁻⁶  (form: grundpotensform; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

**6** a) 5 · 10³ + 2 · 10² = 5000 + 200 = 5200  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   b) 4 · 10⁵ − 3 · 10⁴ = 400 000 − 30 000 = 370 000  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   c) 6,2 · 10⁻² + 5 · 10⁻³ = 0,062 + 0,005 = 0,067  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

**7** a) 3000  (form: tal)   b) 0,005  (form: tal)   c) 6  (form: tal)   d) −8  (form: tal)

**8** a) 7  (form: tal)   b) 0,6  (form: tal)   c) 90  (form: tal)   d) √(5² + 12²) = √(25 + 144) = √169 = 13  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

**9** a) 4, 5  (form: tal)   b) 8, 9  (form: tal)   c) 12, 13  (form: tal)

---

## Kontroll med skript

- Facit: varje svar är räknat med exakta bråk ur uppgiftens uttryck (potenser, tiopotenser och kvadratrötter exakt). Varje led i facits kedjor har uttryckets värde. Där mellanledsregeln gäller har ett led fler räknetecken än uppgiften; där metodledsregeln gäller står minst ett led med räknetecken före svaret. Luckorna är kontrollerade genom insättning, talföljderna på samma steg. Överslagens tal är avrundade enligt överslagsregeln, och både ledet och det exakta svaret ligger i intervallet. Avrundningarna har rätt antal decimaler. Svarsformerna är kontrollerade (grundpotensform: 1 ≤ koefficienten < 10; potens: en bas och en exponent; primtalsfaktorer: primtal som baser, varje bas en gång). Svaren som räknas fram ur ett villkor (siffrorna, delbarheten, primtalen, talgåtan, minsta och största tal) är hittade med en genomsökning av alla tal.
- Fel: inga.
- Stegringen: varje avsnitt börjar med grund, har en eller två på provnivå och högst en svårare, i den ordningen (kontrollerat).
- Uttrycken: inget finns i repot i övrigt (sjuans plugg, åttans och nians blad, banker och test, provet Taluppfattning; 12421 uttryck) eller två gånger i de åtta böckerna, A och B räknade var för sig. Faktoriseringstalen finns inte i sjuans bok 1.
- A mot B: samma typer, samma ordning, samma antal deluppgifter, samma stegring, samma svarsformer och samma märkning (kontrollerat).


## 4 Avvikelser och förslag (byggs inte innan du godkänt)

1. **Fria rutan behöver upphöjt tal** i svaret (avsnitt 1, 4, 5, 8: svaret är en potens), i kedjan (avsnitt 3, 11, 12, 13 d) och i grundpotensform med negativ exponent (avsnitt 9, 11). Se analysfilens punkt 1–2.
2. **Nya svarsformer:** potens, grundpotensform och primtalsfaktorer i potensform. Se analysfilens punkt 3.
3. **Prefix (avsnitt 13 c–d):** rutan står som exponent (2 · 10☐ W). Luckan behöver kunna stå upphöjd. Se analysfilens punkt 4.
4. **Kvadratroten** står i frågan (√49) och i kedjan i avsnitt 14 d. Kedjan behöver √ i rutan. Se analysfilens punkt 2.
5. **Exponenten 0 (avsnitt 5 c):** svaret 9⁰ är en potens; facit godtar också 1. Säg till om bara 1 eller bara 9⁰ ska godtas.
6. Gemensamma punkter står i analysfilens avsnitt 4.
