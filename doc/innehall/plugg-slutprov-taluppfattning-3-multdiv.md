<!--
KÄLLA: Code 2026-12-16, stegringen i åk 7:s Terminsprov (plugg-slutprov-taluppfattning-3-multdiv-v2.md). Facit kontrollräknat av ramverkschatten 2026-12-16: alla kedjor, svar och luckor med exakta bråk (bok 1–6: 771 kontroller, bok 3: 245), de nya grunduppgifterna som inte är uttryck (talord, talföljd, delbarhet, talgåta, avrundning, lästal) för hand. Fel: inga.
ÄNDRINGAR: inga. Ersätter bokens tidigare innehållsfil.
PLACERING: doc/innehall/plugg-slutprov-taluppfattning-3-multdiv.md
-->

# Plugg till slutprov · Taluppfattning · 3 Multiplikation och division · variant A

Bok 3 av sex i Plugg till slutprov, del 1 Taluppfattning. Den testar d2, d5, d6, d7. Analysen av böckerna står i `plugg-slutprov-taluppfattning-analys.md`.

- **Formen:** repetitionsprovets bok och fria ruta (KONVENTIONER, REPETITIONSPROV). En ruta per deluppgift, inga mellanledsrutor, inga svarsrader, inga stödmeningar och ingen kontrollknapp. Rättas vid avslut.
- **Rättningen:** slutsvaret med provbyggarens rättning (likvärdiga svar godtas). Mellanledsregeln (`mellanled: true`) och metodledsregeln (`metodled: true`) där facit är märkt och uppgiften säger "Skriv mellanleden". Eleven får visa vägen som en kedja; kedjan ska hålla.
- **Stegringen:** varje avsnitt börjar med en grundläggande deluppgift (ett steg, enkla tal), sedan deluppgifter på provets nivå och sist högst en svårare. Raden per avsnitt står i Täckning.
- **Rubrikerna:** en kort rubrik per avsnitt säger vad som testas. I metodavsnitten namnger uppgiftstexten metoden: "Beräkna med talsorterna var för sig. Skriv mellanleden." och "Beräkna med metoden dubbla och halvera. Skriv mellanleden."
- **Talen** i de nya deluppgifterna är nya: uttrycken finns inte i d1–d8:s blad, banker eller test, i provet Taluppfattning, i en annan av de sex böckerna eller i åttans Taluppfattning (avsnittet Kontroll). Tre dubbletter står kvar: två av dina tal och en deluppgift från v1 (Ändrat i v2).

## Täckning

Stegringen per avsnitt (KONVENTIONER, STEGRINGEN I TERMINSPROVET): först grund (ett steg, enkla tal), sedan provnivå, sist högst en svårare. (ny) = tillagd i v2.

| Avsnitt | Löv | Grund | Provnivå | Svårare |
|---|---|---|---|---|
| Talsorterna var för sig | `mult-metoder:talsorterna` | 1a 2 · 43 (ny) | 1b 7 · 46; 1c 6 · 38; 1d 4 · 2,7 | 1e 3 · 125 |
| Dubbla och halvera | `mult-metoder:dubbla` | 2a 4 · 12 (ny); 2b 3 · 18 (ny) | 2c 5 · 86; 2d 3,5 · 6; 2e 50 · 4,6 | 2f 25 · 36 |
| Multiplikation med 10, 100 och 1000 | `mult-rakna:pow10` | 3a 10 · 56 (ny); 3b 100 · 8,9 (ny) | 3c 100 · 0,507; 3d 1000 · 3,08 | – |
| Division med 10, 100 och 1000 | `div-rakna:pow10` | 4a 67 / 10 (ny); 4b 438 / 100 (ny) | 4c 46,2 / 100; 4d 7 / 1000 | – |
| Vad ska stå i rutan? | `mult-rakna:pow10` | 5a ☐ · 10 = 460 (ny) | 5b ☐ · 100 = 3,4; 5c 820 / ☐ = 0,82 | – |
| Stora tal: multiplikation | `mult-rakna:stora` | 6a 400 · 30 000 (ny) | 6b 40 · 2 600; 6c 300 · 150 | – |
| Stora tal: division | `div-rakna:stora` | 7a 120 000 / 3 000 (ny) | 7b 72 000 / 180; 7c 56 000 / 1 400 | – |
| Små tal: multiplikation | `mult-rakna:sma` | 8a 0,2 · 3 (ny) | 8b 0,04 · 9; 8c 1,2 · 0,4 | 8d 0,3 · 0,07 |
| Små tal: division | `div-rakna:sma` | 9a 4 / 0,2 (ny) | 9b 2,1 / 0,7; 9c 0,84 / 7 | 9d 3,6 / 0,09 |
| Stora och små tal: multiplikation | `mult-rakna:storasma` | 10a 400 · 0,3 (ny) | 10b 6000 · 0,04; 10c 0,25 · 800 | – |
| Stora och små tal: division | `div-rakna:storasma` | 11a 400 / 0,2 (ny) | 11b 800 / 0,04 | 11c 5,4 / 900 |
| Du vet att | `mult-rakna:sma` | 12a 3,4 · 26 | 12b 340 · 2,6; 12c 884 / 26 | 12d 88,4 / 3,4 |
| Hitta felet | `mult-rakna:sma` | 13 Leo räknar 0,6 · 0,3 = 1,8. Vilket är det … | – | – |

Strukna metoder (oförändrat):

| Metod (löv) | Uppgift | Kommentar |
|---|---|---|
| mult-metoder:kompensation, :faktorer, :termer | – | stryks: din order nämner bara talsorterna var för sig och dubbla och halvera |
| mult-metoder:uppstallning, :uppstallning-stora, div-metoder:kort, :lang | – | stryks: uppställning (din order) |
| mult-tabell:rakna, div-tabell:rakna | – | stryks som egen uppgift: tabellen ingår i varje uppgift |
| mult-begrepp, div-begrepp | – | stryks: begreppen svaras med ord; faktorisering och delbarhet finns i bok 1 |


## Momenten (staplarna)

| Moment | Löv |
|---|---|
| Talsorterna var för sig | `mult-metoder:talsorterna` |
| Dubbla och halvera | `mult-metoder:dubbla` |
| Multiplikation och division med 10, 100 och 1000 | `mult-rakna:pow10`, `div-rakna:pow10` |
| Stora tal | `mult-rakna:stora`, `div-rakna:stora` |
| Små tal | `mult-rakna:sma`, `div-rakna:sma` |
| Stora och små tal | `mult-rakna:storasma`, `div-rakna:storasma` |
| Du vet att | `mult-rakna:sma` |
| Hitta felet | `mult-rakna:sma` |

---

## Uppgifterna

### Talsorterna var för sig

**1** Beräkna med talsorterna var för sig. Skriv mellanleden. [MM R2:1–25, LL D2:1-3, NN 152–162] ‹mult-metoder:talsorterna›

a) 2 · 43   ____

b) 7 · 46   ____

c) 6 · 38   ____

d) 4 · 2,7   ____

e) 3 · 125   ____

### Dubbla och halvera

**2** Beräkna med metoden dubbla och halvera. Skriv mellanleden. [MM M3:19, MM M3:22, MM R2:23, HH T1.5A] ‹mult-metoder:dubbla›

a) 4 · 12   ____

b) 3 · 18   ____

c) 5 · 86   ____

d) 3,5 · 6   ____

e) 50 · 4,6   ____

f) 25 · 36   ____

### Multiplikation och division med 10, 100 och 1000

**3** Beräkna. [II D9, OO D13, PP 1719, QQ D9, HH KD2] ‹mult-rakna:pow10›

a) 10 · 56   ____

b) 100 · 8,9   ____

c) 100 · 0,507   ____

d) 1000 · 3,08   ____

**4** Beräkna. [II D10, OO D14, PP 1720, QQ D10, HH VM4] ‹div-rakna:pow10›

a) 67 / 10   ____

b) 438 / 100   ____

c) 46,2 / 100   ____

d) 7 / 1000   ____

**5** Vad ska stå i rutan? [KK TM23, KK TM30, JJ KT16, LL 2186] ‹mult-rakna:pow10›

a) ☐ · 10 = 460

b) ☐ · 100 = 3,4

c) 820 / ☐ = 0,82

### Stora tal

**6** Beräkna. Skriv mellanleden. [HH KD6, MM M4:9, NN 152–162] ‹mult-rakna:stora›

a) 400 · 30 000   ____

b) 40 · 2 600   ____

c) 300 · 150   ____

**7** Beräkna. Skriv mellanleden. [LL D2:1-4, NN 152–162, JJ BL68] ‹div-rakna:stora›

a) 120 000 / 3 000   ____

b) 72 000 / 180   ____

c) 56 000 / 1 400   ____

### Små tal

**8** Beräkna. [HH KD8, KK TM26, KK 105, NN 152–162, JJ KT20] ‹mult-rakna:sma›

a) 0,2 · 3   ____

b) 0,04 · 9   ____

c) 1,2 · 0,4   ____

d) 0,3 · 0,07   ____

**9** Beräkna. Skriv mellanleden. [PP 1732, KK TM27, JJ KT15, JJ KT20] ‹div-rakna:sma›

a) 4 / 0,2   ____

b) 2,1 / 0,7   ____

c) 0,84 / 7   ____

d) 3,6 / 0,09   ____

### Stora och små tal

**10** Beräkna. Skriv mellanleden. [PP 1731, HH VM6, HH KD6] ‹mult-rakna:storasma›

a) 400 · 0,3   ____

b) 6000 · 0,04   ____

c) 0,25 · 800   ____

**11** Beräkna. Skriv mellanleden. [PP 1732, NN 306] ‹div-rakna:storasma›

a) 400 / 0,2   ____

b) 800 / 0,04   ____

c) 5,4 / 900   ____

### Du vet att

**12** Du vet att 34 · 26 = 884. Beräkna. [KK 51, JJ KT17, HH 283] ‹mult-rakna:sma›

a) 3,4 · 26   ____

b) 340 · 2,6   ____

c) 884 / 26   ____

d) 88,4 / 3,4   ____

### Hitta felet

**13** Leo räknar 0,6 · 0,3 = 1,8. Vilket är det rätta svaret? [MM KT12, MM R2:11] ‹mult-rakna:sma›

____

---

## Facit

**1** a) 2 · 43 = 2 · 40 + 2 · 3 = 80 + 6 = 86  (mellanled: true; mellanledsregeln, ett led med fler räknetecken än uppgiften)   b) 7 · 46 = 7 · 40 + 7 · 6 = 280 + 42 = 322  (mellanled: true; mellanledsregeln, ett led med fler räknetecken än uppgiften)   c) 6 · 38 = 6 · 30 + 6 · 8 = 180 + 48 = 228  (mellanled: true; mellanledsregeln, ett led med fler räknetecken än uppgiften)   d) 4 · 2,7 = 4 · 2 + 4 · 0,7 = 8 + 2,8 = 10,8  (mellanled: true; mellanledsregeln, ett led med fler räknetecken än uppgiften)   e) 3 · 125 = 3 · 100 + 3 · 20 + 3 · 5 = 300 + 60 + 15 = 375  (mellanled: true; mellanledsregeln, ett led med fler räknetecken än uppgiften)

**2** a) 4 · 12 = 8 · 6 = 48  (metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   b) 3 · 18 = 6 · 9 = 54  (metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   c) 5 · 86 = 10 · 43 = 430  (metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   d) 3,5 · 6 = 7 · 3 = 21  (metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   e) 50 · 4,6 = 100 · 2,3 = 230  (metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   f) 25 · 36 = 50 · 18 = 100 · 9 = 900  (metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

**3** a) 560   b) 890   c) 50,7   d) 3080

**4** a) 6,7   b) 4,38   c) 0,462   d) 0,007

**5** a) 46   b) 0,034   c) 1000

**6** a) 400 · 30 000 = 4 · 3 · 1 000 000 = 12 000 000  (mellanled: true; mellanledsregeln, ett led med fler räknetecken än uppgiften)   b) 40 · 2 600 = 4 · 26 · 1000 = 104 000  (mellanled: true; mellanledsregeln, ett led med fler räknetecken än uppgiften)   c) 300 · 150 = 3 · 15 · 1000 = 45 000  (mellanled: true; mellanledsregeln, ett led med fler räknetecken än uppgiften)

**7** a) 120 000 / 3 000 = 120 / 3 = 40  (metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   b) 72 000 / 180 = 7200 / 18 = 400  (metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   c) 56 000 / 1 400 = 560 / 14 = 40  (metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

**8** a) 0,6   b) 0,36   c) 0,48   d) 0,021

**9** a) 4 / 0,2 = 40 / 2 = 20  (metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   b) 2,1 / 0,7 = 21 / 7 = 3  (metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   c) 0,84 / 7 = 0,7 / 7 + 0,14 / 7 = 0,1 + 0,02 = 0,12  (mellanled: true; mellanledsregeln, ett led med fler räknetecken än uppgiften)   d) 3,6 / 0,09 = 360 / 9 = 40  (metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

**10** a) 400 · 0,3 = 4 · 100 · 3 · 0,1 = 120  (mellanled: true; mellanledsregeln, ett led med fler räknetecken än uppgiften)   b) 6000 · 0,04 = 6 · 1000 · 4 · 0,01 = 240  (mellanled: true; mellanledsregeln, ett led med fler räknetecken än uppgiften)   c) 0,25 · 800 = 25 · 0,01 · 8 · 100 = 200  (mellanled: true; mellanledsregeln, ett led med fler räknetecken än uppgiften)

**11** a) 400 / 0,2 = 4000 / 2 = 2000  (metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   b) 800 / 0,04 = 80 000 / 4 = 20 000  (metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)   c) 5,4 / 900 = 0,054 / 9 = 0,006  (metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde)

**12** a) 88,4   b) 884   c) 34   d) 26

**13** 0,18

---
## Kontroll med skript

- Facit: varje svar räknat med exakta bråk ur uppgiftens uttryck. Varje led i facits kedjor (27 per variant) har uttryckets värde; där mellanledsregeln gäller har ett led fler räknetecken än uppgiften, där metodledsregeln gäller står minst ett led före svaret. Luckorna kontrollerade genom insättning.
- Fel: inga. Inga nollor efter decimaltecknet i facit.
- Uttrycken prövade mot d1–d8:s blad och banker (innehållsfilerna och datafilerna; testen byggs av generatorerna och har inga fasta uttryck), provet Taluppfattning, de andra fem böckerna (A och B), åttans Taluppfattning och den här boken (A och B tillsammans); 3117 uttryck. Inga dubbletter bland talen jag har valt. Dubbletter som står kvar (Ändrat i v2): 4 · 12 (2a) finns i `doc/innehall/k1-d1-metodtraning.md`, `doc/innehall/k1-d2-fyra-raknesatt.md`, `js/motor/blad/blad-k1-d2-moment.js`; 67 / 10 (4a) finns i `doc/innehall/plugg-slutprov-ak8-taluppfattning-3-multdiv-B.md`; 40 · 2 600 (6b) finns i `doc/innehall/k1-d6-metodtraning.md`.
- A mot B: samma typer, samma ordning, samma stegring och samma märkning (kontrollerat).

## Ändrat i v2

**Joachims ändringar (ordern 2026-12-16):**

1. Uppgift 2 Dubbla och halvera: två enkla först, 4 · 12 och 3 · 18, sedan de vanliga; 25 · 36 flyttad sist. Uppgiftstexten "Beräkna med metoden dubbla och halvera. Skriv mellanleden."
2. Uppgift 3 och 4: två enkla först i multiplikation, 10 · 56 och 100 · 8,9, och två enkla först i division, 67 / 10 och 438 / 100. Sedan de som fanns.
3. Uppgift 6 och 7 Stora tal: en enkel först, 400 · 30 000 och 120 000 / 3 000, sedan de som fanns.
4. Små tal och Stora och små tal: en enkel först i varje uppgift, 0,2 · 3, 4 / 0,2, 400 · 0,3 och 400 / 0,2.
5. Uppgift 1: uppgiftstexten "Beräkna med talsorterna var för sig. Skriv mellanleden."

**Mina tillägg efter regeln (granska):**

6. Uppgift 1 Talsorterna var för sig: grunduppgiften 2 · 43 först (två talsorter, små tal). 3 · 125 står sist som den svårare (tre talsorter).
7. Uppgift 5 Vad ska stå i rutan: grunduppgiften ☐ · 10 = 460 först.
8. Ordningen inom Små tal: i uppgift 8 står 0,3 · 0,07 sist (två decimaltal, svaret i tusendelar); i uppgift 9 står 2,1 / 0,7 före 0,84 / 7, och 3,6 / 0,09 sist (divisorn i hundradelar).
9. Täckningen är en rad per avsnitt med Grund, Provnivå och Svårare (som åttans böcker); de strukna metoderna står kvar oförändrade under tabellen.

**Dubbletter som står kvar (granska):** 4 · 12 (ditt tal) finns i k1 d1 metodträning och d2 (blad och moment); 67 / 10 (ditt tal) finns i åttans bok 3 B; 40 · 2 600 (fanns i v1) finns i k1 d6 metodträning, som skrevs efter v1.

**Oförändrat:** Du vet att (uppgift 12) och Hitta felet (uppgift 13) börjar redan med ett steg; uppgifterna, källorna, löven, momenten och facits kedjor för de gamla deluppgifterna står ordagrant. Deluppgifternas bokstäver har flyttats där nya lagts till.
