/* blad-k4-d1-hela.js — MOMENTET "DET HELA" (åk 7, kapitel 4 Procent, Del 1, moment 4): Blad 1–7, varianterna A och B (B: doc/innehall/k4-d1-procent-moment4-B.md, 2026-11-29).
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
           takregel: tak, kalla: 'doc/innehall/k4-d1-procent-moment4' + (/B$/.test(blad) ? '-B' : '') + '.md' };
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
          liter: 'liter', rutor: 'rutor', bilar: 'bilar', kg: 'kg', m: 'm', spelare: 'spelare',
          glas: 'glas', agg: 'ägg', kvinnor: 'kvinnor', kulor: 'kulor', meddelanden: 'meddelanden', uppgifter: 'uppgifter' };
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

/* ══ VARIANT B (Joachim 2026-11-29) — doc/innehall/k4-d1-procent-moment4-B.md, ordagrant: samma blad, ordning, antal
   uppgifter, uppgiftstyper, komponenter, svarsrader, rättning och rubriker som A, nya sammanhang och tal. Resten-raden
   på Blad 3–5 (krävs i Blad 3 nr 2 och 7, Blad 4 nr 3 och 7, Blad 5 nr 2, 6 och 10; tom i övriga), tvåstegsraden på
   Blad 6 (nr 2 och 7 med +, nr 6 med −, nr 3 enhetsbytet m/km). Figurerna som i A; Blad 4 nr 4 sträckans del är blå
   som i A (klartexten skriver "röda"; sträckfiguren har bara den blå färgen). ══ */
var FIG_B = {
  stapel35: function(){ return AN.delStrip(10, [], { hel: 35, text: { etikett: '42 cm' }.etikett, skala: true }); },
  potatis: function(){ return AN.delStrip(10, [], { hel: 16, text: { etikett: 'Potatis, 88 m²' }.etikett, skala: true }); },
  stracka: function(){ return AF ? AF.strackfigur({ helhet: '?', delar: [{ text: [{ etikett: '60 %' }.etikett, { etikett: '36 mm' }.etikett], farg: 'bla', andel: 60 }, { text: ' ', andel: 40 }] }) : ''; },
  rutor: function(){ return AN.delRuta(6, 10, [0, 1, 2, 3, 4, 5, 6, 7, 8], { kvadrat: true }); },
  tio: function(){ return AN.delStrip(10, [0, 1, 2, 3, 4, 5, 6], { text: { etikett: '98 kr' }.etikett }); },
  stapel60: function(){ return AN.delStrip(10, [], { hel: 60, text: { etikett: '48 cm' }.etikett, skala: true }); }
};
function restEnhet(r, e){ r.enhetRest = e; return r; }

/* ── BLAD 1B — sorterad start (1 %, 10 %, Procent som bråk), sedan blandat ── */
BLAD['1B'] = function(){ return medNod({ titel: TITEL, dokument: dok('1B', 'golv'), grupper: [
  // [G 4181, G 4192, 4.3 nr 40]
  g(R.en, [ h({ fraga: '7 % är 63 kr. Hur mycket är 100 %?' }.fraga, 7, 63, 1, E.kr), h({ fraga: '9 % är 72 kr. Hur mycket är 100 %?' }.fraga, 9, 72, 1, E.kr),
            h({ fraga: '3 % är 39 kr. Hur mycket är 100 %?' }.fraga, 3, 39, 1, E.kr), h({ fraga: '8 % är 112 kr. Hur mycket är 100 %?' }.fraga, 8, 112, 1, E.kr) ]),
  // [Y 47, G 4182]
  g(R.tio, [ h({ fraga: '30 % är 72 kr. Hur mycket är 100 %?' }.fraga, 30, 72, 10, E.kr), h({ fraga: '60 % är 210 kr. Hur mycket är 100 %?' }.fraga, 60, 210, 10, E.kr),
             h({ fraga: '90 % är 360 kr. Hur mycket är 100 %?' }.fraga, 90, 360, 10, E.kr), h({ fraga: '70 % är 63 kr. Hur mycket är 100 %?' }.fraga, 70, 63, 10, E.kr) ]),
  // [Y exempel s. 73, G 4183–4185, H 5186]
  g(R.brak, [ h({ fraga: '75 % är 66 kr. Hur mycket är 100 %?' }.fraga, 75, 66, 25, E.kr), h({ fraga: '40 % är 52 kr. Hur mycket är 100 %?' }.fraga, 40, 52, 20, E.kr),
              h({ fraga: '60 % är 84 kr. Hur mycket är 100 %?' }.fraga, 60, 84, 20, E.kr), h({ fraga: '80 % är 68 kr. Hur mycket är 100 %?' }.fraga, 80, 68, 20, E.kr) ]),
  // [4.3 nr 41, G 4191–4192, H 5019]
  g(R.bland, [ h({ fraga: '11 % är 77 kr. Hur mycket är 100 %?' }.fraga, 11, 77, 1, E.kr), h({ fraga: '30 % är 108 kr. Hur mycket är 100 %?' }.fraga, 30, 108, 10, E.kr),
               h({ fraga: '75 % är 135 kr. Hur mycket är 100 %?' }.fraga, 75, 135, 25, E.kr), h({ fraga: '16 % är 72 kr. Hur mycket är 100 %?' }.fraga, 16, 72, 4, E.kr),
               h({ fraga: '36 % är 45 kr. Hur mycket är 100 %?' }.fraga, 36, 45, 4, E.kr), h({ fraga: '80 % är 440 kr. Hur mycket är 100 %?' }.fraga, 80, 440, 10, E.kr),
               h({ fraga: '25 % är 55 kr. Hur mycket är 100 %?' }.fraga, 25, 55, 25, E.kr), h({ fraga: '10 % är 87 kr. Hur mycket är 100 %?' }.fraga, 10, 87, 10, E.kr) ])
] }); };

/* ── BLAD 2B — "p % är x", blandat ── */
BLAD['2B'] = function(){ return medNod({ titel: TITEL, dokument: dok('2B', 'golv'), grupper: [
  g('', [ h({ fraga: '5 % är 45 kr. Hur mycket är 100 %?' }.fraga, 5, 45, 5, E.kr), h({ fraga: '20 % är 64 kr. Hur mycket är 100 %?' }.fraga, 20, 64, 20, E.kr),
          h({ fraga: '9 % är 99 kr. Hur mycket är 100 %?' }.fraga, 9, 99, 1, E.kr), h({ fraga: '60 % är 270 kr. Hur mycket är 100 %?' }.fraga, 60, 270, 10, E.kr),
          h({ fraga: '75 % är 270 kr. Hur mycket är 100 %?' }.fraga, 75, 270, 25, E.kr), h({ fraga: '4 % är 26 kr. Hur mycket är 100 %?' }.fraga, 4, 26, 4, E.kr),
          h({ fraga: '70 % är 77 kr. Hur mycket är 100 %?' }.fraga, 70, 77, 10, E.kr), h({ fraga: '50 % är 145 kr. Hur mycket är 100 %?' }.fraga, 50, 145, 50, E.kr),
          h({ fraga: '12 % är 84 kr. Hur mycket är 100 %?' }.fraga, 12, 84, 4, E.kr), h({ fraga: '30 % är 165 kr. Hur mycket är 100 %?' }.fraga, 30, 165, 10, E.kr),
          h({ fraga: '24 % är 54 kr. Hur mycket är 100 %?' }.fraga, 24, 54, 4, E.kr), h({ fraga: '80 % är 72 kr. Hur mycket är 100 %?' }.fraga, 80, 72, 10, E.kr) ])
] }); };

/* ── BLAD 3B — lästalen blandade; Resten-raden under alla lästal ── */
BLAD['3B'] = function(){ return medNod({ titel: TITEL, dokument: dok('3B', 'mellan'), grupper: [
  // [Y 49]
  g({ rubrik: '40 % av eleverna på en skola är med i en idrottsförening. Det är 72 elever. Hur många elever går på skolan?' }.rubrik, [ tom(h(null, 40, 72, 10, E.elever)) ]),
  // [4.3 Starter] — Resten = 25 − 15 = 10
  g({ rubrik: '60 % av eleverna i en klass har syskon. Det är 15 elever. Hur många elever har inga syskon?' }.rubrik, [ rest(h(null, 60, 15, 20, E.elever)) ]),
  // [4.3 nr 42, G 4193]
  g({ rubrik: 'En ryggsäck är på rea med 40 % rabatt. Rabatten är 96 kr. Vad kostade ryggsäcken före rean?' }.rubrik, [ tom(h(null, 40, 96, 10, E.kr)) ]),
  // "(Figur: en stapel från 0 % till 100 %. Den färgade delen går från 0 % till 35 % och är 42 cm lång.)" [H 5017–5018]
  g({ rubrik: 'Hur lång är hela stapeln?' }.rubrik, [ fig(FIG_B.stapel35()), tom(h(null, 35, 42, 5, E.cm)) ]),
  // [Y 57]
  g({ rubrik: 'En tröja kostar 175 kr. Det är 7 % av Mias sparpengar. Hur mycket pengar har Mia sparat?' }.rubrik, [ tom(h(null, 7, 175, 1, E.kr)) ]),
  // [Y 58, G 4194]
  g({ rubrik: 'Ett par jeans säljs med 15 % rabatt. Rabatten är 54 kr. Vad är det ordinarie priset?' }.rubrik, [ tom(h(null, 15, 54, 5, E.kr)) ]),
  // [4.3 nr 51] — Resten = 300 − 135 = 165
  g({ rubrik: 'Ida har läst 135 sidor. Det är 45 % av boken. Hur många sidor har hon kvar att läsa?' }.rubrik, [ rest(h(null, 45, 135, 5, E.sidor)) ]),
  // [4.3 nr 43]
  g({ rubrik: 'Leo har gått 75 % av vägen till sin morfar. Det är 9 km. Hur lång är vägen?' }.rubrik, [ tom(h(null, 75, 9, 25, E.km)) ]),
  // "(Figur: en stapel som visar en bondes odlingar. En färgad del av stapeln är potatis, 16 %, och är märkt 88 m².)" [4.3 nr 44]
  g({ rubrik: 'Hur stora är odlingarna?' }.rubrik, [ fig(FIG_B.potatis()), tom(h(null, 16, 88, 4, E.m2)) ]),
  // [G 4205]
  g({ rubrik: 'En jacka säljs med 35 % rabatt. Rabatten är 210 kr. Vad är det ordinarie priset?' }.rubrik, [ tom(h(null, 35, 210, 5, E.kr)) ]),
  // [G 4190]
  g({ rubrik: 'Ida har sparat 60 % av priset på en gitarr. Hon har sparat 480 kr. Vad kostar gitarren?' }.rubrik, [ tom(h(null, 60, 480, 10, E.kr)) ]),
  // Starter-flervalet [4.3 Starter]
  g({ rubrik: 'I en korg är 6 bananer bruna. Det motsvarar 25 % av alla bananer i korgen. Hur många bananer är inte bruna?' }.rubrik, [
    val(['A 18', 'B 24', 'C 150', 'D 19'], 'A 18') ])
] }); };

/* ── BLAD 4B — lästalen blandade, spiral (nr 13–14); Resten-raden under alla lästal ── */
BLAD['4B'] = function(){ return medNod({ titel: TITEL, dokument: dok('4B', 'mellan'), grupper: [
  // [Y 55]
  g({ rubrik: '80 % av eleverna i en klass har gjort läxan. Det är 24 elever. Hur många elever går i klassen?' }.rubrik, [ tom(h(null, 80, 24, 20, E.elever)) ]),
  // [Y 58, G 4195]
  g({ rubrik: 'En cykel säljs med 8 % rabatt. Rabatten är 128 kr. Vad är det ordinarie priset?' }.rubrik, [ tom(h(null, 8, 128, 1, E.kr)) ]),
  // [4.3 Starter] — Resten = 500 − 30 = 470
  g({ rubrik: '6 % av glasen i en leverans var trasiga. Det var 30 glas. Hur många glas var hela?' }.rubrik, [ rest(h(null, 6, 30, 1, E.glas)) ]),
  // "(Figur: en sträcka. Den röda delen är 60 % av sträckan och är 36 mm.)" — blå som i A. [H 5017]
  g({ rubrik: 'Hur lång är hela sträckan?' }.rubrik, [ fig(FIG_B.stracka()), tom(h(null, 60, 36, 20, E.mm)) ]),
  // [G 4189] — 2 % är ett steg (mittraden tom)
  g({ rubrik: '2 % av äggen på en äggfarm var spruckna. Det var 14 ägg. Hur många ägg fanns det på äggfarmen?' }.rubrik, [ tom(h(null, 2, 14, 2, E.agg)) ]),
  // [G 4205]
  g({ rubrik: 'En gitarr säljs med 45 % rabatt. Rabatten är 360 kr. Vad är det ordinarie priset?' }.rubrik, [ tom(h(null, 45, 360, 5, E.kr)) ]),
  // [G 4209] — Resten = 70 − 21 = 49 kvinnor
  g({ rubrik: '30 % av medlemmarna i en kör är män. Det är 21 män. Hur många kvinnor finns i kören?' }.rubrik, [ restEnhet(rest(h(null, 30, 21, 10, E.medlemmar)), E.kvinnor) ]),
  // [4.3 nr 43]
  g({ rubrik: 'Moa har cyklat 21 km. Det är 75 % av dagens sträcka. Hur lång är dagens sträcka?' }.rubrik, [ tom(h(null, 75, 21, 25, E.km)) ]),
  // Mätaren som text, ingen figur. [H 5117]
  g({ rubrik: 'En vattentunna är fylld till 80 %. Den innehåller 160 liter. Hur mycket rymmer tunnan?' }.rubrik, [ tom(h(null, 80, 160, 20, E.liter)) ]),
  // [G 4274]
  g({ rubrik: 'En soffa säljs med 60 % rabatt. Rabatten är 720 kr. Vad är det ordinarie priset?' }.rubrik, [ tom(h(null, 60, 720, 20, E.kr)) ]),
  // [4.3 nr 44]
  g({ rubrik: 'En bonde odlar morötter på 225 m². Det är 45 % av hans odlingar. Hur stora är odlingarna?' }.rubrik, [ tom(h(null, 45, 225, 5, E.m2)) ]),
  // [G 4216]
  g({ rubrik: '55 % av eleverna på en skola äter frukost i skolan. Det är 165 elever. Hur många elever går på skolan?' }.rubrik, [ tom(h(null, 55, 165, 5, E.elever)) ]),
  // [spiral blad 1–2, G 4192]
  g({ rubrik: '7 % är 63 kr. Hur mycket är 100 %?' }.rubrik, [ tom(h(null, 7, 63, 1, E.kr)) ]),
  // [spiral blad 1–2, G 4192]
  g({ rubrik: '15 % är 39 kr. Hur mycket är 100 %?' }.rubrik, [ tom(h(null, 15, 39, 5, E.kr)) ])
] }); };

/* ── BLAD 5B — lästalen blandade, spiral (nr 13–14); Resten-raden under alla lästal ── */
BLAD['5B'] = function(){ return medNod({ titel: TITEL, dokument: dok('5B', 'mellan'), grupper: [
  // [G 4216]
  g({ rubrik: 'På en konsert var 240 av besökarna vuxna. Det var 60 % av alla besökare. Hur många besökare var det?' }.rubrik, [ tom(h(null, 60, 240, 20, E.besokare)) ]),
  // [G 4209] — Resten = 40 − 14 = 26
  g({ rubrik: '35 % av kulorna i en påse är blå. Det är 14 kulor. Hur många kulor är inte blå?' }.rubrik, [ rest(h(null, 35, 14, 5, E.kulor)) ]),
  // [4.3 nr 42]
  g({ rubrik: 'Under en rea är det 25 % rabatt. En jacka blir 160 kr billigare. Vad kostade jackan före rean?' }.rubrik, [ tom(h(null, 25, 160, 25, E.kr)) ]),
  // "(Figur: en rektangel delad i lika stora rutor, där 9 rutor är färgade.)" — 60 rutor (6 · 10). [G 4187]
  g({ rubrik: 'De färgade rutorna är 15 % av rektangeln. Hur många rutor har rektangeln?' }.rubrik, [ fig(FIG_B.rutor()), tom(h(null, 15, 9, 5, E.rutor)) ]),
  // [Y 55]
  g({ rubrik: 'Elias skickade nio meddelanden till en kompis. Det var 45 % av alla meddelanden han skickade den dagen. Hur många meddelanden skickade han sammanlagt?' }.rubrik, [ tom(h(null, 45, 9, 5, E.meddelanden)) ]),
  // [4.3 nr 49] — Resten = 900 − 360 = 540
  g({ rubrik: 'Leo har betalat 40 % av en gitarr. Han har betalat 360 kr. Hur mycket har han kvar att betala?' }.rubrik, [ rest(h(null, 40, 360, 10, E.kr)) ]),
  // [G 4193]
  g({ rubrik: 'En mössa säljs med 25 % rabatt. Rabatten är 85 kr. Vad är det ordinarie priset?' }.rubrik, [ tom(h(null, 25, 85, 25, E.kr)) ]),
  // "(Figur: en stapel delad i 10 lika delar. 7 delar är färgade och märkta 98 kr.)" [G 4196]
  g({ rubrik: 'Hur mycket är hela stapeln värd?' }.rubrik, [ fig(FIG_B.tio()), tom(h(null, 70, 98, 10, E.kr)) ]),
  // [H 5186, Y 49]
  g({ rubrik: '50 % av eleverna i en klass har en egen dator. Det är 15 elever. Hur många elever går i klassen?' }.rubrik, [ tom(h(null, 50, 15, 50, E.elever)) ]),
  // [G 4220] — Resten = 225 − 27 = 198
  g({ rubrik: '12 % av bilarna i en kontroll hade fel på lamporna. Det var 27 bilar. Hur många bilar hade inte fel på lamporna?' }.rubrik, [ rest(h(null, 12, 27, 4, E.bilar)) ]),
  // [G 4193]
  g({ rubrik: 'En väska säljs med 30 % rabatt. Rabatten är 117 kr. Vad är det ordinarie priset?' }.rubrik, [ tom(h(null, 30, 117, 10, E.kr)) ]),
  // [G 4216]
  g({ rubrik: '95 % av platserna på ett tåg är bokade. Det är 380 platser. Hur många platser har tåget?' }.rubrik, [ tom(h(null, 95, 380, 5, E.platser)) ]),
  // [spiral blad 1–2]
  g({ rubrik: '35 % är 28 kg. Hur mycket är 100 %?' }.rubrik, [ tom(h(null, 35, 28, 5, E.kg)) ]),
  // [spiral blad 1–2, G 4182]
  g({ rubrik: '90 % är 108 kr. Hur mycket är 100 %?' }.rubrik, [ tom(h(null, 90, 108, 10, E.kr)) ])
] }); };

/* ── BLAD 6B — tvåstegsuppgifter (Delens tvåstegsrad), spiral (nr 8) ── */
BLAD['6B'] = function(){ return medNod({ titel: TITEL, dokument: dok('6B', 'tak'), grupper: [
  // [författad, G 4190] — 260 + 40 = 300 i huvudet; 20 % = 300 (mittraden tom), 100 % = 5 · 300 = 1500
  g({ rubrik: 'Leo har sparat 260 kr och får 40 kr till av sin farfar. Då har han sparat 20 % av priset på en cykel. Vad kostar cykeln?' }.rubrik, [ h(null, 20, 300, 20, E.kr) ]),
  // [författad, H 5019] — två helheter, sedan 28 + 26 = 54
  g({ rubrik: 'I klass 7C är 25 % av eleverna med i skolorkestern. Det är 7 elever. I klass 7D är 50 % med i skolorkestern. Det är 13 elever. Hur många elever går i de två klasserna tillsammans?' }.rubrik, [
    tva([ hel({ etikett: '7C:' }.etikett, 25, 7, 25, E.elever), hel({ etikett: '7D:' }.etikett, 50, 13, 50, E.elever) ], '+', 28, 26, E.elever) ]),
  // [4.3 nr 43] — 100 % = 3000 m; enhetsbytet: 3000 m och 3 km godkänns
  g({ rubrik: 'Moa har cyklat 2 250 m. Det är 75 % av sträckan. Hur många kilometer är hela sträckan?' }.rubrik, [
    (function(r){ r.enhetsbyte = [E.m, E.km]; return r; })(h(null, 75, 2250, 25, E.m)) ]),
  // [författad, 4.3 nr 51] — 58 + 54 = 112 i huvudet; 4 %-vägen
  g({ rubrik: 'Ida löste 58 uppgifter på måndagen och 54 uppgifter på tisdagen. Då har hon löst 28 % av uppgifterna i boken. Hur många uppgifter finns i boken?' }.rubrik, [ h(null, 28, 112, 4, E.uppgifter) ]),
  // [4.3 nr 49] — 230 + 190 = 420 i huvudet
  g({ rubrik: 'Leo har betalat en resa i två delar, 230 kr och 190 kr. Det är 30 % av priset. Vad kostar resan?' }.rubrik, [ h(null, 30, 420, 10, E.kr) ]),
  // [författad, Y 49] — en helhet, sedan 32 − 9 = 23
  g({ rubrik: 'I en kör sjunger 24 personer på konserten. Det är 75 % av körens medlemmar. Orkestern har 9 medlemmar färre än kören. Hur många medlemmar har orkestern?' }.rubrik, [
    tva([ hel(null, 75, 24, 25, E.medlemmar) ], '−', 32, 9, E.medlemmar) ]),
  // [författad, G 4216] — en helhet (5 %-vägen), sedan 400 + 60 = 460
  g({ rubrik: '45 % av medlemmarna i en idrottsklubb spelar fotboll. Det är 180 medlemmar. Under året går 60 nya medlemmar med i klubben. Hur många medlemmar har klubben då?' }.rubrik, [
    tva([ hel(null, 45, 180, 5, E.medlemmar) ], '+', 400, 60, E.medlemmar) ]),
  // [spiral blad 1–2, G 4192]
  g({ rubrik: '45 % är 36 kr. Hur mycket är 100 %?' }.rubrik, [ h(null, 45, 36, 5, E.kr) ])
] }); };

/* ── BLAD 7B — jämföra och hitta felet (flerval), spiral (nr 7–8) ── */
BLAD['7B'] = function(){ return medNod({ titel: TITEL, dokument: dok('7B', 'tak'), grupper: [
  // [Y 56]
  g({ rubrik: '60 % av vikten på ett paket är 330 g. Vad väger paketet?' }.rubrik, [ val(['A 198 g', 'B 55 g', 'C 550 g', 'D 5,5 kg'], 'C 550 g') ]),
  // [4.3 nr 50]
  g({ rubrik: 'Sam köper en jacka med 20 % rabatt. Han betalar 480 kr. Tre kompisar räknar ut vad jackan kostade före rabatten.' }.rubrik, [
    val(['A Nora', 'B Vilma', 'C Elsa'], 'C Elsa', { fraga: 'Vem har räknat rätt?' }.fraga) ],
    [ { fraga: 'Nora: 20 % = 480 kr, 100 % = 5 · 480 = 2400 kr' }.fraga,
      { fraga: 'Vilma: 20 % av 480 kr = 96 kr, 480 + 96 = 576 kr' }.fraga,
      { fraga: 'Elsa: 80 % = 480 kr, 20 % = 480/4 = 120 kr, 100 % = 5 · 120 = 600 kr' }.fraga ]),
  // [Scala 27, G 4183]
  g({ rubrik: '25 % av ett tal är 32. Vilket är talet?' }.rubrik, [ val(['A 8', 'B 128', 'C 57', 'D 800'], 'B 128') ]),
  // [H 5041, E 16]
  g({ rubrik: 'Omar räknade så här: "20 % = 35 kr, 100 % = 20 · 35 = 700 kr".' }.rubrik, [
    val(['A Han har multiplicerat med 20 i stället för med 5.', 'B Han har delat med fel tal.', 'C Inget är fel.'],
        'A Han har multiplicerat med 20 i stället för med 5.', { fraga: 'Vad är fel?' }.fraga),
    val(['A 700 kr', 'B 175 kr', 'C 7 kr'], 'B 175 kr', { fraga: 'Vad är 100 %?' }.fraga) ]),
  // [Y 60]
  g({ rubrik: 'Tre cyklar säljs med rabatt.' }.rubrik, [
    h({ fraga: 'Cykel A:' }.fraga, 25, 350, 25, E.kr), h({ fraga: 'Cykel B:' }.fraga, 40, 440, 10, E.kr), h({ fraga: 'Cykel C:' }.fraga, 15, 195, 5, E.kr),
    val(['A Cykel A', 'B Cykel B', 'C Cykel C'], 'A Cykel A', { fraga: 'Vilken cykel hade högst ordinarie pris?' }.fraga) ],
    [ { fraga: 'Cykel A: 25 % rabatt, rabatten är 350 kr.' }.fraga, { fraga: 'Cykel B: 40 % rabatt, rabatten är 440 kr.' }.fraga,
      { fraga: 'Cykel C: 15 % rabatt, rabatten är 195 kr.' }.fraga, { fraga: 'Räkna ut det ordinarie priset för varje cykel.' }.fraga ]),
  // [Scala 27]
  g({ rubrik: '70 % av eleverna på en skola äter lunch i skolan. Det är 420 elever. Hur många elever går på skolan?' }.rubrik, [ val(['A 294', 'B 490', 'C 600', 'D 4200'], 'C 600') ]),
  // [spiral, 4.3 Starter]
  g({ rubrik: '20 % av lotterna i ett lotteri ger vinst. Det är 12 lotter. Hur många lotter ger inte vinst?' }.rubrik, [ val(['A 60', 'B 48', 'C 32'], 'B 48') ]),
  // "(Figur: en stapel från 0 % till 100 %. Den färgade delen är 60 % och är 48 cm lång.)" [spiral, H 5017]
  g({ rubrik: 'Hur lång är hela stapeln?' }.rubrik, [ fig(FIG_B.stapel60()), val(['A 80 cm', 'B 108 cm', 'C 288 cm'], 'A 80 cm') ])
] }); };

/* MOMENTET: sju blad, varianterna A och B (B 2026-11-29), utan bladtitlar (momentsidan: "Blad 1" … "Blad 7"). Spärren: NivaRad, krav 80 % rätta
   rutor på bladet före; Blad 1 och 2 alltid öppna. */
var MOMENT = { titel: 'Det hela', varianter: ['A', 'B'],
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
