/* blad-k4-d1-forandring.js — AVSNITT 5 FÖRÄNDRING (åk 7, kapitel 4 Procent; F i åk 7, kärna i åk 8: åttans moment 4
   länkar hit, ingen kopia). Blad 1–6, varianterna A och B (order Joachim 2026-12-18, "Procent moment 4 Förändring").
   GENERERAD ur doc/innehall/ak8-procent-moment4-forandring.md (procentchatten, kontrollräknad av ramverkschatten
   2026-12-18), ordagrant: uppgifterna, facit och svarsraderna. Ändra innehållsfilen och generera om, ändra inte bladen
   här för hand. Testet ("Förändring, Test 1") står i blad-k4-d1-test.js, metodträningen (F1–F6) i blad-k4-d1-metod.js.
   FORMEN är sjuans avsnitt Andelen, Delen och Det hela (KONVENTIONER): momentsidan, uppgift.html?moment=forandring&blad=,
   blad utan titel (momentsidan visar "Blad 1" … "Blad 6", bladets rubrik är momentets namn), hakparenteserna (förlagan,
   [spiral]) bara i kommentarerna, inga hjälptexter, ingen miniräknare.
   SVARSRADERNA (beslut Joachim 2026-12-18), inga nya radtyper:
     Procentuell förändring   "Förändringen = ▢ − ▢ = ▢" — stegradens kombinationsrad med kombo.vanster (som k1 d6,
                              nu med minus: blad-karna-b.js); termerna är uppgiftens två tal, det större först
                              (kombo.exakt, Joachim 2026-12-19), svaret på värde; sedan Andelens rad som fortsättningsrad
                              (rad.forts, ingen egen bokstav). "x % mer/fler/dyrare": samma med "Skillnaden =".
     Andelens rad             sjuans fasta rad, oförändrad (Joachim 2026-12-18): "Andelen = ▢ = ▢ = ▢ = ▢ %" — ruta 1
                              delen/det hela EXAKT (förändringen delad med det ursprungliga värdet; delad med det nya
                              värdet är fel), ruta 2 ett bråk med samma värde, ruta 3 decimalform (valfri), ruta 4
                              procent. Bråket får vara större än 1. Facitkedjor med tre bråk ("30/250 = 3/25 = 12/100 =
                              12 %"): bråkrutan har det första (3/25), 12/100 där är också rätt (på värde). Kedjor utan
                              bråk ("150/50 = 3 = 300 %", "150/100 = 1,5 = 150 %"): bråkrutan är valfri (andel(…, null)),
                              talet står i decimalrutan.
     Nytt värde               Delens stegrad "100 % = ▢ | ▢ % = ▢/▢ = ▢ | ▢ % = ▢ · ▢ = ▢" och kombinationsraden
                              "▢ + ▢ = ▢" eller "▢ − ▢ = ▢" (Delens tvåsteg, rad.helheter + rad.kombo). Bara höjningen i
                              kronor (Blad 2 uppgift 1): stegraden ensam.
     Vanliga fel              flerval och sant/falskt med valrutan, inga fritexter; "Räkna rätt." med raderna ovan.
   Spärren: NivaRad — Blad 1 och 2 alltid öppna, därefter 80 % rätta rutor på bladet före (som sjuans moment).
   Mastery (kapitel 4:s store): lövet Förändring (proc-forandring:rakna, js/data/k4-taxonomi.js; F i åk 7, mål i åk 8).
   Ingen nätväg. */
(function(){
'use strict';
var P = window.BLAD_K4_D1_PROCENT; if(!P) return;
var Y = P.TYPER, NOD = 'proc-forandring:rakna';
function rund(v){ return Math.round(v * 1e6) / 1e6; }
function g(rubrik, rader, meningar){ var gr = Y.g(rubrik, rader); if(meningar) gr.meningar = meningar; return gr; }
function medNod(blad){ return Y.medNod(NOD, blad); }
// Radernas vänstertexter (elevtext i fält som låset ser).
var ORD = { forandringen: { vansterText: 'Förändringen' }.vansterText, skillnaden: { vansterText: 'Skillnaden' }.vansterText,
            andelen: { vansterText: 'Andelen' }.vansterText };
var E = { kr: 'kr', foljare: 'följare', deltagare: 'deltagare' };
// x: { fraga (deluppgiftens text på bokstavens rad), forts (fortsättningsrad, ingen bokstav) }.
function med(r, x){ if(x){ if(x.fraga) r.fraga = x.fraga; if(x.forts) r.forts = true; } return r; }
/* "Förändringen = a − b = c" / "Skillnaden = a − b = c": kombinationsraden med vänstertext (kombo.vanster). Termerna är
   uppgiftens två tal, det större först (kombo.exakt, Joachim 2026-12-19). */
function fr(ord, a, b, x){ return med({ typ: 'stegrad', helheter: [], kombo: { tecken: '−', vanster: ord, a: a, b: b, exakt: true } }, x); }
/* ANDELENS RAD (sjuans, oförändrad): del/hela exakt, mellan (bråk med samma värde; null → bråkrutan valfri, facit
   hundradelarna), decimalform valfri, procent. */
function andel(del, hela, mellan, x){
  var v = del / hela, pr = rund(100 * v);
  var m = mellan ? { form: 'brak', svar: mellan } : { form: 'brak', svar: pr + '/100', valfri: true };
  return med({ typ: 'flerled', vansterText: ORD.andelen, led: [
    { form: 'exakt', svar: del + '/' + hela }, m, { form: 'decimal', svar: rund(v), valfri: true }, { form: 'procent', svar: pr } ] }, x);
}
/* DELENS STEGRAD: det hela, procenttalet, facitvägens steg, enheten. */
function st(hela, procent, steg, enhet, x){ return med({ typ: 'stegrad', hela: hela, procent: procent, steg: steg, enhet: enhet }, x); }
/* NYTT VÄRDE: stegraden och kombinationsraden a tecken b (Delens tvåsteg med en helhet). */
function tva(hela, procent, steg, enhet, tecken, a, b, x){
  return med({ typ: 'stegrad', helheter: [ { hela: hela, procent: procent, steg: steg, enhet: enhet } ],
               kombo: { tecken: tecken, a: a, b: b, enhet: enhet } }, x);
}
// Flerval och sant/falskt med valrutan: ett rätt alternativ.
var SF = [{ alt: 'Sant' }.alt, { alt: 'Falskt' }.alt];
function val(alt, ratt, x){ return med({ typ: 'valruta', matte: true, alt: alt, ratt: [ratt] }, x); }
function dok(blad, tak){
  return { del: 'Del 1 Procent', moment: 'Förändring', blad: blad, arskurs: 7, roll: 'fördjupning',
           metod: 'Förändringen i procent av det ursprungliga värdet, och nytt värde med Delens stegrad', takregel: tak,
           kalla: 'doc/innehall/ak8-procent-moment4-forandring.md' };
}
var TITEL = { titel: 'Förändring' }.titel;
var BLAD = {};

/* ── BLAD 1A — Procentuell förändring ── */
BLAD['1A'] = function(){ return medNod({ titel: TITEL, dokument: dok('1A', 'golv'), grupper: [
  // 1 [L s. 109; J 838–840; G 63]
  g({ rubrik: 'Förändringen är given. Hur många procent har priset höjts eller sänkts?' }.rubrik, [
      andel(11, 20, '55/100', { fraga: { fraga: 'En termos kostade 20 kr. Priset höjs med 11 kr.' }.fraga }),
      andel(12, 120, '1/10', { fraga: { fraga: 'En kamera kostade 120 kr. Priset sänks med 12 kr.' }.fraga }),
      andel(332, 400, '83/100', { fraga: { fraga: 'En sko kostade 400 kr. Priset höjs med 332 kr.' }.fraga }) ]),
  // 2 [L blå 17–19; J 841–844]
  g({ rubrik: 'Höjning. Hur många procent har priset höjts?' }.rubrik, [
      fr(ORD.forandringen, 288, 160, { fraga: { fraga: 'Från 160 kr till 288 kr.' }.fraga }),
      andel(128, 160, '4/5', { forts: true }),
      fr(ORD.forandringen, 1336, 800, { fraga: { fraga: 'Från 800 kr till 1 336 kr.' }.fraga }),
      andel(536, 800, '67/100', { forts: true }),
      fr(ORD.forandringen, 144, 120, { fraga: { fraga: 'Från 120 kr till 144 kr.' }.fraga }),
      andel(24, 120, '1/5', { forts: true }),
      fr(ORD.forandringen, 280, 250, { fraga: { fraga: 'Från 250 kr till 280 kr.' }.fraga }),
      andel(30, 250, '3/25', { forts: true }) ]),
  // 3 [L blå 20–23; J 845–848; G 69]
  g({ rubrik: 'Sänkning. Hur många procent har priset sänkts?' }.rubrik, [
      fr(ORD.forandringen, 80, 72, { fraga: { fraga: 'Från 80 kr till 72 kr.' }.fraga }),
      andel(8, 80, '1/10', { forts: true }),
      fr(ORD.forandringen, 700, 574, { fraga: { fraga: 'Från 700 kr till 574 kr.' }.fraga }),
      andel(126, 700, '18/100', { forts: true }),
      fr(ORD.forandringen, 50, 36, { fraga: { fraga: 'Från 50 kr till 36 kr.' }.fraga }),
      andel(14, 50, '28/100', { forts: true }),
      fr(ORD.forandringen, 160, 72, { fraga: { fraga: 'Från 160 kr till 72 kr.' }.fraga }),
      andel(88, 160, '11/20', { forts: true }) ]),
  // 4 [J 838–848; L blå 17–23]
  g({ rubrik: 'Blandat' }.rubrik, [
      fr(ORD.forandringen, 66, 60, { fraga: { fraga: 'Från 60 kr till 66 kr. Hur många procent har priset höjts?' }.fraga }),
      andel(6, 60, '1/10', { forts: true }),
      fr(ORD.forandringen, 200, 180, { fraga: { fraga: 'Från 200 kr till 180 kr. Hur många procent har priset sänkts?' }.fraga }),
      andel(20, 200, '10/100', { forts: true }),
      fr(ORD.forandringen, 50, 24, { fraga: { fraga: 'Från 50 kr till 24 kr. Hur många procent har priset sänkts?' }.fraga }),
      andel(26, 50, '52/100', { forts: true }),
      fr(ORD.forandringen, 305, 250, { fraga: { fraga: 'Från 250 kr till 305 kr. Hur många procent har priset höjts?' }.fraga }),
      andel(55, 250, '11/50', { forts: true }) ]),
  // 5 [J 842]
  g({ rubrik: 'Antalet medlemmar i en klubb ökade från 600 till 864. Hur många procent ökade antalet?' }.rubrik, [
      fr(ORD.forandringen, 864, 600),
      andel(264, 600, '44/100', { forts: true }) ]),
  // 6 [G 74]
  g({ rubrik: 'En skateboard kostade 120 kr. Nu kostar den 72 kr. Hur många procent har priset sänkts?' }.rubrik, [
      fr(ORD.forandringen, 120, 72),
      andel(48, 120, '2/5', { forts: true }) ]),
  // 7 [L blå 21]
  g({ rubrik: 'Antalet deltagare i ett lopp minskade från 250 till 150. Hur många procent minskade antalet?' }.rubrik, [
      fr(ORD.forandringen, 250, 150),
      andel(100, 250, '2/5', { forts: true }) ]),
  // 8 [J 848]
  g({ rubrik: 'En jacka kostade 250 kr. Nu kostar den 310 kr. Hur många procent har priset höjts?' }.rubrik, [
      fr(ORD.forandringen, 310, 250),
      andel(60, 250, '6/25', { forts: true }) ])
] }); };

/* ── BLAD 2A — Nytt värde ── */
BLAD['2A'] = function(){ return medNod({ titel: TITEL, dokument: dok('2A', 'golv'), grupper: [
  // 1 [L blå 7; G 63]
  g({ rubrik: 'En gitarr kostar 230 kr. Priset höjs med 40 %. Hur många kronor höjs priset?' }.rubrik, [
      st(230, 40, 10, E.kr) ]),
  // 2 [L blå 8; J 801]
  g({ rubrik: 'En kamera kostar 300 kr. Priset höjs med 2 %. Vad blir det nya priset?' }.rubrik, [
      tva(300, 2, 1, E.kr, '+', 300, 6) ]),
  // 3 [J 802; G 69]
  g({ rubrik: 'En stol kostar 710 kr. Den säljs med 40 % rabatt. Vad blir det nya priset?' }.rubrik, [
      tva(710, 40, 10, E.kr, '−', 710, 284) ]),
  // 4 [J 803–804]
  g({ rubrik: 'Maja tjänar 12 000 kr i månaden. Lönen höjs med 4 %. Hur mycket tjänar hen efter höjningen?' }.rubrik, [
      tva(12000, 4, 1, E.kr, '+', 12000, 480) ]),
  // 5 [J 805–806; L blå 9]
  g({ rubrik: 'I ett konto finns 800 följare. Antalet ökar med 16 %. Hur många följare blir det?' }.rubrik, [
      tva(800, 16, 1, E.foljare, '+', 800, 128) ]),
  // 6 [L blå 10; G 74]
  g({ rubrik: 'En hjälm kostar 760 kr. Priset sänks med 75 %. Vad blir det nya priset?' }.rubrik, [
      tva(760, 75, 25, E.kr, '−', 760, 570) ]),
  // 7 [J 807]
  g({ rubrik: 'En stol kostar 390 kr. Priset höjs med 30 %. Vad blir det nya priset?' }.rubrik, [
      tva(390, 30, 10, E.kr, '+', 390, 117) ]),
  // 8 [L blå 11]
  g({ rubrik: 'I ett konto finns 520 följare. Antalet minskar med 35 %. Hur många följare blir det?' }.rubrik, [
      tva(520, 35, 5, E.foljare, '−', 520, 182) ]),
  // 9 [G 75–77; J 808]
  g({ rubrik: 'En gitarr kostar 300 kr. Den säljs med 16 % rabatt. Vad blir det nya priset?' }.rubrik, [
      tva(300, 16, 1, E.kr, '−', 300, 48) ])
] }); };

/* ── BLAD 3A — Mer än 100 % ── */
BLAD['3A'] = function(){ return medNod({ titel: TITEL, dokument: dok('3A', 'mellan'), grupper: [
  // 1 [L blå 27; K 4307]
  g({ rubrik: 'Hur många procent är 78 av 25?' }.rubrik, [
      andel(78, 25, '312/100') ]),
  // 2 [K 4308–4309]
  g({ rubrik: 'Förra året hade en skola 500 elever. I år är antalet 1 185. Hur många procent av förra årets antal är årets antal?' }.rubrik, [
      andel(1185, 500, '237/100') ]),
  // 3 [K 4310–4311; L blå 28]
  g({ rubrik: 'Hur många procent mer är 99 än 50?' }.rubrik, [
      fr(ORD.skillnaden, 99, 50),
      andel(49, 50, '98/100', { forts: true }) ]),
  // 4 [L blå 29–30]
  g({ rubrik: 'En filt kostar 128 kr i en butik och 80 kr i en annan. Hur många procent dyrare är den i den första butiken?' }.rubrik, [
      fr(ORD.skillnaden, 128, 80),
      andel(48, 80, '3/5', { forts: true }) ]),
  // 5 [K 4317–4318]
  g({ rubrik: 'I år har en arena 1 110 åskådare. Förra året var antalet 300. Hur många procent fler åskådare är det i år?' }.rubrik, [
      fr(ORD.skillnaden, 1110, 300),
      andel(810, 300, '270/100', { forts: true }) ]),
  // 6 [L blå 31–32, 50-lapparna]
  g({ rubrik: 'Ella har 4 femtiolappar. Ali har 1 femtiolapp. Hur många procent mer pengar har Ella än Ali?' }.rubrik, [
      fr(ORD.skillnaden, 200, 50),
      andel(150, 50, null, { forts: true }) ]),
  // 7 [spiral blad 1]
  g({ rubrik: 'En penna kostade 200 kr. Nu kostar den 84 kr. Hur många procent har priset sänkts?' }.rubrik, [
      fr(ORD.forandringen, 200, 84),
      andel(116, 200, '58/100', { forts: true }) ]),
  // 8 [spiral blad 2]
  g({ rubrik: 'En matta kostar 480 kr. Priset höjs med 15 %. Vad blir det nya priset?' }.rubrik, [
      tva(480, 15, 5, E.kr, '+', 480, 72) ])
] }); };

/* ── BLAD 4A — Förändring över 100 % ── */
BLAD['4A'] = function(){ return medNod({ titel: TITEL, dokument: dok('4A', 'mellan'), grupper: [
  // 1 [L 26; G 108]
  g({ rubrik: 'En hjälm kostade 25 kr. Priset höjs med 31 kr. Hur många procent har priset höjts?' }.rubrik, [
      andel(31, 25, '124/100') ]),
  // 2 [K 4314; G 110]
  g({ rubrik: 'Antalet medlemmar i en klubb fördubblades, från 35 till 70. Hur många procent ökade antalet?' }.rubrik, [
      fr(ORD.forandringen, 70, 35),
      andel(35, 35, null, { forts: true }) ]),
  // 3 [C Resonera mera; J 848]
  g({ rubrik: 'En aktie kostade 85 kr. Nu kostar den tre gånger så mycket, 255 kr. Hur många procent har priset ökat?' }.rubrik, [
      fr(ORD.forandringen, 255, 85),
      andel(170, 85, null, { forts: true }) ]),
  // 4 [L 27; G 111–113]
  g({ rubrik: 'En filt kostade 50 kr. Nu kostar den 162 kr. Hur många procent har priset höjts?' }.rubrik, [
      fr(ORD.forandringen, 162, 50),
      andel(112, 50, '224/100', { forts: true }) ]),
  // 5 [K 4325–4327]
  g({ rubrik: 'Antalet medlemmar i en klubb ökade från 300 till 867. Hur många procent ökade antalet?' }.rubrik, [
      fr(ORD.forandringen, 867, 300),
      andel(567, 300, '189/100', { forts: true }) ]),
  // 6 [L 28; K 4328]
  g({ rubrik: 'En ryggsäck kostade 250 kr. Nu kostar den 830 kr. Hur många procent har priset höjts?' }.rubrik, [
      fr(ORD.forandringen, 830, 250),
      andel(580, 250, '58/25', { forts: true }) ]),
  // 7 [D G 46; L 29]
  g({ rubrik: 'En tavla köptes för 18 kr på en loppis. Den såldes för 360 kr. Hur många procent ökade priset?' }.rubrik, [
      fr(ORD.forandringen, 360, 18),
      andel(342, 18, null, { forts: true }) ]),
  // 8 [spiral blad 3]
  g({ rubrik: 'Hur många procent är 74 av 20?' }.rubrik, [
      andel(74, 20, '370/100') ]),
  // 9 [spiral blad 1]
  g({ rubrik: 'Antalet medlemmar i en klubb ökade från 150 till 270. Hur många procent ökade antalet?' }.rubrik, [
      fr(ORD.forandringen, 270, 150),
      andel(120, 150, '4/5', { forts: true }) ])
] }); };

/* ── BLAD 5A — Flera förändringar efter varandra ── */
BLAD['5A'] = function(){ return medNod({ titel: TITEL, dokument: dok('5A', 'tak'), grupper: [
  // 1 [G 90]
  g({ rubrik: 'En cykel kostar 700 kr. Priset sänks med 10 %. Vad blir det nya priset?' }.rubrik, [
      tva(700, 10, 10, E.kr, '−', 700, 70) ]),
  // 2 [G 91; G spår 1 187]
  g({ rubrik: 'En skateboard kostar 1 100 kr. Priset höjs med 10 %. Sedan sänks det nya priset med 10 %.' }.rubrik, [
      tva(1100, 10, 10, E.kr, '+', 1100, 110, { fraga: { fraga: 'Vad kostar den efter den första förändringen?' }.fraga }),
      tva(1210, 10, 10, E.kr, '−', 1210, 121, { fraga: { fraga: 'Vad kostar den efter den andra förändringen?' }.fraga }) ]),
  // 3 [G 92; L röd 18]
  g({ rubrik: 'En gitarr kostar 850 kr. Priset höjs med 20 %. Sedan sänks det nya priset med 20 %.' }.rubrik, [
      tva(850, 20, 10, E.kr, '+', 850, 170, { fraga: { fraga: 'Vad kostar den efter den första förändringen?' }.fraga }),
      tva(1020, 20, 10, E.kr, '−', 1020, 204, { fraga: { fraga: 'Vad kostar den efter den andra förändringen?' }.fraga }) ]),
  // 4 [G 93]
  g({ rubrik: 'En cykel kostar 1 400 kr. Priset sänks med 20 %. Sedan sänks det nya priset med 10 %.' }.rubrik, [
      tva(1400, 20, 10, E.kr, '−', 1400, 280, { fraga: { fraga: 'Vad kostar den efter den första förändringen?' }.fraga }),
      tva(1120, 10, 10, E.kr, '−', 1120, 112, { fraga: { fraga: 'Vad kostar den efter den andra förändringen?' }.fraga }) ]),
  // 5 [J 819]
  g({ rubrik: 'En kudde kostar 600 kr. Priset höjs med 10 %. Sedan höjs det nya priset med 10 %.' }.rubrik, [
      tva(600, 10, 10, E.kr, '+', 600, 60, { fraga: { fraga: 'Vad kostar den efter den första förändringen?' }.fraga }),
      tva(660, 10, 10, E.kr, '+', 660, 66, { fraga: { fraga: 'Vad kostar den efter den andra förändringen?' }.fraga }),
      fr(ORD.forandringen, 726, 600, { fraga: { fraga: 'Hur många procent har priset förändrats totalt från början?' }.fraga }),
      andel(126, 600, '21/100', { forts: true }) ]),
  // 6 [spiral blad 1]
  g({ rubrik: 'Antalet medlemmar i en klubb minskade från 800 till 432. Hur många procent minskade antalet?' }.rubrik, [
      fr(ORD.forandringen, 800, 432),
      andel(368, 800, '46/100', { forts: true }) ]),
  // 7 [spiral blad 4]
  g({ rubrik: 'En vas kostade 600 kr. Nu kostar den 1 422 kr. Hur många procent har priset höjts?' }.rubrik, [
      fr(ORD.forandringen, 1422, 600),
      andel(822, 600, '137/100', { forts: true }) ])
] }); };

/* ── BLAD 6A — Vanliga fel ── */
BLAD['6A'] = function(){ return medNod({ titel: TITEL, dokument: dok('6A', 'tak'), grupper: [
  // 1 [K 4314; H avs. 7 uppg. 9]
  g({ rubrik: 'Sant eller falskt? Om ett pris fördubblas har det höjts med 100 %.' }.rubrik, [
      val(SF, SF[0]) ]),
  // 2 [C 96; K 4314]
  g({ rubrik: 'Ett pris höjdes från 80 kr till 100 kr. Leo räknar så här: 100 − 80 = 20, 20/100 = 20 %.' }.rubrik, [
      val([{ alt: 'A Leo har räknat ut förändringen fel.' }.alt, { alt: 'B Leo har delat med det nya priset i stället för med det gamla.' }.alt, { alt: 'C Inget är fel.' }.alt], 'B Leo har delat med det nya priset i stället för med det gamla.', { fraga: { fraga: 'Vad har Leo gjort fel?' }.fraga }),
      fr(ORD.forandringen, 100, 80, { fraga: { fraga: 'Räkna rätt.' }.fraga }),
      andel(20, 80, '1/4', { forts: true }) ]),
  // 3 [J 795, 848; C 96]
  g({ rubrik: 'Antalet besökare ökade från 30 till 60. Maja säger att antalet ökade med 200 %, eftersom 60/30 = 2 = 200 %.' }.rubrik, [
      val([{ alt: 'A Inget är fel.' }.alt, { alt: 'B Maja har räknat ut hur många procent det nya antalet är av det gamla, inte hur mycket det har ökat.' }.alt, { alt: 'C Maja har delat med det nya antalet.' }.alt], 'B Maja har räknat ut hur många procent det nya antalet är av det gamla, inte hur mycket det har ökat.', { fraga: { fraga: 'Vad har Maja gjort fel?' }.fraga }),
      fr(ORD.forandringen, 60, 30, { fraga: { fraga: 'Räkna rätt.' }.fraga }),
      andel(30, 30, null, { forts: true }) ]),
  // 4 [G spår 1 187; C 100; D G 28]
  g({ rubrik: 'En sko kostar 900 kr. Priset höjs med 10 %, och sedan sänks det nya priset med 10 %.' }.rubrik, [
      tva(900, 10, 10, E.kr, '+', 900, 90, { fraga: { fraga: 'Vad kostar den efter höjningen?' }.fraga }),
      tva(990, 10, 10, E.kr, '−', 990, 99, { fraga: { fraga: 'Vad kostar den efter sänkningen?' }.fraga }),
      val(SF, SF[1], { fraga: { fraga: 'Sant eller falskt? Priset är lika högt som från början.' }.fraga }) ]),
  // 5 [I 2049; G spår 1 175]
  g({ rubrik: 'Tre priser höjs. Vilken höjning är störst i procent?' }.rubrik, [
      val([{ alt: 'A Från 50 kr till 60 kr' }.alt, { alt: 'B Från 400 kr till 440 kr' }.alt, { alt: 'C Från 150 kr till 174 kr' }.alt], 'A Från 50 kr till 60 kr') ]),
  // 6 [A nivå 3; L röd 19; D R 19]
  g({ rubrik: 'Ett pris sänks med 20 % och sedan med 20 % till. Noah säger att priset har sänkts med 40 % totalt. Pröva med ett pris på 400 kr.' }.rubrik, [
      val([{ alt: 'A Noah har lagt ihop procenten rätt.' }.alt, { alt: 'B Procent kan aldrig läggas ihop.' }.alt, { alt: 'C Den andra förändringen räknas på det nya priset, inte på det första.' }.alt], 'C Den andra förändringen räknas på det nya priset, inte på det första.', { fraga: { fraga: 'Varför stämmer det inte?' }.fraga }),
      tva(400, 20, 10, E.kr, '−', 400, 80, { fraga: { fraga: 'Vad kostar varan efter båda förändringarna?' }.fraga }),
      tva(320, 20, 10, E.kr, '−', 320, 64, { forts: true }),
      fr(ORD.forandringen, 400, 256, { fraga: { fraga: 'Hur många procent har priset förändrats totalt?' }.fraga }),
      andel(144, 400, '36/100', { forts: true }) ]),
  // 7 [D Uppslaget; L 29]
  g({ rubrik: 'Sant eller falskt? Ett pris kan sänkas med 120 %.' }.rubrik, [
      val(SF, SF[1]) ]),
  // 8 [G 263c; H avs. 12 A 22]
  g({ rubrik: 'Ett pris höjs med 25 %. Hur många procent måste det nya priset sänkas för att bli som förut? Pröva med 100 kr.' }.rubrik, [
      val([{ alt: 'A 25 %' }.alt, { alt: 'B 20 %' }.alt, { alt: 'C 15 %' }.alt], 'B 20 %') ])
] }); };

/* ── BLAD 1B — Procentuell förändring ── */
BLAD['1B'] = function(){ return medNod({ titel: TITEL, dokument: dok('1B', 'golv'), grupper: [
  // 1 [L s. 109; J 838–840; G 63]
  g({ rubrik: 'Förändringen är given. Hur många procent har priset höjts eller sänkts?' }.rubrik, [
      andel(44, 50, '88/100', { fraga: { fraga: 'En lampa kostade 50 kr. Priset höjs med 44 kr.' }.fraga }),
      andel(75, 250, '3/10', { fraga: { fraga: 'En hjälm kostade 250 kr. Priset sänks med 75 kr.' }.fraga }),
      andel(84, 700, '12/100', { fraga: { fraga: 'En klocka kostade 700 kr. Priset höjs med 84 kr.' }.fraga }) ]),
  // 2 [L blå 17–19; J 841–844]
  g({ rubrik: 'Höjning. Hur många procent har priset höjts?' }.rubrik, [
      fr(ORD.forandringen, 400, 250, { fraga: { fraga: 'Från 250 kr till 400 kr.' }.fraga }),
      andel(150, 250, '3/5', { forts: true }),
      fr(ORD.forandringen, 1022, 700, { fraga: { fraga: 'Från 700 kr till 1 022 kr.' }.fraga }),
      andel(322, 700, '46/100', { forts: true }),
      fr(ORD.forandringen, 175, 125, { fraga: { fraga: 'Från 125 kr till 175 kr.' }.fraga }),
      andel(50, 125, '2/5', { forts: true }),
      fr(ORD.forandringen, 264, 150, { fraga: { fraga: 'Från 150 kr till 264 kr.' }.fraga }),
      andel(114, 150, '19/25', { forts: true }) ]),
  // 3 [L blå 20–23; J 845–848; G 69]
  g({ rubrik: 'Sänkning. Hur många procent har priset sänkts?' }.rubrik, [
      fr(ORD.forandringen, 150, 90, { fraga: { fraga: 'Från 150 kr till 90 kr.' }.fraga }),
      andel(60, 150, '2/5', { forts: true }),
      fr(ORD.forandringen, 200, 116, { fraga: { fraga: 'Från 200 kr till 116 kr.' }.fraga }),
      andel(84, 200, '42/100', { forts: true }),
      fr(ORD.forandringen, 50, 37, { fraga: { fraga: 'Från 50 kr till 37 kr.' }.fraga }),
      andel(13, 50, '26/100', { forts: true }),
      fr(ORD.forandringen, 150, 99, { fraga: { fraga: 'Från 150 kr till 99 kr.' }.fraga }),
      andel(51, 150, '17/50', { forts: true }) ]),
  // 4 [J 838–848; L blå 17–23]
  g({ rubrik: 'Blandat' }.rubrik, [
      fr(ORD.forandringen, 285, 150, { fraga: { fraga: 'Från 150 kr till 285 kr. Hur många procent har priset höjts?' }.fraga }),
      andel(135, 150, '9/10', { forts: true }),
      fr(ORD.forandringen, 300, 198, { fraga: { fraga: 'Från 300 kr till 198 kr. Hur många procent har priset sänkts?' }.fraga }),
      andel(102, 300, '34/100', { forts: true }),
      fr(ORD.forandringen, 25, 20, { fraga: { fraga: 'Från 25 kr till 20 kr. Hur många procent har priset sänkts?' }.fraga }),
      andel(5, 25, '20/100', { forts: true }),
      fr(ORD.forandringen, 345, 250, { fraga: { fraga: 'Från 250 kr till 345 kr. Hur många procent har priset höjts?' }.fraga }),
      andel(95, 250, '19/50', { forts: true }) ]),
  // 5 [J 842]
  g({ rubrik: 'Antalet elever i en skola ökade från 200 till 234. Hur många procent ökade antalet?' }.rubrik, [
      fr(ORD.forandringen, 234, 200),
      andel(34, 200, '17/100', { forts: true }) ]),
  // 6 [G 74]
  g({ rubrik: 'En tröja kostade 150 kr. Nu kostar den 120 kr. Hur många procent har priset sänkts?' }.rubrik, [
      fr(ORD.forandringen, 150, 120),
      andel(30, 150, '1/5', { forts: true }) ]),
  // 7 [L blå 21]
  g({ rubrik: 'Antalet besökare i ett museum minskade från 160 till 96. Hur många procent minskade antalet?' }.rubrik, [
      fr(ORD.forandringen, 160, 96),
      andel(64, 160, '2/5', { forts: true }) ]),
  // 8 [J 848]
  g({ rubrik: 'En gitarr kostade 250 kr. Nu kostar den 460 kr. Hur många procent har priset höjts?' }.rubrik, [
      fr(ORD.forandringen, 460, 250),
      andel(210, 250, '21/25', { forts: true }) ])
] }); };

/* ── BLAD 2B — Nytt värde ── */
BLAD['2B'] = function(){ return medNod({ titel: TITEL, dokument: dok('2B', 'golv'), grupper: [
  // 1 [L blå 7; G 63]
  g({ rubrik: 'En lampa kostar 350 kr. Priset höjs med 30 %. Hur många kronor höjs priset?' }.rubrik, [
      st(350, 30, 10, E.kr) ]),
  // 2 [L blå 8; J 801]
  g({ rubrik: 'En hjälm kostar 600 kr. Priset höjs med 4 %. Vad blir det nya priset?' }.rubrik, [
      tva(600, 4, 1, E.kr, '+', 600, 24) ]),
  // 3 [J 802; G 69]
  g({ rubrik: 'En skateboard kostar 460 kr. Den säljs med 40 % rabatt. Vad blir det nya priset?' }.rubrik, [
      tva(460, 40, 10, E.kr, '−', 460, 184) ]),
  // 4 [J 803–804]
  g({ rubrik: 'Leo tjänar 20 000 kr i månaden. Lönen höjs med 5 %. Hur mycket tjänar hen efter höjningen?' }.rubrik, [
      tva(20000, 5, 5, E.kr, '+', 20000, 1000) ]),
  // 5 [J 805–806; L blå 9]
  g({ rubrik: 'I ett lopp finns 1 000 deltagare. Antalet ökar med 15 %. Hur många deltagare blir det?' }.rubrik, [
      tva(1000, 15, 5, E.deltagare, '+', 1000, 150) ]),
  // 6 [L blå 10; G 74]
  g({ rubrik: 'En halsduk kostar 300 kr. Priset sänks med 25 %. Vad blir det nya priset?' }.rubrik, [
      tva(300, 25, 25, E.kr, '−', 300, 75) ]),
  // 7 [J 807]
  g({ rubrik: 'En sko kostar 550 kr. Priset höjs med 70 %. Vad blir det nya priset?' }.rubrik, [
      tva(550, 70, 10, E.kr, '+', 550, 385) ]),
  // 8 [L blå 11]
  g({ rubrik: 'I ett lopp finns 180 deltagare. Antalet minskar med 5 %. Hur många deltagare blir det?' }.rubrik, [
      tva(180, 5, 5, E.deltagare, '−', 180, 9) ]),
  // 9 [G 75–77; J 808]
  g({ rubrik: 'En penna kostar 900 kr. Den säljs med 18 % rabatt. Vad blir det nya priset?' }.rubrik, [
      tva(900, 18, 1, E.kr, '−', 900, 162) ])
] }); };

/* ── BLAD 3B — Mer än 100 % ── */
BLAD['3B'] = function(){ return medNod({ titel: TITEL, dokument: dok('3B', 'mellan'), grupper: [
  // 1 [L blå 27; K 4307]
  g({ rubrik: 'Hur många procent är 39 av 25?' }.rubrik, [
      andel(39, 25, '156/100') ]),
  // 2 [K 4308–4309]
  g({ rubrik: 'Förra året hade ett museum 700 besökare. I år är antalet 1 610. Hur många procent av förra årets antal är årets antal?' }.rubrik, [
      andel(1610, 700, '230/100') ]),
  // 3 [K 4310–4311; L blå 28]
  g({ rubrik: 'Hur många procent mer är 230 än 92?' }.rubrik, [
      fr(ORD.skillnaden, 230, 92),
      andel(138, 92, '3/2', { forts: true }) ]),
  // 4 [L blå 29–30]
  g({ rubrik: 'En ryggsäck kostar 165 kr i en butik och 150 kr i en annan. Hur många procent dyrare är den i den första butiken?' }.rubrik, [
      fr(ORD.skillnaden, 165, 150),
      andel(15, 150, '1/10', { forts: true }) ]),
  // 5 [K 4317–4318]
  g({ rubrik: 'I år har en arena 1 940 åskådare. Förra året var antalet 500. Hur många procent fler åskådare är det i år?' }.rubrik, [
      fr(ORD.skillnaden, 1940, 500),
      andel(1440, 500, '288/100', { forts: true }) ]),
  // 6 [L blå 31–32, 50-lapparna]
  g({ rubrik: 'Ella har 5 femtiolappar. Ali har 2 femtiolappar. Hur många procent mer pengar har Ella än Ali?' }.rubrik, [
      fr(ORD.skillnaden, 250, 100),
      andel(150, 100, null, { forts: true }) ]),
  // 7 [spiral blad 1]
  g({ rubrik: 'En hjälm kostade 200 kr. Nu kostar den 86 kr. Hur många procent har priset sänkts?' }.rubrik, [
      fr(ORD.forandringen, 200, 86),
      andel(114, 200, '57/100', { forts: true }) ]),
  // 8 [spiral blad 2]
  g({ rubrik: 'En filt kostar 480 kr. Priset höjs med 35 %. Vad blir det nya priset?' }.rubrik, [
      tva(480, 35, 5, E.kr, '+', 480, 168) ])
] }); };

/* ── BLAD 4B — Förändring över 100 % ── */
BLAD['4B'] = function(){ return medNod({ titel: TITEL, dokument: dok('4B', 'mellan'), grupper: [
  // 1 [L 26; G 108]
  g({ rubrik: 'En ryggsäck kostade 50 kr. Priset höjs med 70 kr. Hur många procent har priset höjts?' }.rubrik, [
      andel(70, 50, '140/100') ]),
  // 2 [K 4314; G 110]
  g({ rubrik: 'Antalet följare i ett konto fördubblades, från 85 till 170. Hur många procent ökade antalet?' }.rubrik, [
      fr(ORD.forandringen, 170, 85),
      andel(85, 85, null, { forts: true }) ]),
  // 3 [C Resonera mera; J 848]
  g({ rubrik: 'En aktie kostade 55 kr. Nu kostar den tre gånger så mycket, 165 kr. Hur många procent har priset ökat?' }.rubrik, [
      fr(ORD.forandringen, 165, 55),
      andel(110, 55, null, { forts: true }) ]),
  // 4 [L 27; G 111–113]
  g({ rubrik: 'En kudde kostade 25 kr. Nu kostar den 59 kr. Hur många procent har priset höjts?' }.rubrik, [
      fr(ORD.forandringen, 59, 25),
      andel(34, 25, '136/100', { forts: true }) ]),
  // 5 [K 4325–4327]
  g({ rubrik: 'Antalet medlemmar i en klubb ökade från 800 till 2 320. Hur många procent ökade antalet?' }.rubrik, [
      fr(ORD.forandringen, 2320, 800),
      andel(1520, 800, '190/100', { forts: true }) ]),
  // 6 [L 28; K 4328]
  g({ rubrik: 'En keps kostade 75 kr. Nu kostar den 174 kr. Hur många procent har priset höjts?' }.rubrik, [
      fr(ORD.forandringen, 174, 75),
      andel(99, 75, '33/25', { forts: true }) ]),
  // 7 [D G 46; L 29]
  g({ rubrik: 'En tavla köptes för 14 kr på en loppis. Den såldes för 280 kr. Hur många procent ökade priset?' }.rubrik, [
      fr(ORD.forandringen, 280, 14),
      andel(266, 14, null, { forts: true }) ]),
  // 8 [spiral blad 3]
  g({ rubrik: 'Hur många procent är 82 av 50?' }.rubrik, [
      andel(82, 50, '164/100') ]),
  // 9 [spiral blad 1]
  g({ rubrik: 'Antalet elever i en skola ökade från 250 till 450. Hur många procent ökade antalet?' }.rubrik, [
      fr(ORD.forandringen, 450, 250),
      andel(200, 250, '4/5', { forts: true }) ])
] }); };

/* ── BLAD 5B — Flera förändringar efter varandra ── */
BLAD['5B'] = function(){ return medNod({ titel: TITEL, dokument: dok('5B', 'tak'), grupper: [
  // 1 [G 90]
  g({ rubrik: 'En vas kostar 1 200 kr. Priset sänks med 10 %. Vad blir det nya priset?' }.rubrik, [
      tva(1200, 10, 10, E.kr, '−', 1200, 120) ]),
  // 2 [G 91; G spår 1 187]
  g({ rubrik: 'En väska kostar 2 000 kr. Priset höjs med 10 %. Sedan sänks det nya priset med 10 %.' }.rubrik, [
      tva(2000, 10, 10, E.kr, '+', 2000, 200, { fraga: { fraga: 'Vad kostar den efter den första förändringen?' }.fraga }),
      tva(2200, 10, 10, E.kr, '−', 2200, 220, { fraga: { fraga: 'Vad kostar den efter den andra förändringen?' }.fraga }) ]),
  // 3 [G 92; L röd 18]
  g({ rubrik: 'En cykel kostar 2 000 kr. Priset höjs med 20 %. Sedan sänks det nya priset med 20 %.' }.rubrik, [
      tva(2000, 20, 10, E.kr, '+', 2000, 400, { fraga: { fraga: 'Vad kostar den efter den första förändringen?' }.fraga }),
      tva(2400, 20, 10, E.kr, '−', 2400, 480, { fraga: { fraga: 'Vad kostar den efter den andra förändringen?' }.fraga }) ]),
  // 4 [G 93]
  g({ rubrik: 'En jacka kostar 1 600 kr. Priset sänks med 20 %. Sedan sänks det nya priset med 10 %.' }.rubrik, [
      tva(1600, 20, 10, E.kr, '−', 1600, 320, { fraga: { fraga: 'Vad kostar den efter den första förändringen?' }.fraga }),
      tva(1280, 10, 10, E.kr, '−', 1280, 128, { fraga: { fraga: 'Vad kostar den efter den andra förändringen?' }.fraga }) ]),
  // 5 [J 819]
  g({ rubrik: 'En cykel kostar 700 kr. Priset höjs med 25 %. Sedan höjs det nya priset med 20 %.' }.rubrik, [
      tva(700, 25, 25, E.kr, '+', 700, 175, { fraga: { fraga: 'Vad kostar den efter den första förändringen?' }.fraga }),
      tva(875, 20, 4, E.kr, '+', 875, 175, { fraga: { fraga: 'Vad kostar den efter den andra förändringen?' }.fraga }),
      fr(ORD.forandringen, 1050, 700, { fraga: { fraga: 'Hur många procent har priset förändrats totalt från början?' }.fraga }),
      andel(350, 700, '50/100', { forts: true }) ]),
  // 6 [spiral blad 1]
  g({ rubrik: 'Antalet besökare i ett museum minskade från 300 till 213. Hur många procent minskade antalet?' }.rubrik, [
      fr(ORD.forandringen, 300, 213),
      andel(87, 300, '29/100', { forts: true }) ]),
  // 7 [spiral blad 4]
  g({ rubrik: 'En matta kostade 500 kr. Nu kostar den 1 135 kr. Hur många procent har priset höjts?' }.rubrik, [
      fr(ORD.forandringen, 1135, 500),
      andel(635, 500, '127/100', { forts: true }) ])
] }); };

/* ── BLAD 6B — Vanliga fel ── */
BLAD['6B'] = function(){ return medNod({ titel: TITEL, dokument: dok('6B', 'tak'), grupper: [
  // 1 [K 4314; H avs. 7 uppg. 9]
  g({ rubrik: 'Sant eller falskt? Om ett pris halveras har det sänkts med 50 %.' }.rubrik, [
      val(SF, SF[0]) ]),
  // 2 [C 96; K 4314]
  g({ rubrik: 'Ett pris höjdes från 60 kr till 75 kr. Ida räknar så här: 75 − 60 = 15, 15/75 = 20 %.' }.rubrik, [
      val([{ alt: 'A Ida har delat med det nya priset i stället för med det gamla.' }.alt, { alt: 'B Inget är fel.' }.alt, { alt: 'C Ida har räknat ut förändringen fel.' }.alt], 'A Ida har delat med det nya priset i stället för med det gamla.', { fraga: { fraga: 'Vad har Ida gjort fel?' }.fraga }),
      fr(ORD.forandringen, 75, 60, { fraga: { fraga: 'Räkna rätt.' }.fraga }),
      andel(15, 60, '1/4', { forts: true }) ]),
  // 3 [J 795, 848; C 96]
  g({ rubrik: 'Antalet följare ökade från 40 till 120. Elias säger att antalet ökade med 300 %, eftersom 120/40 = 3 = 300 %.' }.rubrik, [
      val([{ alt: 'A Elias har delat med det nya antalet.' }.alt, { alt: 'B Inget är fel.' }.alt, { alt: 'C Elias har räknat ut hur många procent det nya antalet är av det gamla, inte hur mycket det har ökat.' }.alt], 'C Elias har räknat ut hur många procent det nya antalet är av det gamla, inte hur mycket det har ökat.', { fraga: { fraga: 'Vad har Elias gjort fel?' }.fraga }),
      fr(ORD.forandringen, 120, 40, { fraga: { fraga: 'Räkna rätt.' }.fraga }),
      andel(80, 40, null, { forts: true }) ]),
  // 4 [G spår 1 187; C 100; D G 28]
  g({ rubrik: 'En mugg kostar 900 kr. Priset höjs med 20 %, och sedan sänks det nya priset med 20 %.' }.rubrik, [
      tva(900, 20, 10, E.kr, '+', 900, 180, { fraga: { fraga: 'Vad kostar den efter höjningen?' }.fraga }),
      tva(1080, 20, 10, E.kr, '−', 1080, 216, { fraga: { fraga: 'Vad kostar den efter sänkningen?' }.fraga }),
      val(SF, SF[1], { fraga: { fraga: 'Sant eller falskt? Priset är lika högt som från början.' }.fraga }) ]),
  // 5 [I 2049; G spår 1 175]
  g({ rubrik: 'Tre priser höjs. Vilken höjning är störst i procent?' }.rubrik, [
      val([{ alt: 'A Från 400 kr till 460 kr' }.alt, { alt: 'B Från 80 kr till 96 kr' }.alt, { alt: 'C Från 250 kr till 285 kr' }.alt], 'B Från 80 kr till 96 kr') ]),
  // 6 [A nivå 3; L röd 19; D R 19]
  g({ rubrik: 'Ett pris höjs med 50 % och sedan med 50 % till. Vera säger att priset har höjts med 100 % totalt. Pröva med ett pris på 80 kr.' }.rubrik, [
      val([{ alt: 'A Den andra förändringen räknas på det nya priset, inte på det första.' }.alt, { alt: 'B Vera har lagt ihop procenten rätt.' }.alt, { alt: 'C Procent kan aldrig läggas ihop.' }.alt], 'A Den andra förändringen räknas på det nya priset, inte på det första.', { fraga: { fraga: 'Varför stämmer det inte?' }.fraga }),
      tva(80, 50, 50, E.kr, '+', 80, 40, { fraga: { fraga: 'Vad kostar varan efter båda förändringarna?' }.fraga }),
      tva(120, 50, 50, E.kr, '+', 120, 60, { forts: true }),
      fr(ORD.forandringen, 180, 80, { fraga: { fraga: 'Hur många procent har priset förändrats totalt?' }.fraga }),
      andel(100, 80, '5/4', { forts: true }) ]),
  // 7 [D Uppslaget; L 29]
  g({ rubrik: 'Sant eller falskt? Ett antal kan minska med 150 %.' }.rubrik, [
      val(SF, SF[1]) ]),
  // 8 [G 263c; H avs. 12 A 22]
  g({ rubrik: 'Ett pris höjs med 100 %. Hur många procent måste det nya priset sänkas för att bli som förut? Pröva med 100 kr.' }.rubrik, [
      val([{ alt: 'A 100 %' }.alt, { alt: 'B 50 %' }.alt, { alt: 'C 25 %' }.alt], 'B 50 %') ])
] }); };

/* MOMENTET: sex blad, varianterna A och B, utan bladtitlar (momentsidan: "Blad 1" … "Blad 6"). Spärren: NivaRad, krav
   80 % rätta rutor på bladet före; Blad 1 och 2 alltid öppna. roll: F i åk 7 (momentsidans märke). */
var MOMENT = { titel: TITEL, varianter: ['A', 'B'], roll: 'fordjupning',
  nivaPrefix: 'k4d1', nivaId: 'forandring', nivaKrav: { andel: 0.8 },
  blad: [ { nr: 1, titel: '' }, { nr: 2, titel: '' }, { nr: 3, titel: '' }, { nr: 4, titel: '' }, { nr: 5, titel: '' },
          { nr: 6, titel: '' } ] };

window.BLAD_K4_D1_FORANDRING = {
  MOMENT: MOMENT,
  blad: function(id){ var b = BLAD[String(id || '').toUpperCase()]; return b ? b() : null; },
  idn: function(){ return Object.keys(BLAD); },
  // Testet och metodträningen (F1–F6) bygger med samma svarsrader.
  TYPER: { fr: fr, andel: andel, st: st, tva: tva, val: val, SF: SF, ORD: ORD, E: E, NOD: NOD, g: g }
};
})();
