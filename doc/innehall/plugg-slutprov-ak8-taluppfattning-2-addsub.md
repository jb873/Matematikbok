<!--
KÄLLA: taluppfattningschatten 2026-12-13, Plugg till slutprov åk 8 Taluppfattning (plugg-slutprov-ak8-taluppfattning-2-addsub). Facit kontrollräknat av ramverkschatten 2026-12-13: 288 kedjor och svar med skript (potenser, tiopotenser, grundpotensform, kvadratrötter exakt), bok 6–7 (gamla bok 6) och problemlösningen för hand. Fel: inga.
ÄNDRINGAR (ramverkschatten): "av sju" ändrat till "av åtta".
ÄNDRINGAR (Code 2026-12-17, order Joachim "Metoden i frågan"): i metodavsnitten står metoden i uppgiftstexten, som i åk 7 (uppgift 1, uppgift 2, uppgift 3, uppgift 4, uppgift 5). Facit och märkning oförändrade.
PLACERING: doc/innehall/plugg-slutprov-ak8-taluppfattning-2-addsub.md
-->

# Plugg till slutprov åk 8 · Taluppfattning · 2 Addition och subtraktion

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
| Talsorterna var för sig | `add-metoder:talsorterna` | 1a 64 + 25 | 1b 378 + 456 · 1c 6,8 + 5,7 | 1d 23,47 + 8,96 |
| Flytta över | `add-metoder:flytta-over` | 2a 99 + 36 | 2b 2 998 + 457 | 2c 5,97 + 3,48 |
| Räkna smart | `add-begrepp:rakna` | 3a 25 + 38 + 75 | 3b 4,3 + 8,8 + 5,7 | 3c 1,25 + 3,6 + 0,75 + 2,4 |
| Öka och minska lika | `sub-metoder:okaminska` | 4a 72 − 29 | 4b 634 − 297 | 4c 8,2 − 3,97 |
| Addition bakifrån | `sub-metoder:bakifran` | 5a 302 − 296 | 5b 3 005 − 2 978 | 5c 7,02 − 6,87 |
| Huvudräkning: addition | `add-rakna:rakna` | 6a 0,6 + 0,9 | 6b 0,78 + 0,5 | 6c 2,996 + 0,07 |
| Huvudräkning: subtraktion | `sub-rakna:rakna` | 7a 1 − 0,6 | 7b 5 − 0,73 | 7c 8,04 − 2,9 |
| Vilket tal saknas? | `sub-begrepp:rakna` | 8a 64 + ☐ = 100 | 8b ☐ − 3,25 = 6,5 | 8c 5 000 − ☐ = 4 750,5 |
| Du vet att | `add-rakna:rakna` | 9a 785 − 427 | 9b 358 + 437 | 9c 3,58 + 4,27 |
| Hitta felet | `add-rakna:rakna` | 10a Alva räknar 0,5 + 0,5 = 0,10. Vilket är… | 10b Ella räknar 6,3 + 0,9 = 6,12. Vilket är… | 10c Noa räknar 4 − 0,25 = 4,25. Vilket är d… |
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

a) 64 + 25   ____

b) 378 + 456   ____

c) 6,8 + 5,7   ____

d) 23,47 + 8,96   ____

### Flytta över

**2** Beräkna med metoden flytta över. Skriv mellanleden. [MM R2:1–25, LL 2078–2082] ‹add-metoder:flytta-over›

a) 99 + 36   ____

b) 2 998 + 457   ____

c) 5,97 + 3,48   ____

### Räkna smart

**3** Beräkna med tiokompisar och hundrakompisar. Skriv mellanleden. [LL 2233–2245, MM R2:24, KK TM7] ‹add-begrepp:rakna›

a) 25 + 38 + 75   ____

b) 4,3 + 8,8 + 5,7   ____

c) 1,25 + 3,6 + 0,75 + 2,4   ____

### Öka och minska lika

**4** Beräkna med metoden öka och minska lika. Skriv mellanleden. [LL 2078–2082, MM R2:1–25] ‹sub-metoder:okaminska›

a) 72 − 29   ____

b) 634 − 297   ____

c) 8,2 − 3,97   ____

### Addition bakifrån

**5** Beräkna med metoden addition bakifrån. Skriv mellanleden. [LL 2078–2082, II B19, OO B41] ‹sub-metoder:bakifran›

a) 302 − 296   ____

b) 3 005 − 2 978   ____

c) 7,02 − 6,87   ____

### Huvudräkning: addition

**6** Beräkna. [II B17, OO B33, QQ B26–B29, åk8 Räkna i positionssystemet] ‹add-rakna:rakna›

a) 0,6 + 0,9   ____

b) 0,78 + 0,5   ____

c) 2,996 + 0,07   ____

### Huvudräkning: subtraktion

**7** Beräkna. [II B18, OO B35, OO B40, QQ B26–B29, åk8 Räkna i positionssystemet] ‹sub-rakna:rakna›

a) 1 − 0,6   ____

b) 5 − 0,73   ____

c) 8,04 − 2,9   ____

### Vilket tal saknas?

**8** Vad ska stå i rutan? [S8 1.3:32, II B36, MM B1.2:1, LL K1–K8, åk8 Räkna i positionssystemet] ‹sub-begrepp:rakna›

a) 64 + ☐ = 100

b) ☐ − 3,25 = 6,5

c) 5 000 − ☐ = 4 750,5

### Du vet att

**9** Du vet att 358 + 427 = 785. Beräkna. [S8 1.2:16, LL 2075, LL 2076, JJ KT17] ‹add-rakna:rakna›

a) 785 − 427   ____

b) 358 + 437   ____

c) 3,58 + 4,27   ____

### Hitta felet

**10** Hitta felet. [OO B36, MM R2:11, P8 33] ‹add-rakna:rakna›

a) Alva räknar 0,5 + 0,5 = 0,10. Vilket är det rätta svaret?   ____

b) Ella räknar 6,3 + 0,9 = 6,12. Vilket är det rätta svaret?   ____

c) Noa räknar 4 − 0,25 = 4,25. Vilket är det rätta svaret?   ____

---

## Facit

**1** a) 64 + 25 = 60 + 20 + 4 + 5 = 80 + 9 = 89  (form: tal; mellanled: true; mellanledsregeln, ett led med fler räknetecken än uppgiften)   b) 378 + 456 = 300 + 400 + 70 + 50 + 8 + 6 = 700 + 120 + 14 = 834  (form: tal; mellanled: true; mellanledsregeln, ett led med fler räknetecken än uppgiften)   c) 6,8 + 5,7 = 6 + 5 + 0,8 + 0,7 = 11 + 1,5 = 12,5  (form: tal; mellanled: true; mellanledsregeln, ett led med fler räknetecken än uppgiften)   d) 23,47 + 8,96 = 23 + 8 + 0,4 + 0,9 + 0,07 + 0,06 = 31 + 1,3 + 0,13 = 32,43  (form: tal; mellanled: true; mellanledsregeln, ett led med fler räknetecken än uppgiften)

**2** a) 99 + 36 = 100 + 35 = 135  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   b) 2 998 + 457 = 3000 + 455 = 3455  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   c) 5,97 + 3,48 = 6 + 3,45 = 9,45  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

**3** a) 25 + 38 + 75 = 25 + 75 + 38 = 100 + 38 = 138  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   b) 4,3 + 8,8 + 5,7 = 4,3 + 5,7 + 8,8 = 10 + 8,8 = 18,8  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   c) 1,25 + 3,6 + 0,75 + 2,4 = 1,25 + 0,75 + 3,6 + 2,4 = 2 + 6 = 8  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

**4** a) 72 − 29 = 73 − 30 = 43  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   b) 634 − 297 = 637 − 300 = 337  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   c) 8,2 − 3,97 = 8,23 − 4 = 4,23  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

**5** a) 302 − 296 = 4 + 2 = 6  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   b) 3 005 − 2 978 = 22 + 5 = 27  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   c) 7,02 − 6,87 = 0,13 + 0,02 = 0,15  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

**6** a) 1,5  (form: tal)   b) 1,28  (form: tal)   c) 3,066  (form: tal)

**7** a) 0,4  (form: tal)   b) 4,27  (form: tal)   c) 5,14  (form: tal)

**8** a) 36  (form: tal)   b) 9,75  (form: tal)   c) 249,5  (form: tal)

**9** a) 358  (form: tal)   b) 795  (form: tal)   c) 7,85  (form: tal)

**10** a) 1  (form: tal)   b) 7,2  (form: tal)   c) 3,75  (form: tal)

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
