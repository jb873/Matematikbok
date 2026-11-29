# KÖ — öppna punkter som väntar på en egen order

Joachim 2026-11-26: kön bor här i repot, inte i en chatts minne. **Öppna punkter läggs hit i varje rapport, och
avklarade stryks.** En punkt här görs inte förrän Joachim ger en order om den — den smygs inte in i andra ordrar.

Varje punkt säger vad som brister, var det mättes och när.

## Grindarna

- [ ] **Sidlist-grinden är röd med 13 brott.** Uppgiftssidorna i nytt format (k3 d1, d3, d5 och procent) står utanför
  `kontroll-svep.js`, `yt-kontrakt.js` och `smalruta-svep.js` (V9: "ingen sida växer utanför mätningen"). Samma 13 på
  HEAD fadf77d, före 2026-11-27 års justeringar. Mätt 2026-11-27 (`verktyg/sidlist-grind.js`). 2026-11-28: samma 13,
  med procent delkapitel 2 Problemlösning (momentsidan och uppgiftssidan) varje brott omfattar 7 sidor i stället för 5. 2026-11-29:
  samma 13, nu 10 sidor per brott (Mönster k3 d2 och Plugg till prov k4 d3 i nytt format tillkom).

- [ ] **Keypad-grinden fäller momentsidorna i k3 (V14, noll mätpunkter).** `node verktyg/keypad-grind.js --sida k3`: k3 d1, d2
  (Mönster, ny 2026-11-29), d3 och d5 i nytt format, alla `index.html` — momentsidan har inga rutor. Brytnings- och
  notationsgrinden har ett godkänt skäl för momentsidor i `verktyg/matpunkt.js` (SKAL), keypad-grinden inte. Fråga till
  Joachim: samma skäl för keypad-grinden? Mätt 2026-11-29.

## Metodträningen

- [ ] **Delens metodträning: två frågor till Joachim.** (1) D3, 50 %: talregeln har ingen nedre gräns för x ("x högst
  1 200"), så de nya talen kan ge till exempel 50 % av 2 kr. Byggt som regeln står. (2) D5 nr 3 b och c: stegradens
  mittrad "4 % = 25/25 = ▢ elever" har svaret 1, och enheten efter rutan är "elever" (klartextens facit: "1 elev").
  Raden har en enhet för hela raden. 2026-11-27.

## Sidorna

- [ ] **Plugg till prov (procent åk 7, delkapitel 3): byggbeslut att godkänna (2026-11-29).** (1) "Skriv bråket i
  hundradelar eller i enklaste form" (Plugg Procent och byta form nr 2, Provlikt blad 2 nr 1): första rutan godtar varje
  bråk med rätt värde, eftersom eleven får välja form — också det givna bråket avskrivet. (2) "15 % = ____/100" och
  "____ % = ____/100 = 0,07" (byta form nr 6 b och c): formkedjan har ingen ruta med fast nämnare, så hundradelsrutan har
  två rutor (täljare och nämnare). (3) Byta form loggar som moment 1: nr 1, 2, 4, 6, 9, 10 mot procentform, nr 3, 5, 7, 8
  från procentform. (4) Momentsidan har ett moment, Plugg till prov, med de sju dokumenten listade med sina namn;
  Föreläsningar, Metodträning, Dagens träning och Test står som "Kommer senare".
- [ ] **Mönster (k3 d2) i nytt format: kapitelsidan pekar på den gamla sidan.** `ak7/k3/d2-monster-nyformat/` har
  momentsidan och moment 1 Fortsätta talföljder (Blad 1–3, A och B) sedan 2026-11-29; kapitelsidan (`ak7-k3.html`)
  länkar fortfarande `ak7/k3/d2-monster/`. Länken byts när Joachim har tittat. Moment 2–5 står som "Kommer senare".
- [ ] **Talföljder med kommatecken på andra sidor.** Regeln "Talföljder: utan kommatecken, med ett fast mellanrum"
  (KONVENTIONER §3, Joachim 2026-11-29) är byggd som tillägg (`rad.tabb`) och gäller i dag bara Mönster. Talföljdsraden
  med kommatecken står kvar med tal i `blad-k1-d1.js` och `blad-k1-d3.js` (med ", …"), och med uttryck i k3 d1 i nytt
  format (`blad-k3-d1-tolka.js`, `-typer.js`, `-test.js`, `-metod.js`: "x, x + 1, x + 2"). Fråga till Joachim: ska de
  byggas om? Notationsgrinden mäter bara talföljder med mellanrummet. 2026-11-29.
- [ ] **Bladens loggning i k3:s nya format mäts inte av loggningsgrinden.** `loggnings-grind.js` mäter Plugg till prov
  k1 d10, balansmetodens kedja och kapitel 4; k3 d1, d3 och d2 i nytt format (k3-storen) mäts inte. Mönster Blad 1–3 är
  mätta i röken 2026-11-29 (varje ruta och val ger ett försök på alg-talfoljd:resonera, bråket ett).
- [ ] **MOMENT OCH BLAD (KONVENTIONER, Joachim 2026-11-28): lästal med rubriker som avslöjar typen.** Procent moment
  2, 3 och 4 är omsorterade (Delen version 2 2026-11-28, Andelen och Det hela version 3 2026-11-29), och moment 1 Blad
  5A/5B har inga typrubriker på lästalen sedan 2026-11-29. Övriga blad i nytt
  format, mätta 2026-11-28 (bladens rubrik och uppgifternas rubriker, uppgiftssidan vid 1366 × 768):
  - k3 d1 Tolka och teckna uttryck: Blad 1A/1B "Per styck och per gång" och Blad 2A/2B "Mer, mindre och delar" (bladets
    rubrik; uppgifterna är lästal). Blad 3 "Blandade uppgifter" namnger ingen typ.
  - k3 d5 Problemlösning: Blad 1–5, rubriken är typen ("Problemlösning följa instruktion", "… tal som följer
    varandra", "… flera personer och saker", "… omkrets", "… vinklar"), och varje blad har en enda typ. Blandade
    uppgifter har ingen typrubrik. KONVENTIONER "Uppgiftssidan (arbetsytan)" säger i dag "Rubriken är typen" — de två
    reglerna står mot varandra.
  - k3 d3 Parenteser Blad 6 och Negativa termer och tillämpning Blad 3–4: bladets rubrik "Tillämpning" säger att det
    är lästal men inte vilken sort. Fråga till Joachim: räknas den?
- [ ] **MOMENT OCH BLAD: bladtitlar på momentsidan.** Bladen ska heta bara "Blad 1", "Blad 2" … Titlar står i dag på
  k3 d1 Tolka och teckna uttryck (Blad 1–3) och k3 d5 Problemlösning (Blad 1–6). Procent har inga sedan 2026-11-29
  (Delen sedan 2026-11-28). k3 d1
  Prioriteringsregeln och Räkna med uttryck och k3 d3 har inga titlar. Mätt 2026-11-28.
- [ ] **MOMENT OCH BLAD: blad med en enda uppgiftstyp.** Regeln "inget blad har en enda uppgiftstyp" gäller
  stegringens blad; k3 d5 Blad 1–5 är byggda per typ; procent moment 2, 3 och 4 är omsorterade (2026-11-28 och
  2026-11-29). Inte mätt blad för
  blad i k3 d1 och d3. 2026-11-28.
- [ ] **Spärren öppnade en gång Det hela 3B utan 80 % på Blad 2 (2026-11-29), gick inte att återskapa.** Undersök om
  sparat resultat från en tidigare körning kan släppa igenom spärren.

- [ ] **87 bokstäver ovanför rutor och 22 ovanför figurer.** 87 deluppgiftsbokstäver står ensamma ovanför en rad som
  börjar med en ruta, mest på sjuans k1-sidor; 22 står ovanför en figur i andra radtyper än K-C. Joachims beslut:
  kvar, fälls inte. (Uppgift-grindens EGEN RAD.)
- [ ] **d5-triangelns figurbrott.** Etiketten "a" ligger på "Omkrets 29 cm" i en triangel på den gamla d5-sidan
  (`ak7/k3/d5-problemlosning/index.html`). Sidan är olänkad och mäts inte av grindarna sedan 2026-11-26 (KONVENTIONER:
  olänkade gamla sidor). Mätt 2026-11-26: figurgrinden hittar inga figurer på d5-sidorna i nytt format.
- [ ] **4 brott i k1 d1.** Brytningsgrinden, K-K RITAT STRECK I STÄLLET FÖR RUTA, på `ak7/k1/d1-positionssystem`,
  Tals egenskaper Blad A c och d ("45 = ___ · ___ · 5 (skriv båda)", "90 = 2 · ___ · ___ · 5 (skriv båda)") och Blad B
  c och d ("63 = ___ · ___ · 7", "150 = 2 · 3 · ___ · ___"): likheten pekar på strecken, men rutan står efter
  meningen. Mätt 2026-11-26.

## Äldre kö (Joachim 2026-11-10/11: "Behåll i kön och gör inte nu")

Flyttad hit ur chattens minne 2026-11-26. Inte ommätt sedan dess.

- [ ] Nämnar-grindens Nytt blad-ben för åttans kvadratrot (PROBE8 mäter åttan i två pass men saknar benet).
- [ ] `GRUND_BL_N1`/`GRUND_BL_N2` saknas i d2:s talbank (`blad-k2-d2.js`, `BLAD_K2_D2` — namnen heter `GRUND_BLANDAD_N*`).
- [ ] `radBlandadBada` i `blad-k2-d2.js` är död kod.
- [ ] AUTOSPACE i ledrutorna i k2 d2 (friv-t), d3 (ml-t) och d6 (kors-cell) — yt-kontrakt rött sedan före v3.
- [ ] Luckan i kontroll-svep på k2 d3: grinden fyller bara svaret i en mellanledsrad, raden blir fel och facit räknas
  som "på tom ruta".
- [ ] De 21 ogranskade elevtexterna i `js/motor/blad/gen-ak8-alg1.js` — aldrig godkända i elevtext-låset; bara "alla
  tre" och "hon får … så många" är godkända där.
