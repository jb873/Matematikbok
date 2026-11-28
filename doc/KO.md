# KÖ — öppna punkter som väntar på en egen order

Joachim 2026-11-26: kön bor här i repot, inte i en chatts minne. **Öppna punkter läggs hit i varje rapport, och
avklarade stryks.** En punkt här görs inte förrän Joachim ger en order om den — den smygs inte in i andra ordrar.

Varje punkt säger vad som brister, var det mättes och när.

## Grindarna

- [ ] **Figurgrinden mäter inte drillernas figurer.** Grinden läser uppgiftssidorna och testen, inte drill.html —
  metodträningens figurer (procent D6: sträckan, rutnätet, stapeln med `hel: 100`) mäts bara av röken. 2026-11-27.
- [ ] **Uppgiftsgrindens `--sabba bokstav` kraschar proben.** Sabotaget läser variabeln `grupper`, som inte finns i
  proben (`verktyg/uppgift-grind.js`, rad 96) — sidan ger "inget svar" i stället för att BOKSTAV fäller. På de äldre
  sidorna blev det "?" och grinden grön; på uppgiftssidorna i nytt format fäller grinden nu på "inget svar". Benet
  BOKSTAV är alltså inte negativt verifierat. Mätt 2026-11-27 på procentsidorna.
- [ ] **Brytningens `--sabba svarsplats` fäller inte på fria svar.** Sabotaget flyttar `.ovn-svarsrad` till radens
  vänstra kant, men grinden blir grön. K-K:s högerställning av det fria svaret är alltså inte negativt verifierad på
  uppgiftssidorna i nytt format. Prövat 2026-11-26 på d1 tolka Blad 1A och procent Blad 5A (`verktyg/brytning-grind.js`).
- [ ] **Figurgrindens KONTRAST mäter inte tallinjens radnamn.** Benet mäter bara text inuti en ritad yta; radnamnen i
  tallinjen med tre rader (`SvgTallinje.linje` med `rader`, procent Blad 1 nr 3) står på sidans bakgrund, och
  `--sabba kontrast` blir grön där. 2026-11-26 (`verktyg/figur-grind.js`).
- [ ] **Figurgrindens etikettben når inte staplarna och sträckan i Det hela.** `--sabba etikett` flyttar en text till en
  polygons hörn, och staplarna (`delStrip`) och sträckan (`strackfigur`) har inga polygoner — sabotaget gör ingenting på
  procent Det hela Blad 5A och 6A och grinden blir grön. ETIKETT MOT LINJE mäter bara texter med `af-matt`, så
  stapelns texter ("24 cm", "0 %", "100 %") prövas inte mot stapelns kanter. ETIKETT MOT ETIKETT fäller där (den fällde
  sträckans "40 %" mot "28 mm" innan radavståndet blev 24). Prövat 2026-11-27 (`verktyg/figur-grind.js`).

- [ ] **Loggningsgrinden mäter inte procentsidorna.** Omfånget är plugg till prov (k1 d10) och kedjesidorna
  (`verktyg/loggnings-grind.js`); kapitel 4:s store (MasteryK4) och uppgiftssidorna i nytt format mäts inte där.
  Procentbladens loggning mäts bara av röken (evidens per blad; med loggningen avstängd blir den 0). Mätt 2026-11-28
  på Delen Blad 1–7.
- [ ] **Sidlist-grinden är röd med 13 brott.** Uppgiftssidorna i nytt format (k3 d1, d3, d5 och procent) står utanför
  `kontroll-svep.js`, `yt-kontrakt.js` och `smalruta-svep.js` (V9: "ingen sida växer utanför mätningen"). Samma 13 på
  HEAD fadf77d, före 2026-11-27 års justeringar. Mätt 2026-11-27 (`verktyg/sidlist-grind.js`). 2026-11-28: samma 13,
  med procent delkapitel 2 Problemlösning (momentsidan och uppgiftssidan) varje brott omfattar 7 sidor i stället för 5.

## Metodträningen

- [ ] **Delens metodträning: två frågor till Joachim.** (1) D3, 50 %: talregeln har ingen nedre gräns för x ("x högst
  1 200"), så de nya talen kan ge till exempel 50 % av 2 kr. Byggt som regeln står. (2) D5 nr 3 b och c: stegradens
  mittrad "4 % = 25/25 = ▢ elever" har svaret 1, och enheten efter rutan är "elever" (klartextens facit: "1 elev").
  Raden har en enhet för hela raden. 2026-11-27.

## Sidorna

- [ ] **MOMENT OCH BLAD (KONVENTIONER, Joachim 2026-11-28): lästal med rubriker som avslöjar typen.** Procent moment
  2 och 4 sorteras om i en senare order och står inte här (moment 3 Delen är omsorterat, version 2, 2026-11-28). Övriga blad i nytt format, mätta 2026-11-28 (bladens rubrik
  och uppgifternas rubriker, uppgiftssidan vid 1366 × 768):
  - k3 d1 Tolka och teckna uttryck: Blad 1A/1B "Per styck och per gång" och Blad 2A/2B "Mer, mindre och delar" (bladets
    rubrik; uppgifterna är lästal). Blad 3 "Blandade uppgifter" namnger ingen typ.
  - k3 d5 Problemlösning: Blad 1–5, rubriken är typen ("Problemlösning följa instruktion", "… tal som följer
    varandra", "… flera personer och saker", "… omkrets", "… vinklar"), och varje blad har en enda typ. Blandade
    uppgifter har ingen typrubrik. KONVENTIONER "Uppgiftssidan (arbetsytan)" säger i dag "Rubriken är typen" — de två
    reglerna står mot varandra.
  - Procent moment 1 Blad 5A/5B: uppgift 3 "Det hela är 100 %" och 4 "Det som är kvar" är lästal med typrubrik.
  - k3 d3 Parenteser Blad 6 och Negativa termer och tillämpning Blad 3–4: bladets rubrik "Tillämpning" säger att det
    är lästal men inte vilken sort. Fråga till Joachim: räknas den?
- [ ] **MOMENT OCH BLAD: bladtitlar på momentsidan.** Bladen ska heta bara "Blad 1", "Blad 2" … Titlar står i dag på
  k3 d1 Tolka och teckna uttryck (Blad 1–3), k3 d5 Problemlösning (Blad 1–6) och procent moment 1, 2 och 4
  (Delen har inga sedan 2026-11-28). k3 d1
  Prioriteringsregeln och Räkna med uttryck och k3 d3 har inga titlar. Mätt 2026-11-28.
- [ ] **MOMENT OCH BLAD: blad med en enda uppgiftstyp.** Regeln "inget blad har en enda uppgiftstyp" gäller
  stegringens blad; k3 d5 Blad 1–5 och procent moment 2 och 4 (före omsorteringen) är byggda per typ; Delen är
  omsorterad (2026-11-28). Inte mätt blad för
  blad i k3 d1 och d3. 2026-11-28.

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
