<!--
KÄLLA: taluppfattningschatten 2026-12-13, Plugg till slutprov åk 8 Taluppfattning (plugg-slutprov-ak8-taluppfattning-5-avrundning). Facit kontrollräknat av ramverkschatten 2026-12-13: 288 kedjor och svar med skript (potenser, tiopotenser, grundpotensform, kvadratrötter exakt), bok 6–7 (gamla bok 6) och problemlösningen för hand. Fel: inga.
ÄNDRINGAR (ramverkschatten): "av sju" ändrat till "av åtta".
PLACERING: doc/innehall/plugg-slutprov-ak8-taluppfattning-5-avrundning.md
-->

# Plugg till slutprov åk 8 · Taluppfattning · 5 Avrundning och överslagsräkning · variant A

Bok 5 av åtta i Plugg till slutprov åk 8, del 1 Taluppfattning. Den testar avrundning och överslagsräkning (S8 1.2 Avrundning, MY Överslagsräkning) och sjuans d8. Analysen av böckerna står i `plugg-slutprov-ak8-taluppfattning-analys.md`.

- **Formen:** repetitionsprovets bok och fria ruta (KONVENTIONER, REPETITIONSPROV), som sjuans plugg. En ruta per deluppgift, inga givna mellanled, inga svarsrader och ingen kontrollknapp. Rättas vid avslut.
- **Rättningen:** slutsvaret med provbyggarens rättning (likvärdiga svar godtas). Mellanledsregeln (`mellanled: true`) och metodledsregeln (`metodled: true`) där facit är märkt och uppgiften säger "Beräkna. Skriv mellanleden.", överslagsregeln vid "Gör en överslagsräkning" och avrundningsregeln där uppgiften säger hur svaret ska avrundas.
- **Svarsformen** står per deluppgift i facit (`form`): tal, ord, potens, grundpotensform eller primtalsfaktorer i potensform. Rätt värde i fel form är fel.
- **Stegringen:** varje avsnitt börjar med en grundläggande deluppgift (ett steg, enkla tal), sedan en eller två på provets nivå och sist högst en svårare. Raden per avsnitt står i Täckning.
- **Potenser** skrivs med upphöjt tal (2³), grundpotensform som 4,7 · 10⁵.
- **Talen** är nya: inga uttryck finns i sjuans plugg, i åttans blad, banker eller test, eller två gånger i de åtta böckerna (avsnittet Kontroll).

## Täckning

| Avsnitt | Löv | Grund | Provnivå | Svårare |
|---|---|---|---|---|
| Avrunda hela tal | `avr-avrundning:begrepp` | 1a 73 586 till tiotal | 1b 73 586 till hundratal · 1c 73 586 till tusental | 1d 349 951 till hundratal |
| Avrunda decimaltal | `avr-avrundning:begrepp` | 2a 6,2839 till heltal | 2b 6,2839 till en decimal · 2c 6,2839 till två decimaler | 2d 4,996 till två decimaler |
| Avrunda små tal | `avr-avrundning:begrepp` | 3a 0,47 till en decimal | 3b 0,0638 till tre decimaler | 3c 0,0995 till två decimaler |
| Minsta och största tal | `avr-avrundning:begrepp` | 4a Du ska avrunda till hundratal. Skriv de… | 4b Du ska avrunda till hundratal. Skriv de… | 4c Du ska avrunda till en decimal. Skriv d… |
| Hitta felet | `avr-avrundning:begrepp` | 5a Ali avrundar 2,46 till en decimal och s… | 5b Noah avrundar 7,449 till en decimal och… | 5c Lina avrundar 19 960 till hundratal och… |
| Beräkna och avrunda | `avr-avrundning:begrepp` | 6a 13 / 3 avrundat till en decimal | 6b 7 / 11 avrundat till två decimaler | 6c 22 / 7 avrundat till två decimaler |
| Överslag: addition och subtraktion | `avr-overslag:rakna` | 7a 512 + 389 | 7b 6 087 − 2 912 | 7c 4,85 + 12,1 + 7,96 |
| Överslag: multiplikation och division | `avr-overslag:rakna` | 8a 38 · 21 | 8b 6,2 · 49 · 8c 4 175 / 9,8 | 8d 0,52 · 1 980 |
| Räcker pengarna? | `avr-overslag:rakna` | 9a 38 + 54 | 9b 129 + 87 + 162 + 98 | 9c 9 · 49,90 |
| Sätt ut decimaltecknet | `avr-overslag:rakna` | 10a 3,1 · 2 = 62 | 10b 5,3 · 4,1 = 2173 | 10c 9,45 / 0,35 = 270 |
| – | Gällande siffror (S8 1.2:34, 1.2:37) | – | – | stryks: provet avrundar till decimaler, inte till gällande siffror; typen saknas i sjuan och i åttans blad |
| – | Välj lämplig överslagsräkning + förklara (JJ 251) | – | – | stryks: förklara är fritext |

Böckernas typer för den här delen står i analysfilen.

## Momenten (staplarna)

| Moment | Löv |
|---|---|
| Avrundning | `avr-avrundning:begrepp` |
| Överslagsräkning | `avr-overslag:rakna` |

---

## Uppgifterna

### Avrunda hela tal

**1** Avrunda talet. [S8 1.2:32, S8 1.2:33, S8 KT2, II D11, OO D15, KK TM31–34] ‹avr-avrundning:begrepp›

a) 73 586 till tiotal   ____

b) 73 586 till hundratal   ____

c) 73 586 till tusental   ____

d) 349 951 till hundratal   ____

### Avrunda decimaltal

**2** Avrunda talet. [S8 1.2:32, S8 1.2:39, S8 R2:18, II D12, JJ KT23] ‹avr-avrundning:begrepp›

a) 6,2839 till heltal   ____

b) 6,2839 till en decimal   ____

c) 6,2839 till två decimaler   ____

d) 4,996 till två decimaler   ____

### Avrunda små tal

**3** Avrunda talet. [S8 1.2:33, LL 2206, MM KT4, NN 300–302] ‹avr-avrundning:begrepp›

a) 0,47 till en decimal   ____

b) 0,0638 till tre decimaler   ____

c) 0,0995 till två decimaler   ____

### Minsta och största tal

**4** Skriv talet. [S8 1.2:38, LL 2207, KK TM35, KK B8, JJ BL80] ‹avr-avrundning:begrepp›

a) Du ska avrunda till hundratal. Skriv det minsta heltalet som avrundas till 800.   ____

b) Du ska avrunda till hundratal. Skriv det största heltalet som avrundas till 800.   ____

c) Du ska avrunda till en decimal. Skriv det minsta talet med två decimaler som avrundas till 3,4.   ____

### Hitta felet

**5** Hitta felet. [S8 1.2:31, LL T2:2-3, HH 234, OO B71] ‹avr-avrundning:begrepp›

a) Ali avrundar 2,46 till en decimal och skriver 2,4. Vilket är det rätta svaret?   ____

b) Noah avrundar 7,449 till en decimal och skriver 7,449 ≈ 7,45 ≈ 7,5. Vilket är det rätta svaret?   ____

c) Lina avrundar 19 960 till hundratal och skriver 19 100. Vilket är det rätta svaret?   ____

### Beräkna och avrunda

**6** Beräkna och avrunda. [S8 1.2:30, S8 1.2:36, II B53, JJ 249] ‹avr-avrundning:begrepp›

a) 13 / 3 avrundat till en decimal   ____

b) 7 / 11 avrundat till två decimaler   ____

c) 22 / 7 avrundat till två decimaler   ____

### Överslag: addition och subtraktion

**7** Gör en överslagsräkning. [MY 82a, MY 83b, MY 90, KK TM36, JJ 253] ‹avr-overslag:rakna›

a) 512 + 389 ≈ ____

b) 6 087 − 2 912 ≈ ____

c) 4,85 + 12,1 + 7,96 ≈ ____

### Överslag: multiplikation och division

**8** Gör en överslagsräkning. [MY 82b, MY 84, MY 91, MY 93, NN 303, NN 304] ‹avr-overslag:rakna›

a) 38 · 21 ≈ ____

b) 6,2 · 49 ≈ ____

c) 4 175 / 9,8 ≈ ____

d) 0,52 · 1 980 ≈ ____

### Räcker pengarna?

**9** Ungefär hur mycket kostar det? Gör en överslagsräkning. [MY 85, MY 86, MY 94, PP 1715, MM M3:5] ‹avr-overslag:rakna›

a) Du har 100 kr. Du köper två varor för 38 kr och 54 kr.   38 + 54 ≈ ____

b) Du har 500 kr. Du köper fyra varor för 129 kr, 87 kr, 162 kr och 98 kr.   129 + 87 + 162 + 98 ≈ ____

c) Du köper 9 burkar som kostar 49,90 kr styck.   9 · 49,90 ≈ ____

### Sätt ut decimaltecknet

**10** Beräkningarna är inte rätt utförda. Sätt ut decimaltecknet på rätt ställe. [S8 1.2:10, JJ KT24, MM KT12] ‹avr-overslag:rakna›

a) 3,1 · 2 = 62   ____

b) 5,3 · 4,1 = 2173   ____

c) 9,45 / 0,35 = 270   ____

---

## Facit

**1** a) 73 590  (form: tal; 0 decimaler, avrundningsregeln)   b) 73 600  (form: tal; 0 decimaler, avrundningsregeln)   c) 74 000  (form: tal; 0 decimaler, avrundningsregeln)   d) 350 000  (form: tal; 0 decimaler, avrundningsregeln)

**2** a) 6  (form: tal; 0 decimaler, avrundningsregeln)   b) 6,3  (form: tal; 1 decimal, avrundningsregeln)   c) 6,28  (form: tal; 2 decimaler, avrundningsregeln)   d) 5,00  (form: tal; 2 decimaler, avrundningsregeln)

**3** a) 0,5  (form: tal; 1 decimal, avrundningsregeln)   b) 0,064  (form: tal; 3 decimaler, avrundningsregeln)   c) 0,10  (form: tal; 2 decimaler, avrundningsregeln)

**4** a) 750  (form: tal)   b) 849  (form: tal)   c) 3,35  (form: tal)

**5** a) 2,5  (form: tal; 1 decimal, avrundningsregeln)   b) 7,4  (form: tal; 1 decimal, avrundningsregeln)   c) 20 000  (form: tal; 0 decimaler, avrundningsregeln)

**6** a) 4,3  (form: tal; 1 decimal, avrundningsregeln)   b) 0,64  (form: tal; 2 decimaler, avrundningsregeln)   c) 3,14  (form: tal; 2 decimaler, avrundningsregeln)

**7** a) 512 + 389 ≈ 500 + 400 = 900  (form: tal; godtas: 800–1000, med ett led med avrundade tal före svaret; exakt 901; overslag: true)   b) 6 087 − 2 912 ≈ 6000 − 3000 = 3000  (form: tal; godtas: 2800–3400, med ett led med avrundade tal före svaret; exakt 3175; overslag: true)   c) 4,85 + 12,1 + 7,96 ≈ 5 + 12 + 8 = 25  (form: tal; godtas: 23–27, med ett led med avrundade tal före svaret; exakt 24,91; overslag: true)

**8** a) 38 · 21 ≈ 40 · 20 = 800  (form: tal; godtas: 700–900, med ett led med avrundade tal före svaret; exakt 798; overslag: true)   b) 6,2 · 49 ≈ 6 · 50 = 300  (form: tal; godtas: 270–330, med ett led med avrundade tal före svaret; exakt 303,8; overslag: true)   c) 4 175 / 9,8 ≈ 4000 / 10 = 400  (form: tal; godtas: 380–450, med ett led med avrundade tal före svaret; exakt ≈ 426,02; overslag: true)   d) 0,52 · 1 980 ≈ 0,5 · 2000 = 1000  (form: tal; godtas: 900–1100, med ett led med avrundade tal före svaret; exakt 1029,6; overslag: true)

**9** a) 38 + 54 ≈ 40 + 50 = 90  (form: tal; godtas: 80–100, med ett led med avrundade tal före svaret; exakt 92; overslag: true)   b) 129 + 87 + 162 + 98 ≈ 130 + 90 + 160 + 100 = 480  (form: tal; godtas: 440–520, med ett led med avrundade tal före svaret; exakt 476; overslag: true)   c) 9 · 49,90 ≈ 10 · 50 = 500  (form: tal; godtas: 430–520, med ett led med avrundade tal före svaret; exakt 449,1; overslag: true)

**10** a) 6,2  (form: tal)   b) 21,73  (form: tal)   c) 27  (form: tal)

---

## Kontroll med skript

- Facit: varje svar är räknat med exakta bråk ur uppgiftens uttryck (potenser, tiopotenser och kvadratrötter exakt). Varje led i facits kedjor har uttryckets värde. Där mellanledsregeln gäller har ett led fler räknetecken än uppgiften; där metodledsregeln gäller står minst ett led med räknetecken före svaret. Luckorna är kontrollerade genom insättning, talföljderna på samma steg. Överslagens tal är avrundade enligt överslagsregeln, och både ledet och det exakta svaret ligger i intervallet. Avrundningarna har rätt antal decimaler. Svarsformerna är kontrollerade (grundpotensform: 1 ≤ koefficienten < 10; potens: en bas och en exponent; primtalsfaktorer: primtal som baser, varje bas en gång). Svaren som räknas fram ur ett villkor (siffrorna, delbarheten, primtalen, talgåtan, minsta och största tal) är hittade med en genomsökning av alla tal.
- Fel: inga.
- Stegringen: varje avsnitt börjar med grund, har en eller två på provnivå och högst en svårare, i den ordningen (kontrollerat).
- Uttrycken: inget finns i repot i övrigt (sjuans plugg, åttans och nians blad, banker och test, provet Taluppfattning; 12421 uttryck) eller två gånger i de åtta böckerna, A och B räknade var för sig. Faktoriseringstalen finns inte i sjuans bok 1.
- A mot B: samma typer, samma ordning, samma antal deluppgifter, samma stegring, samma svarsformer och samma märkning (kontrollerat).


## 4 Avvikelser och förslag (byggs inte innan du godkänt)

1. Inga nya komponenter. Formen är sjuans bok 5.
2. **Uppgift 6** (beräkna och avrunda en kvot) räknas utan miniräknare; kvoterna är valda så att en kort division räcker.
3. **Uppgift 9** har tre deluppgifter med överslag i ett sammanhang; uttrycket står i deluppgiften, som i sjuans uppgift 8.
4. Gemensamma punkter står i analysfilens avsnitt 4.
