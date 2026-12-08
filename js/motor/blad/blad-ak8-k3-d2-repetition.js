/* blad-ak8-k3-d2-repetition.js — ÅTTANS KAPITEL 3 PROCENT, MOMENT 2 "REPETITION FRÅN ÅK 7", VERSION 2 (Joachim 2026-12-08):
   Blad 1–4 i A och B, och Test 1.
   Källa: doc/innehall/ak8-procent-moment2-v2.md och doc/innehall/ak8-procent-moment2-v2-test1.md — klartexten,
   kontrollräknad av ramverkschatten 2026-12-08, ordagrant. Hakparenteserna (förlagan i sjuan, testets [Blad n:m]) visas
   inte; de står i kommentarerna. Inga hjälptexter. Version 1 (typvalet "Vad söks?" på blandade uppgifter,
   doc/innehall/ak8-procent-moment2.md) finns i historiken; dess filer ligger kvar i doc/innehall.
   V2 REPETERAR SJUANS INNEHÅLL: Blad 1 Byta form, Blad 2 Andelen, Blad 3 Delen, Blad 4 Det hela. Inget typval. Rubriken
   står bara i den sorterade starten (metodrubrikerna och "Blandat"); lästalen har ingen rubrik, frågan står som
   uppgiftens text, som i sjuans lästal. Bladets rubrik är momentets namn (inga bladtitlar).
   SVARSRADERNA är sjuans, oförändrade, ur samma filer (ingen kopia):
     · Byta form: formkedjorna i blad-k4-d1-procent.js (TYPER: dp, edp, hdp, hp, pk, kedja, ca). Tredjedelen med
       ≈-raden "1/3 ≈ ▢ = ▢ %" (sjuans Procent och byta form Blad 2 nr 5): decimalrutan godtar bara 0,33 / 0,67.
       Parentesen "(avrunda decimaltalet till två decimaler)" står på bokstavens rad och kedjan på raden under
       (Joachim 2026-12-08: "ovanför raden"; kedjans rad.fraga, befintlig layout).
       FÖRLÄNGA TILL HUNDRADELAR (avsnitt 4 punkt 1, beslutat): bråken förkortas först till 20-, 25- eller 50-delar, och
       mellanledet rättas på värde (68/100 eller 17/25) — hundradelsrutan är formrutan 'brak' (likvärdiga bråk godtas,
       som sjuans Blad 2 nr 7), facit visar hundradelarna. Övriga rutor som i sjuan.
     · Andelen: "Andelen = ▢ = ▢ = ▢ = ▢ %" (blad-k4-d1-andelen.js, TYPER.andel): delen/det hela exakt, mellanledet på
       värde (krävs), decimalformen valfri, procent.
     · Delen: stegraden (blad-k4-d1-delen.js, TYPER.st) och, i gruppen Procent som bråk, bråkraden (TYPER.br).
     · Det hela: den spegelvända stegraden (blad-k4-d1-hela.js, TYPER.h). Under lästalen Resten-raden, som lämnas tom
       (rad.restTom, sjuans "tom": frågan gäller det hela).
     Leden rättas på värde och på att de hänger ihop; facit visar den enklaste vägen. Enheten efter rutan som i sjuan.
   MASTERY (kapitel 4:s store, js/mastery-k4.js — sjuans löv, repetition i färg, som i v1): Blad 1 till
   proc-tillprocent:rakna, utom "från procent" (grupp 5 och Blandat c och f) till proc-franprocent:rakna; Blad 2 till
   proc-andelen:rakna, Blad 3 till proc-delen:rakna, Blad 4 till proc-hela:rakna; testet per uppgift likadant. Ingen
   loggning till Välja metod (typvalet är borttaget ur momentet).
   Spärren: NivaRad (prefix ak8k3d2, id repetition) — Blad 1 och 2 öppna, därefter 80 % rätta rutor på bladet före.
   Ingen nätväg. */
(function(){
'use strict';
var P = window.BLAD_K4_D1_PROCENT, A = window.BLAD_K4_D1_ANDELEN, D = window.BLAD_K4_D1_DELEN, H = window.BLAD_K4_D1_HELA;
if(!P || !A || !D || !H) return;
var Y = P.TYPER, andel = A.TYPER.andel, st = D.TYPER.st, brk = D.TYPER.br, h = H.TYPER.h;
var NOD = { till: Y.TILL, fran: Y.FRAN, andelen: A.TYPER.ANDELEN, delen: D.TYPER.DELEN, hela: H.TYPER.HELA };

/* Elevtext i fält (elevtext-låset). Ordagrant ur klartexten. */
var TITEL = { titel: 'Repetition från åk 7' }.titel, TITEL_TEST = { titel: 'Repetition från åk 7, Test 1' }.titel;
var I = { andel: { intro: 'Hur många procent är …' }.intro, delen: { intro: 'Hur mycket är …' }.intro };
var R = {
  std: { rubrik: 'Standardbråk' }.rubrik, forenkla: { rubrik: 'Förenkla' }.rubrik,
  forlHund: { rubrik: 'Förlänga till hundradelar' }.rubrik, forkHund: { rubrik: 'Förkorta till hundradelar' }.rubrik,
  procent: { rubrik: 'Procent till hundradelar, enklaste form och decimalform' }.rubrik,
  bland: { rubrik: 'Blandat' }.rubrik,
  forl: { rubrik: 'Förlänga' }.rubrik, fork: { rubrik: 'Förkorta' }.rubrik, enk: { rubrik: 'Enklaste form' }.rubrik,
  en: { rubrik: '1 %' }.rubrik, tio: { rubrik: '10 %' }.rubrik, brak: { rubrik: 'Procent som bråk' }.rubrik
};
var M = { std: { fraga: 'Skriv bråket i decimalform och sedan i procentform.' }.fraga,
          avrunda: { fraga: '(avrunda decimaltalet till två decimaler)' }.fraga };
var E = { kr: 'kr', elever: 'elever', sidor: 'sidor', g: 'g' };

function g(rubrik, rader, nod, meningar){
  var gr = { rubrik: rubrik, rader: rader };
  if(nod){ gr.logg = nod; gr.loggStore = 'k4'; }
  if(meningar) gr.meningar = meningar;
  return gr;
}
function medNod(nod, blad){ return Y.medNod(nod, blad); }
// Raden loggar till ett annat löv än gruppen (Blandat: "från procent" i en grupp som annars går "till procent").
function fran(r){ r.logg = NOD.fran; r.loggStore = 'k4'; return r; }
/* BYTA FORM — sjuans kedjor. dp: a/b = decimal = procent; edp: a/b = enklaste = decimal = procent; hp: a/b =
   hundradelar (bara paret) = decimal = procent; pk: p % = hundradelar = enklaste = decimal. */
var dp = Y.dp, edp = Y.edp, hp = Y.hp, pk = Y.pk;
function rund(v){ return Math.round(v * 1e6) / 1e6; }
// Tredjedelen: ≈-raden (sjuans), parentesen på bokstavens rad, kedjan under.
function tredje(b, d, p){ return Y.kedja(b, [Y.ca(Y.dec(d)), Y.pro(p)], { fraga: M.avrunda }); }
// Förlänga till hundradelar (avsnitt 4 punkt 1): hundradelsrutan på värde ('brak'), facit p/100.
function fl(b, p){ return Y.kedja(b, [Y.br(p + '/100'), Y.dec(rund(p / 100)), Y.pro(p)]); }
// ANDELEN, DELEN, DET HELA — sjuans rader. Lästalen: ingen text före raden (frågan är uppgiftens text).
function an(etikett, del, hel, mellan){ return andel(etikett, del, hel, mellan); }
function tom(r){ r.restTom = true; return r; }   // Resten-raden lämnas tom (sjuans "tom", blad-k4-d1-hela.js)
function dok(blad, tak, kalla){
  return { del: 'Moment 2 Repetition från åk 7', moment: 'Repetition från åk 7', blad: blad, arskurs: 8, roll: 'kärna',
           metod: 'Sjuans metoder: byta form, andelen, delen och det hela', takregel: tak,
           kalla: kalla || 'doc/innehall/ak8-procent-moment2-v2.md' };
}
var BLAD = {};

/* ══ VARIANT A ══ */

/* ── BLAD 1A — Byta form ── */
BLAD['1A'] = function(){ return { titel: TITEL, dokument: dok('1A', 'golv'), grupper: [
  // [åk7 Procent och byta form Blad 2:1–6]
  g(R.std, [ dp('1/10', 0.1, 10), dp('3/5', 0.6, 60), dp('8/100', 0.08, 8), tredje('1/3', 0.33, 33) ], NOD.till, [ M.std ]),
  // [åk7 Procent och byta form Blad 3:1–3]
  g(R.forenkla, [ edp('63/84', '3/4', 0.75, 75), edp('18/36', '1/2', 0.5, 50), edp('76/95', '4/5', 0.8, 80), edp('54/72', '3/4', 0.75, 75) ], NOD.till),
  // [åk7 Procent och byta form Blad 4:1–3] förkortat först: 37/50, 22/25, 27/50, 17/25
  g(R.forlHund, [ fl('111/150', 74), fl('110/125', 88), fl('135/250', 54), fl('51/75', 68) ], NOD.till),
  // [åk7 Procent och byta form Blad 4:4–5, 4:7]
  g(R.forkHund, [ hp('231/1100', 21), hp('155/500', 31), hp('124/400', 31), hp('106/200', 53) ], NOD.till),
  // [åk7 Procent och byta form Blad 5:1–2]
  g(R.procent, [ pk(84, '21/25'), pk(26, '13/50'), pk(95, '19/20'), pk(8, '2/25') ], NOD.fran),
  // [åk7 Procent och byta form Blad 2:6, 4:6] e förkortat först: 3/25
  g(R.bland, [ dp('73/100', 0.73, 73), hp('102/200', 51), fran(pk(88, '22/25')), edp('48/80', '3/5', 0.6, 60), fl('18/150', 12),
               fran(pk(86, '43/50')) ], NOD.till)
] }; };

/* ── BLAD 2A — Andelen ── */
BLAD['2A'] = function(){ return medNod(NOD.andelen, { titel: TITEL, intro: I.andel, dokument: dok('2A', 'golv'), grupper: [
  // [åk7 Andelen Blad 1:1]
  g(R.forl, [ an({ etikett: '80 av 125?' }.etikett, 80, 125, '64/100'), an({ etikett: '57 av 150?' }.etikett, 57, 150, '38/100'),
              an({ etikett: '185 av 250?' }.etikett, 185, 250, '74/100'), an({ etikett: '36 av 75?' }.etikett, 36, 75, '48/100') ]),
  // [åk7 Andelen Blad 1:2]
  g(R.fork, [ an({ etikett: '208 av 400?' }.etikett, 208, 400, '52/100'), an({ etikett: '255 av 500?' }.etikett, 255, 500, '51/100'),
              an({ etikett: '104 av 200?' }.etikett, 104, 200, '52/100'), an({ etikett: '168 av 800?' }.etikett, 168, 800, '21/100') ]),
  // [åk7 Andelen Blad 1:3]
  g(R.enk, [ an({ etikett: '23 av 46?' }.etikett, 23, 46, '1/2'), an({ etikett: '24 av 96?' }.etikett, 24, 96, '1/4'),
             an({ etikett: '36 av 90?' }.etikett, 36, 90, '2/5'), an({ etikett: '57 av 76?' }.etikett, 57, 76, '3/4') ]),
  // [åk7 Andelen Blad 1:4]
  g(R.bland, [ an({ etikett: '328 av 800?' }.etikett, 328, 800, '41/100'), an({ etikett: '24 av 75?' }.etikett, 24, 75, '32/100'),
               an({ etikett: '32 av 80?' }.etikett, 32, 80, '2/5'), an({ etikett: '18 av 75?' }.etikett, 18, 75, '24/100'),
               an({ etikett: '408 av 800?' }.etikett, 408, 800, '51/100'), an({ etikett: '3 av 6?' }.etikett, 3, 6, '1/2') ]),
  // [åk7 Andelen Blad 3:1]
  g({ rubrik: 'I årskurs 8 går 75 elever. 21 av dem spelar i ett lag. Hur många procent av eleverna spelar i ett lag?' }.rubrik, [ an(null, 21, 75, '28/100') ]),
  // [åk7 Andelen Blad 3:4]
  g({ rubrik: 'En bok har 300 sidor. Ella har läst 99 sidor. Hur många procent av boken har hon läst?' }.rubrik, [ an(null, 99, 300, '33/100') ]),
  // [åk7 Andelen Blad 3:3]
  g({ rubrik: 'En film är 96 minuter lång. 72 minuter har gått. Hur många procent av filmen har gått?' }.rubrik, [ an(null, 72, 96, '3/4') ]),
  // [åk7 Andelen Blad 3:6]
  g({ rubrik: 'En kaka väger 150 g. 27 g av kakan är socker. Hur många procent av kakan är socker?' }.rubrik, [ an(null, 27, 150, '18/100') ])
] }); };

/* ── BLAD 3A — Delen ── */
BLAD['3A'] = function(){ return medNod(NOD.delen, { titel: TITEL, intro: I.delen, dokument: dok('3A', 'mellan'), grupper: [
  // [åk7 Delen Blad 1:1]
  g(R.en, [ st({ fraga: '18 % av 400 kr?' }.fraga, 400, 18, 1, E.kr), st({ fraga: '3 % av 200 kr?' }.fraga, 200, 3, 1, E.kr),
            st({ fraga: '19 % av 300 kr?' }.fraga, 300, 19, 1, E.kr), st({ fraga: '2 % av 700 kr?' }.fraga, 700, 2, 1, E.kr) ]),
  // [åk7 Delen Blad 1:2]
  g(R.tio, [ st({ fraga: '20 % av 160 kr?' }.fraga, 160, 20, 10, E.kr), st({ fraga: '60 % av 230 kr?' }.fraga, 230, 60, 10, E.kr),
             st({ fraga: '80 % av 800 kr?' }.fraga, 800, 80, 10, E.kr), st({ fraga: '90 % av 1 100 kr?' }.fraga, 1100, 90, 10, E.kr) ]),
  // [åk7 Delen Blad 1:3]
  g(R.brak, [ brk({ fraga: '25 % av 68 kr?' }.fraga, 68, 25, '1/4', E.kr), brk({ fraga: '75 % av 84 kr?' }.fraga, 84, 75, '3/4', E.kr),
              brk({ fraga: '20 % av 65 kr?' }.fraga, 65, 20, '1/5', E.kr), brk({ fraga: '50 % av 88 kr?' }.fraga, 88, 50, '1/2', E.kr) ]),
  // [åk7 Delen Blad 1:4]
  g(R.bland, [ st({ fraga: '2 % av 500 kr?' }.fraga, 500, 2, 1, E.kr), st({ fraga: '75 % av 196 kr?' }.fraga, 196, 75, 25, E.kr),
               st({ fraga: '40 % av 1 100 kr?' }.fraga, 1100, 40, 10, E.kr), st({ fraga: '14 % av 500 kr?' }.fraga, 500, 14, 1, E.kr),
               st({ fraga: '20 % av 95 kr?' }.fraga, 95, 20, 20, E.kr), st({ fraga: '40 % av 110 kr?' }.fraga, 110, 40, 10, E.kr) ]),
  // [åk7 Delen Blad 3:1]
  g({ rubrik: 'På en skola går 700 elever. 8 % av eleverna spelar schack. Hur många elever spelar schack?' }.rubrik, [ st(null, 700, 8, 1, E.elever) ]),
  // [åk7 Delen Blad 3:3]
  g({ rubrik: 'En mössa kostar 190 kr. Rabatten är 30 %. Hur många kronor är rabatten?' }.rubrik, [ st(null, 190, 30, 10, E.kr) ]),
  // [åk7 Delen Blad 3:5]
  g({ rubrik: 'En bok har 320 sidor. Leo har läst 75 % av boken. Hur många sidor har han läst?' }.rubrik, [ st(null, 320, 75, 25, E.sidor) ]),
  // [åk7 Delen Blad 3:1]
  g({ rubrik: 'Ett paket flingor väger 400 g. 6 % av flingorna är socker. Hur många gram socker finns i paketet?' }.rubrik, [ st(null, 400, 6, 1, E.g) ])
] }); };

/* ── BLAD 4A — Det hela ── */
BLAD['4A'] = function(){ return medNod(NOD.hela, { titel: TITEL, dokument: dok('4A', 'tak'), grupper: [
  // [åk7 Det hela Blad 1:1]
  g(R.en, [ h({ fraga: '19 % är 114 kr. Hur mycket är 100 %?' }.fraga, 19, 114, 1, E.kr), h({ fraga: '13 % är 78 kr. Hur mycket är 100 %?' }.fraga, 13, 78, 1, E.kr),
            h({ fraga: '7 % är 49 kr. Hur mycket är 100 %?' }.fraga, 7, 49, 1, E.kr), h({ fraga: '17 % är 51 kr. Hur mycket är 100 %?' }.fraga, 17, 51, 1, E.kr) ]),
  // [åk7 Det hela Blad 1:2]
  g(R.tio, [ h({ fraga: '30 % är 9 kr. Hur mycket är 100 %?' }.fraga, 30, 9, 10, E.kr), h({ fraga: '40 % är 80 kr. Hur mycket är 100 %?' }.fraga, 40, 80, 10, E.kr),
             h({ fraga: '70 % är 154 kr. Hur mycket är 100 %?' }.fraga, 70, 154, 10, E.kr), h({ fraga: '80 % är 144 kr. Hur mycket är 100 %?' }.fraga, 80, 144, 10, E.kr) ]),
  // [åk7 Det hela Blad 1:3]
  g(R.brak, [ h({ fraga: '75 % är 87 kr. Hur mycket är 100 %?' }.fraga, 75, 87, 25, E.kr), h({ fraga: '40 % är 94 kr. Hur mycket är 100 %?' }.fraga, 40, 94, 20, E.kr),
              h({ fraga: '60 % är 123 kr. Hur mycket är 100 %?' }.fraga, 60, 123, 20, E.kr), h({ fraga: '80 % är 132 kr. Hur mycket är 100 %?' }.fraga, 80, 132, 20, E.kr) ]),
  // [åk7 Det hela Blad 1:4] b och f: mittraden tom
  g(R.bland, [ h({ fraga: '13 % är 26 kr. Hur mycket är 100 %?' }.fraga, 13, 26, 1, E.kr), h({ fraga: '25 % är 106 kr. Hur mycket är 100 %?' }.fraga, 25, 106, 25, E.kr),
               h({ fraga: '90 % är 216 kr. Hur mycket är 100 %?' }.fraga, 90, 216, 10, E.kr), h({ fraga: '75 % är 138 kr. Hur mycket är 100 %?' }.fraga, 75, 138, 25, E.kr),
               h({ fraga: '3 % är 9 kr. Hur mycket är 100 %?' }.fraga, 3, 9, 1, E.kr), h({ fraga: '20 % är 98 kr. Hur mycket är 100 %?' }.fraga, 20, 98, 20, E.kr) ]),
  // [åk7 Det hela Blad 3:1] Resten-raden tom
  g({ rubrik: '7 % av eleverna på en skola går i kören. Det är 21 elever. Hur många elever går på skolan?' }.rubrik, [ tom(h(null, 7, 21, 1, E.elever)) ]),
  // [åk7 Det hela Blad 3:3]
  g({ rubrik: 'En tröja säljs med 30 % rabatt. Rabatten är 54 kr. Vad är det ordinarie priset?' }.rubrik, [ tom(h(null, 30, 54, 10, E.kr)) ]),
  // [åk7 Det hela Blad 3:5]
  g({ rubrik: 'Noah har läst 75 % av en bok. Det är 150 sidor. Hur många sidor har boken?' }.rubrik, [ tom(h(null, 75, 150, 25, E.sidor)) ]),
  // [åk7 Det hela Blad 3:5]
  g({ rubrik: 'Ali har använt 40 % av sina pengar. Det är 48 kr. Hur mycket pengar hade han från början?' }.rubrik, [ tom(h(null, 40, 48, 10, E.kr)) ])
] }); };

/* ══ VARIANT B — samma typer, ordning och antal som A, nya tal ══ */

/* ── BLAD 1B — Byta form ── */
BLAD['1B'] = function(){ return { titel: TITEL, dokument: dok('1B', 'golv'), grupper: [
  g(R.std, [ dp('3/4', 0.75, 75), dp('4/5', 0.8, 80), dp('3/100', 0.03, 3), tredje('2/3', 0.67, 67) ], NOD.till, [ M.std ]),
  g(R.forenkla, [ edp('22/88', '1/4', 0.25, 25), edp('19/38', '1/2', 0.5, 50), edp('16/80', '1/5', 0.2, 20), edp('66/88', '3/4', 0.75, 75) ], NOD.till),
  // förkortat först: 31/50, 8/25, 4/25, 6/25
  g(R.forlHund, [ fl('155/250', 62), fl('48/150', 32), fl('12/75', 16), fl('30/125', 24) ], NOD.till),
  g(R.forkHund, [ hp('306/600', 51), hp('242/1100', 22), hp('372/1200', 31), hp('42/200', 21) ], NOD.till),
  g(R.procent, [ pk(76, '19/25'), pk(54, '27/50'), pk(74, '37/50'), pk(2, '1/50') ], NOD.fran),
  // e förkortat först: 3/50
  g(R.bland, [ dp('77/100', 0.77, 77), hp('96/300', 32), fran(pk(52, '13/25')), edp('17/34', '1/2', 0.5, 50), fl('15/250', 6),
               fran(pk(96, '24/25')) ], NOD.till)
] }; };

/* ── BLAD 2B — Andelen ── */
BLAD['2B'] = function(){ return medNod(NOD.andelen, { titel: TITEL, intro: I.andel, dokument: dok('2B', 'golv'), grupper: [
  g(R.forl, [ an({ etikett: '126 av 150?' }.etikett, 126, 150, '84/100'), an({ etikett: '69 av 75?' }.etikett, 69, 75, '92/100'),
              an({ etikett: '205 av 250?' }.etikett, 205, 250, '82/100'), an({ etikett: '55 av 125?' }.etikett, 55, 125, '44/100') ]),
  g(R.fork, [ an({ etikett: '126 av 600?' }.etikett, 126, 600, '21/100'), an({ etikett: '93 av 300?' }.etikett, 93, 300, '31/100'),
              an({ etikett: '66 av 200?' }.etikett, 66, 200, '33/100'), an({ etikett: '341 av 1100?' }.etikett, 341, 1100, '31/100') ]),
  g(R.enk, [ an({ etikett: '54 av 90?' }.etikett, 54, 90, '3/5'), an({ etikett: '51 av 68?' }.etikett, 51, 68, '3/4'),
             an({ etikett: '21 av 42?' }.etikett, 21, 42, '1/2'), an({ etikett: '23 av 92?' }.etikett, 23, 92, '1/4') ]),
  g(R.bland, [ an({ etikett: '164 av 400?' }.etikett, 164, 400, '41/100'), an({ etikett: '27 av 75?' }.etikett, 27, 75, '36/100'),
               an({ etikett: '17 av 85?' }.etikett, 17, 85, '1/5'), an({ etikett: '93 av 150?' }.etikett, 93, 150, '62/100'),
               an({ etikett: '183 av 300?' }.etikett, 183, 300, '61/100'), an({ etikett: '69 av 92?' }.etikett, 69, 92, '3/4') ]),
  g({ rubrik: 'På en buss finns 75 platser. 39 av platserna är upptagna. Hur många procent av platserna är upptagna?' }.rubrik, [ an(null, 39, 75, '52/100') ]),
  g({ rubrik: 'På en skola går 300 elever. 156 av dem äter frukost hemma. Hur många procent av eleverna äter frukost hemma?' }.rubrik, [ an(null, 156, 300, '52/100') ]),
  g({ rubrik: 'En sträcka är 95 m lång. Sara har sprungit 57 m. Hur många procent av sträckan har hon sprungit?' }.rubrik, [ an(null, 57, 95, '3/5') ]),
  g({ rubrik: 'En bulle väger 150 g. 66 g av bullen är mjöl. Hur många procent av bullen är mjöl?' }.rubrik, [ an(null, 66, 150, '44/100') ])
] }); };

/* ── BLAD 3B — Delen ── */
BLAD['3B'] = function(){ return medNod(NOD.delen, { titel: TITEL, intro: I.delen, dokument: dok('3B', 'mellan'), grupper: [
  g(R.en, [ st({ fraga: '7 % av 700 kr?' }.fraga, 700, 7, 1, E.kr), st({ fraga: '13 % av 300 kr?' }.fraga, 300, 13, 1, E.kr),
            st({ fraga: '7 % av 200 kr?' }.fraga, 200, 7, 1, E.kr), st({ fraga: '15 % av 500 kr?' }.fraga, 500, 15, 1, E.kr) ]),
  g(R.tio, [ st({ fraga: '40 % av 200 kr?' }.fraga, 200, 40, 10, E.kr), st({ fraga: '30 % av 1 200 kr?' }.fraga, 1200, 30, 10, E.kr),
             st({ fraga: '90 % av 600 kr?' }.fraga, 600, 90, 10, E.kr), st({ fraga: '20 % av 140 kr?' }.fraga, 140, 20, 10, E.kr) ]),
  g(R.brak, [ brk({ fraga: '25 % av 680 kr?' }.fraga, 680, 25, '1/4', E.kr), brk({ fraga: '75 % av 440 kr?' }.fraga, 440, 75, '3/4', E.kr),
              brk({ fraga: '20 % av 125 kr?' }.fraga, 125, 20, '1/5', E.kr), brk({ fraga: '50 % av 540 kr?' }.fraga, 540, 50, '1/2', E.kr) ]),
  g(R.bland, [ st({ fraga: '19 % av 500 kr?' }.fraga, 500, 19, 1, E.kr), st({ fraga: '75 % av 1 120 kr?' }.fraga, 1120, 75, 25, E.kr),
               st({ fraga: '60 % av 130 kr?' }.fraga, 130, 60, 10, E.kr), st({ fraga: '4 % av 200 kr?' }.fraga, 200, 4, 1, E.kr),
               st({ fraga: '20 % av 135 kr?' }.fraga, 135, 20, 20, E.kr), st({ fraga: '60 % av 900 kr?' }.fraga, 900, 60, 10, E.kr) ]),
  g({ rubrik: 'På en skola går 600 elever. 7 % av eleverna spelar ett instrument. Hur många elever spelar ett instrument?' }.rubrik, [ st(null, 600, 7, 1, E.elever) ]),
  g({ rubrik: 'En väska kostar 210 kr. Rabatten är 40 %. Hur många kronor är rabatten?' }.rubrik, [ st(null, 210, 40, 10, E.kr) ]),
  g({ rubrik: 'En bok har 440 sidor. Maja har läst 25 % av boken. Hur många sidor har hon läst?' }.rubrik, [ st(null, 440, 25, 25, E.sidor) ]),
  g({ rubrik: 'En påse nötter väger 900 g. 9 % av nötterna är jordnötter. Hur många gram jordnötter finns i påsen?' }.rubrik, [ st(null, 900, 9, 1, E.g) ])
] }); };

/* ── BLAD 4B — Det hela ── */
BLAD['4B'] = function(){ return medNod(NOD.hela, { titel: TITEL, dokument: dok('4B', 'tak'), grupper: [
  g(R.en, [ h({ fraga: '16 % är 80 kr. Hur mycket är 100 %?' }.fraga, 16, 80, 1, E.kr), h({ fraga: '9 % är 108 kr. Hur mycket är 100 %?' }.fraga, 9, 108, 1, E.kr),
            h({ fraga: '18 % är 36 kr. Hur mycket är 100 %?' }.fraga, 18, 36, 1, E.kr), h({ fraga: '8 % är 80 kr. Hur mycket är 100 %?' }.fraga, 8, 80, 1, E.kr) ]),
  g(R.tio, [ h({ fraga: '60 % är 78 kr. Hur mycket är 100 %?' }.fraga, 60, 78, 10, E.kr), h({ fraga: '40 % är 24 kr. Hur mycket är 100 %?' }.fraga, 40, 24, 10, E.kr),
             h({ fraga: '90 % är 171 kr. Hur mycket är 100 %?' }.fraga, 90, 171, 10, E.kr), h({ fraga: '70 % är 119 kr. Hur mycket är 100 %?' }.fraga, 70, 119, 10, E.kr) ]),
  g(R.brak, [ h({ fraga: '75 % är 180 kr. Hur mycket är 100 %?' }.fraga, 75, 180, 25, E.kr), h({ fraga: '40 % är 110 kr. Hur mycket är 100 %?' }.fraga, 40, 110, 20, E.kr),
              h({ fraga: '60 % är 93 kr. Hur mycket är 100 %?' }.fraga, 60, 93, 20, E.kr), h({ fraga: '80 % är 196 kr. Hur mycket är 100 %?' }.fraga, 80, 196, 20, E.kr) ]),
  // b och f: mittraden tom
  g(R.bland, [ h({ fraga: '12 % är 48 kr. Hur mycket är 100 %?' }.fraga, 12, 48, 1, E.kr), h({ fraga: '25 % är 77 kr. Hur mycket är 100 %?' }.fraga, 25, 77, 25, E.kr),
               h({ fraga: '80 % är 96 kr. Hur mycket är 100 %?' }.fraga, 80, 96, 10, E.kr), h({ fraga: '75 % är 126 kr. Hur mycket är 100 %?' }.fraga, 75, 126, 25, E.kr),
               h({ fraga: '11 % är 33 kr. Hur mycket är 100 %?' }.fraga, 11, 33, 1, E.kr), h({ fraga: '20 % är 105 kr. Hur mycket är 100 %?' }.fraga, 20, 105, 20, E.kr) ]),
  g({ rubrik: '6 % av eleverna på en skola cyklar till skolan. Det är 24 elever. Hur många elever går på skolan?' }.rubrik, [ tom(h(null, 6, 24, 1, E.elever)) ]),
  g({ rubrik: 'Ett par byxor säljs med 30 % rabatt. Rabatten är 48 kr. Vad är det ordinarie priset?' }.rubrik, [ tom(h(null, 30, 48, 10, E.kr)) ]),
  g({ rubrik: 'Vera har läst 75 % av en bok. Det är 114 sidor. Hur många sidor har boken?' }.rubrik, [ tom(h(null, 75, 114, 25, E.sidor)) ]),
  g({ rubrik: 'Elias har använt 60 % av sina pengar. Det är 66 kr. Hur mycket pengar hade han från början?' }.rubrik, [ tom(h(null, 60, 66, 10, E.kr)) ])
] }); };

/* ── TEST 1 (doc/innehall/ak8-procent-moment2-v2-test1.md): 14 uppgifter, en per metod, i bladens ordning. ── */
var RT = {
  dp: { rubrik: 'Skriv bråket i decimalform och procentform.' }.rubrik,
  edp: { rubrik: 'Skriv bråket i enklaste form, decimalform och procentform.' }.rubrik,
  hdp: { rubrik: 'Skriv bråket i hundradelar, decimalform och procentform.' }.rubrik,
  hed: { rubrik: 'Skriv procenten i hundradelar, enklaste form och decimalform.' }.rubrik
};
var TEST = {};
TEST.test1 = function(){ return { titel: TITEL_TEST, dokument: dok('Test 1', 'tak', 'doc/innehall/ak8-procent-moment2-v2-test1.md'), grupper: [
  g(RT.dp, [ dp('63/100', 0.63, 63) ], NOD.till),                                   // [Blad 1:1]
  g(RT.edp, [ edp('34/85', '2/5', 0.4, 40) ], NOD.till),                            // [Blad 1:2]
  g(RT.hdp, [ fl('105/125', 84) ], NOD.till),                                       // [Blad 1:3] förkortat först: 21/25
  g(RT.hdp, [ hp('384/1200', 32) ], NOD.till),                                      // [Blad 1:4]
  g(RT.hed, [ pk(98, '49/50') ], NOD.fran),                                         // [Blad 1:5]
  g({ rubrik: 'Hur många procent är 42 av 120?' }.rubrik, [ an(null, 42, 120, '35/100') ], NOD.andelen),   // [Blad 2:1] förkortat först: 7/20
  g({ rubrik: 'Hur många procent är 122 av 200?' }.rubrik, [ an(null, 122, 200, '61/100') ], NOD.andelen), // [Blad 2:2]
  g({ rubrik: 'Hur många procent är 19 av 95?' }.rubrik, [ an(null, 19, 95, '1/5') ], NOD.andelen),        // [Blad 2:3]
  g({ rubrik: 'Hur mycket är 11 % av 200 kr?' }.rubrik, [ st(null, 200, 11, 1, E.kr) ], NOD.delen),       // [Blad 3:1]
  g({ rubrik: 'Hur mycket är 70 % av 300 kr?' }.rubrik, [ st(null, 300, 70, 10, E.kr) ], NOD.delen),      // [Blad 3:2]
  g({ rubrik: 'Hur mycket är 75 % av 108 kr?' }.rubrik, [ brk(null, 108, 75, '3/4', E.kr) ], NOD.delen),  // [Blad 3:3]
  g({ rubrik: '3 % är 12 kr. Hur mycket är 100 %?' }.rubrik, [ h(null, 3, 12, 1, E.kr) ], NOD.hela),       // [Blad 4:1]
  g({ rubrik: '70 % är 84 kr. Hur mycket är 100 %?' }.rubrik, [ h(null, 70, 84, 10, E.kr) ], NOD.hela),    // [Blad 4:2]
  g({ rubrik: '75 % är 108 kr. Hur mycket är 100 %?' }.rubrik, [ h(null, 75, 108, 25, E.kr) ], NOD.hela)   // [Blad 4:3]
] }; };

/* MOMENTET: Repetition från åk 7, Blad 1–4 i A och B, och Test 1. Spärren: NivaRad, Blad 1 och 2 öppna, därefter krav
   80 % rätta rutor på bladet före. Bladen utan titel. */
var MOMENT = { titel: TITEL, varianter: ['A', 'B'],
  nivaPrefix: 'ak8k3d2', nivaId: 'repetition', nivaKrav: { andel: 0.8 },
  blad: [ { nr: 1, titel: '' }, { nr: 2, titel: '' }, { nr: 3, titel: '' }, { nr: 4, titel: '' } ] };
var TESTER = [ { id: 'test1', titel: TITEL_TEST } ];

window.BLAD_AK8_K3_D2_REPETITION = {
  MOMENT: MOMENT,
  blad: function(id){ var b = BLAD[String(id || '').toUpperCase()]; return b ? b() : null; },
  idn: function(){ return Object.keys(BLAD); }
};
window.BLAD_AK8_K3_D2_TEST = {
  TESTER: TESTER,
  test: function(id){ var fn = TEST[String(id || '')]; return fn ? fn() : null; },
  idn: function(){ return Object.keys(TEST); }
};
})();
