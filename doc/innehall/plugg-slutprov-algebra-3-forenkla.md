<!--
KÄLLA: Code 2026-12-17, stegringen i åk 7:s Terminsprov Uttryck/Mönster/Förenkla/Ekvationer/Problemlösning (plugg-slutprov-algebra-3-forenkla-v3.md). Facit kontrollräknat av ramverkschatten 2026-12-17 med sympy: 219 förenklingar, insättningar och kedjor mot uppgiften, 278 ekvations- och uträkningsrader, ekvationsbokens 112 rader (första raden = uppgiften, sista x = …), talföljderna och de nya problemlösningssvaren. Fel: inga.
ÄNDRINGAR: inga. Ersätter bokens tidigare innehållsfil.
PLACERING: doc/innehall/plugg-slutprov-algebra-3-forenkla.md
-->

# Plugg till slutprov · Algebra · 3 Förenkla uttryck · variant A

Bok 3 av fem i Plugg till slutprov, del 3 Algebra. Analysen står i `plugg-slutprov-algebra-analys.md`.

- **Formen:** repetitionsprovets bok och fria ruta, en ruta per deluppgift. Inga mellanledsrutor, inga svarsrader och inga stödmeningar. Vad rutan behöver kunna för algebra står i avsnitt 4.
- **Svarsformen** står i facit där den behövs (`form`): uttryck, förenklat uttryck, tal eller ekvationsrader.
- **Stegringen:** varje avsnitt börjar med en grundläggande uppgift (ett steg, enkla tal), sedan uppgifter på provets nivå och sist högst en svårare. Raden per uppgift står i Täckning.
- **Uppgiftstexterna** säger vad eleven ska göra och med vilken metod: "Förenkla. Räkna ihop x-termerna.", "Förenkla. Multiplicera eller dividera talen och behåll x.", "Förenkla. Samla termerna med samma variabel och siffertermerna var för sig.", "Förenkla. Räkna med tecknet framför varje term.", "Förenkla först och sätt sedan in talet.", "Skriv ett uttryck för omkretsen och förenkla det.".
- **Talen** i de nya uppgifterna är nya: inga uttryck, talföljder eller ekvationer finns i k3:s blad, banker eller test, i någon annan Terminsprovbok (åk 7 och åk 8) eller i bokens förra version (avsnittet Kontroll).

## Täckning

Stegringen per uppgift (KONVENTIONER, STEGRINGEN I TERMINSPROVET): först grund (ett steg, enkla tal), sedan provnivå, sist högst en svårare. (ny) = tillagd i v3.

| Avsnitt, uppgift | Löv | Grund | Provnivå | Svårare |
|---|---|---|---|---|
| Samma variabel, uppgift 1 | `alg-samla:rakna` | 1a 4x + 5x (ny) | 1b x + x + x + x + x + x + x + x; 1c 17x − x | 1d 8x + 5x − 3x |
| Samma variabel, uppgift 2 | `alg-samla-faktor:rakna` | 2a 6 · 3x | 2b 4x · 6 | 2c 18x/6 |
| Siffertermer och två variabler, uppgift 3 | `alg-samla:rakna` | 3a 2x + 7 + 4x (ny) | 3b 6x + 9 + 2x + 5; 3c 4x + 7 + 3x − 10; 3d 3x + 5y + 4x − 2y | 3e 2x + 6y + 8 + 5x − 9y − 3 |
| Negativa termer och decimaltal, uppgift 4 | `alg-samla:rakna` | 4a 5x − 11x | 4b 0,6x + 1,7x | 4c 7 + 2x − 6x |
| Förenkla och beräkna, uppgift 5 | `alg-samla:rakna`, `alg-berakna:rakna` | 5a Förenkla. 9x + 3x (ny); 5b Sätt in x = 4 i det förenklade uttrycket och beräkna. Skriv me … (ny) | – | – |
| Förenkla och beräkna, uppgift 6 | `alg-samla:rakna`, `alg-berakna:rakna` | – | 6a Förenkla. 2x + 9 + 6x − 4; 6b Beräkna värdet av det förenklade uttrycket när x = 5. Skriv me … | – |
| Tillämpning, uppgift 7 | `alg-skriva:kommunikation`, `alg-samla:rakna` | 7a Skriv ett uttryck för omkretsen. (ny); 7b Förenkla uttrycket. (ny) | – | – |
| Tillämpning, uppgift 8 | `alg-skriva:kommunikation`, `alg-samla:rakna` | – | 8a Skriv ett uttryck för omkretsen.; 8b Förenkla uttrycket. | – |

**Strukna typer** (som förut):

| Metod (löv och typ) | Uppgift | Kommentar |
|---|---|---|
| M4 Teckna och förenkla vikt och pris | – | stryks: samma metod som uppgift 6 |
| N1–N5 negativa tal | – | stryks: prövas i del 1 Taluppfattning (bok 4) |
| S1 Skilja variabeltermer från siffertermer | – | stryks: ringa in |
| Fördjupning parenteser (alg-forenkla-parentes, alg-multiplicera-parentes) | – | stryks: fördjupning, åk 8 (inte i ordern) |

## Momenten (staplarna)

| Moment | Löv |
|---|---|
| Samma variabel | `alg-samla:rakna`, `alg-samla-faktor:rakna` |
| Siffertermer och två variabler | `alg-samla:rakna` |
| Negativa termer och decimaltal | `alg-samla:rakna` |
| Förenkla och beräkna | `alg-samla:rakna`, `alg-berakna:rakna` |
| Tillämpning | `alg-skriva:kommunikation`, `alg-samla:rakna` |

---

## Uppgifterna

### Samma variabel

**1** Förenkla. Räkna ihop x-termerna. [E s. 138; A 2092; E 66] ‹alg-samla:rakna›

a) 4x + 5x   ____

b) x + x + x + x + x + x + x + x   ____

c) 17x − x   ____

d) 8x + 5x − 3x   ____

**2** Förenkla. Multiplicera eller dividera talen och behåll x. [E 66a–f] ‹alg-samla-faktor:rakna›

a) 6 · 3x   ____

b) 4x · 6   ____

c) 18x/6   ____

### Siffertermer och två variabler

**3** Förenkla. Samla termerna med samma variabel och siffertermerna var för sig. [Förenkla steg 4–6] ‹alg-samla:rakna›

a) 2x + 7 + 4x   ____

b) 6x + 9 + 2x + 5   ____

c) 4x + 7 + 3x − 10   ____

d) 3x + 5y + 4x − 2y   ____

e) 2x + 6y + 8 + 5x − 9y − 3   ____

### Negativa termer och decimaltal

**4** Förenkla. Räkna med tecknet framför varje term. [Förenkla steg 7] ‹alg-samla:rakna›

a) 5x − 11x   ____

b) 0,6x + 1,7x   ____

c) 7 + 2x − 6x   ____

### Förenkla och beräkna

**5** Förenkla först och sätt sedan in talet. [E 79; Förenkla steg 1] ‹alg-samla:rakna, alg-berakna:rakna›

a) Förenkla. 9x + 3x   ____

b) Sätt in x = 4 i det förenklade uttrycket och beräkna. Skriv mellanleden.   ____

**6** Förenkla först och sätt sedan in talet. [E 79; Förenkla steg 4–6, uppgift 5] ‹alg-samla:rakna, alg-berakna:rakna›

a) Förenkla. 2x + 9 + 6x − 4   ____

b) Beräkna värdet av det förenklade uttrycket när x = 5. Skriv mellanleden.   ____

### Tillämpning

**7** Skriv ett uttryck för omkretsen och förenkla det. [Förenkla steg 8; K-C] ‹alg-skriva:kommunikation, alg-samla:rakna›

(Figur: en kvadrat med sidan x cm.)

a) Skriv ett uttryck för omkretsen.   ____

b) Förenkla uttrycket.   ____

**8** Skriv ett uttryck för omkretsen och förenkla det. [Förenkla steg 8; 2.4 teori; K-C] ‹alg-skriva:kommunikation, alg-samla:rakna›

(Figur: en triangel med sidorna x cm, x + 4 cm och 2x cm.)

a) Skriv ett uttryck för omkretsen.   ____

b) Förenkla uttrycket.    ____

---

## Facit

**1** a) 9x  (form: förenklat, bokstavsordning, siffertermen sist)   b) 8x  (form: förenklat, bokstavsordning, siffertermen sist)   c) 16x  (form: förenklat, bokstavsordning, siffertermen sist)   d) 10x  (form: förenklat, bokstavsordning, siffertermen sist)

**2** a) 18x  (form: förenklat, bokstavsordning, siffertermen sist)   b) 24x  (form: förenklat, bokstavsordning, siffertermen sist)   c) 3x  (form: förenklat, bokstavsordning, siffertermen sist)

**3** a) 6x + 7  (form: förenklat, bokstavsordning, siffertermen sist)   b) 8x + 14  (form: förenklat, bokstavsordning, siffertermen sist)   c) 7x − 3  (form: förenklat, bokstavsordning, siffertermen sist)   d) 7x + 3y  (form: förenklat, bokstavsordning, siffertermen sist)   e) 7x − 3y + 5  (form: förenklat, bokstavsordning, siffertermen sist)

**4** a) −6x  (form: förenklat, bokstavsordning, siffertermen sist)   b) 2,3x  (form: förenklat, bokstavsordning, siffertermen sist)   c) 7 − 4x  (form: förenklat, bokstavsordning, siffertermen sist)

**5** a) 12x  (form: förenklat, bokstavsordning, siffertermen sist)   b) 12 · 4 = 48  (metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde; insättning: avskriften med talet insatt först)

**6** a) 8x + 5  (form: förenklat, bokstavsordning, siffertermen sist)   b) 8 · 5 + 5 = 40 + 5 = 45  (mellanled: true; mellanledsregeln, ett led med fler räknetecken än uppgiften; insättning: avskriften med talet insatt först)

**7** a) x + x + x + x  (form: uttryck; likvärdiga uttryck godtas, ett ensamt tal underkänns)   b) 4x  (form: förenklat, bokstavsordning, siffertermen sist)

**8** a) x + x + 4 + 2x  (form: uttryck; likvärdiga uttryck godtas, ett ensamt tal underkänns)   b) 4x + 4  (form: förenklat, bokstavsordning, siffertermen sist)

---

## Kontroll med skript

- Facit: varje insättningskedja har uttryckets värde i varje led och första ledet är uttrycket med talet insatt; förenklade svar har samma värde som uppgiften (prövat med två värden på x och y); mönstrens uttryck ger talföljden för n = 1–4 och figurens antal för figur 1–3; talföljderna har konstant differens (eller konstant ökning av differensen i uppgiften om ökningen som växer); varje ekvationsrad har samma lösning som ekvationen och sista raden är variabeln ensam; problemlösningens svar är prövade mot texten (summa, omkrets, vinkelsumman 180°). Gamla och nya deluppgifter, A och B.
- Fel: inga.
- Dubbletter: varje ny deluppgifts uttryck, ekvation eller text söktes ordagrant (utan mellanslag) och varje talföljd som en följd med högst tolv tecken mellan talen, i 217 filer: k3:s innehållsfiler (`doc/innehall/k3-*.md`), bladen (`js/motor/blad/blad-k3-*.js`), ekvationssidan, banken (`prob-bank-ak7.js`, öva mer), de färdiga testen, alla Terminsprovböcker (innehållsfiler och data, åk 7 och åk 8) utom bokens egna filer.
- Träffar som står kvar, granskade för hand; ingen är samma uppgift (talen står i en annan sorts uppgift, en figurfamiljs lista eller en annan text): [12, 4, 48] (ak7-tp-alg-1.js, ak8-tp-tal-4.js, plugg-slutprov-ak8-taluppfattning-4-negativa-prio.md, plugg-slutprov-algebra-1-uttryck-B.md).
- A mot B: samma typer, samma ordning, samma antal deluppgifter och samma märkning. Inga gemensamma nya uttryck eller talföljder.

## 4 Avvikelser och förslag (byggs inte innan du godkänt)

1. **Fria rutan för algebra (format som för bråk; radfunktionen beslutad 2026-12-11).** Code bygger ut rutan med det som redan finns i plattformen, ingen ny rättare:
   - **Bokstäver:** x, y och n på knappsatsen enligt uppgiftens `keypadBokstaver` (regeln om bladets bokstäver).
   - **Uttryck som svar (teckna, välja, skapa):** rättas som `data-uttryck` i `blad-karna-b.js`. Facit med bokstäver: likvärdiga uttryck godtas, ett ensamt tal underkänns.
   - **Förenkla:** rättas med `alg-brak.js` (`gradePoly`). Svaret skrivs i bokstavsordning med siffertermen sist; rätt värde i annan ordning ger beskedet om ordningen.
   - **Insättning (Beräkna … när x = …):** rättas som prioKedjan: avskriften med talet insatt på form, leden på värde. Mellanledsregeln som i del 1.
   - **Ekvationer:** en ruta med flera rader. Varje rad är en likhet (likhetstecknet på knappsatsen), division skrivs med bråkknappen. Raderna rättas av `ekv-rattare.js` i läget `utskriven`: varje rad har samma lösning, minst 1 + 2n rader (n = antalet operationer), och sista raden är variabeln ensam (x = 5). `ekvationer-balans.js` och `ekv-parser.js` rörs inte.
   - **Minustecknet:** samma knapp som Code lägger till för del 1.
2. **Uppgift 5 och 6:** K-B:s kedja (förenklat, insatt, uträknat) är delad i två deluppgifter: a) förenkla, b) beräkna med mellanled. En ruta kan inte ha både uttrycket och värdet i samma kedja.
3. **Uppgift 7 och 8 (beslut 2026-12-11):** två rutor enligt K-C: a) uttrycket för omkretsen, b) det förenklade uttrycket.
4. **Förenkla utan mellanled:** facit har inga led, som bladens facit. Säg till om sorteringsledet (7x + 6x + 12 + 8) ska krävas som `metodled`.

## Ändrat i v3

**Stegringen (KONVENTIONER, STEGRINGEN I TERMINSPROVET):**

- Ny grunduppgift först i uppgift 1 (1a, samma variabel utan siffertermer, två termer) och 3 (3a, en sifferterm).
- Nya avsnittsstarter: uppgift 5 (förenkla två termer och sätt in) före den förra uppgift 5 (nu 6), och uppgift 7 (omkretsen av en kvadrat i A, en liksidig triangel i B) före den förra uppgift 6 (nu 8).
- Svårare sist: 8x + 5x − 3x (1d, tre termer), divisionen (2c), uppgiften med två variabler och två siffertermer (3e) och 7 + 2x − 6x (4c) står sist.

**Metoden i uppgiftstexten:** förut "Förenkla." på alla. Nu "Förenkla. Räkna ihop x-termerna.", "Förenkla. Multiplicera eller dividera talen och behåll x.", "Förenkla. Samla termerna med samma variabel och siffertermerna var för sig.", "Förenkla. Räkna med tecknet framför varje term.", "Förenkla först och sätt sedan in talet.", "Skriv ett uttryck för omkretsen och förenkla det.".

**Variablerna (KONVENTIONER, x, y och z i första hand):** deluppgifter med bara y skriver nu x: 17y − y blir 17x − x, 4y · 6 blir 4x · 6 (A); y + y + … blir x + x + …, 15y − y blir 15x − x, 9y · 3 blir 9x · 3 (B). I B blev 3y − 8y nya talen 4x − 11x, eftersom 3x − 8x finns på bladen (k3 d3 steg 1 och 7).

**Nya nummer:** 1–4 (nya bokstäver), 5 ny, 6 (förut 5), 7 ny, 8 (förut 6). Avsnitt 4 punkt 2 gäller nu uppgift 5 och 6, punkt 3 uppgift 7 och 8.
