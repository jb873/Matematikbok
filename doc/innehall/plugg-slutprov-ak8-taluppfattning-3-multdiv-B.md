<!--
KÄLLA: taluppfattningschatten 2026-12-13, Plugg till slutprov åk 8 Taluppfattning (plugg-slutprov-ak8-taluppfattning-3-multdiv-B). Facit kontrollräknat av ramverkschatten 2026-12-13: 288 kedjor och svar med skript (potenser, tiopotenser, grundpotensform, kvadratrötter exakt), bok 6–7 (gamla bok 6) och problemlösningen för hand. Fel: inga.
ÄNDRINGAR (ramverkschatten): "av sju" ändrat till "av åtta".
ÄNDRINGAR (Code 2026-12-17, order Joachim "Metoden i frågan"): i metodavsnitten står metoden i uppgiftstexten, som i åk 7 (uppgift 1, uppgift 2). Facit och märkning oförändrade.
PLACERING: doc/innehall/plugg-slutprov-ak8-taluppfattning-3-multdiv-B.md
-->

# Plugg till slutprov åk 8 · Taluppfattning · 3 Multiplikation och division

Variant B har samma typer, samma ordning, samma stegring, samma svarsformer och samma märkning (`mellanled`, `metodled`) som variant A, med nya tal.

Bok 3 av åtta i Plugg till slutprov åk 8, del 1 Taluppfattning. Den testar åttans Beräkningar (10, 100 och 1000, små tal, stora tal, stora och små tal) och sjuans metoder. Analysen av böckerna står i `plugg-slutprov-ak8-taluppfattning-analys.md`.

- **Formen:** repetitionsprovets bok och fria ruta (KONVENTIONER, REPETITIONSPROV), som sjuans plugg. En ruta per deluppgift, inga givna mellanled, inga svarsrader och ingen kontrollknapp. Rättas vid avslut.
- **Rättningen:** slutsvaret med provbyggarens rättning (likvärdiga svar godtas). Mellanledsregeln (`mellanled: true`) och metodledsregeln (`metodled: true`) där facit är märkt och uppgiften säger "Skriv mellanleden", överslagsregeln vid "Gör en överslagsräkning" och avrundningsregeln där uppgiften säger hur svaret ska avrundas.
- **Svarsformen** står per deluppgift i facit (`form`): tal, ord, potens, grundpotensform eller primtalsfaktorer i potensform. Rätt värde i fel form är fel.
- **Stegringen:** varje avsnitt börjar med en grundläggande deluppgift (ett steg, enkla tal), sedan en eller två på provets nivå och sist högst en svårare. Raden per avsnitt står i Täckning.
- **Potenser** skrivs med upphöjt tal (2³), grundpotensform som 4,7 · 10⁵.
- **Talen** är nya: inga uttryck finns i sjuans plugg, i åttans blad, banker eller test, eller två gånger i de åtta böckerna (avsnittet Kontroll).

## Täckning

| Avsnitt | Löv | Grund | Provnivå | Svårare |
|---|---|---|---|---|
| Talsorterna var för sig | `mult-metoder:talsorterna` | 1a 2 · 34 | 1b 7 · 58 · 1c 8 · 3,7 | 1d 6 · 5,27 |
| Dubbla och halvera | `mult-metoder:dubbla` | 2a 5 · 54 | 2b 25 · 76 | 2c 1,5 · 48 |
| Multiplikation med 10, 100 och 1000 | `mult-rakna:pow10` | 3a 10 · 3,8 | 3b 1000 · 0,0609 | 3c 100 · 0,00407 |
| Division med 10, 100 och 1000 | `div-rakna:pow10` | 4a 67 / 10 | 4b 4,2 / 100 | 4c 0,7 / 1000 |
| Vilket tal saknas? | `mult-rakna:pow10` | 5a ☐ · 10 = 86 | 5b 730 / ☐ = 0,73 | 5c ☐ / 100 = 0,0058 |
| Stora tal: multiplikation | `mult-rakna:stora` | 6a 30 · 200 | 6b 80 · 4 500 | 6c 1 500 · 1 400 |
| Stora tal: division | `div-rakna:stora` | 7a 12 000 / 40 | 7b 96 000 / 160 | 7c 1 440 000 / 3 600 |
| Små tal: multiplikation | `mult-rakna:sma` | 8a 0,1 · 7 | 8b 0,09 · 0,8 · 8c 2,5 · 0,3 | 8d 0,075 · 0,04 |
| Små tal: division | `div-rakna:sma` | 9a 12 / 0,3 | 9b 7,2 / 0,09 · 9c 0,96 / 6 | 9d 0,054 / 0,006 |
| Stora och små tal: multiplikation | `mult-rakna:storasma` | 10a 700 · 0,2 | 10b 8 000 · 0,07 | 10c 0,0025 · 60 000 |
| Stora och små tal: division | `div-rakna:storasma` | 11a 3 / 0,1 | 11b 1 400 / 0,02 | 11c 0,35 / 700 |
| Du vet att | `mult-rakna:sma` | 12a 27 · 38 | 12b 3,8 · 27 · 12c 1 026 / 38 | 12d 10,26 / 2,7 |
| Hitta felet | `mult-rakna:sma` | 13a Leo räknar 0,3 · 3 = 0,09. Vilket är de… | 13b Leo räknar 0,2 · 0,7 = 1,4. Vilket är d… | 13c Leo räknar 3,2 / 0,8 = 0,4. Vilket är d… |
| – | mult-metoder:uppstallning, div-metoder:kort/lang – Uppställning och kort/lång division | – | – | stryks: uppställningen skrivs inte i en fri ruta |
| – | mult-problem:problem, div-problem:problem – Lästal | – | – | i bok 7 |

Böckernas typer för den här delen står i analysfilen.

## Momenten (staplarna)

| Moment | Löv |
|---|---|
| Talsorterna var för sig och dubbla och halvera | `mult-metoder:talsorterna`, `mult-metoder:dubbla` |
| Multiplikation och division med 10, 100 och 1000 | `mult-rakna:pow10`, `div-rakna:pow10` |
| Stora tal | `mult-rakna:stora`, `div-rakna:stora` |
| Små tal | `mult-rakna:sma`, `div-rakna:sma` |
| Stora och små tal | `mult-rakna:storasma`, `div-rakna:storasma` |

---

## Uppgifterna

### Talsorterna var för sig

**1** Beräkna med talsorterna var för sig. Skriv mellanleden. [MM R2:1–25, LL D2:1-3, NN 152–162, MY 1] ‹mult-metoder:talsorterna›

a) 2 · 34   ____

b) 7 · 58   ____

c) 8 · 3,7   ____

d) 6 · 5,27   ____

### Dubbla och halvera

**2** Beräkna med metoden dubbla och halvera. Skriv mellanleden. [MM M3:19, MM M3:22, MM R2:23, HH T1.5A] ‹mult-metoder:dubbla›

a) 5 · 54   ____

b) 25 · 76   ____

c) 1,5 · 48   ____

### Multiplikation med 10, 100 och 1000

**3** Beräkna. [S8 1.2:15, II D9, OO D13, P8 St, åk8 Beräkningar Blad 1] ‹mult-rakna:pow10›

a) 10 · 3,8   ____

b) 1000 · 0,0609   ____

c) 100 · 0,00407   ____

### Division med 10, 100 och 1000

**4** Beräkna. [II D10, OO D14, PP 1720, åk8 Beräkningar Blad 1] ‹div-rakna:pow10›

a) 67 / 10   ____

b) 4,2 / 100   ____

c) 0,7 / 1000   ____

### Vilket tal saknas?

**5** Vad ska stå i rutan? [S8 1.2:14, KK TM23, KK TM30, JJ KT16] ‹mult-rakna:pow10›

a) ☐ · 10 = 86

b) 730 / ☐ = 0,73

c) ☐ / 100 = 0,0058

### Stora tal: multiplikation

**6** Beräkna. Skriv mellanleden. [HH KD6, MM M4:9, MY 2, åk8 Beräkningar Blad 3] ‹mult-rakna:stora›

a) 30 · 200   ____

b) 80 · 4 500   ____

c) 1 500 · 1 400   ____

### Stora tal: division

**7** Beräkna. Skriv mellanleden. [LL D2:1-4, JJ BL68, MY 3, åk8 Beräkningar Blad 3] ‹div-rakna:stora›

a) 12 000 / 40   ____

b) 96 000 / 160   ____

c) 1 440 000 / 3 600   ____

### Små tal: multiplikation

**8** Beräkna. [S8 1.2:10, S8 1.2:15, HH KD8, KK TM26, åk8 Beräkningar Blad 2] ‹mult-rakna:sma›

a) 0,1 · 7   ____

b) 0,09 · 0,8   ____

c) 2,5 · 0,3   ____

d) 0,075 · 0,04   ____

### Små tal: division

**9** Beräkna. Skriv mellanleden. [S8 1.2:19, S8 1.2:23, PP 1732, KK TM27, åk8 Beräkningar Blad 2] ‹div-rakna:sma›

a) 12 / 0,3   ____

b) 7,2 / 0,09   ____

c) 0,96 / 6   ____

d) 0,054 / 0,006   ____

### Stora och små tal: multiplikation

**10** Beräkna. Skriv mellanleden. [PP 1731, HH VM6, åk8 Beräkningar Blad 4] ‹mult-rakna:storasma›

a) 700 · 0,2   ____

b) 8 000 · 0,07   ____

c) 0,0025 · 60 000   ____

### Stora och små tal: division

**11** Beräkna. Skriv mellanleden. [PP 1732, NN 306, åk8 Beräkningar Blad 4] ‹div-rakna:storasma›

a) 3 / 0,1   ____

b) 1 400 / 0,02   ____

c) 0,35 / 700   ____

### Du vet att

**12** Du vet att 38 · 27 = 1 026. Beräkna. [S8 1.2:16, S8 1.2:27, JJ KT17, HH 283] ‹mult-rakna:sma›

a) 27 · 38   ____

b) 3,8 · 27   ____

c) 1 026 / 38   ____

d) 10,26 / 2,7   ____

### Hitta felet

**13** Hitta felet. [MM KT12, MM R2:11, S8 1.2:9] ‹mult-rakna:sma›

a) Leo räknar 0,3 · 3 = 0,09. Vilket är det rätta svaret?   ____

b) Leo räknar 0,2 · 0,7 = 1,4. Vilket är det rätta svaret?   ____

c) Leo räknar 3,2 / 0,8 = 0,4. Vilket är det rätta svaret?   ____

---

## Facit

**1** a) 2 · 34 = 2 · 30 + 2 · 4 = 60 + 8 = 68  (form: tal; mellanled: true; mellanledsregeln, ett led med fler räknetecken än uppgiften)   b) 7 · 58 = 7 · 50 + 7 · 8 = 350 + 56 = 406  (form: tal; mellanled: true; mellanledsregeln, ett led med fler räknetecken än uppgiften)   c) 8 · 3,7 = 8 · 3 + 8 · 0,7 = 24 + 5,6 = 29,6  (form: tal; mellanled: true; mellanledsregeln, ett led med fler räknetecken än uppgiften)   d) 6 · 5,27 = 6 · 5 + 6 · 0,2 + 6 · 0,07 = 30 + 1,2 + 0,42 = 31,62  (form: tal; mellanled: true; mellanledsregeln, ett led med fler räknetecken än uppgiften)

**2** a) 5 · 54 = 10 · 27 = 270  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   b) 25 · 76 = 50 · 38 = 100 · 19 = 1900  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   c) 1,5 · 48 = 3 · 24 = 72  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

**3** a) 38  (form: tal)   b) 60,9  (form: tal)   c) 0,407  (form: tal)

**4** a) 6,7  (form: tal)   b) 0,042  (form: tal)   c) 0,0007  (form: tal)

**5** a) 8,6  (form: tal)   b) 1000  (form: tal)   c) 0,58  (form: tal)

**6** a) 30 · 200 = 3 · 2 · 1000 = 6000  (form: tal; mellanled: true; mellanledsregeln, ett led med fler räknetecken än uppgiften)   b) 80 · 4 500 = 8 · 45 · 1000 = 360 000  (form: tal; mellanled: true; mellanledsregeln, ett led med fler räknetecken än uppgiften)   c) 1 500 · 1 400 = 15 · 14 · 10 000 = 2 100 000  (form: tal; mellanled: true; mellanledsregeln, ett led med fler räknetecken än uppgiften)

**7** a) 12 000 / 40 = 1 200 / 4 = 300  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   b) 96 000 / 160 = 9 600 / 16 = 600  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   c) 1 440 000 / 3 600 = 14 400 / 36 = 400  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

**8** a) 0,7  (form: tal)   b) 0,072  (form: tal)   c) 0,75  (form: tal)   d) 0,003  (form: tal)

**9** a) 12 / 0,3 = 120 / 3 = 40  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   b) 7,2 / 0,09 = 720 / 9 = 80  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   c) 0,96 / 6 = 0,6 / 6 + 0,36 / 6 = 0,1 + 0,06 = 0,16  (form: tal; mellanled: true; mellanledsregeln, ett led med fler räknetecken än uppgiften)   d) 0,054 / 0,006 = 54 / 6 = 9  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

**10** a) 700 · 0,2 = 7 · 100 · 2 · 0,1 = 140  (form: tal; mellanled: true; mellanledsregeln, ett led med fler räknetecken än uppgiften)   b) 8 000 · 0,07 = 8 · 1000 · 7 · 0,01 = 560  (form: tal; mellanled: true; mellanledsregeln, ett led med fler räknetecken än uppgiften)   c) 0,0025 · 60 000 = 25 · 0,0001 · 6 · 10 000 = 150  (form: tal; mellanled: true; mellanledsregeln, ett led med fler räknetecken än uppgiften)

**11** a) 3 / 0,1 = 30 / 1 = 30  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   b) 1 400 / 0,02 = 140 000 / 2 = 70 000  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   c) 0,35 / 700 = 0,0035 / 7 = 0,0005  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

**12** a) 1026  (form: tal)   b) 102,6  (form: tal)   c) 27  (form: tal)   d) 3,8  (form: tal)

**13** a) 0,9  (form: tal)   b) 0,14  (form: tal)   c) 4  (form: tal)

---

## Kontroll med skript

- Facit: varje svar är räknat med exakta bråk ur uppgiftens uttryck (potenser, tiopotenser och kvadratrötter exakt). Varje led i facits kedjor har uttryckets värde. Där mellanledsregeln gäller har ett led fler räknetecken än uppgiften; där metodledsregeln gäller står minst ett led med räknetecken före svaret. Luckorna är kontrollerade genom insättning, talföljderna på samma steg. Överslagens tal är avrundade enligt överslagsregeln, och både ledet och det exakta svaret ligger i intervallet. Avrundningarna har rätt antal decimaler. Svarsformerna är kontrollerade (grundpotensform: 1 ≤ koefficienten < 10; potens: en bas och en exponent; primtalsfaktorer: primtal som baser, varje bas en gång). Svaren som räknas fram ur ett villkor (siffrorna, delbarheten, primtalen, talgåtan, minsta och största tal) är hittade med en genomsökning av alla tal.
- Fel: inga.
- Stegringen: varje avsnitt börjar med grund, har en eller två på provnivå och högst en svårare, i den ordningen (kontrollerat).
- Uttrycken: inget finns i repot i övrigt (sjuans plugg, åttans och nians blad, banker och test, provet Taluppfattning; 12421 uttryck) eller två gånger i de åtta böckerna, A och B räknade var för sig. Faktoriseringstalen finns inte i sjuans bok 1.
- A mot B: samma typer, samma ordning, samma antal deluppgifter, samma stegring, samma svarsformer och samma märkning (kontrollerat).


## 4 Avvikelser och förslag (byggs inte innan du godkänt)

1. Inga nya komponenter. Formen är sjuans bok 3.
2. **Uppgift 9** blandar `metodled` (förläng, a, b, d) och `mellanled` (dela upp täljaren, c), som sjuans uppgift 9.
3. Gemensamma punkter står i analysfilens avsnitt 4.
