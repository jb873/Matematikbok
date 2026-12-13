<!--
KÄLLA: taluppfattningschatten 2026-12-13, Plugg till slutprov åk 8 Taluppfattning (plugg-slutprov-ak8-taluppfattning-8-problemlosning). Facit kontrollräknat av ramverkschatten 2026-12-13: 288 kedjor och svar med skript (potenser, tiopotenser, grundpotensform, kvadratrötter exakt), bok 6–7 (gamla bok 6) och problemlösningen för hand. Fel: inga.
ÄNDRINGAR (ramverkschatten): gamla bok 6 delad i bok 6 Potenser (avsnitt 1–6 och primtalsfaktorer) och bok 7 Tiopotenser och kvadratrötter (avsnitt 7–15), uppgifterna omnumrerade, inget innehåll ändrat; gamla bok 7 Problemlösning är nu bok 8 (Joachims beslut 2026-12-13). "av sju" ändrat till "av åtta".
PLACERING: doc/innehall/plugg-slutprov-ak8-taluppfattning-8-problemlosning.md
-->

# Plugg till slutprov åk 8 · Taluppfattning · 8 Problemlösning · variant A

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
| Addition och subtraktion | `sub-problem:problem` | 1a Du köper en bok för 149 kr och en penna… | 1b Du köper tre varor för 42,50 kr, 17,90… | 1c Ett tåg avgår 13.48 och kommer fram 16.… |
| Multiplikation och division | `mult-problem:problem` | 2a En biljett kostar 45 kr. Vad kostar 6 b… | 2b Ost kostar 160 kr per kg. Vad kostar 0,… · 2c Hur många flaskor på 0,33 liter kan man… | 2d Ett paket med 1 000 ark kostar 85 kr. V… |
| Negativa tal | `neg-rakna:addsub` | 3a Temperaturen är −5 °C. Den stiger 8 gra… | 3b Temperaturen var 6 °C på dagen och −9 °… | 3c Under fyra nätter var temperaturen −3 °… |
| Prioriteringsregeln | `prio-prioritering:rakna` | 4a Lisa köper 4 bullar för 12 kr styck och… | 4b Ali köper 3 glassar för 22 kr styck och… | 4c En klass på 26 elever betalar 35 kr var… |
| Avrundning och överslag | `avr-avrundning:begrepp` | 5a Tre vänner delar 100 kr lika. Hur mycke… | 5b En bil körde 37 mil och drog 26 liter b… | 5c 21 · 395 |
| Potenser och kvadratrötter | `pot-begrepp:evaluera` | 6a En kvadrat har sidan 9 cm. Hur stor är… | 6b En kvadratisk gräsmatta har arean 144 m… · 6c Antalet bakterier fördubblas varje timm… | 6d Ett papper är 0,1 mm tjockt. Det viks p… |
| Tiopotenser och grundpotensform | `gp-rakna:multdiv` | 7a Sveriges befolkning är ungefär 10 600 0… | 7b Ljuset färdas 3 · 10⁵ km på en sekund.… · 7c Ett hårstrå är 0,00008 m tjockt. Skriv… | 7d Jorden har ungefär 8 · 10⁹ invånare. La… |
| Flera steg | `div-problem:problem` | 8a En skola köper 12 lådor med 24 pennor i… | 8b En klass med 25 elever samlar in 4 500… | 8c Ett mobilabonnemang kostar 149 kr per m… |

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

a) Du köper en bok för 149 kr och en penna för 24 kr. Hur mycket betalar du?   ____

b) Du köper tre varor för 42,50 kr, 17,90 kr och 36,75 kr. Du betalar med 200 kr. Hur mycket får du tillbaka?   ____

c) Ett tåg avgår 13.48 och kommer fram 16.12. Hur många minuter tar resan?   ____

### Multiplikation och division

**2** Lös uppgiften. [S8 1.2:11, S8 1.2:21, MY 52, MY 55, LL 2185, PP 1732] ‹mult-problem:problem›

a) En biljett kostar 45 kr. Vad kostar 6 biljetter?   ____

b) Ost kostar 160 kr per kg. Vad kostar 0,45 kg ost?   ____

c) Hur många flaskor på 0,33 liter kan man fylla med 9,9 liter saft?   ____

d) Ett paket med 1 000 ark kostar 85 kr. Vad kostar 40 ark?   ____

### Negativa tal

**3** Lös uppgiften. [S8 1.3:9, S8 1.3:40, S8 1.3:67, P8 10, P8 76, MY 324] ‹neg-rakna:addsub›

a) Temperaturen är −5 °C. Den stiger 8 grader. Vilken temperatur blir det? Svara i °C.   ____

b) Temperaturen var 6 °C på dagen och −9 °C på natten. Hur många grader sjönk temperaturen?   ____

c) Under fyra nätter var temperaturen −3 °C, −7 °C, −2 °C och −8 °C. Vilken var medeltemperaturen? Svara i °C.   ____

### Prioriteringsregeln

**4** Lös uppgiften. [MY 128a, MY 143a, JJ BL25, LL 2151–2154] ‹prio-prioritering:rakna›

a) Lisa köper 4 bullar för 12 kr styck och en dricka för 18 kr. Hur mycket betalar hon?   ____

b) Ali köper 3 glassar för 22 kr styck och 2 läsk för 15 kr styck. Han betalar med 200 kr. Hur mycket får han tillbaka?   ____

c) En klass på 26 elever betalar 35 kr var för en utflykt. Bussen kostar 650 kr. Resten går till inträde, som kostar lika mycket för alla. Vad kostar ett inträde?   ____

### Avrundning och överslag

**5** Lös uppgiften. [MY 63, MY 107, MY 113, NN 313, JJ 247, PP 1716] ‹avr-avrundning:begrepp›

a) Tre vänner delar 100 kr lika. Hur mycket får var och en? Avrunda till hela kronor.   ____

b) En bil körde 37 mil och drog 26 liter bensin. Hur många liter drog den per mil? Avrunda till två decimaler.   ____

c) Ungefär hur mycket kostar 21 böcker som kostar 395 kr styck? Gör en överslagsräkning.   21 · 395 ≈ ____

### Potenser och kvadratrötter

**6** Lös uppgiften. [P8 132, P8 133, MY 237, åk8 Kvadratrötter] ‹pot-begrepp:evaluera›

a) En kvadrat har sidan 9 cm. Hur stor är arean? Svara i cm².   ____

b) En kvadratisk gräsmatta har arean 144 m². Hur lång är sidan? Svara i m.   ____

c) Antalet bakterier fördubblas varje timme. Från början finns 1 bakterie. Hur många finns det efter 10 timmar?   ____

d) Ett papper är 0,1 mm tjockt. Det viks på mitten 7 gånger. Hur tjock blir bunten? Svara i mm.   ____

### Tiopotenser och grundpotensform

**7** Lös uppgiften. [MY 252, MY 254, MY 290, MY 291, MY 293, P8 167, P8 173, YN 134, YN 138] ‹gp-rakna:multdiv›

a) Sveriges befolkning är ungefär 10 600 000. Skriv talet i grundpotensform.   ____

b) Ljuset färdas 3 · 10⁵ km på en sekund. Hur långt färdas det på 2 · 10³ sekunder? Svara i grundpotensform.   ____

c) Ett hårstrå är 0,00008 m tjockt. Skriv tjockleken i meter i grundpotensform.   ____

d) Jorden har ungefär 8 · 10⁹ invånare. Landytan är ungefär 1,5 · 10⁸ km². Hur många invånare är det per km²? Avrunda till heltal.   ____

### Flera steg

**8** Lös uppgiften. [JJ BL44, JJ BL54, MY 140, MY 164, MM M4:13, NN 140] ‹div-problem:problem›

a) En skola köper 12 lådor med 24 pennor i varje. 50 pennor delas ut. Hur många pennor är kvar?   ____

b) En klass med 25 elever samlar in 4 500 kr. En tredjedel går till en resa. Resten delas lika mellan eleverna. Hur mycket får varje elev?   ____

c) Ett mobilabonnemang kostar 149 kr per månad och 0,49 kr per sms. Under ett år skickar Ali 400 sms. Hur mycket betalar han för hela året?   ____

---

## Facit

**1** a) 173  (form: tal)   b) 102,85  (form: tal)   c) 144  (form: tal; 16.12 − 13.48 = 2 h 24 min)

**2** a) 270  (form: tal)   b) 72  (form: tal)   c) 30  (form: tal)   d) 3,4  (form: tal)

**3** a) 3  (form: tal)   b) 15  (form: tal)   c) −5  (form: tal)

**4** a) 66  (form: tal)   b) 104  (form: tal)   c) 10  (form: tal)

**5** a) 33  (form: tal; 0 decimaler, avrundningsregeln)   b) 0,70  (form: tal; 2 decimaler, avrundningsregeln)   c) 21 · 395 ≈ 20 · 400 = 8000  (form: tal; godtas: 7500–8400, med ett led med avrundade tal före svaret; exakt 8295; overslag: true)

**6** a) 81  (form: tal)   b) 12  (form: tal)   c) 1024  (form: tal; godtas också 2¹⁰)   d) 12,8  (form: tal)

**7** a) 1,06 · 10⁷  (form: grundpotensform)   b) 6 · 10⁸  (form: grundpotensform)   c) 8 · 10⁻⁵  (form: grundpotensform)   d) 53  (form: tal; 0 decimaler, avrundningsregeln)

**8** a) 238  (form: tal)   b) 120  (form: tal)   c) 1984  (form: tal)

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
