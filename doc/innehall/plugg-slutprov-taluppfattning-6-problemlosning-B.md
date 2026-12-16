<!--
KÄLLA: Code 2026-12-16, stegringen i åk 7:s Terminsprov (plugg-slutprov-taluppfattning-6-problemlosning-B-v3.md). Facit kontrollräknat av ramverkschatten 2026-12-16: alla kedjor, svar och luckor med exakta bråk (bok 1–6: 771 kontroller, bok 3: 245), de nya grunduppgifterna som inte är uttryck (talord, talföljd, delbarhet, talgåta, avrundning, lästal) för hand. Fel: inga.
ÄNDRINGAR: inga. Ersätter bokens tidigare innehållsfil.
PLACERING: doc/innehall/plugg-slutprov-taluppfattning-6-problemlosning-B.md
-->

# Plugg till slutprov · Taluppfattning · 6 Problemlösning · variant B

Variant B har samma typer, samma ordning, samma stegring och samma märkning (`mellanled`, `metodled`) som variant A, med nya tal.

Bok 6 av sex i Plugg till slutprov, del 1 Taluppfattning. Den testar d1–d3, d5–d8. Analysen av böckerna står i `plugg-slutprov-taluppfattning-analys.md`.

- **Formen:** repetitionsprovets bok och fria ruta (KONVENTIONER, REPETITIONSPROV). En ruta per deluppgift, inga mellanledsrutor, inga svarsrader, inga stödmeningar och ingen kontrollknapp. Rättas vid avslut.
- **Rättningen:** slutsvaret med provbyggarens rättning (likvärdiga svar godtas). Mellanledsregeln där uppgiften säger "Skriv mellanleden", överslagsregeln vid "Gör en överslagsräkning" och avrundningsregeln där uppgiften säger hur svaret ska avrundas. Eleven får visa vägen som en kedja; kedjan ska hålla.
- **Stegringen:** varje avsnitt börjar med en grundläggande deluppgift (ett steg, enkla tal), sedan deluppgifter på provets nivå och sist högst en svårare. Raden per avsnitt står i Täckning.
- **Rubrikerna:** en kort rubrik per avsnitt säger vad som testas. Ingen rubrik säger hur eleven ska räkna.
- **Talen** i de nya deluppgifterna är nya: uttrycken finns inte i d1–d8:s blad, banker eller test, i provet Taluppfattning, i en annan av de sex böckerna eller i åttans Taluppfattning (avsnittet Kontroll).

## Täckning

Stegringen per avsnitt (KONVENTIONER, STEGRINGEN I TERMINSPROVET): först grund (ett steg, enkla tal), sedan provnivå, sist högst en svårare. (ny) = tillagd i v2.

| Avsnitt | Löv | Grund | Provnivå | Svårare |
|---|---|---|---|---|
| Positionssystem | `position:enhet` | 1 Leo springer 100 meter på 14,26 sekunder. … | – | – |
| Addition och subtraktion, uppgift 2 | `add-problem:problem` | 2 Du köper en jacka för 348 kr och en halsdu… (ny) | – | – |
| Addition och subtraktion, uppgift 3 | `sub-problem:problem` | – | 3 Du köper tre varor för 42,90 kr, 27,50 kr … | – |
| Multiplikation och division, uppgift 4 | `div-rakna:pow10` | 4 Ett paket med 100 påsar kostar 47 kr. Vad … | – | – |
| Multiplikation och division, uppgift 5 | `mult-problem:problem` | – | 5 En biljett kostar 65 kr. 28 elever ska åka… | – |
| Multiplikation och division, uppgift 6 | `mult-rakna:stora` | – | 6 En fabrik tillverkar 3 200 burkar i timmen… | – |
| Multiplikation och division, uppgift 7 | `mult-rakna:sma` | – | 7 Skinka kostar 160 kr per kg. Vad kostar 0,… | – |
| Multiplikation och division, uppgift 8 | `div-rakna:sma` | – | – | 8 Hur många muggar på 0,3 liter kan man fyll… |
| Negativa tal och prioriteringsregeln, uppgift 9 | `neg-rakna:addsub` | 9 Temperaturen är −9 °C på natten och 4 °C m… | – | – |
| Negativa tal och prioriteringsregeln, uppgift 10 | `prio-prioritering:rakna` | – | 10 Ali köper fyra korvar för 16 kr styck och … | – |
| Avrundning och överslag, uppgift 11 | `avr-overslag:rakna` | 11 Ungefär hur mycket kostar 21 biljetter som… | – | – |
| Avrundning och överslag, uppgift 12 | `div-problem:problem` | – | 12 214 elever ska åka buss. Varje buss har pl… | – |
| Avrundning och överslag, uppgift 13 | `avr-avrundning:begrepp` | – | – | 13 En bil körde 38 mil och drog 27 liter bens… |
| Flera steg, uppgift 14 | `mult-problem:problem` | 14 En penna kostar 7 kr och ett sudd kostar 3… (ny) | – | – |
| Flera steg, uppgift 15 | `mult-problem:problem` | – | 15 En skola köper 18 lådor med 20 pennor i va… | – |
| Flera steg, uppgift 16 | `div-problem:problem` | – | – | 16 En klass med 25 elever har samlat in 4 250… |

Böckernas typer för den här delen står i analysfilen, i tabellerna per bok (kolumnen Del = Problemlösning).


## Momenten (staplarna)

| Moment | Löv |
|---|---|
| Positionssystem | `position:enhet` |
| Addition och subtraktion | `add-problem:problem`, `sub-problem:problem` |
| Multiplikation och division | `mult-problem:problem`, `div-rakna:pow10`, `mult-rakna:stora`, `mult-rakna:sma`, `div-rakna:sma` |
| Negativa tal och prioriteringsregeln | `neg-rakna:addsub`, `prio-prioritering:rakna` |
| Avrundning och överslag | `avr-avrundning:begrepp`, `avr-overslag:rakna`, `div-problem:problem` |
| Flera steg | `div-problem:problem`, `mult-problem:problem` |

---

## Uppgifterna

### Positionssystem

**1** Leo springer 100 meter på 14,26 sekunder. Ali är 8 hundradelar snabbare. Vilken tid får Ali? Svara i sekunder. [LL D1:2-6, OO D12, OO B49, II D6] ‹position:enhet›

____

### Addition och subtraktion

**2** Du köper en jacka för 348 kr och en halsduk för 75 kr. Hur mycket betalar du? [QQ B13, QQ B14, JJ BL15] ‹add-problem:problem›

____

**3** Du köper tre varor för 42,90 kr, 27,50 kr och 16,85 kr. Du betalar med 100 kr. Hur mycket får du tillbaka? [QQ B13, QQ B14, JJ BL15] ‹sub-problem:problem›

____

### Multiplikation och division

**4** Ett paket med 100 påsar kostar 47 kr. Vad kostar en påse? [II G54, OO B66, QQ B45] ‹div-rakna:pow10›

____

**5** En biljett kostar 65 kr. 28 elever ska åka. Hur mycket kostar biljetterna? [OO G77, NN 128, LL 2151–2154] ‹mult-problem:problem›

____

**6** En fabrik tillverkar 3 200 burkar i timmen. Hur många burkar tillverkar den på 400 timmar? [NN 136, NN 137, GG 1288] ‹mult-rakna:stora›

____

**7** Skinka kostar 160 kr per kg. Vad kostar 0,45 kg skinka? [LL 2185, GG 1253, GG B10] ‹mult-rakna:sma›

____

**8** Hur många muggar på 0,3 liter kan man fylla med 5,4 liter te? [PP 1732, LL 2184] ‹div-rakna:sma›

____

### Negativa tal och prioriteringsregeln

**9** Temperaturen är −9 °C på natten och 4 °C mitt på dagen. Hur många grader har temperaturen stigit? [RR 10:6, RR 10:7, MM 39, MM 47] ‹neg-rakna:addsub›

____

**10** Ali köper fyra korvar för 16 kr styck och en dricka för 12 kr. Han betalar med 100 kr. Hur mycket får han tillbaka? [JJ BL25, LL 2151–2154] ‹prio-prioritering:rakna›

____

### Avrundning och överslag

**11** Ungefär hur mycket kostar 21 biljetter som kostar 52 kr styck? Gör en överslagsräkning. [PP 1218, PP 1716, JJ 256] ‹avr-overslag:rakna›

21 · 52 ≈ ____

**12** 214 elever ska åka buss. Varje buss har plats för 52 elever. Hur många bussar behövs? [OO G115, OO B77, MM M3:5] ‹div-problem:problem›

____

**13** En bil körde 38 mil och drog 27 liter bensin. Hur många liter drog den per mil? Avrunda till två decimaler. [NN 313, NN 315, JJ 247] ‹avr-avrundning:begrepp›

____

### Flera steg

**14** En penna kostar 7 kr och ett sudd kostar 3 kr. Vad kostar 4 pennor och 2 sudd? [NN 140, LL 2151–2154] ‹mult-problem:problem›

____

**15** En skola köper 18 lådor med 20 pennor i varje och 14 paket med 40 suddgummin i varje. Hur många saker köper skolan sammanlagt? [NN 140, LL 2151–2154] ‹mult-problem:problem›

____

**16** En klass med 25 elever har samlat in 4 250 kr. Hälften av pengarna går till en resa. Resten delas lika mellan eleverna. Hur mycket får varje elev? [JJ BL44, JJ BL54, MM M4:13] ‹div-problem:problem›

____

---

## Facit

**1** 14,18

**2** 423

**3** 12,75

**4** 0,47

**5** 1820

**6** 1 280 000

**7** 72

**8** 18

**9** 13

**10** 24

**11** 21 · 52 ≈ 20 · 50 = 1000  (godtas: 950–1150, med ett led med avrundade tal före svaret; exakt 1092)

**12** 5

**13** 0,71  (2 decimaler, avrundningsregeln)

**14** 34

**15** 920

**16** 85

---
## Kontroll med skript

- Facit: varje svar och varje led i facits kedjor räknat med exakta bråk ur uppgiftens uttryck (gamla och nya deluppgifter); där mellanledsregeln gäller har ett led fler räknetecken än uppgiften, där metodledsregeln gäller står minst ett led före svaret; luckorna kontrollerade genom insättning. De nya deluppgifter som inte är uttryck (2) är kontrollerade med en genomsökning eller en räkning i skriptet.
- Lästalen: varje svar (alla 16, också de gamla) räknat ur uppgiftens text med exakta bråk: bussarna avrundade uppåt, bilens liter per mil avrundad till två decimaler (avrundningsregeln) och överslagets intervall med både ledet och det exakta svaret.
- Fel: inga.
- Uttrycken i de nya deluppgifterna prövade mot d1–d8:s blad och banker (innehållsfilerna och datafilerna; testen byggs av generatorerna och har inga fasta uttryck), provet Taluppfattning, de andra fem böckerna (A och B, också v2), åttans Taluppfattning, bokens egna gamla uppgifter och varandra (A och B); 3190 uttryck. Inga dubbletter.
- A mot B: samma typer, samma ordning, samma stegring och samma antal deluppgifter (kontrollerat).

## Ändrat i v2

**Två nya grundlästal (egna uppgifter, ett steg eller två enkla steg):**

- 2 Addition och subtraktion: "Du köper en jacka för 348 kr och en halsduk för 75 kr. Hur mycket betalar du?" (`add-problem:problem`; momentet Addition och subtraktion har fått lövet).
- 14 Flera steg: "En penna kostar 7 kr och ett sudd kostar 3 kr. Vad kostar 4 pennor och 2 sudd?" (`mult-problem:problem`).
- Källorna för de nya är grannuppgiftens (samma typ).

**Ny ordning och nya nummer (gammalt nummer inom parentes):** 1 (1), 2 ny, 3 (2), 4 (4), 5 (3), 6 (5), 7 (6), 8 (7), 9 (8), 10 (9), 11 (11), 12 (12), 13 (10), 14 ny, 15 (14), 16 (13).

- Multiplikation och division: påsarna (division med 100, ett steg) först, muggarna (division med decimaltal) sist.
- Avrundning och överslag: överslaget först, bilen (avrunda till två decimaler, svaret med en nolla sist) sist.
- Flera steg: klassen (tre steg) sist.

**Oförändrat:** 1 Positionssystem och 9 Negativa tal (ett steg var). Texterna, källorna, löven och facit för de gamla uppgifterna står ordagrant, med nya nummer. Böckerna 1, 3 och 5 hänvisade i v1 till bok 6 med de gamla numren; v2-tabellerna har inga sådana hänvisningar.
