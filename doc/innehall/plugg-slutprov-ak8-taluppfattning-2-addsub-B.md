<!--
KÄLLA: taluppfattningschatten 2026-12-13, Plugg till slutprov åk 8 Taluppfattning (plugg-slutprov-ak8-taluppfattning-2-addsub-B). Facit kontrollräknat av ramverkschatten 2026-12-13: 288 kedjor och svar med skript (potenser, tiopotenser, grundpotensform, kvadratrötter exakt), bok 6–7 (gamla bok 6) och problemlösningen för hand. Fel: inga.
ÄNDRINGAR (ramverkschatten): "av sju" ändrat till "av åtta".
ÄNDRINGAR (Code 2026-12-17, order Joachim "Metoden i frågan"): i metodavsnitten står metoden i uppgiftstexten, som i åk 7 (uppgift 1, uppgift 2, uppgift 3, uppgift 4, uppgift 5). Facit och märkning oförändrade.
PLACERING: doc/innehall/plugg-slutprov-ak8-taluppfattning-2-addsub-B.md
-->

# Plugg till slutprov åk 8 · Taluppfattning · 2 Addition och subtraktion

Variant B har samma typer, samma ordning, samma stegring, samma svarsformer och samma märkning (`mellanled`, `metodled`) som variant A, med nya tal.

Bok 2 av åtta i Plugg till slutprov åk 8, del 1 Taluppfattning. Den testar åttans Räkna i positionssystemet och sjuans metoder för addition och subtraktion. Analysen av böckerna står i `plugg-slutprov-ak8-taluppfattning-analys.md`.

- **Formen:** repetitionsprovets bok och fria ruta (KONVENTIONER, REPETITIONSPROV), som sjuans plugg. En ruta per deluppgift, inga givna mellanled, inga svarsrader och ingen kontrollknapp. Rättas vid avslut.
- **Rättningen:** slutsvaret med provbyggarens rättning (likvärdiga svar godtas). Mellanledsregeln (`mellanled: true`) och metodledsregeln (`metodled: true`) där facit är märkt och uppgiften säger "Skriv mellanleden", överslagsregeln vid "Gör en överslagsräkning" och avrundningsregeln där uppgiften säger hur svaret ska avrundas.
- **Svarsformen** står per deluppgift i facit (`form`): tal, ord, potens, grundpotensform eller primtalsfaktorer i potensform. Rätt värde i fel form är fel.
- **Stegringen:** varje avsnitt börjar med en grundläggande deluppgift (ett steg, enkla tal), sedan en eller två på provets nivå och sist högst en svårare. Raden per avsnitt står i Täckning.
- **Potenser** skrivs med upphöjt tal (2³), grundpotensform som 4,7 · 10⁵.
- **Talen** är nya: inga uttryck finns i sjuans plugg, i åttans blad, banker eller test, eller två gånger i de åtta böckerna (avsnittet Kontroll).

## Täckning

| Avsnitt | Löv | Grund | Provnivå | Svårare |
|---|---|---|---|---|
| Talsorterna var för sig | `add-metoder:talsorterna` | 1a 53 + 34 | 1b 467 + 285 · 1c 7,6 + 4,9 | 1d 34,58 + 7,85 |
| Flytta över | `add-metoder:flytta-over` | 2a 98 + 47 | 2b 3 997 + 268 | 2c 7,98 + 4,36 |
| Räkna smart | `add-begrepp:rakna` | 3a 35 + 46 + 65 | 3b 3,6 + 9,7 + 6,4 | 3c 2,35 + 4,8 + 0,65 + 1,2 |
| Öka och minska lika | `sub-metoder:okaminska` | 4a 91 − 38 | 4b 825 − 396 | 4c 9,4 − 5,98 |
| Addition bakifrån | `sub-metoder:bakifran` | 5a 504 − 497 | 5b 6 003 − 5 984 | 5c 9,03 − 8,76 |
| Huvudräkning: addition | `add-rakna:rakna` | 6a 0,8 + 0,5 | 6b 0,64 + 0,7 | 6c 4,995 + 0,08 |
| Huvudräkning: subtraktion | `sub-rakna:rakna` | 7a 1 − 0,8 | 7b 8 − 0,46 | 7c 6,03 − 3,7 |
| Vilket tal saknas? | `sub-begrepp:rakna` | 8a 27 + ☐ = 100 | 8b ☐ − 4,75 = 3,5 | 8c 3 000 − ☐ = 2 840,5 |
| Du vet att | `add-rakna:rakna` | 9a 785 − 316 | 9b 479 + 316 | 9c 4,69 + 3,16 |
| Hitta felet | `add-rakna:rakna` | 10a Alva räknar 0,4 + 0,6 = 0,10. Vilket är… | 10b Ella räknar 5,4 + 0,8 = 5,12. Vilket är… | 10c Noa räknar 6 − 0,75 = 6,75. Vilket är d… |
| – | add-metoder:uppstallning, sub-metoder:uppstallning – Uppställning | – | – | stryks: uppställningen skrivs inte i en fri ruta; slutsvaret prövas i huvudräkningen |
| – | add-problem:problem, sub-problem:problem – Lästal | – | – | i bok 7 |

Böckernas typer för den här delen står i analysfilen.

## Momenten (staplarna)

| Moment | Löv |
|---|---|
| Talsorterna var för sig | `add-metoder:talsorterna` |
| Flytta över och räkna smart | `add-metoder:flytta-over`, `add-begrepp:rakna` |
| Öka och minska lika och addition bakifrån | `sub-metoder:okaminska`, `sub-metoder:bakifran` |
| Huvudräkning med decimaltal | `add-rakna:rakna`, `sub-rakna:rakna` |
| Vilket tal saknas? | `sub-begrepp:rakna` |

---

## Uppgifterna

### Talsorterna var för sig

**1** Beräkna med talsorterna var för sig. Skriv mellanleden. [LL D2:1-3, OO B33, PP 1709, MM R2:1–25] ‹add-metoder:talsorterna›

a) 53 + 34   ____

b) 467 + 285   ____

c) 7,6 + 4,9   ____

d) 34,58 + 7,85   ____

### Flytta över

**2** Beräkna med metoden flytta över. Skriv mellanleden. [MM R2:1–25, LL 2078–2082] ‹add-metoder:flytta-over›

a) 98 + 47   ____

b) 3 997 + 268   ____

c) 7,98 + 4,36   ____

### Räkna smart

**3** Beräkna med tiokompisar och hundrakompisar. Skriv mellanleden. [LL 2233–2245, MM R2:24, KK TM7] ‹add-begrepp:rakna›

a) 35 + 46 + 65   ____

b) 3,6 + 9,7 + 6,4   ____

c) 2,35 + 4,8 + 0,65 + 1,2   ____

### Öka och minska lika

**4** Beräkna med metoden öka och minska lika. Skriv mellanleden. [LL 2078–2082, MM R2:1–25] ‹sub-metoder:okaminska›

a) 91 − 38   ____

b) 825 − 396   ____

c) 9,4 − 5,98   ____

### Addition bakifrån

**5** Beräkna med metoden addition bakifrån. Skriv mellanleden. [LL 2078–2082, II B19, OO B41] ‹sub-metoder:bakifran›

a) 504 − 497   ____

b) 6 003 − 5 984   ____

c) 9,03 − 8,76   ____

### Huvudräkning: addition

**6** Beräkna. [II B17, OO B33, QQ B26–B29, åk8 Räkna i positionssystemet] ‹add-rakna:rakna›

a) 0,8 + 0,5   ____

b) 0,64 + 0,7   ____

c) 4,995 + 0,08   ____

### Huvudräkning: subtraktion

**7** Beräkna. [II B18, OO B35, OO B40, QQ B26–B29, åk8 Räkna i positionssystemet] ‹sub-rakna:rakna›

a) 1 − 0,8   ____

b) 8 − 0,46   ____

c) 6,03 − 3,7   ____

### Vilket tal saknas?

**8** Vad ska stå i rutan? [S8 1.3:32, II B36, MM B1.2:1, LL K1–K8, åk8 Räkna i positionssystemet] ‹sub-begrepp:rakna›

a) 27 + ☐ = 100

b) ☐ − 4,75 = 3,5

c) 3 000 − ☐ = 2 840,5

### Du vet att

**9** Du vet att 469 + 316 = 785. Beräkna. [S8 1.2:16, LL 2075, LL 2076, JJ KT17] ‹add-rakna:rakna›

a) 785 − 316   ____

b) 479 + 316   ____

c) 4,69 + 3,16   ____

### Hitta felet

**10** Hitta felet. [OO B36, MM R2:11, P8 33] ‹add-rakna:rakna›

a) Alva räknar 0,4 + 0,6 = 0,10. Vilket är det rätta svaret?   ____

b) Ella räknar 5,4 + 0,8 = 5,12. Vilket är det rätta svaret?   ____

c) Noa räknar 6 − 0,75 = 6,75. Vilket är det rätta svaret?   ____

---

## Facit

**1** a) 53 + 34 = 50 + 30 + 3 + 4 = 80 + 7 = 87  (form: tal; mellanled: true; mellanledsregeln, ett led med fler räknetecken än uppgiften)   b) 467 + 285 = 400 + 200 + 60 + 80 + 7 + 5 = 600 + 140 + 12 = 752  (form: tal; mellanled: true; mellanledsregeln, ett led med fler räknetecken än uppgiften)   c) 7,6 + 4,9 = 7 + 4 + 0,6 + 0,9 = 11 + 1,5 = 12,5  (form: tal; mellanled: true; mellanledsregeln, ett led med fler räknetecken än uppgiften)   d) 34,58 + 7,85 = 34 + 7 + 0,5 + 0,8 + 0,08 + 0,05 = 41 + 1,3 + 0,13 = 42,43  (form: tal; mellanled: true; mellanledsregeln, ett led med fler räknetecken än uppgiften)

**2** a) 98 + 47 = 100 + 45 = 145  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   b) 3 997 + 268 = 4000 + 265 = 4265  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   c) 7,98 + 4,36 = 8 + 4,34 = 12,34  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

**3** a) 35 + 46 + 65 = 35 + 65 + 46 = 100 + 46 = 146  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   b) 3,6 + 9,7 + 6,4 = 3,6 + 6,4 + 9,7 = 10 + 9,7 = 19,7  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   c) 2,35 + 4,8 + 0,65 + 1,2 = 2,35 + 0,65 + 4,8 + 1,2 = 3 + 6 = 9  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

**4** a) 91 − 38 = 93 − 40 = 53  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   b) 825 − 396 = 829 − 400 = 429  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   c) 9,4 − 5,98 = 9,42 − 6 = 3,42  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

**5** a) 504 − 497 = 3 + 4 = 7  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   b) 6 003 − 5 984 = 16 + 3 = 19  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   c) 9,03 − 8,76 = 0,24 + 0,03 = 0,27  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

**6** a) 1,3  (form: tal)   b) 1,34  (form: tal)   c) 5,075  (form: tal)

**7** a) 0,2  (form: tal)   b) 7,54  (form: tal)   c) 2,33  (form: tal)

**8** a) 73  (form: tal)   b) 8,25  (form: tal)   c) 159,5  (form: tal)

**9** a) 469  (form: tal)   b) 795  (form: tal)   c) 7,85  (form: tal)

**10** a) 1  (form: tal)   b) 6,2  (form: tal)   c) 5,25  (form: tal)

---

## Kontroll med skript

- Facit: varje svar är räknat med exakta bråk ur uppgiftens uttryck (potenser, tiopotenser och kvadratrötter exakt). Varje led i facits kedjor har uttryckets värde. Där mellanledsregeln gäller har ett led fler räknetecken än uppgiften; där metodledsregeln gäller står minst ett led med räknetecken före svaret. Luckorna är kontrollerade genom insättning, talföljderna på samma steg. Överslagens tal är avrundade enligt överslagsregeln, och både ledet och det exakta svaret ligger i intervallet. Avrundningarna har rätt antal decimaler. Svarsformerna är kontrollerade (grundpotensform: 1 ≤ koefficienten < 10; potens: en bas och en exponent; primtalsfaktorer: primtal som baser, varje bas en gång). Svaren som räknas fram ur ett villkor (siffrorna, delbarheten, primtalen, talgåtan, minsta och största tal) är hittade med en genomsökning av alla tal.
- Fel: inga.
- Stegringen: varje avsnitt börjar med grund, har en eller två på provnivå och högst en svårare, i den ordningen (kontrollerat).
- Uttrycken: inget finns i repot i övrigt (sjuans plugg, åttans och nians blad, banker och test, provet Taluppfattning; 12421 uttryck) eller två gånger i de åtta böckerna, A och B räknade var för sig. Faktoriseringstalen finns inte i sjuans bok 1.
- A mot B: samma typer, samma ordning, samma antal deluppgifter, samma stegring, samma svarsformer och samma märkning (kontrollerat).


## 4 Avvikelser och förslag (byggs inte innan du godkänt)

1. Inga nya komponenter. Formen är sjuans bok 2.
2. **Hitta felet** har nu tre deluppgifter (grund, provnivå, svårare) i stället för en, för stegringens skull.
3. Gemensamma punkter står i analysfilens avsnitt 4.
