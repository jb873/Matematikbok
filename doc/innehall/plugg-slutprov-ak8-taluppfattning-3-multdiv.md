<!--
KÄLLA: taluppfattningschatten 2026-12-13, Plugg till slutprov åk 8 Taluppfattning (plugg-slutprov-ak8-taluppfattning-3-multdiv). Facit kontrollräknat av ramverkschatten 2026-12-13: 288 kedjor och svar med skript (potenser, tiopotenser, grundpotensform, kvadratrötter exakt), bok 6–7 (gamla bok 6) och problemlösningen för hand. Fel: inga.
ÄNDRINGAR (ramverkschatten): "av sju" ändrat till "av åtta".
ÄNDRINGAR (Code 2026-12-17, order Joachim "Metoden i frågan"): i metodavsnitten står metoden i uppgiftstexten, som i åk 7 (uppgift 1, uppgift 2). Facit och märkning oförändrade.
PLACERING: doc/innehall/plugg-slutprov-ak8-taluppfattning-3-multdiv.md
-->

# Plugg till slutprov åk 8 · Taluppfattning · 3 Multiplikation och division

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
| Talsorterna var för sig | `mult-metoder:talsorterna` | 1a 3 · 23 | 1b 8 · 67 · 1c 6 · 4,8 | 1d 7 · 3,46 |
| Dubbla och halvera | `mult-metoder:dubbla` | 2a 5 · 58 | 2b 25 · 68 | 2c 2,5 · 64 |
| Multiplikation med 10, 100 och 1000 | `mult-rakna:pow10` | 3a 10 · 4,6 | 3b 1000 · 0,0807 | 3c 100 · 0,00305 |
| Division med 10, 100 och 1000 | `div-rakna:pow10` | 4a 58 / 10 | 4b 3,6 / 100 | 4c 0,9 / 1000 |
| Vilket tal saknas? | `mult-rakna:pow10` | 5a ☐ · 10 = 73 | 5b 560 / ☐ = 0,56 | 5c ☐ / 100 = 0,0042 |
| Stora tal: multiplikation | `mult-rakna:stora` | 6a 20 · 900 | 6b 70 · 2 500 | 6c 2 500 · 1 200 |
| Stora tal: division | `div-rakna:stora` | 7a 9 000 / 30 | 7b 84 000 / 120 | 7c 1 350 000 / 4 500 |
| Små tal: multiplikation | `mult-rakna:sma` | 8a 0,2 · 4 | 8b 0,07 · 0,9 · 8c 1,5 · 0,3 | 8d 0,025 · 0,04 |
| Små tal: division | `div-rakna:sma` | 9a 8 / 0,2 | 9b 5,6 / 0,07 · 9c 0,95 / 5 | 9d 0,072 / 0,008 |
| Stora och små tal: multiplikation | `mult-rakna:storasma` | 10a 700 · 0,3 | 10b 9 000 · 0,04 | 10c 0,0035 · 40 000 |
| Stora och små tal: division | `div-rakna:storasma` | 11a 4 / 0,1 | 11b 1 500 / 0,03 | 11c 0,48 / 600 |
| Du vet att | `mult-rakna:sma` | 12a 23 · 47 | 12b 4,7 · 23 · 12c 1 081 / 47 | 12d 10,81 / 2,3 |
| Hitta felet | `mult-rakna:sma` | 13a Leo räknar 0,4 · 2 = 0,08. Vilket är de… | 13b Leo räknar 0,3 · 0,5 = 1,5. Vilket är d… | 13c Leo räknar 2,4 / 0,6 = 0,4. Vilket är d… |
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

a) 3 · 23   ____

b) 8 · 67   ____

c) 6 · 4,8   ____

d) 7 · 3,46   ____

### Dubbla och halvera

**2** Beräkna med metoden dubbla och halvera. Skriv mellanleden. [MM M3:19, MM M3:22, MM R2:23, HH T1.5A] ‹mult-metoder:dubbla›

a) 5 · 58   ____

b) 25 · 68   ____

c) 2,5 · 64   ____

### Multiplikation med 10, 100 och 1000

**3** Beräkna. [S8 1.2:15, II D9, OO D13, P8 St, åk8 Beräkningar Blad 1] ‹mult-rakna:pow10›

a) 10 · 4,6   ____

b) 1000 · 0,0807   ____

c) 100 · 0,00305   ____

### Division med 10, 100 och 1000

**4** Beräkna. [II D10, OO D14, PP 1720, åk8 Beräkningar Blad 1] ‹div-rakna:pow10›

a) 58 / 10   ____

b) 3,6 / 100   ____

c) 0,9 / 1000   ____

### Vilket tal saknas?

**5** Vad ska stå i rutan? [S8 1.2:14, KK TM23, KK TM30, JJ KT16] ‹mult-rakna:pow10›

a) ☐ · 10 = 73

b) 560 / ☐ = 0,56

c) ☐ / 100 = 0,0042

### Stora tal: multiplikation

**6** Beräkna. Skriv mellanleden. [HH KD6, MM M4:9, MY 2, åk8 Beräkningar Blad 3] ‹mult-rakna:stora›

a) 20 · 900   ____

b) 70 · 2 500   ____

c) 2 500 · 1 200   ____

### Stora tal: division

**7** Beräkna. Skriv mellanleden. [LL D2:1-4, JJ BL68, MY 3, åk8 Beräkningar Blad 3] ‹div-rakna:stora›

a) 9 000 / 30   ____

b) 84 000 / 120   ____

c) 1 350 000 / 4 500   ____

### Små tal: multiplikation

**8** Beräkna. [S8 1.2:10, S8 1.2:15, HH KD8, KK TM26, åk8 Beräkningar Blad 2] ‹mult-rakna:sma›

a) 0,2 · 4   ____

b) 0,07 · 0,9   ____

c) 1,5 · 0,3   ____

d) 0,025 · 0,04   ____

### Små tal: division

**9** Beräkna. Skriv mellanleden. [S8 1.2:19, S8 1.2:23, PP 1732, KK TM27, åk8 Beräkningar Blad 2] ‹div-rakna:sma›

a) 8 / 0,2   ____

b) 5,6 / 0,07   ____

c) 0,95 / 5   ____

d) 0,072 / 0,008   ____

### Stora och små tal: multiplikation

**10** Beräkna. Skriv mellanleden. [PP 1731, HH VM6, åk8 Beräkningar Blad 4] ‹mult-rakna:storasma›

a) 700 · 0,3   ____

b) 9 000 · 0,04   ____

c) 0,0035 · 40 000   ____

### Stora och små tal: division

**11** Beräkna. Skriv mellanleden. [PP 1732, NN 306, åk8 Beräkningar Blad 4] ‹div-rakna:storasma›

a) 4 / 0,1   ____

b) 1 500 / 0,03   ____

c) 0,48 / 600   ____

### Du vet att

**12** Du vet att 47 · 23 = 1 081. Beräkna. [S8 1.2:16, S8 1.2:27, JJ KT17, HH 283] ‹mult-rakna:sma›

a) 23 · 47   ____

b) 4,7 · 23   ____

c) 1 081 / 47   ____

d) 10,81 / 2,3   ____

### Hitta felet

**13** Hitta felet. [MM KT12, MM R2:11, S8 1.2:9] ‹mult-rakna:sma›

a) Leo räknar 0,4 · 2 = 0,08. Vilket är det rätta svaret?   ____

b) Leo räknar 0,3 · 0,5 = 1,5. Vilket är det rätta svaret?   ____

c) Leo räknar 2,4 / 0,6 = 0,4. Vilket är det rätta svaret?   ____

---

## Facit

**1** a) 3 · 23 = 3 · 20 + 3 · 3 = 60 + 9 = 69  (form: tal; mellanled: true; mellanledsregeln, ett led med fler räknetecken än uppgiften)   b) 8 · 67 = 8 · 60 + 8 · 7 = 480 + 56 = 536  (form: tal; mellanled: true; mellanledsregeln, ett led med fler räknetecken än uppgiften)   c) 6 · 4,8 = 6 · 4 + 6 · 0,8 = 24 + 4,8 = 28,8  (form: tal; mellanled: true; mellanledsregeln, ett led med fler räknetecken än uppgiften)   d) 7 · 3,46 = 7 · 3 + 7 · 0,4 + 7 · 0,06 = 21 + 2,8 + 0,42 = 24,22  (form: tal; mellanled: true; mellanledsregeln, ett led med fler räknetecken än uppgiften)

**2** a) 5 · 58 = 10 · 29 = 290  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   b) 25 · 68 = 50 · 34 = 100 · 17 = 1700  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   c) 2,5 · 64 = 5 · 32 = 10 · 16 = 160  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

**3** a) 46  (form: tal)   b) 80,7  (form: tal)   c) 0,305  (form: tal)

**4** a) 5,8  (form: tal)   b) 0,036  (form: tal)   c) 0,0009  (form: tal)

**5** a) 7,3  (form: tal)   b) 1000  (form: tal)   c) 0,42  (form: tal)

**6** a) 20 · 900 = 2 · 9 · 1000 = 18 000  (form: tal; mellanled: true; mellanledsregeln, ett led med fler räknetecken än uppgiften)   b) 70 · 2 500 = 7 · 25 · 1000 = 175 000  (form: tal; mellanled: true; mellanledsregeln, ett led med fler räknetecken än uppgiften)   c) 2 500 · 1 200 = 25 · 12 · 10 000 = 3 000 000  (form: tal; mellanled: true; mellanledsregeln, ett led med fler räknetecken än uppgiften)

**7** a) 9 000 / 30 = 900 / 3 = 300  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   b) 84 000 / 120 = 8 400 / 12 = 700  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   c) 1 350 000 / 4 500 = 13 500 / 45 = 300  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

**8** a) 0,8  (form: tal)   b) 0,063  (form: tal)   c) 0,45  (form: tal)   d) 0,001  (form: tal)

**9** a) 8 / 0,2 = 80 / 2 = 40  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   b) 5,6 / 0,07 = 560 / 7 = 80  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   c) 0,95 / 5 = 0,9 / 5 + 0,05 / 5 = 0,18 + 0,01 = 0,19  (form: tal; mellanled: true; mellanledsregeln, ett led med fler räknetecken än uppgiften)   d) 0,072 / 0,008 = 72 / 8 = 9  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

**10** a) 700 · 0,3 = 7 · 100 · 3 · 0,1 = 210  (form: tal; mellanled: true; mellanledsregeln, ett led med fler räknetecken än uppgiften)   b) 9 000 · 0,04 = 9 · 1000 · 4 · 0,01 = 360  (form: tal; mellanled: true; mellanledsregeln, ett led med fler räknetecken än uppgiften)   c) 0,0035 · 40 000 = 35 · 0,0001 · 4 · 10 000 = 140  (form: tal; mellanled: true; mellanledsregeln, ett led med fler räknetecken än uppgiften)

**11** a) 4 / 0,1 = 40 / 1 = 40  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   b) 1 500 / 0,03 = 150 000 / 3 = 50 000  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   c) 0,48 / 600 = 0,0048 / 6 = 0,0008  (form: tal; metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

**12** a) 1081  (form: tal)   b) 108,1  (form: tal)   c) 23  (form: tal)   d) 4,7  (form: tal)

**13** a) 0,8  (form: tal)   b) 0,15  (form: tal)   c) 4  (form: tal)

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
