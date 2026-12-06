/* blad-k4-d1-hela-mr.js — F-MOMENTET "ANDEL, DEL OCH HELA MED MINIRÄKNARE" i sjuans avsnitt Det hela (åk 7, kapitel 4
   Procent; F i åk 7, kärna i åk 8: åttans moment 3 länkar hit). Blad 1–3, varianterna A och B (Joachim 2026-12-05).
   Källa: doc/innehall/k4-d1-procent-moment4-miniraknare.md — åttans procentchatt, kontrollräknad av ramverkschatten
   2026-12-05, ordagrant. Byggt som Andelens och Delens F-moment (blad-k4-d1-andelen-mr.js, blad-k4-d1-delen-mr.js).
   MOMENT OCH BLAD (KONVENTIONER): bladen har ingen titel — momentsidan visar "Blad 1" … "Blad 3", bladets rubrik är
   momentets namn. Bara Blad 1 har rubriker som namnger metoden. Hakparenteserna (förlagan, [författad], [spiral]) står i
   kommentarerna, inte på bladet. Inga hjälptexter.
   SVARSRADEN (Joachim 2026-12-05): den spegelvända stegraden med mr (KONVENTIONER: DET HELAS RAD MED MINIRÄKNARE), ingen
   ny radtyp: "▢ % = ▢ kr" och "100 % = ▢/▢ ≈ ▢ kr" — delen över decimalformen (formruta: 0,23 godkänns, 23 och 23/100
   underkänns), svaret med decimaler (0 eller 1) och enhet. Mittraden och raden "100 % = ▢ · ▢" faller bort.
   RESTEN-RADEN "Resten = ▢ − ▢ = ▢" som i sjuans Det hela: under alla lästal på Blad 2 och under Blad 3 nr 1–3, inte
   under jämföra, rimligt svar, vem har räknat rätt och hitta felet. Tom (restTom) där uppgiften frågar efter det hela;
   krävs (rest) i Blad 3 nr 3, där talen är exakta och raden har "=" ("Räkna exakt").
   AVRUNDNINGSREGELN och beskeden som i Andelen och Delen (formrutans decimaler, avrundatBesked i blad-karna-b.js).
   LOGGNINGEN: raden loggar ett försök (rad.loggRad), rätt bara om alla rutor är rätt; en tom Resten-rad som får stå tom
   räknas inte. En uppgift med två delar ("Butik A:", "Butik B:") är en rad.
   Blad 1: frågan ("23 % är 186 kr. Svara i hela kronor.") på bokstavens rad och raderna under (K-D). Uträkningarna i
   Vem har räknat rätt och Hitta felet står under rubriken (grupp.meningar); division med ett decimaltal staplas här
   (delat), eftersom brakUt bara läser heltal (KO).
   Spärren: NivaRad — Blad 1 och 2 alltid öppna, därefter 80 % rätta rutor på bladet före.
   Mastery (kapitel 4:s store): lövet "Det hela" (proc-hela:rakna), samma som sjuans moment Det hela. Ingen nätväg. */
(function(){
'use strict';
var P = window.BLAD_K4_D1_PROCENT; if(!P) return;
var Y = P.TYPER, HELA = 'proc-hela:rakna';
function g(rubrik, rader, meningar){ var gr = Y.g(rubrik, rader); if(meningar) gr.meningar = meningar; return gr; }
function medNod(blad){ return Y.medNod(HELA, blad); }
/* EN DEL: procenttalet, delen, svarets decimaler (null: exakt, "="), enheten. o.etikett ovanför; o.rest / o.restTom:
   Resten-raden; o.enhetSvar: svarets enhet när den är en annan. */
function del(procent, delen, d, enhet, o){
  var x = { procent: procent, del: delen };
  if(d != null) x.decimaler = d;
  if(enhet) x.enhet = enhet;
  if(o) Object.keys(o).forEach(function(k){ x[k] = o[k]; });
  return x;
}
var EXAKT = null, TOM = { restTom: true };
/* SVARSRADEN: en spegelvänd stegrad med mr — delarna. r.fraga: frågan på bokstavens rad och raderna under; r.forts. */
function rad(delar, r){
  var x = { typ: 'stegrad', spegel: true, loggRad: true, mr: delar };
  if(r && r.fraga) x.fraga = r.fraga;
  if(r && r.forts) x.forts = true;
  return x;
}
function ett(procent, delen, d, enhet, o, r){ return rad([ del(procent, delen, d, enhet, o) ], r); }
// Flerval och sant/falskt med valrutan: ett rätt alternativ.
function val(alt, ratt, fraga, forts){ var r = { typ: 'valruta', matte: true, alt: alt, ratt: [ratt] }; if(fraga) r.fraga = fraga; if(forts) r.forts = true; return r; }
function dok(blad, tak){
  return { del: 'Del 1 Procent', moment: 'Andel, del och hela med miniräknare', blad: blad, arskurs: 7, roll: 'fördjupning',
           metod: 'Det hela = delen / procenttalet i decimalform, med miniräknare', takregel: tak,
           kalla: 'doc/innehall/k4-d1-procent-moment4-miniraknare.md' };
}
/* DELAT MED ETT DECIMALTAL, staplat ("93 / 0,17 ≈ 547,1 kg"): bråkets markering som brakUt ger heltalsbråken. brakUt
   läser bara heltal och skulle göra 0,17 till 0 och ,17 (KO), så bråket skrivs här. Talen är matematik. */
function delat(t, n){ return '<span class="ovn-brak"><span class="ovn-brak-taljare">' + t + '</span><span class="ovn-brak-strecket"></span><span class="ovn-brak-namnare">' + n + '</span></span>'; }
/* Elevtext i fält (elevtext-låset). Ordagrant ur innehållsfilen. Enheterna efter rutorna står i E. */
var TITEL = { titel: 'Andel, del och hela med miniräknare' }.titel;
var T = {
  intro:  { intro: 'Hur mycket är 100 %? Använd miniräknaren.' }.intro,
  hela:   { rubrik: 'Procent i hela tal' }.rubrik,
  dec:    { rubrik: 'Procent med decimaler' }.rubrik,
  bland:  { rubrik: 'Blandat' }.rubrik,
  hk:     { fraga: 'Svara i hela kronor.' }.fraga,
  ed:     { fraga: 'Svara med en decimal.' }.fraga,
  fel:    { fraga: 'Vad är fel?' }.fraga,
  rakna:  { fraga: 'Räkna rätt.' }.fraga,
  vem:    { fraga: 'Vem har räknat rätt?' }.fraga,
  rimligt: { fraga: 'Vilket svar är rimligt för hela summan? Gör ett överslag.' }.fraga,
  mr:     { fraga: 'Räkna med miniräknaren. Svara i hela kronor.' }.fraga,
  butikA: { etikett: 'Butik A:' }.etikett, butikB: { etikett: 'Butik B:' }.etikett,
  ella:   { text: 'Ella räknar så här:' }.text, omar: { text: 'Omar räknar så här:' }.text, leo: { text: 'Leo räknar så här:' }.text
};
var E = { kr: 'kr', kg: 'kg', m: 'm', elever: 'elever', invanare: 'invånare', mal: 'mål', min: 'min', besokare: 'besökare',
          g: 'g', km: 'km', liter: 'liter', askadare: 'åskådare' };
var ALT = {
  sf:     [ { alt: 'Sant' }.alt, { alt: 'Falskt' }.alt ],
  vem:    [ { alt: 'A. Ella' }.alt, { alt: 'B. Omar' }.alt, { alt: 'C. Leo' }.alt ],
  cykel:  [ { alt: 'A. Cykeln i butik A' }.alt, { alt: 'B. Cykeln i butik B' }.alt, { alt: 'C. De har samma ordinarie pris' }.alt ],
  jacka:  [ { alt: 'A. Jackan i butik A' }.alt, { alt: 'B. Jackan i butik B' }.alt, { alt: 'C. De har samma ordinarie pris' }.alt ],
  rimA:   [ { alt: 'A. 200 kr' }.alt, { alt: 'B. 1 400 kr' }.alt, { alt: 'C. 5 300 kr' }.alt, { alt: 'D. 20 000 kr' }.alt ],
  rimB:   [ { alt: 'A. 170 kr' }.alt, { alt: 'B. 690 kr' }.alt, { alt: 'C. 1 600 kr' }.alt, { alt: 'D. 29 000 kr' }.alt ],
  // Hitta felet: samma fyra fel, i olika ordning i A och B (filen: rätt svar B D A C i A, C B D A i B).
  felA:   [ { alt: 'A. Decimalformen är fel.' }.alt, { alt: 'B. Det är multiplicerat i stället för delat.' }.alt,
            { alt: 'C. Procenttalet hör till fel del (rabatten i stället för det som är kvar).' }.alt, { alt: 'D. Svaret är avrundat nedåt i stället för uppåt.' }.alt ],
  felB:   [ { alt: 'A. Procenttalet hör till fel del (rabatten i stället för det som är kvar).' }.alt, { alt: 'B. Svaret är avrundat nedåt i stället för uppåt.' }.alt,
            { alt: 'C. Det är multiplicerat i stället för delat.' }.alt, { alt: 'D. Decimalformen är fel.' }.alt ]
};
// "23 % är 186 kr. Svara i hela kronor." (Blad 1): frågan på bokstavens rad och raderna under (K-D).
function b1(fraga, procent, delen, d, enhet){ return ett(procent, delen, d, enhet, null, { fraga: fraga + ' ' + (d ? T.ed : T.hk) }); }
// Hitta felet (Blad 3 nr 8–11): a) vad är fel (A–D), b) räkna rätt.
function hittaFelet(rubrik, rakning, alt, ratt, procent, delen, d, enhet){
  return g(rubrik, [ val(alt, alt['ABCD'.indexOf(ratt)], T.fel), ett(procent, delen, d, enhet, null, { fraga: T.rakna }) ], [rakning]);
}
var BLAD = {};

/* ── BLAD 1A — metoden: sorterad start (procent i hela tal, procent med decimaler), sedan blandat ── */
BLAD['1A'] = function(){ return medNod({ titel: TITEL, intro: T.intro, dokument: dok('1A', 'golv'), grupper: [
  // [7:G exempel 22–24, 7:G 4191c, 4192, J 887–889, K 4507–4514]
  g(T.hela, [ b1({ fraga: '23 % är 186 kr.' }.fraga, 23, 186, 0, E.kr), b1({ fraga: '37 % är 94 kg.' }.fraga, 37, 94, 1, E.kg),
              b1({ fraga: '17 % är 58 kr.' }.fraga, 17, 58, 0, E.kr), b1({ fraga: '64 % är 215 kr.' }.fraga, 64, 215, 0, E.kr),
              b1({ fraga: '9 % är 47 m.' }.fraga, 9, 47, 1, E.m), b1({ fraga: '41 % är 307 kr.' }.fraga, 41, 307, 0, E.kr) ]),
  // [7:G 4201–4203, 7:H 5186c]
  g(T.dec, [ b1({ fraga: '4,8 % är 127 kr.' }.fraga, 4.8, 127, 0, E.kr), b1({ fraga: '18,5 % är 63 kr.' }.fraga, 18.5, 63, 0, E.kr),
             b1({ fraga: '0,7 % är 9 kr.' }.fraga, 0.7, 9, 0, E.kr), b1({ fraga: '2,4 % är 38 kg.' }.fraga, 2.4, 38, 1, E.kg),
             b1({ fraga: '13,6 % är 52 m.' }.fraga, 13.6, 52, 1, E.m), b1({ fraga: '6,5 % är 71 kr.' }.fraga, 6.5, 71, 0, E.kr) ]),
  // [A 65–79, J 888]
  g(T.bland, [ b1({ fraga: '29 % är 163 kr.' }.fraga, 29, 163, 0, E.kr), b1({ fraga: '8,5 % är 46 kg.' }.fraga, 8.5, 46, 1, E.kg),
               b1({ fraga: '57 % är 212 kr.' }.fraga, 57, 212, 0, E.kr), b1({ fraga: '0,9 % är 23 kr.' }.fraga, 0.9, 23, 0, E.kr),
               b1({ fraga: '43 % är 96 kg.' }.fraga, 43, 96, 1, E.kg), b1({ fraga: '3,5 % är 58 kr.' }.fraga, 3.5, 58, 0, E.kr),
               b1({ fraga: '71 % är 349 kr.' }.fraga, 71, 349, 0, E.kr), b1({ fraga: '11,5 % är 37 m.' }.fraga, 11.5, 37, 1, E.m) ])
] }); };

/* ── BLAD 2A — lästal blandade: ett steg, rabatt, byta enhet och tid, större tal. Resten-raden står tom under alla. ── */
BLAD['2A'] = function(){ return medNod({ titel: TITEL, dokument: dok('2A', 'mellan'), grupper: [
  // [Y 49, 4.3 nr 43]
  g({ rubrik: '13 elever i en klass spelar ett instrument. Det är 46 % av eleverna i klassen. Hur många elever går i klassen? Svara i hela elever.' }.rubrik, [ ett(46, 13, 0, E.elever, TOM) ]),
  // [K 4521, I 2108, Y 58]
  g({ rubrik: 'Ali får 186 kr i rabatt på en jacka. Rabatten är 22 % av ordinarie pris. Vad är ordinarie pris? Svara i hela kronor.' }.rubrik, [ ett(22, 186, 0, E.kr, TOM) ]),
  // [I 2054, J 880 (andelen, samma enhetsbyte)] — 380 g = 0,38 kg
  g({ rubrik: 'I en deg är 380 g socker. Det är 23 % av degens vikt. Hur många kilogram väger degen? Svara i kilogram med en decimal.' }.rubrik, [ ett(23, 0.38, 1, E.kg, TOM) ]),
  // [7:G 4201–4203, J 889]
  g({ rubrik: 'I en kommun är 8 476 invånare under 18 år. Det är 17,5 % av invånarna. Hur många invånare har kommunen? Svara i hela invånare.' }.rubrik, [ ett(17.5, 8476, 0, E.invanare, TOM) ]),
  // [Y 55, 4.3 nr 44]
  g({ rubrik: 'En spelare gjorde 14 mål under säsongen. Det var 31 % av lagets mål. Hur många mål gjorde laget? Svara i hela mål.' }.rubrik, [ ett(31, 14, 0, E.mal, TOM) ]),
  // [H avs. 4 uppg. 11–12 (andelen, samma tidsbyte)] — 1 h 25 min = 85 min
  g({ rubrik: 'Rasterna under en skoldag är sammanlagt 1 timme och 25 minuter. Det är 21 % av skoldagen. Hur många minuter är skoldagen? Svara i hela minuter.' }.rubrik, [ ett(21, 85, 0, E.min, TOM) ]),
  // [K 4526, 4.3 nr 42]
  g({ rubrik: 'Rabatten på en cykel är 1 240 kr. Det är 17 % av ordinarie pris. Vad är ordinarie pris? Svara i hela kronor.' }.rubrik, [ ett(17, 1240, 0, E.kr, TOM) ]),
  // [A 65–79, J 887–888]
  g({ rubrik: 'På en konsert var 3 872 av besökarna elever. Det var 14,5 % av besökarna. Hur många besökare var det? Svara i hela besökare.' }.rubrik, [ ett(14.5, 3872, 0, E.besokare, TOM) ]),
  // [Y 57, 7:G 4192]
  g({ rubrik: 'En hund har ätit 340 g foder. Det är 36 % av fodret i skålen. Hur många gram foder fanns i skålen? Svara i hela gram.' }.rubrik, [ ett(36, 340, 0, E.g, TOM) ]),
  // [J 880, K 4214 (andelen, samma enhetsbyte)] — 2 750 m = 2,75 km
  g({ rubrik: 'En löpare har sprungit 2 750 m. Det är 37 % av loppet. Hur långt är loppet? Svara i kilometer med en decimal.' }.rubrik, [ ett(37, 2.75, 1, E.km, TOM) ])
] }); };

/* ── BLAD 3A — ökad svårighet: via det som är kvar, nytt pris, resten, jämföra, rimligt svar, vem har räknat rätt,
   hitta felet, spiral (nr 12) ── */
BLAD['3A'] = function(){ return medNod({ titel: TITEL, dokument: dok('3A', 'tak'), grupper: [
  // [J Problem 7, K 4518–4519] — kvar 100 − 38 = 62 %
  g({ rubrik: '38 % av bensinen i en tank har gått åt. Det finns 41 liter kvar. Hur många liter rymmer tanken? Svara med en decimal.' }.rubrik, [ ett(62, 41, 1, E.liter, TOM) ]),
  // [7:G 247, 251, I 2166] — kvar 100 − 23 = 77 %
  g({ rubrik: 'Efter 23 % rabatt kostar en jacka 545 kr. Vad var ordinarie pris? Svara i hela kronor.' }.rubrik, [ ett(77, 545, 0, E.kr, TOM) ]),
  // [4.3 nr 49, 51, 7:G 4204] — kvar 67 %; 2 211/0,67 = 3 300; Resten-raden krävs: 3 300 − 2 211 = 1 089
  g({ rubrik: 'En cykel kostar 2 211 kr efter rabatt. Rabatten var 33 %. Hur många kronor var rabatten? Räkna exakt.' }.rubrik, [ ett(67, 2211, EXAKT, E.kr, { rest: true }) ]),
  // [K 4521] — 915 kr mot 906 kr
  g({ rubrik: 'I butik A sparar man 247 kr med 27 % rabatt på en cykel. I butik B sparar man 281 kr med 31 % rabatt på en annan cykel. Svara i hela kronor.' }.rubrik, [
    rad([ del(27, 247, 0, E.kr, { etikett: T.butikA }), del(31, 281, 0, E.kr, { etikett: T.butikB }) ]),
    val(ALT.cykel, ALT.cykel[0], { fraga: 'Vilken cykel har högst ordinarie pris?' }.fraga, true) ]),
  // [K 4523] — 1 400 kr båda
  g({ rubrik: 'En jacka har 16 % rabatt, och man sparar 224 kr. En annan jacka har 14 % rabatt, och man sparar 196 kr. Räkna exakt.' }.rubrik, [
    rad([ del(16, 224, EXAKT, E.kr, { etikett: { etikett: 'Jacka 1:' }.etikett }), del(14, 196, EXAKT, E.kr, { etikett: { etikett: 'Jacka 2:' }.etikett }) ]),
    val(ALT.sf, ALT.sf[0], { fraga: 'Sant eller falskt? Jackorna har samma ordinarie pris.' }.fraga, true) ]),
  // [A 27, Y 56]
  g({ rubrik: '38 % av en summa är 527 kr.' }.rubrik, [ val(ALT.rimA, ALT.rimA[1], T.rimligt), ett(38, 527, 0, E.kr, null, { fraga: T.mr }) ]),
  // [4.3 nr 50]
  g({ rubrik: '17 % är 93 kg. Hur mycket är 100 %? Svara med en decimal.' }.rubrik, [ val(ALT.vem, ALT.vem[1], T.vem) ],
    [ T.ella + ' 0,17 · 93 = 15,81 ' + E.kg, T.omar + ' ' + delat('93', '0,17') + ' ≈ 547,1 ' + E.kg, T.leo + ' ' + delat('93', '17') + ' ≈ 5,5 ' + E.kg ]),
  // [7:E 16, 7:H 5041]
  hittaFelet({ rubrik: '28 % är 157 kr. Hur mycket är 100 %? Svara i hela kronor.' }.rubrik, { text: 'Maja räknar så här: 0,28 · 157 = 43,96 ≈ 44 kr' }.text, ALT.felA, 'B', 28, 157, 0, E.kr),
  // [författad]
  hittaFelet({ rubrik: '34 % är 89 kg. Hur mycket är 100 %? Svara med en decimal.' }.rubrik, { text: 'Noah räknar så här:' }.text + ' ' + delat('89', '0,34') + ' = 261,764… ≈ 261,7 ' + E.kg, ALT.felA, 'D', 34, 89, 1, E.kg),
  // [7:E 16, 7:H 5041]
  hittaFelet({ rubrik: '6 % är 47 kr. Hur mycket är 100 %? Svara i hela kronor.' }.rubrik, { text: 'Sara räknar så här:' }.text + ' ' + delat('47', '0,6') + ' = 78,333… ≈ 78 ' + E.kr, ALT.felA, 'A', 6, 47, 0, E.kr),
  // [7:E 16, K 4518] — kvar 100 − 26 = 74 %
  hittaFelet({ rubrik: 'Efter 26 % rabatt kostar ett par skor 631 kr. Vad var ordinarie pris? Svara i hela kronor.' }.rubrik, { text: 'Leo räknar så här:' }.text + ' ' + delat('631', '0,26') + ' = 2 426,923… ≈ 2 427 ' + E.kr, ALT.felA, 'C', 74, 631, 0, E.kr),
  // [spiral blad 1, 7:G 4201]
  g({ rubrik: '7,5 % är 61 kr. Hur mycket är 100 %? Svara i hela kronor.' }.rubrik, [ ett(7.5, 61, 0, E.kr) ])
] }); };

/* ── BLAD 1B ── */
BLAD['1B'] = function(){ return medNod({ titel: TITEL, intro: T.intro, dokument: dok('1B', 'golv'), grupper: [
  // [7:G exempel 22–24, 7:G 4191c, 4192, J 887–889, K 4507–4514]
  g(T.hela, [ b1({ fraga: '27 % är 194 kr.' }.fraga, 27, 194, 0, E.kr), b1({ fraga: '33 % är 86 kg.' }.fraga, 33, 86, 1, E.kg),
              b1({ fraga: '19 % är 61 kr.' }.fraga, 19, 61, 0, E.kr), b1({ fraga: '68 % är 233 kr.' }.fraga, 68, 233, 0, E.kr),
              b1({ fraga: '7 % är 53 m.' }.fraga, 7, 53, 1, E.m), b1({ fraga: '39 % är 283 kr.' }.fraga, 39, 283, 0, E.kr) ]),
  // [7:G 4201–4203, 7:H 5186c]
  g(T.dec, [ b1({ fraga: '3,6 % är 113 kr.' }.fraga, 3.6, 113, 0, E.kr), b1({ fraga: '16,5 % är 67 kr.' }.fraga, 16.5, 67, 0, E.kr),
             b1({ fraga: '0,3 % är 11 kr.' }.fraga, 0.3, 11, 0, E.kr), b1({ fraga: '2,6 % är 43 kg.' }.fraga, 2.6, 43, 1, E.kg),
             b1({ fraga: '14,4 % är 57 m.' }.fraga, 14.4, 57, 1, E.m), b1({ fraga: '5,5 % är 79 kr.' }.fraga, 5.5, 79, 0, E.kr) ]),
  // [A 65–79, J 888]
  g(T.bland, [ b1({ fraga: '31 % är 177 kr.' }.fraga, 31, 177, 0, E.kr), b1({ fraga: '7,5 % är 52 kg.' }.fraga, 7.5, 52, 1, E.kg),
               b1({ fraga: '53 % är 229 kr.' }.fraga, 53, 229, 0, E.kr), b1({ fraga: '0,6 % är 17 kr.' }.fraga, 0.6, 17, 0, E.kr),
               b1({ fraga: '47 % är 103 kg.' }.fraga, 47, 103, 1, E.kg), b1({ fraga: '4,5 % är 62 kr.' }.fraga, 4.5, 62, 0, E.kr),
               b1({ fraga: '73 % är 367 kr.' }.fraga, 73, 367, 0, E.kr), b1({ fraga: '12,8 % är 41 m.' }.fraga, 12.8, 41, 1, E.m) ])
] }); };

/* ── BLAD 2B ── */
BLAD['2B'] = function(){ return medNod({ titel: TITEL, dokument: dok('2B', 'mellan'), grupper: [
  // [Y 49, 4.3 nr 43]
  g({ rubrik: '11 elever i en klass har en hund. Det är 39 % av eleverna i klassen. Hur många elever går i klassen? Svara i hela elever.' }.rubrik, [ ett(39, 11, 0, E.elever, TOM) ]),
  // [K 4521, I 2108, Y 58]
  g({ rubrik: 'Vera får 174 kr i rabatt på ett par skor. Rabatten är 26 % av ordinarie pris. Vad är ordinarie pris? Svara i hela kronor.' }.rubrik, [ ett(26, 174, 0, E.kr, TOM) ]),
  // [I 2054, J 880 (andelen, samma enhetsbyte)] — 270 g = 0,27 kg
  g({ rubrik: 'I en smet är 270 g mjöl. Det är 34 % av smetens vikt. Hur många kilogram väger smeten? Svara i kilogram med en decimal.' }.rubrik, [ ett(34, 0.27, 1, E.kg, TOM) ]),
  // [7:G 4201–4203, J 889]
  g({ rubrik: 'I en kommun är 9 238 invånare över 65 år. Det är 21,5 % av invånarna. Hur många invånare har kommunen? Svara i hela invånare.' }.rubrik, [ ett(21.5, 9238, 0, E.invanare, TOM) ]),
  // [Y 55, 4.3 nr 44]
  g({ rubrik: 'En spelare gjorde 17 mål under säsongen. Det var 29 % av lagets mål. Hur många mål gjorde laget? Svara i hela mål.' }.rubrik, [ ett(29, 17, 0, E.mal, TOM) ]),
  // [H avs. 4 uppg. 11–12 (andelen, samma tidsbyte)] — 1 h 35 min = 95 min
  g({ rubrik: 'Lektionerna i idrott är sammanlagt 1 timme och 35 minuter i veckan. Det är 7 % av skolveckan. Hur många minuter är skolveckan? Svara i hela minuter.' }.rubrik, [ ett(7, 95, 0, E.min, TOM) ]),
  // [K 4526, 4.3 nr 42]
  g({ rubrik: 'Rabatten på en dator är 1 380 kr. Det är 19 % av ordinarie pris. Vad är ordinarie pris? Svara i hela kronor.' }.rubrik, [ ett(19, 1380, 0, E.kr, TOM) ]),
  // [A 65–79, J 887–888]
  g({ rubrik: 'På en match var 2 945 av åskådarna barn. Det var 13,5 % av åskådarna. Hur många åskådare var det? Svara i hela åskådare.' }.rubrik, [ ett(13.5, 2945, 0, E.askadare, TOM) ]),
  // [Y 57, 7:G 4192]
  g({ rubrik: 'En katt har ätit 85 g mat. Det är 41 % av maten i skålen. Hur många gram mat fanns i skålen? Svara i hela gram.' }.rubrik, [ ett(41, 85, 0, E.g, TOM) ]),
  // [J 880, K 4214 (andelen, samma enhetsbyte)] — 3 650 m = 3,65 km
  g({ rubrik: 'En cyklist har cyklat 3 650 m. Det är 43 % av sträckan. Hur lång är sträckan? Svara i kilometer med en decimal.' }.rubrik, [ ett(43, 3.65, 1, E.km, TOM) ])
] }); };

/* ── BLAD 3B ── */
BLAD['3B'] = function(){ return medNod({ titel: TITEL, dokument: dok('3B', 'tak'), grupper: [
  // [J Problem 7, K 4518–4519] — kvar 100 − 43 = 57 %
  g({ rubrik: '43 % av vattnet i en tunna har gått åt. Det finns 58 liter kvar. Hur många liter rymmer tunnan? Svara med en decimal.' }.rubrik, [ ett(57, 58, 1, E.liter, TOM) ]),
  // [7:G 247, 251, I 2166] — kvar 100 − 17 = 83 %
  g({ rubrik: 'Efter 17 % rabatt kostar en mobil 2 395 kr. Vad var ordinarie pris? Svara i hela kronor.' }.rubrik, [ ett(83, 2395, 0, E.kr, TOM) ]),
  // [4.3 nr 49, 51, 7:G 4204] — kvar 66 %; 3 102/0,66 = 4 700; Resten-raden krävs: 4 700 − 3 102 = 1 598
  g({ rubrik: 'En soffa kostar 3 102 kr efter rabatt. Rabatten var 34 %. Hur många kronor var rabatten? Räkna exakt.' }.rubrik, [ ett(66, 3102, EXAKT, E.kr, { rest: true }) ]),
  // [K 4521] — 926 kr mot 933 kr
  g({ rubrik: 'I butik A sparar man 213 kr med 23 % rabatt på en jacka. I butik B sparar man 196 kr med 21 % rabatt på en annan jacka. Svara i hela kronor.' }.rubrik, [
    rad([ del(23, 213, 0, E.kr, { etikett: T.butikA }), del(21, 196, 0, E.kr, { etikett: T.butikB }) ]),
    val(ALT.jacka, ALT.jacka[1], { fraga: 'Vilken jacka har högst ordinarie pris?' }.fraga, true) ]),
  // [K 4523] — 1 150 kr mot 1 200 kr
  g({ rubrik: 'En väska har 18 % rabatt, och man sparar 207 kr. En annan väska har 11 % rabatt, och man sparar 132 kr. Räkna exakt.' }.rubrik, [
    rad([ del(18, 207, EXAKT, E.kr, { etikett: { etikett: 'Väska 1:' }.etikett }), del(11, 132, EXAKT, E.kr, { etikett: { etikett: 'Väska 2:' }.etikett }) ]),
    val(ALT.sf, ALT.sf[1], { fraga: 'Sant eller falskt? Väskorna har samma ordinarie pris.' }.fraga, true) ]),
  // [A 27, Y 56]
  g({ rubrik: '42 % av en summa är 689 kr.' }.rubrik, [ val(ALT.rimB, ALT.rimB[2], T.rimligt), ett(42, 689, 0, E.kr, null, { fraga: T.mr }) ]),
  // [4.3 nr 50]
  g({ rubrik: '23 % är 117 kg. Hur mycket är 100 %? Svara med en decimal.' }.rubrik, [ val(ALT.vem, ALT.vem[2], T.vem) ],
    [ T.ella + ' ' + delat('117', '23') + ' ≈ 5,1 ' + E.kg, T.omar + ' 0,23 · 117 = 26,91 ' + E.kg, T.leo + ' ' + delat('117', '0,23') + ' ≈ 508,7 ' + E.kg ]),
  // [7:E 16, 7:H 5041]
  hittaFelet({ rubrik: '27 % är 163 kr. Hur mycket är 100 %? Svara i hela kronor.' }.rubrik, { text: 'Elias räknar så här: 0,27 · 163 = 44,01 ≈ 44 kr' }.text, ALT.felB, 'C', 27, 163, 0, E.kr),
  // [författad]
  hittaFelet({ rubrik: '36 % är 95 kg. Hur mycket är 100 %? Svara med en decimal.' }.rubrik, { text: 'Ida räknar så här:' }.text + ' ' + delat('95', '0,36') + ' = 263,888… ≈ 263,8 ' + E.kg, ALT.felB, 'B', 36, 95, 1, E.kg),
  // [7:E 16, 7:H 5041]
  hittaFelet({ rubrik: '9 % är 53 kr. Hur mycket är 100 %? Svara i hela kronor.' }.rubrik, { text: 'Kim räknar så här:' }.text + ' ' + delat('53', '0,9') + ' = 58,888… ≈ 59 ' + E.kr, ALT.felB, 'D', 9, 53, 0, E.kr),
  // [7:E 16, K 4518] — kvar 100 − 28 = 72 %
  hittaFelet({ rubrik: 'Efter 28 % rabatt kostar en jacka 587 kr. Vad var ordinarie pris? Svara i hela kronor.' }.rubrik, { text: 'Vera räknar så här:' }.text + ' ' + delat('587', '0,28') + ' = 2 096,428… ≈ 2 096 ' + E.kr, ALT.felB, 'A', 72, 587, 0, E.kr),
  // [spiral blad 1, 7:G 4201]
  g({ rubrik: '5,5 % är 47 kr. Hur mycket är 100 %? Svara i hela kronor.' }.rubrik, [ ett(5.5, 47, 0, E.kr) ])
] }); };

/* MOMENTET: tre blad, varianterna A och B, utan bladtitlar (momentsidan: "Blad 1" … "Blad 3"). Spärren: NivaRad, krav
   80 % rätta rutor på bladet före; Blad 1 och 2 alltid öppna. roll: F i åk 7 (momentsidans märke). */
var MOMENT = { titel: TITEL, varianter: ['A', 'B'], roll: 'fordjupning',
  nivaPrefix: 'k4d1', nivaId: 'hela_mr', nivaKrav: { andel: 0.8 },
  blad: [ { nr: 1, titel: '' }, { nr: 2, titel: '' }, { nr: 3, titel: '' } ] };

window.BLAD_K4_D1_HELA_MR = {
  MOMENT: MOMENT,
  blad: function(id){ var f = BLAD[String(id || '').toUpperCase()]; return f ? f() : null; },
  idn: function(){ return Object.keys(BLAD); }
};
})();
