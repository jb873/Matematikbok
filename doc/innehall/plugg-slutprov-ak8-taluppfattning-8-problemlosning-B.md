<!--
KÄLLA: taluppfattningschatten 2026-12-13, Plugg till slutprov åk 8 Taluppfattning (plugg-slutprov-ak8-taluppfattning-8-problemlosning-B). Facit kontrollräknat av ramverkschatten 2026-12-13: 288 kedjor och svar med skript (potenser, tiopotenser, grundpotensform, kvadratrötter exakt), bok 6–7 (gamla bok 6) och problemlösningen för hand. Fel: inga.
ÄNDRINGAR (ramverkschatten): gamla bok 6 delad i bok 6 Potenser (avsnitt 1–6 och primtalsfaktorer) och bok 7 Tiopotenser och kvadratrötter (avsnitt 7–15), uppgifterna omnumrerade, inget innehåll ändrat; gamla bok 7 Problemlösning är nu bok 8 (Joachims beslut 2026-12-13). "av sju" ändrat till "av åtta".
PLACERING: doc/innehall/plugg-slutprov-ak8-taluppfattning-8-problemlosning-B.md
-->

# Plugg till slutprov åk 8 · Taluppfattning · 8 Problemlösning · variant B

Variant B har samma typer, samma ordning, samma stegring, samma svarsformer och samma märkning (`mellanled`, `metodled`) som variant A, med nya tal.

Bok 8 av åtta i Plugg till slutprov åk 8, del 1 Taluppfattning. Den testar lästal över hela taluppfattningen, också potenser och grundpotensform. Analysen av böckerna står i `plugg-slutprov-ak8-taluppfattning-analys.md`.

- **Formen:** repetitionsprovets bok och fria ruta (KONVENTIONER, REPETITIONSPROV), som sjuans plugg. En ruta per deluppgift, inga givna mellanled, inga svarsrader och ingen kontrollknapp. Rättas vid avslut.
- **Rättningen:** slutsvaret med provbyggarens rättning (likvärdiga svar godtas). Mellanledsregeln (`mellanled: true`) och metodledsregeln (`metodled: true`) där facit är märkt och uppgiften säger "Beräkna. Skriv mellanleden.", överslagsregeln vid "Gör en överslagsräkning" och avrundningsregeln där uppgiften säger hur svaret ska avrundas.
- **Svarsformen** står per deluppgift i facit (`form`): tal, ord, potens, grundpotensform eller primtalsfaktorer i potensform. Rätt värde i fel form är fel.
- **Stegringen:** varje avsnitt börjar med en grundläggande deluppgift (ett steg, enkla tal), sedan en eller två på provets nivå och sist högst en svårare. Raden per avsnitt står i Täckning.
- **Potenser** skrivs med upphöjt tal (2³), grundpotensform som 4,7 · 10⁵.
- **Talen** är nya: inga uttryck finns i sjuans plugg, i åttans blad, banker eller test, eller två gånger i de åtta böckerna (avsnittet Kontroll).

## Täckning

| Avsnitt | Löv | Grund | Provnivå | Svårare |
|---|---|---|---|---|
| Addition och subtraktion | `sub-problem:problem` | 1a Du köper en tröja för 238 kr och en mös… | 1b Du köper tre varor för 28,90 kr, 45,50… | 1c En buss avgår 10.37 och kommer fram 13.… |
| Multiplikation och division | `mult-problem:problem` | 2a En biljett kostar 55 kr. Vad kostar 7 b… | 2b Skinka kostar 240 kr per kg. Vad kostar… · 2c Hur många glas på 0,15 liter kan man fy… | 2d Ett paket med 1 000 pappersmuggar kosta… |
| Negativa tal | `neg-rakna:addsub` | 3a Temperaturen är −6 °C. Den stiger 9 gra… | 3b Temperaturen var 4 °C på dagen och −11… | 3c Under fyra nätter var temperaturen −5 °… |
| Prioriteringsregeln | `prio-prioritering:rakna` | 4a Sam köper 5 bullar för 14 kr styck och… | 4b Mira köper 4 glassar för 18 kr styck oc… | 4c En klass på 24 elever betalar 40 kr var… |
| Avrundning och överslag | `avr-avrundning:begrepp` | 5a Sex vänner delar 250 kr lika. Hur mycke… | 5b En bil körde 43 mil och drog 31 liter b… | 5c 19 · 305 |
| Potenser och kvadratrötter | `pot-begrepp:evaluera` | 6a En kvadrat har sidan 11 cm. Hur stor är… | 6b En kvadratisk altan har arean 169 m². H… · 6c Antalet celler fördubblas varje dygn. F… | 6d Ett papper är 0,1 mm tjockt. Det viks p… |
| Tiopotenser och grundpotensform | `gp-rakna:multdiv` | 7a Norges befolkning är ungefär 5 600 000.… | 7b En satellit färdas 8 · 10³ m på en seku… · 7c Ett sandkorn väger 0,00006 kg. Skriv vi… | 7d Ett land har ungefär 6 · 10⁷ invånare.… |
| Flera steg | `div-problem:problem` | 8a En skola köper 15 lådor med 32 kritor i… | 8b En klass med 24 elever samlar in 3 600… | 8c Ett abonnemang kostar 179 kr per månad… |

Böckernas typer för den här delen står i analysfilen.

## Momenten (staplarna)

| Moment | Löv |
|---|---|
| Addition och subtraktion | `sub-problem:problem` |
| Multiplikation och division | `mult-problem:problem` |
| Negativa tal | `neg-rakna:addsub` |
| Prioriteringsregeln | `prio-prioritering:rakna` |
| Avrundning och överslag | `avr-avrundning:begrepp` |
| Potenser och kvadratrötter | `pot-begrepp:evaluera` |
| Tiopotenser och grundpotensform | `gp-rakna:multdiv` |
| Flera steg | `div-problem:problem` |

---

## Uppgifterna

### Addition och subtraktion

**1** Lös uppgiften. [S8 1.3 Räkna med tid, QQ B13, QQ B14, JJ BL15] ‹sub-problem:problem›

a) Du köper en tröja för 238 kr och en mössa för 59 kr. Hur mycket betalar du?   ____

b) Du köper tre varor för 28,90 kr, 45,50 kr och 19,75 kr. Du betalar med 200 kr. Hur mycket får du tillbaka?   ____

c) En buss avgår 10.37 och kommer fram 13.05. Hur många minuter tar resan?   ____

### Multiplikation och division

**2** Lös uppgiften. [S8 1.2:11, S8 1.2:21, MY 52, MY 55, LL 2185, PP 1732] ‹mult-problem:problem›

a) En biljett kostar 55 kr. Vad kostar 7 biljetter?   ____

b) Skinka kostar 240 kr per kg. Vad kostar 0,35 kg skinka?   ____

c) Hur många glas på 0,15 liter kan man fylla med 4,5 liter juice?   ____

d) Ett paket med 1 000 pappersmuggar kostar 95 kr. Vad kostar 60 muggar?   ____

### Negativa tal

**3** Lös uppgiften. [S8 1.3:9, S8 1.3:40, S8 1.3:67, P8 10, P8 76, MY 324] ‹neg-rakna:addsub›

a) Temperaturen är −6 °C. Den stiger 9 grader. Vilken temperatur blir det? Svara i °C.   ____

b) Temperaturen var 4 °C på dagen och −11 °C på natten. Hur många grader sjönk temperaturen?   ____

c) Under fyra nätter var temperaturen −5 °C, −1 °C, −9 °C och −4 °C. Vilken var medeltemperaturen? Svara i °C.   ____

### Prioriteringsregeln

**4** Lös uppgiften. [MY 128a, MY 143a, JJ BL25, LL 2151–2154] ‹prio-prioritering:rakna›

a) Sam köper 5 bullar för 14 kr styck och en dricka för 16 kr. Hur mycket betalar han?   ____

b) Mira köper 4 glassar för 18 kr styck och 3 läsk för 12 kr styck. Hon betalar med 200 kr. Hur mycket får hon tillbaka?   ____

c) En klass på 24 elever betalar 40 kr var för en utflykt. Bussen kostar 720 kr. Resten går till inträde, som kostar lika mycket för alla. Vad kostar ett inträde?   ____

### Avrundning och överslag

**5** Lös uppgiften. [MY 63, MY 107, MY 113, NN 313, JJ 247, PP 1716] ‹avr-avrundning:begrepp›

a) Sex vänner delar 250 kr lika. Hur mycket får var och en? Avrunda till hela kronor.   ____

b) En bil körde 43 mil och drog 31 liter bensin. Hur många liter drog den per mil? Avrunda till två decimaler.   ____

c) Ungefär hur mycket kostar 19 lampor som kostar 305 kr styck? Gör en överslagsräkning.   19 · 305 ≈ ____

### Potenser och kvadratrötter

**6** Lös uppgiften. [P8 132, P8 133, MY 237, åk8 Kvadratrötter] ‹pot-begrepp:evaluera›

a) En kvadrat har sidan 11 cm. Hur stor är arean? Svara i cm².   ____

b) En kvadratisk altan har arean 169 m². Hur lång är sidan? Svara i m.   ____

c) Antalet celler fördubblas varje dygn. Från början finns 1 cell. Hur många finns det efter 9 dygn?   ____

d) Ett papper är 0,1 mm tjockt. Det viks på mitten 6 gånger. Hur tjock blir bunten? Svara i mm.   ____

### Tiopotenser och grundpotensform

**7** Lös uppgiften. [MY 252, MY 254, MY 290, MY 291, MY 293, P8 167, P8 173, YN 134, YN 138] ‹gp-rakna:multdiv›

a) Norges befolkning är ungefär 5 600 000. Skriv talet i grundpotensform.   ____

b) En satellit färdas 8 · 10³ m på en sekund. Hur långt färdas den på 4 · 10⁴ sekunder? Svara i grundpotensform.   ____

c) Ett sandkorn väger 0,00006 kg. Skriv vikten i kg i grundpotensform.   ____

d) Ett land har ungefär 6 · 10⁷ invånare. Landytan är ungefär 4,5 · 10⁵ km². Hur många invånare är det per km²? Avrunda till heltal.   ____

### Flera steg

**8** Lös uppgiften. [JJ BL44, JJ BL54, MY 140, MY 164, MM M4:13, NN 140] ‹div-problem:problem›

a) En skola köper 15 lådor med 32 kritor i varje. 80 kritor delas ut. Hur många kritor är kvar?   ____

b) En klass med 24 elever samlar in 3 600 kr. En fjärdedel går till en resa. Resten delas lika mellan eleverna. Hur mycket får varje elev?   ____

c) Ett abonnemang kostar 179 kr per månad och 0,39 kr per sms. Under ett år skickar Moa 500 sms. Hur mycket betalar hon för hela året?   ____

---

## Facit

**1** a) 297  (form: tal)   b) 105,85  (form: tal)   c) 148  (form: tal; 13.05 − 10.37 = 2 h 28 min)

**2** a) 385  (form: tal)   b) 84  (form: tal)   c) 30  (form: tal)   d) 5,7  (form: tal)

**3** a) 3  (form: tal)   b) 15  (form: tal)   c) −4,75  (form: tal)

**4** a) 86  (form: tal)   b) 92  (form: tal)   c) 10  (form: tal)

**5** a) 42  (form: tal; 0 decimaler, avrundningsregeln)   b) 0,72  (form: tal; 2 decimaler, avrundningsregeln)   c) 19 · 305 ≈ 20 · 300 = 6000  (form: tal; godtas: 5500–6200, med ett led med avrundade tal före svaret; exakt 5795; overslag: true)

**6** a) 121  (form: tal)   b) 13  (form: tal)   c) 512  (form: tal; godtas också 2⁹)   d) 6,4  (form: tal)

**7** a) 5,6 · 10⁶  (form: grundpotensform)   b) 3,2 · 10⁸  (form: grundpotensform)   c) 6 · 10⁻⁵  (form: grundpotensform)   d) 133  (form: tal; 0 decimaler, avrundningsregeln)

**8** a) 400  (form: tal)   b) 112,5  (form: tal)   c) 2343  (form: tal)

---

## Kontroll med skript

- Facit: varje svar är räknat med exakta bråk ur uppgiftens uttryck (potenser, tiopotenser och kvadratrötter exakt). Varje led i facits kedjor har uttryckets värde. Där mellanledsregeln gäller har ett led fler räknetecken än uppgiften; där metodledsregeln gäller står minst ett led med räknetecken före svaret. Luckorna är kontrollerade genom insättning, talföljderna på samma steg. Överslagens tal är avrundade enligt överslagsregeln, och både ledet och det exakta svaret ligger i intervallet. Avrundningarna har rätt antal decimaler. Svarsformerna är kontrollerade (grundpotensform: 1 ≤ koefficienten < 10; potens: en bas och en exponent; primtalsfaktorer: primtal som baser, varje bas en gång). Svaren som räknas fram ur ett villkor (siffrorna, delbarheten, primtalen, talgåtan, minsta och största tal) är hittade med en genomsökning av alla tal.
- Fel: inga.
- Stegringen: varje avsnitt börjar med grund, har en eller två på provnivå och högst en svårare, i den ordningen (kontrollerat).
- Uttrycken: inget finns i repot i övrigt (sjuans plugg, åttans och nians blad, banker och test, provet Taluppfattning; 12421 uttryck) eller två gånger i de åtta böckerna, A och B räknade var för sig. Faktoriseringstalen finns inte i sjuans bok 1.
- A mot B: samma typer, samma ordning, samma antal deluppgifter, samma stegring, samma svarsformer och samma märkning (kontrollerat).


## 4 Avvikelser och förslag (byggs inte innan du godkänt)

1. **Lästalen** rättas på slutsvaret, som sjuans bok 6. Enheten godtas med och utan (`svarEnhet`).
2. **Avsnitt 7 a–c och 6 c** har svar i grundpotensform eller som potens. Se analysfilens punkt 1 och 3.
3. **Tiden (avsnitt 1 c)** står som 13.48; svaret är minuter.
4. Gemensamma punkter står i analysfilens avsnitt 4.
