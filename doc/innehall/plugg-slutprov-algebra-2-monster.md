<!--
KÄLLA: Code 2026-12-17, stegringen i åk 7:s Terminsprov Uttryck/Mönster/Förenkla/Ekvationer/Problemlösning (plugg-slutprov-algebra-2-monster-v3.md). Facit kontrollräknat av ramverkschatten 2026-12-17 med sympy: 219 förenklingar, insättningar och kedjor mot uppgiften, 278 ekvations- och uträkningsrader, ekvationsbokens 112 rader (första raden = uppgiften, sista x = …), talföljderna och de nya problemlösningssvaren. Fel: inga.
ÄNDRINGAR: inga. Ersätter bokens tidigare innehållsfil.
PLACERING: doc/innehall/plugg-slutprov-algebra-2-monster.md
-->

# Plugg till slutprov · Algebra · 2 Mönster · variant A

Bok 2 av fem i Plugg till slutprov, del 3 Algebra. Analysen står i `plugg-slutprov-algebra-analys.md`.

- **Formen:** repetitionsprovets bok och fria ruta, en ruta per deluppgift. Inga mellanledsrutor, inga svarsrader och inga stödmeningar. Vad rutan behöver kunna för algebra står i avsnitt 4.
- **Svarsformen** står i facit där den behövs (`form`): uttryck, förenklat uttryck, tal eller ekvationsrader.
- **Stegringen:** varje avsnitt börjar med en grundläggande uppgift (ett steg, enkla tal), sedan uppgifter på provets nivå och sist högst en svårare. Raden per uppgift står i Täckning.
- **Uppgiftstexterna** säger vad eleven ska göra och med vilken metod: "Skriv de tre nästa talen. Räkna först ut hur mycket talföljden ändras varje gång.", "Sätt in n = 1, 2 och 3 i uttrycken. Skriv det uttryck som ger talföljden.", "Skriv ett uttryck för tal nummer n. Använd differensen och tal nummer 0.", "Sätt in talet i stället för n och beräkna. Skriv mellanleden.", "Ställ upp en ekvation och lös den med balansmetoden. Skriv raderna.".
- **Talen** i de nya uppgifterna är nya: inga uttryck, talföljder eller ekvationer finns i k3:s blad, banker eller test, i någon annan Terminsprovbok (åk 7 och åk 8) eller i bokens förra version (avsnittet Kontroll).

## Täckning

Stegringen per uppgift (KONVENTIONER, STEGRINGEN I TERMINSPROVET): först grund (ett steg, enkla tal), sedan provnivå, sist högst en svårare. (ny) = tillagd i v3.

| Avsnitt, uppgift | Löv | Grund | Provnivå | Svårare |
|---|---|---|---|---|
| Fortsätta talföljder, uppgift 1 | `alg-talfoljd:resonera` | 1a 4 6 8 10 (ny) | 1b 11 20 29 38; 1c 29 23 17 11; 1d 2,4 3,1 3,8 4,5 | 1e 30 31 33 36 |
| Välja uttryck, uppgift 2 | `alg-monster-uttryck:kommunikation` | 2a 7 12 17 22 … Uttryck: 5n + 2, 7n, n + 5 (ny) | 2b 8 13 18 23 … Uttryck: 8n, 5n + 3, n + 5; 2c 2 5 8 11 … Uttryck: 3n − 1, 2n, n + 3 | – |
| Skapa uttryck, uppgift 3 | `alg-monster-uttryck:kommunikation` | 3a 11 22 33 44 … (ny) | 3b 5 14 23 32 …; 3c 9 17 25 33 … | 3d 30 26 22 18 … |
| Skapa uttryck, uppgift 4 | `alg-monster-uttryck:kommunikation` | 4a figur 1–3: 5 7 9 stickor (ny) | 4b figur 1–3: 16 21 26 stickor | – |
| Räkna med uttryck, uppgift 5 | `alg-monster-rakna:rakna` | 5a Talföljden beskrivs av 3n. Vilket är tal nummer 20? (ny) | 5b Talföljden beskrivs av 6n − 5. Vilket är tal nummer 40?; 5c Figur n har 4n + 9 rutor. Hur många rutor har figur 75? | – |
| Räkna med uttryck, uppgift 6 | `alg-monster-rakna:rakna` | 6a Talföljden beskrivs av 6n. Vilket nummer har talet 54 i talföl … (ny) | 6b Talföljden beskrivs av 5n + 3. Vilket nummer har talet 103 i t … | – |
| Räkna med uttryck, uppgift 7 | `alg-monster-uttryck:kommunikation`, `alg-monster-rakna:rakna` | – | – | 7 bord på rad: uttryck, sedan insättning |

**Strukna typer** (som förut):

| Metod (löv och typ) | Uppgift | Kommentar |
|---|---|---|
| alg-differens:resonera – steg 2 Hitta differensen | – | stryks som egen typ (inte i ordern); differensen är talet framför n i uppgift 2–4 |
| Rita figur, beskriva med ord, hitta felet, flerval | – | stryks: inget fritt talsvar eller uttryckssvar |

## Momenten (staplarna)

| Moment | Löv |
|---|---|
| Fortsätta talföljder | `alg-talfoljd:resonera` |
| Välja uttryck | `alg-monster-uttryck:kommunikation` |
| Skapa uttryck | `alg-monster-uttryck:kommunikation` |
| Räkna med uttryck | `alg-monster-rakna:rakna`, `alg-monster-uttryck:kommunikation` |

---

## Uppgifterna

### Fortsätta talföljder

**1** Skriv de tre nästa talen. Räkna först ut hur mycket talföljden ändras varje gång. [GG 2151, 2155, 2171; JJ 75; KK 77, 89, 90; LL 1012, 1018] ‹alg-talfoljd:resonera›

a) 4   6   8   10   ☐   ☐   ☐

b) 11   20   29   38   ☐   ☐   ☐

c) 29   23   17   11   ☐   ☐   ☐

d) 2,4   3,1   3,8   4,5   ☐   ☐   ☐

e) 30   31   33   36   ☐   ☐   ☐

### Välja uttryck

**2** Sätt in n = 1, 2 och 3 i uttrycken. Skriv det uttryck som ger talföljden. [HH 45b; II 16; JJ 80d] ‹alg-monster-uttryck:kommunikation›

a) 7   12   17   22   …        Uttryck: 5n + 2,  7n,  n + 5   ____

b) 8   13   18   23   …        Uttryck: 8n,  5n + 3,  n + 5   ____

c) 2   5   8   11   …        Uttryck: 3n − 1,  2n,  n + 3   ____

### Skapa uttryck

**3** Skriv ett uttryck för tal nummer n. Använd differensen och tal nummer 0. [GG 2180a; HH 40d, 41d, 46d, 52, 53a, 55a, 55b] ‹alg-monster-uttryck:kommunikation›

a) 11   22   33   44   …   ____

b) 5   14   23   32   …   ____

c) 9   17   25   33   …   ____

d) 30   26   22   18   …   ____

**4** Skriv ett uttryck för antalet stickor i figur n. Använd hur många stickor som kommer till och hur många figur 0 har. [GG 2166c, 2167c, 2174c; HH 47a, 49a; II 11c; JJ 83c; KK 86d] ‹alg-monster-uttryck:kommunikation›

a) (Figur: en figurserie av stickor. Figur 1 har 5 stickor, figur 2 har 7 stickor och figur 3 har 9 stickor.)   ____

b) (Figur: en figurserie av stickor. Figur 1 har 16 stickor, figur 2 har 21 stickor och figur 3 har 26 stickor.)   ____

### Räkna med uttryck

**5** Sätt in talet i stället för n och beräkna. Skriv mellanleden. [GG 2165, 2172, 2173; HH 37, 44; JJ 84c] ‹alg-monster-rakna:rakna›

a) Talföljden beskrivs av 3n. Vilket är tal nummer 20?   ____

b) Talföljden beskrivs av 6n − 5. Vilket är tal nummer 40?   ____

c) Figur n har 4n + 9 rutor. Hur många rutor har figur 75?   ____

**6** Ställ upp en ekvation och lös den med balansmetoden. Skriv raderna. [GG 2154b, 2173c, 2174b; HH 51b; KK 79c; LL A4] ‹alg-monster-rakna:rakna›

a) Talföljden beskrivs av 6n. Vilket nummer har talet 54 i talföljden?   ____ (rader)

b) Talföljden beskrivs av 5n + 3. Vilket nummer har talet 103 i talföljden?   ____ (rader)

**7** Skriv ett uttryck och sätt sedan in talet. Skriv uträkningen rad för rad. [GG 2178b–c; KK 93b–c; HH 43a–b; II 23a–b] ‹alg-monster-uttryck:kommunikation, alg-monster-rakna:rakna›

Bord ställs på rad. Ett bord har 9 platser, två bord har 13 platser och tre bord har 17 platser. Skriv ett uttryck för antalet platser vid n bord. Beräkna sedan hur många platser det blir med 25 bord.

____ (rader)

---

## Facit

**1** a) 12, 14, 16   b) 47, 56, 65   c) 5, −1, −7   d) 5,2, 5,9, 6,6   e) 40, 45, 51

**2** a) 5n + 2  (form: uttryck; likvärdiga uttryck godtas)   b) 5n + 3  (form: uttryck; likvärdiga uttryck godtas)   c) 3n − 1  (form: uttryck; likvärdiga uttryck godtas)

**3** a) 11n  (form: uttryck; likvärdiga uttryck godtas)   b) 9n − 4  (form: uttryck; likvärdiga uttryck godtas)   c) 8n + 1  (form: uttryck; likvärdiga uttryck godtas)   d) 34 − 4n  (form: uttryck; likvärdiga uttryck godtas)

**4** a) 2n + 3  (form: uttryck; likvärdiga uttryck godtas)   b) 5n + 11  (form: uttryck; likvärdiga uttryck godtas)

**5** a) 3 · 20 = 60  (metodled: true; metodledsregeln, minst ett led före svaret och varje led har uttryckets värde; insättning: avskriften med talet insatt först)   b) 6 · 40 − 5 = 240 − 5 = 235  (mellanled: true; mellanledsregeln, ett led med fler räknetecken än uppgiften; insättning: avskriften med talet insatt först)   c) 4 · 75 + 9 = 300 + 9 = 309  (mellanled: true; mellanledsregeln, ett led med fler räknetecken än uppgiften; insättning: avskriften med talet insatt först)

**6** a) svar 9  (radform: ekvation; balansmetoden i läget utskriven, minst 3 rader; varje rad har samma lösning; kontroll: 6 · 9 = 54; sista raden ger svaret)

   6n = 54

   6n/6 = 54/6

   n = 9

b) svar 20  (radform: ekvation; balansmetoden i läget utskriven, minst 5 rader; varje rad har samma lösning; kontroll: 5 · 20 + 3 = 103; sista raden ger svaret)

   5n + 3 = 103

   5n + 3 − 3 = 103 − 3

   5n = 100

   5n/5 = 100/5

   n = 20

**7** svar 105 platser  (radform: uträkning; första raden är uttrycket (likvärdiga godtas), andra raden är uttrycket med talet insatt, sedan har varje rad samma värde; sista raden ger svaret)

   4n + 5

   4 · 25 + 5

   = 100 + 5

   = 105

---

## Kontroll med skript

- Facit: varje insättningskedja har uttryckets värde i varje led och första ledet är uttrycket med talet insatt; förenklade svar har samma värde som uppgiften (prövat med två värden på x och y); mönstrens uttryck ger talföljden för n = 1–4 och figurens antal för figur 1–3; talföljderna har konstant differens (eller konstant ökning av differensen i uppgiften om ökningen som växer); varje ekvationsrad har samma lösning som ekvationen och sista raden är variabeln ensam; problemlösningens svar är prövade mot texten (summa, omkrets, vinkelsumman 180°). Gamla och nya deluppgifter, A och B.
- Fel: inga.
- Dubbletter: varje ny deluppgifts uttryck, ekvation eller text söktes ordagrant (utan mellanslag) och varje talföljd som en följd med högst tolv tecken mellan talen, i 217 filer: k3:s innehållsfiler (`doc/innehall/k3-*.md`), bladen (`js/motor/blad/blad-k3-*.js`), ekvationssidan, banken (`prob-bank-ak7.js`, öva mer), de färdiga testen, alla Terminsprovböcker (innehållsfiler och data, åk 7 och åk 8) utom bokens egna filer.
- Träffar som står kvar, granskade för hand; ingen är samma uppgift (talen står i en annan sorts uppgift, en figurfamiljs lista eller en annan text): [4, 6, 8, 10] (k3-d2-monster-figurfamiljer.md); [5, 7, 9] (blad-k3-d1-rakna.js, k3-d1-rakna-med-uttryck.md, k3-d2-monster-steg1-B.md, k3-d2-monster-steg1.md, k3-d2-monster-steg2-B.md, plugg-slutprov-brak-1-grundforstaelse.md); beskrivs av 3n (ak8-tp-alg-5.js, plugg-slutprov-ak8-algebra-5-monster.md).
- A mot B: samma typer, samma ordning, samma antal deluppgifter och samma märkning. Inga gemensamma nya uttryck eller talföljder.

## 4 Avvikelser och förslag (byggs inte innan du godkänt)

1. **Fria rutan för algebra (format som för bråk; radfunktionen beslutad 2026-12-11).** Code bygger ut rutan med det som redan finns i plattformen, ingen ny rättare:
   - **Bokstäver:** x, y och n på knappsatsen enligt uppgiftens `keypadBokstaver` (regeln om bladets bokstäver).
   - **Uttryck som svar (teckna, välja, skapa):** rättas som `data-uttryck` i `blad-karna-b.js`. Facit med bokstäver: likvärdiga uttryck godtas, ett ensamt tal underkänns.
   - **Förenkla:** rättas med `alg-brak.js` (`gradePoly`). Svaret skrivs i bokstavsordning med siffertermen sist; rätt värde i annan ordning ger beskedet om ordningen.
   - **Insättning (Beräkna … när x = …):** rättas som prioKedjan: avskriften med talet insatt på form, leden på värde. Mellanledsregeln som i del 1.
   - **Ekvationer:** en ruta med flera rader. Varje rad är en likhet (likhetstecknet på knappsatsen), division skrivs med bråkknappen. Raderna rättas av `ekv-rattare.js` i läget `utskriven`: varje rad har samma lösning, minst 1 + 2n rader (n = antalet operationer), och sista raden är variabeln ensam (x = 5). `ekvationer-balans.js` och `ekv-parser.js` rörs inte.
   - **Minustecknet:** samma knapp som Code lägger till för del 1.
2. **Rubrikerna** säger nu vad eleven ska göra och med vilken metod (stegringen 2026-12-16, se Ändrat). På uppgifterna med radform står "Skriv raderna." eller "Skriv uträkningen rad för rad.".
3. **Välja uttryck (uppgift 2):** de tre uttrycken står i texten och eleven skriver det rätta. Ingen flervalsknapp.
4. **Uppgift 6 och 7 (beslut 2026-12-11; 6a är grunden, ett steg):** uppgift 6b löses med ekvationen 5n + 3 = 103 och balansmetoden, radform ekvation. Uppgift 7 har uttrycket, sedan beräkningen, radform uträkning.
5. **Talföljderna (uppgift 1)** står i luckor, tre rutor, som repetitionsprovets befintliga format; minus och decimaltal behövs i rutorna.

## Ändrat i v3

**Stegringen (KONVENTIONER, STEGRINGEN I TERMINSPROVET):**

- Ny grunduppgift först i uppgift 1 (1a, en talföljd som ökar lika mycket varje gång), 2 (2a), 3 (3a, en talföljd utan konstant, tal nummer n är differensen · n), 4 (4a, en figur med små tal), 5 (5a, ett uttryck utan konstant) och 6 (6a, ekvationen med ett steg).
- Svårare sist: ökningen som växer (1e) och den minskande talföljden (3d) står sist. Uppgift 7 (bord, uttryck och insättning) är avsnittets svårare uppgift.

**Metoden i uppgiftstexten:** förut "Skriv de tre nästa talen.", "Vilket av uttrycken beskriver talföljden? Skriv uttrycket.", "Skriv ett uttryck för …", "Beräkna. Skriv mellanleden." och "Lös uppgiften. Skriv uträkningen rad för rad.". Nu "Skriv de tre nästa talen. Räkna först ut hur mycket talföljden ändras varje gång.", "Sätt in n = 1, 2 och 3 i uttrycken. Skriv det uttryck som ger talföljden.", "Skriv ett uttryck för tal nummer n. Använd differensen och tal nummer 0.", "Sätt in talet i stället för n och beräkna. Skriv mellanleden.", "Ställ upp en ekvation och lös den med balansmetoden. Skriv raderna.". Meningen "Ställ upp en ekvation och lös den med balansmetoden." står i rubriken i uppgift 6, inte längre i frågan.

**Uppgift 4 och 6** har nu deluppgifter (a grund, b den förra uppgiften).

**Nya nummer:** samma uppgiftsnummer; nya bokstäver inom 1–6. De gamla deluppgifterna och deras facit står ordagrant.
