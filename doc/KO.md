# KÖ — öppna punkter som väntar på en egen order

Joachim 2026-11-26: kön bor här i repot, inte i en chatts minne. **Öppna punkter läggs hit i varje rapport, och
avklarade stryks.** En punkt här görs inte förrän Joachim ger en order om den — den smygs inte in i andra ordrar.

Varje punkt säger vad som brister, var det mättes och när.

## Grindarna

- [ ] **Sidlist-grinden är röd med 13 brott.** Uppgiftssidorna i nytt format (k3 d1, d3, d5 och procent) står utanför
  `kontroll-svep.js`, `yt-kontrakt.js` och `smalruta-svep.js` (V9: "ingen sida växer utanför mätningen"). Samma 13 på
  HEAD fadf77d, före 2026-11-27 års justeringar. Mätt 2026-11-27 (`verktyg/sidlist-grind.js`). 2026-11-28: samma 13,
  med procent delkapitel 2 Problemlösning (momentsidan och uppgiftssidan) varje brott omfattar 7 sidor i stället för 5. 2026-11-29:
  samma 13, nu 10 sidor per brott (Mönster k3 d2 och Plugg till prov k4 d3 i nytt format tillkom). 2026-12-01: samma 13, nu
  13 sidor per brott (procentens avsnittssidor Grunder, Andelen, Delen och Det hela tillkom; den gamla d1-sidan leder vidare). 2026-12-05: samma
  13, nu 15 sidor per brott (åttans procent moment 2 Repetition från åk 7, momentsidan och uppgiftssidan). Två brott på vägen
  rättades: kapitelsida-grindens handskrivna sidlista (nu upptäckt på disk) och nämnar- och flerruts-grindens filter, som
  inte tog med `ak8/k3/` (nu som sjuans k4, se nästa punkt).

- [ ] **Nämnar- och flerruts-grinden mäter inte sidorna i nytt format.** Sidorna står i grindarnas lista men ger noll
  mätpunkter (`ak7/k4/andelen`, mätt 2026-12-05), och på `ak8/k3/d2-repetition/uppgift.html` räknar nämnar-grinden 12 av
  104 svarsenheter: raderna är dolda tills typvalet är gjort, och proben gör inga typval (flerruts: 4 rader utan status).
  Grindarna är röda på de sidorna; proben behöver lära sig typvalet.

- [ ] **Koppling-grinden är röd med 1 brott: `alg-forenkla-parentes:problem` (k3 d3).** visning.formagaKey
  «problemlosning» ≠ id-suffix «problem», så kortet i navet öppnar ingen drill. Samma brott på HEAD d559c02, före
  2026-12-01 års ändringar. Mätt 2026-12-01 (`verktyg/koppling-grind.js`).

## Sidorna

- [x] **Talföljder med kommatecken på andra sidor — BESLUT (Joachim 2026-11-30): byggs om när sidan uppdateras, inte
  nu (samma princip som valrutorna).** Regeln "Talföljder: utan kommatecken, med ett fast mellanrum" (KONVENTIONER §3)
  gäller Mönster i dag. Talföljdsraden med kommatecken står kvar med tal i `blad-k1-d1.js` och `blad-k1-d3.js` (med
  ", …"), och med uttryck i k3 d1 i nytt format (`blad-k3-d1-tolka.js`, `-typer.js`, `-test.js`, `-metod.js`:
  "x, x + 1, x + 2"); de följer regeln när sidan uppdateras. Stängd som beslut.
- [ ] **Bladens loggning i k3:s nya format mäts inte av loggningsgrinden.** `loggnings-grind.js` mäter Plugg till prov
  k1 d10, balansmetodens kedja och kapitel 4; k3 d1, d3 och d2 i nytt format (k3-storen) mäts inte. Mönster Blad 1–3 är
  mätta i röken 2026-11-29 (varje ruta och val ger ett försök på alg-talfoljd:resonera, bråket ett).
- [ ] **MOMENT OCH BLAD (KONVENTIONER, Joachim 2026-11-28): lästal med rubriker som avslöjar typen.** Procent moment
  2, 3 och 4 är omsorterade (Delen version 2 2026-11-28, Andelen och Det hela version 3 2026-11-29), och moment 1 Blad
  5A/5B har inga typrubriker på lästalen sedan 2026-11-29. Övriga blad i nytt
  format, mätta 2026-11-28 (bladens rubrik och uppgifternas rubriker, uppgiftssidan vid 1366 × 768):
  - k3 d1 Tolka och teckna uttryck: Blad 1A/1B "Per styck och per gång" och Blad 2A/2B "Mer, mindre och delar" (bladets
    rubrik; uppgifterna är lästal). Blad 3 "Blandade uppgifter" namnger ingen typ.
  - k3 d3 Parenteser Blad 6 och Negativa termer och tillämpning Blad 3–4: bladets rubrik "Tillämpning" säger att det
    är lästal men inte vilken sort. Fråga till Joachim: räknas den?
- [ ] **MOMENT OCH BLAD: bladtitlar på momentsidan.** Bladen ska heta bara "Blad 1", "Blad 2" … Titlar står i dag på
  k3 d1 Tolka och teckna uttryck (Blad 1–3); k3 d5 Problemlösning är godkänt undantag (Joachim 2026-11-30, KONVENTIONER
  MOMENT OCH BLAD). Procent har inga sedan 2026-11-29
  (Delen sedan 2026-11-28). k3 d1
  Prioriteringsregeln och Räkna med uttryck och k3 d3 har inga titlar. Mätt 2026-11-28.
- [ ] **MOMENT OCH BLAD: blad med en enda uppgiftstyp.** Regeln "inget blad har en enda uppgiftstyp" gäller
  stegringens blad; k3 d5 Blad 1–5 (ett blad per sort) är godkänt undantag (Joachim 2026-11-30); procent moment 2, 3 och 4 är omsorterade (2026-11-28 och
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

## Procent åk 8 (2026-12-04)

- [ ] **Åttans startsida säger "Kapitel 1 och 2 är öppna; resten byggs under läsåret."** (`ak8/index.html`, hero), men
  kapitel 3 Procent är öppet sedan 2026-12-04. Förslag till ny lydelse: "Kapitel 1, 2 och 3 är öppna; resten byggs under
  läsåret." Elevtext — ändras först när Joachim godkänt lydelsen.
- [ ] **Moment 2 Blad 4 nr 3: rutan som egen rad.** Klartexten har likheten "20 % av 120 = □ % av 80" under rubriken och
  facit "Rutan: 30". Byggt: likheten står under rubriken, a) och b) med var sitt typval, och sist rutan själv som
  fortsättningsrad "20 % av 120 = ▢ % av 80" (loggad till Andelen). Fråga: är det rätt form, eller ska rutan stå i
  likheten under rubriken?
- [ ] **Åttans kunskapsläge (`ak8/k3/kunskapslage`) har överraden "Kapitel 3 · Plugg till prov"**, som sjuans
  ("Kapitel 4 · Plugg till prov"). Åttan har inget Plugg till prov än. Fråga: samma överrad, eller "Kapitel 3 · Procent"?
- [ ] **Kunskapslägets mätare visar "0 av 0"** i både sjuans och åttans procentkarta (inte nytt 2026-12-04; mätt med
  sådd evidens 2026-12-04: kartan färgas, mätaren räknar inte).
- [ ] **Moment 1 Grundläggande färdigheter har ingen Metodträning** (`ak8/k3/d1-grundlaggande`, som Plugg till prov:
  `utanTraning`, undantaget i momentsida-grindens UTAN_METOD). Planen nämner sjuans gren Byta form (B1–B7) under
  "Byta mellan former". Fråga: ska moment 1 få den grenen som metodträning (som moment 2 har Andelen, Delen och Det hela)?
- [ ] **Blad 1.1:s löv.** Blad 1.1 Decimaltal större än 1 loggar på `mult-rakna:sma` "Små tal" (k1 d6, åk 8
  repetition), eftersom kapitel 1 är hemvist och d6 inte har något löv för faktorer större än 1. Fråga: rätt löv, eller
  ett eget?
- [ ] **Blad 1.2 loggar två gånger per procentrad.** Decimalrutan och procentrutan loggar var sin evidens på
  `avr-avrundning:begrepp` (formkedjans vanliga loggning: varje ruta). Fråga: ska bara en av dem (avrundningen,
  decimalrutan) logga?
- [ ] **Loggningen i k1 d6 och d8 mäts inte av loggningsgrinden** (`loggnings-grind.js` mäter k1 d10, balansmetoden och
  kapitel 4). Blad 1.1 och 1.2 är mätta i röken 2026-12-04: 39 försök per blad 1.1 (svarsrutan per mellanledsrad, varje
  val, varje "Rätt svar"), 60 per blad 1.2.
- [ ] **Vänsterspalten på k1 d6 och d8: de äldre bladen har fått var sin rubrik.** När blad 1.1 och 1.2 kom in som
  rubrik med Variant A och B stod de äldre bladen rubriklösa bredvid, och navram-beteende fällde det ("varje flik får sin
  rubrik", Joachim 2026-10-31). Nu står t.ex. rubriken "Avrundning" med raden "Avrundning" under, som på k3 d3. Fråga: godkänt
  så, eller ska raden heta något annat (t.ex. "Blad")?
- [ ] **Stora tal på k1 d6: facit "48000000" klipps** (smalruta-svep, 84 px text i 74 px ruta). Rutan är en fast
  svarsruta (data-svar), som hålls i sitt mått med avsikt; samma på HEAD a82ed3c. Mätt 2026-12-05.
- [ ] **Elevtext-låset godkände äldre texter i d6 och d8.** Godkännandet görs per fil, så blad-titlarna "Stora tal",
  "Små tal", "Stora och små tal", "Problemuppgifter" (d6) och introtexterna i Avrundning och Överslagsräkning (d8), som
  stod ogodkända sedan förut, godkändes 2026-12-04 tillsammans med blad 1.1 och 1.2 (1233 → 1219 ogodkända).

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
