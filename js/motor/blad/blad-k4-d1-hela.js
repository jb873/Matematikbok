/* blad-k4-d1-hela.js — MOMENTET "DET HELA" (åk 7, kapitel 4 Procent, Del 1, moment 4): Blad 1–7, variant A.
   Källa: doc/innehall/k4-d1-procent-moment4.md — Joachims klartext, VERSION 3 (omsorterad 2026-11-29, facit
   kontrollräknat 2026-11-29), ordagrant. Version 2 finns i historiken.
   MOMENT OCH BLAD (KONVENTIONER, Joachim 2026-11-28): bladen har ingen titel — momentsidan visar "Blad 1" … "Blad 7",
   och bladets rubrik är momentets namn. Bara Blad 1 har rubriker som namnger steget (1 %, 10 %, Procent som bråk,
   Blandat); övriga blad har ingen steg- eller typrubrik, och lästalens sorter är blandade inom bladet. Hakparenteserna
   (förlagan, [spiral], [författad]) visas inte; de står i kommentarerna. Inga hjälptexter.
   SVARSRADEN är stegraden från moment 3, spegelvänd (bladkärnans 'stegrad' med spegel, Joachim 2026-11-27):
       ▢ % = ▢          ▢ % = ▢/▢ = ▢          100 % = ▢ · ▢ = ▢
     det givna procenttalet / delningstalet = steget, steget · faktorn = 100, och varje led har rätt värde. Mittraden
     får stå tom när det givna procenttalet redan är ett steg. Facit visar klartextens enklaste väg (steg).
   RESTEN-RADEN (Joachims beslut 2026-11-29): på Blad 3–5 står "Resten = ▢ − ▢ = ▢" under alla lästal. Den sista
     ifyllda raden är svaret: frågar uppgiften efter det hela får Resten-raden lämnas tom, och ifylld underkänns den
     (rad.restTom); frågar uppgiften efter det som är kvar krävs den (rad.rest), rättad på värde.
   TVÅSTEG (Blad 6, Joachims beslut 2026-11-29): Delens tvåstegsrad — en spegelvänd stegrad per helhet och sist
     kombinationsraden "▢ + ▢ = ▢" / "▢ − ▢ = ▢", rättad på värde. Nr 2 två helheter (7A, 7B) och +, nr 6 en helhet
     och −, nr 7 en helhet och +. Nr 1, 4 och 5 bara stegraden (summan räknas i huvudet in i första raden). Nr 3
     enhetsbytet (rad.enhetsbyte): eleven skriver enheten efter svaret, och 2000 m och 2 km godkänns båda.
   Blad 3 nr 12: flervalet med valrutan. Blad 7: flerval med valrutan; nr 5 tre svarsrader (jacka A, B, C) och sedan
     valrutan; nr 4 a) och b) med valrutan. Nr 2 och 5 har raderna under rubriken (gruppens meningar).
   Figurerna som i version 2 (staplarna, sträckan och rektangeln, godkända av Joachim 2026-11-27).
   Spärren: NivaRad — Blad 1 och 2 alltid öppna, därefter 80 % rätta rutor på bladet före.
   Mastery (kapitel 4:s store): lövet "Det hela" (proc-hela:rakna, js/data/k4-taxonomi.js), som förut. Ingen nätväg. */
(function(){
'use strict';
var P = window.BLAD_K4_D1_PROCENT; if(!P) return;
var Y = P.TYPER, HELA = 'proc-hela:rakna', AN = window.SvgAndel, AF = window.SvgAlgebraFigur;
function g(rubrik, rader, meningar){ var gr = Y.g(rubrik, rader); if(meningar) gr.meningar = meningar; return gr; }
function medNod(blad){ return Y.medNod(HELA, blad); }
/* SPEGELVÄND STEGRAD: fraga (deluppgiftens text eller ingen), det givna procenttalet, delen, facitvägens steg, enheten
   (rad 1–2), svarets enhet när den är en annan; rest = fjärde raden. */
function h(fraga, procent, del, steg, enhet, enhetSvar){
  var r = { typ: 'stegrad', spegel: true, procent: procent, del: del, steg: steg, enhet: enhet };
  if(fraga) r.fraga = fraga;
  if(enhetSvar) r.enhetSvar = enhetSvar;
  return r;
}
// Resten-raden: rest = det som är kvar efterfrågas (raden krävs); tom = det hela efterfrågas (raden står tom).
function rest(r){ r.rest = true; return r; }
function tom(r){ r.restTom = true; return r; }
/* TVÅSTEG: helheterna (en spegelvänd stegrad var, etikett vid två) och kombinationsraden a tecken b = svaret. */
function hel(etikett, procent, del, steg, enhet){ var x = { spegel: true, procent: procent, del: del, steg: steg, enhet: enhet }; if(etikett) x.etikett = etikett; return x; }
function tva(helheter, tecken, a, b, enhet){ return { typ: 'stegrad', helheter: helheter, kombo: { tecken: tecken, a: a, b: b, enhet: enhet } }; }
function val(alt, ratt, fraga){ var r = { typ: 'valruta', matte: true, alt: alt, ratt: [ratt] }; if(fraga) r.fraga = fraga; return r; }
function fig(svg){ return { typ: 'svgfigur', svg: svg }; }
function dok(blad, tak){
  return { del: 'Del 1 Procent', moment: 'Det hela', blad: blad, arskurs: 7, roll: 'kärna', metod: 'Det hela: procenttalet, steget och 100 %',
           takregel: tak, kalla: 'doc/innehall/k4-d1-procent-moment4.md' };
}
/* Elevtext i fält (elevtext-låset). Ordagrant ur klartexten. Bladets rubrik är momentets namn (inga bladtitlar). */
var TITEL = { titel: 'Det hela' }.titel;
var R = {
  en: { rubrik: '1 %' }.rubrik, tio: { rubrik: '10 %' }.rubrik, brak: { rubrik: 'Procent som bråk' }.rubrik,
  bland: { rubrik: 'Blandat' }.rubrik
};
/* ELEVTEXTEN STÅR I FÄLT som låset läser (verktyg/elevtext-grind.js): frågorna och meningarna i { fraga: '…' },
   rubrikerna i { rubrik: '…' }, figurernas texter och helheternas namn i { etikett: '…' }. */
var E = { kr: 'kr', elever: 'elever', km: 'km', apple: 'äpplen', langder: 'längder', m2: 'm²', besokare: 'besökare', inlagg: 'inlägg',
          platser: 'platser', sidor: 'sidor', lampor: 'lampor', medlemmar: 'medlemmar', godis: 'godisbitar', cm: 'cm', mm: 'mm',
          liter: 'liter', rutor: 'rutor', bilar: 'bilar', kg: 'kg', m: 'm', spelare: 'spelare' };
/* FIGURERNA (som i version 2, godkända av Joachim 2026-11-27): staplarna med delStrip — odelad stapel med den färgade
   delen som procenttalets bredd (hel), texten ovanför den färgade delen (text) och 0 %, procenttalet och 100 % under
   (skala); stapeln med 10 delar behåller delarna och får bara texten. Sträckan med strackfigur — den blå delen är 40 %
   av sträckan, "?" över hela. Rektangeln med delRuta (40 rutor, 6 färgade). */
var FIG = {
  stapel30: function(){ return AN.delStrip(10, [], { hel: 30, text: { etikett: '24 cm' }.etikett, skala: true }); },
  jordgubbar: function(){ return AN.delStrip(10, [], { hel: 24, text: { etikett: 'Jordgubbar, 96 m²' }.etikett, skala: true }); },
  stracka: function(){ return AF ? AF.strackfigur({ helhet: '?', delar: [{ text: [{ etikett: '40 %' }.etikett, { etikett: '28 mm' }.etikett], farg: 'bla', andel: 40 }, { text: ' ', andel: 60 }] }) : ''; },
  rutor: function(){ return AN.delRuta(5, 8, [0, 1, 2, 3, 4, 5], { kvadrat: true }); },
  tio: function(){ return AN.delStrip(10, [0, 1, 2], { text: { etikett: '45 kr' }.etikett }); },
  stapel75: function(){ return AN.delStrip(10, [], { hel: 75, text: { etikett: '36 cm' }.etikett, skala: true }); }
};
var BLAD = {};

/* ── BLAD 1A — sorterad start (1 %, 10 %, Procent som bråk), sedan blandat ── */
BLAD['1A'] = function(){ return medNod({ titel: TITEL, dokument: dok('1A', 'golv'), grupper: [
  // [G 4181, G 4192, 4.3 nr 40]
  g(R.en, [ h({ fraga: '3 % är 27 kr. Hur mycket är 100 %?' }.fraga, 3, 27, 1, E.kr), h({ fraga: '6 % är 48 kr. Hur mycket är 100 %?' }.fraga, 6, 48, 1, E.kr),
            h({ fraga: '4 % är 28 kr. Hur mycket är 100 %?' }.fraga, 4, 28, 1, E.kr), h({ fraga: '8 % är 96 kr. Hur mycket är 100 %?' }.fraga, 8, 96, 1, E.kr) ]),
  // [Y 47, G 4182]
  g(R.tio, [ h({ fraga: '30 % är 45 kr. Hur mycket är 100 %?' }.fraga, 30, 45, 10, E.kr), h({ fraga: '40 % är 120 kr. Hur mycket är 100 %?' }.fraga, 40, 120, 10, E.kr),
             h({ fraga: '70 % är 280 kr. Hur mycket är 100 %?' }.fraga, 70, 280, 10, E.kr), h({ fraga: '60 % är 54 kr. Hur mycket är 100 %?' }.fraga, 60, 54, 10, E.kr) ]),
  // [Y exempel s. 73, G 4183–4185, H 5186]
  g(R.brak, [ h({ fraga: '75 % är 60 kr. Hur mycket är 100 %?' }.fraga, 75, 60, 25, E.kr), h({ fraga: '40 % är 36 kr. Hur mycket är 100 %?' }.fraga, 40, 36, 20, E.kr),
              h({ fraga: '60 % är 42 kr. Hur mycket är 100 %?' }.fraga, 60, 42, 20, E.kr), h({ fraga: '80 % är 48 kr. Hur mycket är 100 %?' }.fraga, 80, 48, 20, E.kr) ]),
  // [4.3 nr 41, G 4191–4192, H 5019]
  g(R.bland, [ h({ fraga: '9 % är 63 kr. Hur mycket är 100 %?' }.fraga, 9, 63, 1, E.kr), h({ fraga: '60 % är 132 kr. Hur mycket är 100 %?' }.fraga, 60, 132, 10, E.kr),
               h({ fraga: '75 % är 120 kr. Hur mycket är 100 %?' }.fraga, 75, 120, 25, E.kr), h({ fraga: '12 % är 60 kr. Hur mycket är 100 %?' }.fraga, 12, 60, 1, E.kr),
               h({ fraga: '24 % är 18 kr. Hur mycket är 100 %?' }.fraga, 24, 18, 4, E.kr), h({ fraga: '90 % är 270 kr. Hur mycket är 100 %?' }.fraga, 90, 270, 10, E.kr),
               h({ fraga: '25 % är 35 kr. Hur mycket är 100 %?' }.fraga, 25, 35, 25, E.kr), h({ fraga: '10 % är 64 kr. Hur mycket är 100 %?' }.fraga, 10, 64, 10, E.kr) ])
] }); };

/* ── BLAD 2A — "p % är x", blandat (ny i version 3) ── */
BLAD['2A'] = function(){ return medNod({ titel: TITEL, dokument: dok('2A', 'golv'), grupper: [
  g('', [ h({ fraga: '5 % är 35 kr. Hur mycket är 100 %?' }.fraga, 5, 35, 5, E.kr), h({ fraga: '20 % är 38 kr. Hur mycket är 100 %?' }.fraga, 20, 38, 20, E.kr),
          h({ fraga: '7 % är 56 kr. Hur mycket är 100 %?' }.fraga, 7, 56, 1, E.kr), h({ fraga: '80 % är 360 kr. Hur mycket är 100 %?' }.fraga, 80, 360, 10, E.kr),
          h({ fraga: '75 % är 225 kr. Hur mycket är 100 %?' }.fraga, 75, 225, 25, E.kr), h({ fraga: '2 % är 18 kr. Hur mycket är 100 %?' }.fraga, 2, 18, 2, E.kr),
          h({ fraga: '30 % är 84 kr. Hur mycket är 100 %?' }.fraga, 30, 84, 10, E.kr), h({ fraga: '50 % är 135 kr. Hur mycket är 100 %?' }.fraga, 50, 135, 50, E.kr),
          h({ fraga: '11 % är 44 kr. Hur mycket är 100 %?' }.fraga, 11, 44, 1, E.kr), h({ fraga: '40 % är 220 kr. Hur mycket är 100 %?' }.fraga, 40, 220, 10, E.kr),
          h({ fraga: '16 % är 48 kr. Hur mycket är 100 %?' }.fraga, 16, 48, 4, E.kr), h({ fraga: '90 % är 81 kr. Hur mycket är 100 %?' }.fraga, 90, 81, 10, E.kr) ])
] }); };

/* ── BLAD 3A — lästalen blandade; Resten-raden under alla lästal ── */
BLAD['3A'] = function(){ return medNod({ titel: TITEL, dokument: dok('3A', 'mellan'), grupper: [
  // [Y 49]
  g({ rubrik: '30 % av eleverna på en skola åker buss. Det är 45 elever. Hur många elever går på skolan?' }.rubrik, [ tom(h(null, 30, 45, 10, E.elever)) ]),
  // [4.3 Starter] — Resten = 40 − 12 = 28
  g({ rubrik: '30 % av eleverna i en klass åker buss. Det är 12 elever. Hur många elever åker inte buss?' }.rubrik, [ rest(h(null, 30, 12, 10, E.elever)) ]),
  // [4.3 nr 42, G 4193]
  g({ rubrik: 'En tröja är på rea med 30 % rabatt. Rabatten är 60 kr. Vad kostade tröjan före rean?' }.rubrik, [ tom(h(null, 30, 60, 10, E.kr)) ]),
  // "(Figur: en stapel från 0 % till 100 %. Den färgade delen går från 0 % till 30 % och är 24 cm lång.)" [H 5017–5018]
  g({ rubrik: 'Hur lång är hela stapeln?' }.rubrik, [ fig(FIG.stapel30()), tom(h(null, 30, 24, 10, E.cm)) ]),
  // [Y 57]
  g({ rubrik: 'En biobiljett kostar 48 kr. Det är 8 % av Alis månadspeng. Hur stor är hans månadspeng?' }.rubrik, [ tom(h(null, 8, 48, 1, E.kr)) ]),
  // [Y 58, G 4194]
  g({ rubrik: 'Ett par skor säljs med 15 % rabatt. Rabatten är 45 kr. Vad är det ordinarie priset?' }.rubrik, [ tom(h(null, 15, 45, 5, E.kr)) ]),
  // [4.3 nr 51] — Resten = 125 − 75 = 50
  g({ rubrik: 'Noah har läst 75 sidor. Det är 60 % av boken. Hur många sidor har han kvar att läsa?' }.rubrik, [ rest(h(null, 60, 75, 20, E.sidor)) ]),
  // [4.3 nr 43]
  g({ rubrik: 'Ella har cyklat 75 % av vägen till skolan. Det är 6 km. Hur lång är vägen?' }.rubrik, [ tom(h(null, 75, 6, 25, E.km)) ]),
  // "(Figur: en stapel som visar en bondes odlingar. En färgad del av stapeln är jordgubbar, 24 %, och är märkt 96 m².)" [4.3 nr 44]
  g({ rubrik: 'Hur stora är odlingarna?' }.rubrik, [ fig(FIG.jordgubbar()), tom(h(null, 24, 96, 4, E.m2)) ]),
  // [G 4205]
  g({ rubrik: 'En jacka säljs med 40 % rabatt. Rabatten är 160 kr. Vad är det ordinarie priset?' }.rubrik, [ tom(h(null, 40, 160, 10, E.kr)) ]),
  // [G 4190]
  g({ rubrik: 'Noah har sparat 40 % av priset på en cykel. Han har sparat 280 kr. Vad kostar cykeln?' }.rubrik, [ tom(h(null, 40, 280, 10, E.kr)) ]),
  // Starter-flervalet [4.3 Starter]
  g({ rubrik: 'I en låda är 5 äpplen ruttna. Det motsvarar 20 % av alla äpplen i lådan. Hur många friska äpplen finns det i lådan?' }.rubrik, [
    val(['A 100', 'B 25', 'C 20', 'D 4'], 'C 20') ])
] }); };

/* ── BLAD 4A — lästalen blandade, spiral (nr 13–14); Resten-raden under alla lästal ── */
BLAD['4A'] = function(){ return medNod({ titel: TITEL, dokument: dok('4A', 'mellan'), grupper: [
  // [Y 55]
  g({ rubrik: '60 % av eleverna i en klass har en mobil med sig. Det är 12 elever. Hur många elever går i klassen?' }.rubrik, [ tom(h(null, 60, 12, 20, E.elever)) ]),
  // [Y 58, G 4195]
  g({ rubrik: 'En kamera säljs med 12 % rabatt. Rabatten är 72 kr. Vad är det ordinarie priset?' }.rubrik, [ tom(h(null, 12, 72, 4, E.kr)) ]),
  // [4.3 Starter] — Resten = 300 − 24 = 276
  g({ rubrik: '8 % av lamporna i en leverans var trasiga. Det var 24 lampor. Hur många lampor var hela?' }.rubrik, [ rest(h(null, 8, 24, 1, E.lampor)) ]),
  // "(Figur: en sträcka. Den blå delen är 40 % av sträckan och är 28 mm.)" [H 5017]
  g({ rubrik: 'Hur lång är hela sträckan?' }.rubrik, [ fig(FIG.stracka()), tom(h(null, 40, 28, 20, E.mm)) ]),
  // [G 4189]
  g({ rubrik: '3 % av äpplena i en låda är ruttna. Det är 15 äpplen. Hur många äpplen finns i lådan?' }.rubrik, [ tom(h(null, 3, 15, 1, E.apple)) ]),
  // [G 4205]
  g({ rubrik: 'En surfplatta säljs med 35 % rabatt. Rabatten är 175 kr. Vad är det ordinarie priset?' }.rubrik, [ tom(h(null, 35, 175, 5, E.kr)) ]),
  // [G 4209] — Resten = 45 − 18 = 27
  g({ rubrik: '40 % av medlemmarna i en klubb är pojkar. Det är 18 pojkar. Hur många flickor finns i klubben?' }.rubrik, [ rest(h(null, 40, 18, 20, E.medlemmar)) ]),
  // [4.3 nr 43]
  g({ rubrik: 'Valter har simmat 18 längder. Det är 75 % av dagens träningssträcka. Hur många längder ska han simma?' }.rubrik, [ tom(h(null, 75, 18, 25, E.langder)) ]),
  // Mätaren som text, ingen figur. [H 5117]
  g({ rubrik: 'En tank är fylld till 75 %. Den innehåller 45 liter. Hur mycket rymmer tanken?' }.rubrik, [ tom(h(null, 75, 45, 25, E.liter)) ]),
  // [G 4274]
  g({ rubrik: 'En soffa säljs med 60 % rabatt. Rabatten är 450 kr. Vad är det ordinarie priset?' }.rubrik, [ tom(h(null, 60, 450, 20, E.kr)) ]),
  // [4.3 nr 44]
  g({ rubrik: 'En bonde odlar jordgubbar på 280 m². Det är 35 % av hans odlingar. Hur stora är odlingarna?' }.rubrik, [ tom(h(null, 35, 280, 5, E.m2)) ]),
  // [G 4216]
  g({ rubrik: '45 % av eleverna på en skola äter frukost i skolan. Det är 90 elever. Hur många elever går på skolan?' }.rubrik, [ tom(h(null, 45, 90, 5, E.elever)) ]),
  // [spiral blad 1–2, G 4192]
  g({ rubrik: '6 % är 42 kr. Hur mycket är 100 %?' }.rubrik, [ tom(h(null, 6, 42, 1, E.kr)) ]),
  // [spiral blad 1–2, G 4192]
  g({ rubrik: '15 % är 33 kr. Hur mycket är 100 %?' }.rubrik, [ tom(h(null, 15, 33, 5, E.kr)) ])
] }); };

/* ── BLAD 5A — lästalen blandade, spiral (nr 13–14); Resten-raden under alla lästal ── */
BLAD['5A'] = function(){ return medNod({ titel: TITEL, dokument: dok('5A', 'mellan'), grupper: [
  // [G 4216]
  g({ rubrik: 'På en konsert var 210 av besökarna barn. Det var 70 % av alla besökare. Hur många besökare var det?' }.rubrik, [ tom(h(null, 70, 210, 10, E.besokare)) ]),
  // [G 4209] — Resten = 80 − 12 = 68
  g({ rubrik: '15 % av godiset i en påse är rött. Det är 12 godisbitar. Hur många godisbitar är inte röda?' }.rubrik, [ rest(h(null, 15, 12, 5, E.godis)) ]),
  // [4.3 nr 42]
  g({ rubrik: 'Under en rea är det 20 % rabatt. En tröja blir 100 kr billigare. Vad kostade tröjan före rean?' }.rubrik, [ tom(h(null, 20, 100, 20, E.kr)) ]),
  // "(Figur: en rektangel delad i lika stora rutor, där 6 rutor är färgade.)" [G 4187]
  g({ rubrik: 'De färgade rutorna är 15 % av rektangeln. Hur många rutor har rektangeln?' }.rubrik, [ fig(FIG.rutor()), tom(h(null, 15, 6, 5, E.rutor)) ]),
  // [Y 55]
  g({ rubrik: 'Hanna gjorde sex inlägg på sociala medier med bilder från sin skejtning. Det var 20 % av alla hennes inlägg den dagen. Hur många inlägg gjorde hon sammanlagt?' }.rubrik, [ tom(h(null, 20, 6, 20, E.inlagg)) ]),
  // [4.3 nr 49] — Resten = 500 − 350 = 150
  g({ rubrik: 'Mira har betalat 70 % av en resa. Hon har betalat 350 kr. Hur mycket har hon kvar att betala?' }.rubrik, [ rest(h(null, 70, 350, 10, E.kr)) ]),
  // [G 4193]
  g({ rubrik: 'En mössa säljs med 25 % rabatt. Rabatten är 70 kr. Vad är det ordinarie priset?' }.rubrik, [ tom(h(null, 25, 70, 25, E.kr)) ]),
  // "(Figur: en stapel delad i 10 lika delar. 3 delar är färgade och märkta 45 kr.)" [G 4196]
  g({ rubrik: 'Hur mycket är hela stapeln värd?' }.rubrik, [ fig(FIG.tio()), tom(h(null, 30, 45, 10, E.kr)) ]),
  // [H 5186, Y 49]
  g({ rubrik: '50 % av eleverna i en klass spelar ett instrument. Det är 14 elever. Hur många elever går i klassen?' }.rubrik, [ tom(h(null, 50, 14, 50, E.elever)) ]),
  // [G 4220] — Resten = 200 − 32 = 168
  g({ rubrik: '16 % av bilarna i en kontroll körde för fort. Det var 32 bilar. Hur många bilar körde inte för fort?' }.rubrik, [ rest(h(null, 16, 32, 4, E.bilar)) ]),
  // [G 4193]
  g({ rubrik: 'En väska säljs med 30 % rabatt. Rabatten är 90 kr. Vad är det ordinarie priset?' }.rubrik, [ tom(h(null, 30, 90, 10, E.kr)) ]),
  // [G 4216]
  g({ rubrik: '90 % av platserna på ett tåg är bokade. Det är 180 platser. Hur många platser har tåget?' }.rubrik, [ tom(h(null, 90, 180, 10, E.platser)) ]),
  // [spiral blad 1–2]
  g({ rubrik: '45 % är 18 kg. Hur mycket är 100 %?' }.rubrik, [ tom(h(null, 45, 18, 5, E.kg)) ]),
  // [spiral blad 1–2, G 4182]
  g({ rubrik: '70 % är 49 kr. Hur mycket är 100 %?' }.rubrik, [ tom(h(null, 70, 49, 10, E.kr)) ])
] }); };

/* ── BLAD 6A — tvåstegsuppgifter (Delens tvåstegsrad), spiral (nr 8) ── */
BLAD['6A'] = function(){ return medNod({ titel: TITEL, dokument: dok('6A', 'tak'), grupper: [
  // [författad, G 4190] — 120 + 30 = 150 i huvudet; 25 % = 150 (mittraden tom), 100 % = 4 · 150 = 600
  g({ rubrik: 'Ella har sparat 120 kr och får 30 kr till av sin mormor. Då har hon sparat 25 % av priset på en jacka. Vad kostar jackan?' }.rubrik, [ h(null, 25, 150, 25, E.kr) ]),
  // [författad, H 5019] — två helheter, sedan 25 + 30 = 55
  g({ rubrik: 'I klass 7A är 20 % av eleverna med i en kör. Det är 5 elever. I klass 7B är 10 % med i kören. Det är 3 elever. Hur många elever går i de två klasserna tillsammans?' }.rubrik, [
    tva([ hel({ etikett: '7A:' }.etikett, 20, 5, 20, E.elever), hel({ etikett: '7B:' }.etikett, 10, 3, 10, E.elever) ], '+', 25, 30, E.elever) ]),
  // [4.3 nr 43] — 100 % = 2000 m; enhetsbytet: 2000 m och 2 km godkänns
  g({ rubrik: 'Ella har sprungit 600 m. Det är 30 % av sträckan. Hur många kilometer är hela sträckan?' }.rubrik, [
    (function(r){ r.enhetsbyte = [E.m, E.km]; return r; })(h(null, 30, 600, 10, E.m)) ]),
  // [författad, 4.3 nr 51] — 45 + 27 = 72 i huvudet; 4 %-vägen
  g({ rubrik: 'Noah läste 45 sidor på måndagen och 27 sidor på tisdagen. Då har han läst 24 % av boken. Hur många sidor har boken?' }.rubrik, [ h(null, 24, 72, 4, E.sidor) ]),
  // [4.3 nr 49] — 150 + 130 = 280 i huvudet
  g({ rubrik: 'Mira har betalat en cykel i två delar, 150 kr och 130 kr. Det är 40 % av priset. Vad kostar cykeln?' }.rubrik, [ h(null, 40, 280, 10, E.kr) ]),
  // [författad, Y 49] — en helhet, sedan 30 − 5 = 25
  g({ rubrik: 'I lag A är 18 spelare med på träningen. Det är 60 % av lagets spelare. Lag B har 5 spelare färre än lag A. Hur många spelare har lag B?' }.rubrik, [
    tva([ hel(null, 60, 18, 20, E.spelare) ], '−', 30, 5, E.spelare) ]),
  // [författad, G 4216] — en helhet (5 %-vägen), sedan 400 + 50 = 450
  g({ rubrik: '35 % av eleverna på en skola åker buss. Det är 140 elever. Efter sommaren börjar 50 nya elever på skolan. Hur många elever går på skolan då?' }.rubrik, [
    tva([ hel(null, 35, 140, 5, E.elever) ], '+', 400, 50, E.elever) ]),
  // [spiral blad 1–2, G 4192]
  g({ rubrik: '35 % är 21 kr. Hur mycket är 100 %?' }.rubrik, [ h(null, 35, 21, 5, E.kr) ])
] }); };

/* ── BLAD 7A — jämföra och hitta felet (flerval), spiral (nr 7–8) ── */
BLAD['7A'] = function(){ return medNod({ titel: TITEL, dokument: dok('7A', 'tak'), grupper: [
  // [Y 56]
  g({ rubrik: '40 % av vikten på en låda är 120 g. Vad väger lådan?' }.rubrik, [ val(['A 48 g', 'B 300 g', 'C 30 g', 'D 3 kg'], 'B 300 g') ]),
  // [4.3 nr 50]
  g({ rubrik: 'Agnes köper ett par byxor med 40 % rabatt. Hon betalar 360 kr. Tre kompisar räknar ut vad byxorna kostade före rabatten.' }.rubrik, [
    val(['A Pella', 'B Fia', 'C Ali'], 'A Pella', { fraga: 'Vem har räknat rätt?' }.fraga) ],
    [ { fraga: 'Pella: 60 % = 360 kr, 10 % = 360/6 = 60 kr, 100 % = 10 · 60 = 600 kr' }.fraga,
      { fraga: 'Fia: 40 % = 360 kr, 10 % = 360/4 = 90 kr, 100 % = 10 · 90 = 900 kr' }.fraga,
      { fraga: 'Ali: 40 % av 360 kr = 144 kr, 360 + 144 = 504 kr' }.fraga ]),
  // [Scala 27, G 4183]
  g({ rubrik: '20 % av ett tal är 60. Vilket är talet?' }.rubrik, [ val(['A 12', 'B 80', 'C 120', 'D 300'], 'D 300') ]),
  // [H 5041, E 16]
  g({ rubrik: 'Ida räknade så här: "25 % = 40 kr, 100 % = 25 · 40 = 1000 kr".' }.rubrik, [
    val(['A Hon har multiplicerat med 25 i stället för med 4.', 'B Hon har delat med fel tal.', 'C Inget är fel.'],
        'A Hon har multiplicerat med 25 i stället för med 4.', { fraga: 'Vad är fel?' }.fraga),
    val(['A 1000 kr', 'B 160 kr', 'C 10 kr'], 'B 160 kr', { fraga: 'Vad är 100 %?' }.fraga) ]),
  // [Y 60]
  g({ rubrik: 'Tre jackor säljs med rabatt.' }.rubrik, [
    h({ fraga: 'Jacka A:' }.fraga, 20, 80, 20, E.kr), h({ fraga: 'Jacka B:' }.fraga, 30, 105, 10, E.kr), h({ fraga: 'Jacka C:' }.fraga, 10, 45, 10, E.kr),
    val(['A Jacka A', 'B Jacka B', 'C Jacka C'], 'C Jacka C', { fraga: 'Vilken jacka hade högst ordinarie pris?' }.fraga) ],
    [ { fraga: 'Jacka A: 20 % rabatt, rabatten är 80 kr.' }.fraga, { fraga: 'Jacka B: 30 % rabatt, rabatten är 105 kr.' }.fraga,
      { fraga: 'Jacka C: 10 % rabatt, rabatten är 45 kr.' }.fraga, { fraga: 'Räkna ut det ordinarie priset för varje jacka.' }.fraga ]),
  // [Scala 27]
  g({ rubrik: '30 % av eleverna på en skola cyklar. Det är 90 elever. Hur många elever går på skolan?' }.rubrik, [ val(['A 27', 'B 120', 'C 300', 'D 900'], 'C 300') ]),
  // [spiral, 4.3 Starter]
  g({ rubrik: '10 % av lotterna i ett lotteri ger vinst. Det är 8 lotter. Hur många lotter ger inte vinst?' }.rubrik, [ val(['A 72', 'B 80', 'C 18'], 'A 72') ]),
  // "(Figur: en stapel från 0 % till 100 %. Den färgade delen är 75 % och är 36 cm lång.)" [spiral, H 5017]
  g({ rubrik: 'Hur lång är hela stapeln?' }.rubrik, [ fig(FIG.stapel75()), val(['A 27 cm', 'B 48 cm', 'C 144 cm'], 'B 48 cm') ])
] }); };

/* MOMENTET: sju blad, variant A, utan bladtitlar (momentsidan: "Blad 1" … "Blad 7"). Spärren: NivaRad, krav 80 % rätta
   rutor på bladet före; Blad 1 och 2 alltid öppna. */
var MOMENT = { titel: 'Det hela', varianter: ['A'],
  nivaPrefix: 'k4d1', nivaId: 'hela', nivaKrav: { andel: 0.8 },
  blad: [ { nr: 1, titel: '' }, { nr: 2, titel: '' }, { nr: 3, titel: '' }, { nr: 4, titel: '' }, { nr: 5, titel: '' },
          { nr: 6, titel: '' }, { nr: 7, titel: '' } ] };

window.BLAD_K4_D1_HELA = {
  MOMENT: MOMENT,
  blad: function(id){ var b = BLAD[String(id || '').toUpperCase()]; return b ? b() : null; },
  idn: function(){ return Object.keys(BLAD); },
  // Testet och metodträningen (H1–H7) bygger med samma svarsrad: den spegelvända stegraden, Resten-raden och valrutan.
  TYPER: { h: h, rest: rest, val: val, fig: fig, E: E, HELA: HELA }
};
})();
