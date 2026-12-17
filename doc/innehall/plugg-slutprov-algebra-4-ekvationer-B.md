<!--
KÄLLA: Code 2026-12-17, stegringen i åk 7:s Terminsprov Uttryck/Mönster/Förenkla/Ekvationer/Problemlösning (plugg-slutprov-algebra-4-ekvationer-B-v3.md). Facit kontrollräknat av ramverkschatten 2026-12-17 med sympy: 219 förenklingar, insättningar och kedjor mot uppgiften, 278 ekvations- och uträkningsrader, ekvationsbokens 112 rader (första raden = uppgiften, sista x = …), talföljderna och de nya problemlösningssvaren. Fel: inga.
ÄNDRINGAR: inga. Ersätter bokens tidigare innehållsfil.
PLACERING: doc/innehall/plugg-slutprov-algebra-4-ekvationer-B.md
-->

# Plugg till slutprov · Algebra · 4 Balansmetoden · variant B

Variant B har samma typer, samma ordning och samma märkning (`mellanled`, `metodled`) som variant A, med nya tal.

Bok 4 av fem i Plugg till slutprov, del 3 Algebra. Analysen står i `plugg-slutprov-algebra-analys.md`.

- **Formen:** repetitionsprovets bok och fria ruta, en ruta per deluppgift. Inga mellanledsrutor, inga svarsrader och inga stödmeningar. Vad rutan behöver kunna för algebra står i avsnitt 4.
- **Svarsformen** står i facit där den behövs (`form`): uttryck, förenklat uttryck, tal eller ekvationsrader.
- **Stegringen:** varje avsnitt börjar med en grundläggande uppgift (ett steg, enkla tal), sedan uppgifter på provets nivå och sist högst en svårare. Raden per uppgift står i Täckning.
- **Uppgiftstexterna** säger vad eleven ska göra och med vilken metod: "Lös ekvationen med balansmetoden. Gör samma sak i båda leden. Skriv raderna.", "… Ta först bort talet som läggs till eller dras bort, och dela sedan. Skriv raderna.", "… Samla x i ett led först. Skriv raderna.".
- **Talen** i de nya uppgifterna är nya: inga uttryck, talföljder eller ekvationer finns i k3:s blad, banker eller test, i någon annan Terminsprovbok (åk 7 och åk 8) eller i bokens förra version (avsnittet Kontroll).

## Täckning

Stegringen per uppgift (KONVENTIONER, STEGRINGEN I TERMINSPROVET): först grund (ett steg, enkla tal), sedan provnivå, sist högst en svårare. (ny) = tillagd i v3.

| Avsnitt, uppgift | Löv | Grund | Provnivå | Svårare |
|---|---|---|---|---|
| Ett steg, uppgift 1 | `alg-ekv-ensidig:rakna` | 1a x + 9 = 23 | 1b x − 8 = 17; 1c 7x = 42; 1d x/5 = 9 | – |
| Två steg, uppgift 2 | `alg-ekv-ensidig:rakna` | 2a 2x + 9 = 15 (ny) | 2b 5x + 4 = 39; 2c 6x − 9 = 33 | 2d x/2 + 5 = 13 |
| Variabel i båda leden, uppgift 3 | `alg-ekv-badaled:rakna` | 3a 4x = 2x + 10 (ny) | 3b 6x + 4 = 5x + 13; 3c 7x + 3 = 3x + 27 | 3d 5x − 4 = 2x + 17 |

## Momenten (staplarna)

| Moment | Löv |
|---|---|
| Ett steg | `alg-ekv-ensidig:rakna` |
| Två steg | `alg-ekv-ensidig:rakna` |
| Variabel i båda leden | `alg-ekv-badaled:rakna` |

---

## Uppgifterna

### Ett steg

**1** Lös ekvationen med balansmetoden. Gör samma sak i båda leden. Skriv raderna. [ekvationssidan steg 1 En operation] ‹alg-ekv-ensidig:rakna›

a) x + 9 = 23   ____

b) x − 8 = 17   ____

c) 7x = 42   ____

d) x/5 = 9   ____

### Två steg

**2** Lös ekvationen med balansmetoden. Ta först bort talet som läggs till eller dras bort, och dela sedan. Skriv raderna. [ekvationssidan steg 2 Två operationer] ‹alg-ekv-ensidig:rakna›

a) 2x + 9 = 15   ____

b) 5x + 4 = 39   ____

c) 6x − 9 = 33   ____

d) x/2 + 5 = 13   ____

### Variabel i båda leden

**3** Lös ekvationen med balansmetoden. Samla x i ett led först. Skriv raderna. [ekvationssidan steg 3 Variabel i båda leden] ‹alg-ekv-badaled:rakna›

a) 4x = 2x + 10   ____

b) 6x + 4 = 5x + 13   ____

c) 7x + 3 = 3x + 27   ____

d) 5x − 4 = 2x + 17   ____

---

## Facit

**1** a) (mellanled: true; balansmetoden i läget utskriven, minst 3 rader med ekvationen; kontroll: 14 + 9 = 23, 23 = 23)

   x + 9 = 23

   x + 9 − 9 = 23 − 9

   x = 14

b) (mellanled: true; balansmetoden i läget utskriven, minst 3 rader med ekvationen; kontroll: 25 − 8 = 17, 17 = 17)

   x − 8 = 17

   x − 8 + 8 = 17 + 8

   x = 25

c) (mellanled: true; balansmetoden i läget utskriven, minst 3 rader med ekvationen; kontroll: 7 · 6 = 42, 42 = 42)

   7x = 42

   7x/7 = 42/7

   x = 6

d) (mellanled: true; balansmetoden i läget utskriven, minst 3 rader med ekvationen; kontroll: 45/5 = 9, 9 = 9)

   x/5 = 9

   x/5 · 5 = 9 · 5

   x = 45

**2** a) (mellanled: true; balansmetoden i läget utskriven, minst 5 rader med ekvationen; kontroll: 2 · 3 + 9 = 15, 15 = 15)

   2x + 9 = 15

   2x + 9 − 9 = 15 − 9

   2x = 6

   2x/2 = 6/2

   x = 3

b) (mellanled: true; balansmetoden i läget utskriven, minst 5 rader med ekvationen; kontroll: 5 · 7 + 4 = 39, 39 = 39)

   5x + 4 = 39

   5x + 4 − 4 = 39 − 4

   5x = 35

   5x/5 = 35/5

   x = 7

c) (mellanled: true; balansmetoden i läget utskriven, minst 5 rader med ekvationen; kontroll: 6 · 7 − 9 = 33, 33 = 33)

   6x − 9 = 33

   6x − 9 + 9 = 33 + 9

   6x = 42

   6x/6 = 42/6

   x = 7

d) (mellanled: true; balansmetoden i läget utskriven, minst 5 rader med ekvationen; kontroll: 16/2 + 5 = 13, 13 = 13)

   x/2 + 5 = 13

   x/2 + 5 − 5 = 13 − 5

   x/2 = 8

   x/2 · 2 = 8 · 2

   x = 16

**3** a) (mellanled: true; balansmetoden i läget utskriven, minst 5 rader med ekvationen; kontroll: 4 · 5 = 20, 2 · 5 + 10 = 20)

   4x = 2x + 10

   4x − 2x = 2x + 10 − 2x

   2x = 10

   2x/2 = 10/2

   x = 5

b) (mellanled: true; balansmetoden i läget utskriven, minst 5 rader med ekvationen; kontroll: 6 · 9 + 4 = 58, 5 · 9 + 13 = 58)

   6x + 4 = 5x + 13

   6x + 4 − 5x = 5x + 13 − 5x

   x + 4 = 13

   x + 4 − 4 = 13 − 4

   x = 9

c) (mellanled: true; balansmetoden i läget utskriven, minst 7 rader med ekvationen; kontroll: 7 · 6 + 3 = 45, 3 · 6 + 27 = 45)

   7x + 3 = 3x + 27

   7x + 3 − 3x = 3x + 27 − 3x

   4x + 3 = 27

   4x + 3 − 3 = 27 − 3

   4x = 24

   4x/4 = 24/4

   x = 6

d) (mellanled: true; balansmetoden i läget utskriven, minst 7 rader med ekvationen; kontroll: 5 · 7 − 4 = 31, 2 · 7 + 17 = 31)

   5x − 4 = 2x + 17

   5x − 4 − 2x = 2x + 17 − 2x

   3x − 4 = 17

   3x − 4 + 4 = 17 + 4

   3x = 21

   3x/3 = 21/3

   x = 7

---

## Kontroll med skript

- Facit: varje insättningskedja har uttryckets värde i varje led och första ledet är uttrycket med talet insatt; förenklade svar har samma värde som uppgiften (prövat med två värden på x och y); mönstrens uttryck ger talföljden för n = 1–4 och figurens antal för figur 1–3; talföljderna har konstant differens (eller konstant ökning av differensen i uppgiften om ökningen som växer); varje ekvationsrad har samma lösning som ekvationen och sista raden är variabeln ensam; problemlösningens svar är prövade mot texten (summa, omkrets, vinkelsumman 180°). Gamla och nya deluppgifter, A och B.
- Fel: inga.
- Dubbletter: varje ny deluppgifts uttryck, ekvation eller text söktes ordagrant (utan mellanslag) och varje talföljd som en följd med högst tolv tecken mellan talen, i 217 filer: k3:s innehållsfiler (`doc/innehall/k3-*.md`), bladen (`js/motor/blad/blad-k3-*.js`), ekvationssidan, banken (`prob-bank-ak7.js`, öva mer), de färdiga testen, alla Terminsprovböcker (innehållsfiler och data, åk 7 och åk 8) utom bokens egna filer.
- Träffar som står kvar, granskade för hand; ingen är samma uppgift (talen står i en annan sorts uppgift, en figurfamiljs lista eller en annan text): inga.
- A mot B: samma typer, samma ordning, samma antal deluppgifter och samma märkning. Inga gemensamma nya uttryck eller talföljder.

## 4 Avvikelser och förslag (byggs inte innan du godkänt)

1. **Fria rutan för algebra (format som för bråk; radfunktionen beslutad 2026-12-11).** Code bygger ut rutan med det som redan finns i plattformen, ingen ny rättare:
   - **Bokstäver:** x, y och n på knappsatsen enligt uppgiftens `keypadBokstaver` (regeln om bladets bokstäver).
   - **Uttryck som svar (teckna, välja, skapa):** rättas som `data-uttryck` i `blad-karna-b.js`. Facit med bokstäver: likvärdiga uttryck godtas, ett ensamt tal underkänns.
   - **Förenkla:** rättas med `alg-brak.js` (`gradePoly`). Svaret skrivs i bokstavsordning med siffertermen sist; rätt värde i annan ordning ger beskedet om ordningen.
   - **Insättning (Beräkna … när x = …):** rättas som prioKedjan: avskriften med talet insatt på form, leden på värde. Mellanledsregeln som i del 1.
   - **Ekvationer:** en ruta med flera rader. Varje rad är en likhet (likhetstecknet på knappsatsen), division skrivs med bråkknappen. Raderna rättas av `ekv-rattare.js` i läget `utskriven`: varje rad har samma lösning, minst 1 + 2n rader (n = antalet operationer), och sista raden är variabeln ensam (x = 5). `ekvationer-balans.js` och `ekv-parser.js` rörs inte.
   - **Minustecknet:** samma knapp som Code lägger till för del 1.
2. **Märkningen** är `mellanled: true` på alla ekvationer: raderna där operationen skrivs ut på båda sidor har fler räknetecken än ekvationen. Kravet är balansmetodens rader i läget `utskriven` (k3 d4).
3. **Facits väg i uppgift 3:** den mindre x-termen dras bort först, sedan talet, sist division. Andra rätta vägar godtas av rättaren (omkastning tillåten, inte krävd).
4. **Division** skrivs med bråkknappen ("3x/3 = 15/3" ritas staplat), som på ekvationssidan.

## Ändrat i v3

**Stegringen (KONVENTIONER, STEGRINGEN I TERMINSPROVET):**

- Ett steg: 1a–1d har redan alla fyra räknesätten med ett steg (x + 7, x − 6, 3x, x/4 i A).
- Ny grunduppgift först i uppgift 2 (2a, två steg med små tal och svaret 3) och 3 (3a, variabel i båda leden utan sifferterm i vänsterledet).
- Svårare sist: x/3 + 2 = 9 (2d, division och addition) och 6x − 4 = 2x + 16 (3d, minus i vänsterledet) står sist; 4x + 9 = 3x + 15 (en x-term kvar) står före 5x + 3 = 2x + 18.

**Metoden i uppgiftstexten:** förut "Lös ekvationen. Skriv mellanleden." på alla. Nu "Lös ekvationen med balansmetoden. Gör samma sak i båda leden. Skriv raderna.", "… Ta först bort talet som läggs till eller dras bort, och dela sedan. Skriv raderna.", "… Samla x i ett led först. Skriv raderna.".

**Nya nummer:** samma uppgiftsnummer, nya bokstäver. De gamla ekvationerna och deras rader står ordagrant.
