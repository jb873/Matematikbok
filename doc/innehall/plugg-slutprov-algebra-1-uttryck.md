<!--
KÄLLA: Code 2026-12-17, stegringen i åk 7:s Terminsprov Uttryck/Mönster/Förenkla/Ekvationer/Problemlösning (plugg-slutprov-algebra-1-uttryck-v2.md). Facit kontrollräknat av ramverkschatten 2026-12-17 med sympy: 219 förenklingar, insättningar och kedjor mot uppgiften, 278 ekvations- och uträkningsrader, ekvationsbokens 112 rader (första raden = uppgiften, sista x = …), talföljderna och de nya problemlösningssvaren. Fel: inga.
ÄNDRINGAR: inga. Ersätter bokens tidigare innehållsfil.
PLACERING: doc/innehall/plugg-slutprov-algebra-1-uttryck.md
-->

# Plugg till slutprov · Algebra · 1 Tolka, teckna och räkna med uttryck · variant A

Bok 1 av fem i Plugg till slutprov, del 3 Algebra. Analysen står i `plugg-slutprov-algebra-analys.md`.

- **Formen:** repetitionsprovets bok och fria ruta, en ruta per deluppgift. Inga mellanledsrutor, inga svarsrader och inga stödmeningar. Vad rutan behöver kunna för algebra står i avsnitt 4.
- **Svarsformen** står i facit där den behövs (`form`): uttryck, förenklat uttryck, tal eller ekvationsrader.
- **Stegringen:** varje avsnitt börjar med en grundläggande uppgift (ett steg, enkla tal), sedan uppgifter på provets nivå och sist högst en svårare. Raden per uppgift står i Täckning.
- **Uppgiftstexterna** säger vad eleven ska göra och med vilken metod: "Teckna ett uttryck med x.", "Tolka uttrycket i texten. Svara med ett tal.", "Sätt in talet i stället för x och beräkna. Skriv mellanleden.", "Teckna ett uttryck och sätt sedan in talet.".
- **Talen** i de nya uppgifterna är nya: inga uttryck, talföljder eller ekvationer finns i k3:s blad, banker eller test, i någon annan Terminsprovbok (åk 7 och åk 8) eller i bokens förra version (avsnittet Kontroll).

## Täckning

Stegringen per uppgift (KONVENTIONER, STEGRINGEN I TERMINSPROVET): först grund (ett steg, enkla tal), sedan provnivå, sist högst en svårare. (ny) = tillagd i v2.

| Avsnitt, uppgift | Löv | Grund | Provnivå | Svårare |
|---|---|---|---|---|
| Teckna uttryck, uppgift 1 | `alg-skriva:kommunikation` | 1a Ella har x kr. Hon får 35 kr till. Hur mycket har hon nu? | 1b En påse väger x gram. Hur mycket väger 6 påsar?; 1c Moa är x år. Hennes bror är 4 år yngre. Hur gammal är brodern?; 1d x kakor delas lika mellan 3 barn. Hur många kakor får varje ba … | – |
| Teckna uttryck, uppgift 2 | `alg-skriva:kommunikation` | 2a Elin har 150 kr. Hon köper en tröja för x kr. Hur mycket har h … (ny) | 2b En biobiljett kostar 85 kr. Sara köper x biljetter och betalar …; 2c Nora har 120 kr. Hon sparar 30 kr i veckan. Hur mycket har hon … | – |
| Tolka uttryck, uppgift 3 | `alg-tolka:begrepp` | 3a Vera är x år. Hennes bror Max är (x + 7) år. Hur många år äldr … | 3b En bulle kostar 12 kr och en saft 9 kr. Ida betalar (3 · 12 + … | – |
| Räkna med uttryck, uppgift 4 | `alg-berakna:rakna` | 4a x + 9 när x = 6 (ny) | 4b 4x + 11 när x = 7; 4c 60 − 5x när x = 7 | 4d 3 · (x − 2) när x = 7 |
| Räkna med uttryck, uppgift 5 | `alg-berakna:rakna` | 5a x/4 när x = 20 (ny) | 5b 6x − 11 när x = 2,5 | 5c x/4 + 5x när x = 8 |
| Räkna med uttryck, uppgift 6 | `alg-berakna:rakna` | 6a x + y när x = 8 och y = 3 (ny) | 6b 3x + 7y när x = 5 och y = 4; 6c 7x − 3y när x = 5 och y = 4 | 6d 40 − (x + 4y) när x = 5 och y = 4 |
| Teckna och beräkna, uppgift 7 | `alg-skriva:kommunikation`, `alg-berakna:rakna` | 7a Skriv ett uttryck för priset för x biljetter. (ny); 7b Sätt in x = 5 och beräkna priset. Skriv mellanleden. (ny) | – | – |
| Teckna och beräkna, uppgift 8 | `alg-skriva:kommunikation`, `alg-berakna:rakna` | – | 8a Skriv ett uttryck för priset för x km.; 8b Beräkna priset för 8 km. Skriv mellanleden. | – |

**Strukna typer** (som förut):

| Metod (löv och typ) | Uppgift | Kommentar |
|---|---|---|
| T2, T3, T5, T6 (välj, para ihop, ringa in) | – | stryks: flerval och para ihop finns inte i fria rutan; T2–T3 prövas i uppgift 3 |
| K4 Ålder i flera led, K5 Sträckor och tallinje | 1c, – | K5 stryks: tallinjens rutor med uttryck finns inte i fria rutan |
| R1 Prioriteringsregeln med tal, R2 Saknat tal eller tecken | – | stryks: prövas i del 1 Taluppfattning (bok 4) |

## Momenten (staplarna)

| Moment | Löv |
|---|---|
| Teckna uttryck | `alg-skriva:kommunikation` |
| Tolka uttryck | `alg-tolka:begrepp` |
| Räkna med uttryck | `alg-berakna:rakna` |
| Teckna och beräkna | `alg-skriva:kommunikation`, `alg-berakna:rakna` |

---

## Uppgifterna

### Teckna uttryck

**1** Teckna ett uttryck med x. [GG 14, 18, 22; HH 604, 617; mall 3] ‹alg-skriva:kommunikation›

a) Ella har x kr. Hon får 35 kr till. Hur mycket har hon nu?   ____

b) En påse väger x gram. Hur mycket väger 6 påsar?   ____

c) Moa är x år. Hennes bror är 4 år yngre. Hur gammal är brodern?   ____

d) x kakor delas lika mellan 3 barn. Hur många kakor får varje barn?   ____

**2** Teckna ett uttryck med x. [HH 607; mall 10, 12c] ‹alg-skriva:kommunikation›

a) Elin har 150 kr. Hon köper en tröja för x kr. Hur mycket har hon kvar?   ____

b) En biobiljett kostar 85 kr. Sara köper x biljetter och betalar med en 500-lapp. Hur mycket får hon tillbaka?   ____

c) Nora har 120 kr. Hon sparar 30 kr i veckan. Hur mycket har hon efter x veckor?   ____

### Tolka uttryck

**3** Tolka uttrycket i texten. Svara med ett tal. [GG intro, HH 609; II 30a; mall 1] ‹alg-tolka:begrepp›

a) Vera är x år. Hennes bror Max är (x + 7) år. Hur många år äldre än Vera är Max?   ____

b) En bulle kostar 12 kr och en saft 9 kr. Ida betalar (3 · 12 + 9) kr. Hur många bullar köper hon?   ____

### Räkna med uttryck

**4** Sätt in talet i stället för x och beräkna. Skriv mellanleden. [Räkna med uttryck, Blad 1A–1B; E 79] ‹alg-berakna:rakna›

a) x + 9 när x = 6   ____

b) 4x + 11 när x = 7   ____

c) 60 − 5x när x = 7   ____

d) 3 · (x − 2) när x = 7   ____

**5** Sätt in talet i stället för x och beräkna. Skriv mellanleden. [Räkna med uttryck, Blad 2A–2B] ‹alg-berakna:rakna›

a) x/4 när x = 20   ____

b) 6x − 11 när x = 2,5   ____

c) x/4 + 5x när x = 8   ____

**6** Sätt in talen i stället för x och y och beräkna. Skriv mellanleden. [Räkna med uttryck, Blad 2A–2B] ‹alg-berakna:rakna›

a) x + y när x = 8 och y = 3   ____

b) 3x + 7y när x = 5 och y = 4   ____

c) 7x − 3y när x = 5 och y = 4   ____

d) 40 − (x + 4y) när x = 5 och y = 4   ____

### Teckna och beräkna

**7** Teckna ett uttryck och sätt sedan in talet. [Räkna med uttryck, Blad 1A; II 28] ‹alg-skriva:kommunikation, alg-berakna:rakna›

En biljett till badhuset kostar 30 kr.

a) Skriv ett uttryck för priset för x biljetter.   ____

b) Sätt in x = 5 och beräkna priset. Skriv mellanleden.   ____

**8** Teckna ett uttryck och sätt sedan in talet. [HH 607; II 28] ‹alg-skriva:kommunikation, alg-berakna:rakna›

En taxiresa kostar 45 kr plus 12 kr per kilometer.

a) Skriv ett uttryck för priset för x km.   ____

b) Beräkna priset för 8 km. Skriv mellanleden.   ____

---

## Facit

**1** a) x + 35  (form: uttryck; likvärdiga uttryck godtas, ett ensamt tal underkänns)   b) 6x  (form: uttryck; likvärdiga uttryck godtas, ett ensamt tal underkänns)   c) x − 4  (form: uttryck; likvärdiga uttryck godtas, ett ensamt tal underkänns)   d) x/3  (form: uttryck; likvärdiga uttryck godtas, ett ensamt tal underkänns)

**2** a) 150 − x  (form: uttryck; likvärdiga uttryck godtas, ett ensamt tal underkänns)   b) 500 − 85x  (form: uttryck; likvärdiga uttryck godtas, ett ensamt tal underkänns)   c) 120 + 30x  (form: uttryck; likvärdiga uttryck godtas, ett ensamt tal underkänns)

**3** a) 7 år   b) 3 bullar

**4** a) 6 + 9 = 15  (metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde; insättning: avskriften med talet insatt först)   b) 4 · 7 + 11 = 28 + 11 = 39  (mellanled: true; mellanledsregeln, ett led med fler räknetecken än uppgiften; insättning: avskriften med talet insatt först)   c) 60 − 5 · 7 = 60 − 35 = 25  (mellanled: true; mellanledsregeln, ett led med fler räknetecken än uppgiften; insättning: avskriften med talet insatt först)   d) 3 · (7 − 2) = 3 · 5 = 15  (metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde; insättning: avskriften med talet insatt först)

**5** a) 20/4 = 5  (metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde; insättning: avskriften med talet insatt först)   b) 6 · 2,5 − 11 = 15 − 11 = 4  (mellanled: true; mellanledsregeln, ett led med fler räknetecken än uppgiften; insättning: avskriften med talet insatt först)   c) 8/4 + 5 · 8 = 2 + 40 = 42  (mellanled: true; mellanledsregeln, ett led med fler räknetecken än uppgiften; insättning: avskriften med talet insatt först)

**6** a) 8 + 3 = 11  (metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde; insättning: avskriften med talet insatt först)   b) 3 · 5 + 7 · 4 = 15 + 28 = 43  (mellanled: true; mellanledsregeln, ett led med fler räknetecken än uppgiften; insättning: avskriften med talet insatt först)   c) 7 · 5 − 3 · 4 = 35 − 12 = 23  (mellanled: true; mellanledsregeln, ett led med fler räknetecken än uppgiften; insättning: avskriften med talet insatt först)   d) 40 − (5 + 4 · 4) = 40 − (5 + 16) = 40 − 21 = 19  (mellanled: true; mellanledsregeln, ett led med fler räknetecken än uppgiften; insättning: avskriften med talet insatt först)

**7** a) 30x  (form: uttryck; likvärdiga uttryck godtas, ett ensamt tal underkänns)   b) 30 · 5 = 150  (metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde; insättning: avskriften med talet insatt först)

**8** a) 45 + 12x  (form: uttryck; likvärdiga uttryck godtas, ett ensamt tal underkänns)   b) 45 + 12 · 8 = 45 + 96 = 141  (mellanled: true; mellanledsregeln, ett led med fler räknetecken än uppgiften; insättning: avskriften med talet insatt först)

---

## Kontroll med skript

- Facit: varje insättningskedja har uttryckets värde i varje led och första ledet är uttrycket med talet insatt; förenklade svar har samma värde som uppgiften (prövat med två värden på x och y); mönstrens uttryck ger talföljden för n = 1–4 och figurens antal för figur 1–3; talföljderna har konstant differens (eller konstant ökning av differensen i uppgiften om ökningen som växer); varje ekvationsrad har samma lösning som ekvationen och sista raden är variabeln ensam; problemlösningens svar är prövade mot texten (summa, omkrets, vinkelsumman 180°). Gamla och nya deluppgifter, A och B.
- Fel: inga.
- Dubbletter: varje ny deluppgifts uttryck, ekvation eller text söktes ordagrant (utan mellanslag) och varje talföljd som en följd med högst tolv tecken mellan talen, i 217 filer: k3:s innehållsfiler (`doc/innehall/k3-*.md`), bladen (`js/motor/blad/blad-k3-*.js`), ekvationssidan, banken (`prob-bank-ak7.js`, öva mer), de färdiga testen, alla Terminsprovböcker (innehållsfiler och data, åk 7 och åk 8) utom bokens egna filer.
- Träffar som står kvar, granskade för hand; ingen är samma uppgift (talen står i en annan sorts uppgift, en figurfamiljs lista eller en annan text): har 150 kr (ak8-tp-proc-6.js, blad-k3-d1-metod.js, blad-k3-d1-tolka.js, k3-d1-metodtraning.md, k3-d1-tolka-och-teckna.md, plugg-slutprov-ak8-procent-6-procentenheter-B.md, plugg-slutprov-ak8-procent-6-procentenheter.md); 30x (ak8-tp-alg-1.js, ak8-tp-alg-10.js, blad-k3-d3-metod.js, blad-k3-d3-samma.js, k3-d3-forenkla-steg2.md, k3-d3-metodtraning.md, plugg-slutprov-ak8-algebra-1-uttryck-B.md, plugg-slutprov-ak8-algebra-10-problemlosning-2-B.md, plugg-slutprov-ak8-algebra-10-problemlosning-2.md, plugg-slutprov-ak8-algebra-7-ekvationer-parentes.md, plugg-slutprov-ak8-algebra-9-problemlosning-1.md).
- A mot B: samma typer, samma ordning, samma antal deluppgifter och samma märkning. Inga gemensamma nya uttryck eller talföljder.

## 4 Avvikelser och förslag (byggs inte innan du godkänt)

1. **Fria rutan för algebra (format som för bråk).** Code bygger ut rutan med det som redan finns i plattformen, ingen ny rättare:
   - **Bokstäver:** x, y och n på knappsatsen enligt uppgiftens `keypadBokstaver` (regeln om bladets bokstäver).
   - **Uttryck som svar (teckna, välja, skapa):** rättas som `data-uttryck` i `blad-karna-b.js`. Facit med bokstäver: likvärdiga uttryck godtas, ett ensamt tal underkänns.
   - **Förenkla:** rättas med `alg-brak.js` (`gradePoly`). Svaret skrivs i bokstavsordning med siffertermen sist; rätt värde i annan ordning ger beskedet om ordningen.
   - **Insättning (Beräkna … när x = …):** rättas som prioKedjan: avskriften med talet insatt på form, leden på värde. Mellanledsregeln som i del 1.
   - **Ekvationer:** en ruta med flera rader. Varje rad är en likhet (likhetstecknet på knappsatsen), division skrivs med bråkknappen. Raderna rättas av `ekv-rattare.js` i läget `utskriven`: varje rad har samma lösning, minst 1 + 2n rader (n = antalet operationer), och sista raden är variabeln ensam (x = 5). `ekvationer-balans.js` och `ekv-parser.js` rörs inte.
   - **Minustecknet:** samma knapp som Code lägger till för del 1.
2. **Tolka (uppgift 3):** eleven svarar med ett tal. Böckernas och bladens tolkauppgifter är flerval och para ihop, som fria rutan inte har.
3. **Uppgift 8 (och 7):** a) tecknar uttrycket, b) beräknar med samma uttryck. Svarar eleven fel i a räknas b ändå mot facits uttryck.

## Ändrat i v2

**Stegringen (KONVENTIONER, STEGRINGEN I TERMINSPROVET):**

- Ny grunduppgift först i uppgift 2 (2a, köpa för x kr, ett steg), 4 (4a, x + tal), 5 (5a, x delat med ett tal) och 6 (6a, x + y).
- Nytt avsnitt först i Teckna och beräkna: uppgift 7 med ett pris per styck (teckna, sedan sätt in), före den förra uppgift 7 (nu 8, grundavgift plus pris per km).
- Svårare sist: parentesen (4d), x/4 + 5x (5c) och 40 − (x + 4y) (6d) står sist i sina uppgifter. Uppgift 1 och 3 började redan med ett steg.

**Metoden i uppgiftstexten:** förut "Skriv ett uttryck.", "Svara med ett tal." och "Beräkna. Skriv mellanleden.". Nu "Teckna ett uttryck med x.", "Tolka uttrycket i texten. Svara med ett tal.", "Sätt in talet i stället för x och beräkna. Skriv mellanleden.", "Teckna ett uttryck och sätt sedan in talet.".

**Variablerna (KONVENTIONER, x, y och z i första hand):** 1b skrev förut y ensamt; nu x (facit 6x i A, 8x i B).

**Nya nummer:** 1, 2 (en ny först), 3, 4–6 (en ny först), 7 ny, 8 (förut 7). De gamla deluppgifterna och deras facit står ordagrant, med nya bokstäver. Avsnitt 4 punkt 3 gäller nu uppgift 8.
