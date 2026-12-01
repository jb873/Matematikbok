/* blad-k3-d2-skapa.js — MÖNSTER (åk 7, k3 d2), MOMENT 4 "Skapa uttryck" (steg 4): Blad 1–3 i variant A och B.
   Källa: doc/innehall/k3-d2-monster-steg4.md (A) och doc/innehall/k3-d2-monster-steg4-B.md (B), mönsterchatten
   2026-12-01, kontrollräknade av ramverkschatten. Uppgifter, tal, uttryck och facit ordagrant; förlagan [inom
   hakparentes] står bara här i kommentarerna.
   Byggt som steg 1–3: bladen har ingen titel, bladets rubrik är momentets namn, bara Blad 1 har metodrubrikerna i den
   sorterade starten (instruktionen under rubriken, grupp.meningar); Blad 2 och 3 utan rubriker.
   SVARSFORMAT (befintliga): luckan i mening med talföljdens mellanrum (rad.tabb) och med en uttrycksruta som lucka
   ({ uttryck } i svaret: "Differensen är ▢. Tal nummer 0 är ▢. Uttrycket är ▢"), flerval (valrutan), figurerna ur
   svg-monster.js. RÄTTNING: uttrycksrutan är bladkärnans (data-uttryck) med facit med bokstäver = KONVENTIONER fall 2:
   likvärdiga uttryck godtas, förenklade och oförenklade ("57 − 5n" för "−5n + 57", "−1 + 2n" för "2n − 1",
   "4n + 2n − 1" för "6n − 1"); ett ensamt tal underkänns. Variabeln är n.
   MASTERY: alg-monster-uttryck:kommunikation ("Välja och skapa uttryck", k3-taxonomin), k3-storen.
   Spärren: NivaRad — Blad 1 och 2 alltid öppna, Blad 3 vid 80 % rätta rutor på Blad 2A eller 2B.
   Ingen nätväg. */
(function(){
'use strict';
var NOD = 'alg-monster-uttryck:kommunikation';
function M(){ return window.SvgMonster; }
function g(rubrik, rader, meningar){
  var gr = { rubrik: rubrik, logg: NOD, loggStore: 'k3', rader: rader };
  if(meningar) gr.meningar = meningar;
  return gr;
}
// Uttrycksrutan som lucka: facit med bokstäver (fall 2).
function u(facit){ return { uttryck: facit }; }
// Lucka i mening med talföljdens mellanrum; fraga = talföljden på raden ovanför (valfri).
function lt(text, svar, fraga){ var r = { typ: 'lucka', tabb: true, vars: 'n', text: text, svar: [].concat(svar) }; if(fraga) r.fraga = fraga; return r; }
function figur(familj){ return { typ: 'figur', familj: familj }; }
function val(fraga, alt, ratt, familj){
  var r = { typ: 'valruta', matte: true, fraga: fraga, alt: alt, ratt: [ratt] };
  if(familj) r.svg = M() ? M().treForsta(familj) : '';
  return r;
}
function abc(a, b, c, ratt){ var alt = ['A. ' + a, 'B. ' + b, 'C. ' + c]; return { alt: alt, ratt: alt['ABC'.indexOf(ratt)] }; }
function v(fraga, x, familj){ return val(fraga, x.alt, x.ratt, familj); }
// Elevtext i fält (elevtext-låset ser bara kända fält). Ordagrant ur klartexten.
var TITEL = { titel: 'Skapa uttryck' }.titel;
var T = {
  noll: { rubrik: 'Differensen och tal nummer 0' }.rubrik,
  nollM: { mening: 'n är talets nummer. Gå ett steg bakåt från det första talet för att få tal nummer 0.' }.mening,
  noll3: { text: 'Differensen är __. Tal nummer 0 är __. Uttrycket är __' }.text,
  serier: { rubrik: 'Figurserier' }.rubrik,
  serierM: { mening: 'n är figurens nummer. Gå ett steg bakåt från figur 1 för att få figur 0.' }.mening,
  jamfor: { rubrik: 'Jämför med det första talet' }.rubrik,
  jamforM: { mening: 'n är talets nummer. Räkna differensen · 1 och jämför med det första talet.' }.mening,
  jamfor4: { text: 'Differensen är __. Differensen · 1 = __. Det första talet är __ mer än differensen · 1. Uttrycket är __' }.text,
  skriv: { rubrik: 'Skriv uttrycket' }.rubrik,
  talNr: { mening: 'n är talets nummer.' }.mening,
  blandat: { rubrik: 'Blandat' }.rubrik,
  blandatM: { mening: 'Skriv uttrycket. n är talets eller figurens nummer.' }.mening,
  blad2: { intro: 'Skriv uttrycket. n är talets eller figurens nummer.' }.intro,
  ut: { text: 'Uttrycket är __' }.text,
  minskar: { text: 'Talföljden minskar med __ varje gång, så talet framför n är __. Tal nummer 0 är __. Uttrycket är __' }.text,
  ratt: { text: 'Rätt uttryck: __' }.text,
  vem: { rubrik: 'Lina och Kim skriver uttryck för samma figur. Vem har rätt?' }.rubrik,
  linaKim: ['A. Bara Lina', 'B. Bara Kim', 'C. Båda']
};
function lk(ratt){ return { alt: T.linaKim, ratt: T.linaKim['ABC'.indexOf(ratt)] }; }
// "Differensen är ▢. Figur 0 har ▢ <saker>. Uttrycket är ▢"
function figur0(sak, d, f0, uttr){ return lt({ text: 'Differensen är __. Figur 0 har __ ' }.text + sak + '. Uttrycket är __', [d, f0, u(uttr)]); }
// "<talföljd>   Uttrycket är ▢"
function foljdUttr(foljd, uttr){ return lt(foljd + '\t' + T.ut, [u(uttr)]); }
// "Antalet <saker> i figur n är ▢"
function antal(text, uttr){ return lt(text, [u(uttr)]); }
var BLAD = {};

/* ══ BLAD 1 — sorterad start (tal nummer 0, figur 0, jämför med det första talet, skriv uttrycket), sedan blandat ══ */
BLAD['1A'] = function(){ return { titel: TITEL, grupper: [
  // [HH 40b–d, GG Exempel B, KK Exempel 2]
  g(T.noll, [ lt(T.noll3, [3, 15, u('3n + 15')], '18\t21\t24\t27'), lt(T.noll3, [6, 9, u('6n + 9')], '15\t21\t27\t33'),
              lt(T.noll3, [4, 16, u('4n + 16')], '20\t24\t28\t32'), lt(T.noll3, [8, 3, u('8n + 3')], '11\t19\t27\t35') ], [T.nollM]),
  // [GG 2166c, KK 86d, 87d, JJ 83c]
  g(T.serier, [ figur('kvadrater'), figur0({ sak: 'stickor' }.sak, 3, 1, '3n + 1'), figur('kulorBlock'), figur0({ sak: 'kulor' }.sak, 4, 0, '4n'),
                figur('langaSexhorningar'), figur0({ sak: 'stickor' }.sak, 5, 1, '5n + 1'), figur('bordRad'), figur0({ sak: 'platser' }.sak, 2, 2, '2n + 2') ], [T.serierM]),
  // [HH Exempel 1, JJ Exempel 2]
  g(T.jamfor, [ lt(T.jamfor4, [5, 5, 13, u('5n + 13')], '18\t23\t28\t33'), lt(T.jamfor4, [2, 2, 21, u('2n + 21')], '23\t25\t27\t29'),
                lt(T.jamfor4, [7, 7, 18, u('7n + 18')], '25\t32\t39\t46'), lt(T.jamfor4, [9, 9, 5, u('9n + 5')], '14\t23\t32\t41') ], [T.jamforM]),
  // [HH 40d, 41d, 46d, 53a]
  g(T.skriv, [ foljdUttr('22\t26\t30\t34', '4n + 18'), foljdUttr('18\t24\t30\t36', '6n + 12'),
               foljdUttr('20\t23\t26\t29', '3n + 17'), foljdUttr('14\t25\t36\t47', '11n + 3') ], [T.talNr]),
  // [HH 53a, 55a, GG 2180a, GG 2178d, KK 86d]
  g(T.blandat, [ foljdUttr('19\t24\t29\t34', '5n + 14'), figur('langbord'), antal({ text: 'Antalet platser i figur n är __' }.text, '6n + 2'),
                 lt({ text: 'Talföljden börjar på 16 och ökar med 9 varje gång.\tUttrycket är __' }.text, [u('9n + 7')]),
                 foljdUttr('3\t13\t23\t33', '10n − 7'), figur('prickarTriangel'), antal({ text: 'Antalet prickar i figur n är __' }.text, '2n + 1'),
                 foljdUttr('−1\t5\t11\t17', '6n − 7') ], [T.blandatM])
] }; };

BLAD['1B'] = function(){ return { titel: TITEL, grupper: [
  g(T.noll, [ lt(T.noll3, [4, 21, u('4n + 21')], '25\t29\t33\t37'), lt(T.noll3, [7, 13, u('7n + 13')], '20\t27\t34\t41'),
              lt(T.noll3, [3, 18, u('3n + 18')], '21\t24\t27\t30'), lt(T.noll3, [9, 3, u('9n + 3')], '12\t21\t30\t39') ], [T.nollM]),
  g(T.serier, [ figur('trianglar'), figur0({ sak: 'stickor' }.sak, 2, 1, '2n + 1'), figur('fristaendeTrianglar'), figur0({ sak: 'stickor' }.sak, 3, 0, '3n'),
                figur('knappar4'), figur0({ sak: 'knappar' }.sak, 4, 1, '4n + 1'), figur('kvadraterDiagonal'), figur0({ sak: 'stickor' }.sak, 5, 0, '5n') ], [T.serierM]),
  g(T.jamfor, [ lt(T.jamfor4, [6, 6, 14, u('6n + 14')], '20\t26\t32\t38'), lt(T.jamfor4, [2, 2, 16, u('2n + 16')], '18\t20\t22\t24'),
                lt(T.jamfor4, [8, 8, 7, u('8n + 7')], '15\t23\t31\t39'), lt(T.jamfor4, [5, 5, 16, u('5n + 16')], '21\t26\t31\t36') ], [T.jamforM]),
  g(T.skriv, [ foljdUttr('22\t25\t28\t31', '3n + 19'), foljdUttr('21\t28\t35\t42', '7n + 14'),
               foljdUttr('26\t30\t34\t38', '4n + 22'), foljdUttr('13\t25\t37\t49', '12n + 1') ], [T.talNr]),
  g(T.blandat, [ foljdUttr('21\t27\t33\t39', '6n + 15'), figur('fristaendeSexhorningar'), antal({ text: 'Antalet stickor i figur n är __' }.text, '6n'),
                 lt({ text: 'Talföljden börjar på 21 och ökar med 8 varje gång.\tUttrycket är __' }.text, [u('8n + 13')]),
                 foljdUttr('5\t16\t27\t38', '11n − 6'), figur('kulorRad'), antal({ text: 'Antalet kulor i figur n är __' }.text, '2n − 1'),
                 foljdUttr('7\t19\t31\t43', '12n − 5') ], [T.blandatM])
] }; };

/* ══ BLAD 2 — blandat utan rubriker: minskande talföljder, negativ konstant, figurserier, uttryck ur ord ══ */
BLAD['2A'] = function(){ return { titel: TITEL, intro: T.blad2, grupper: [
  // [HH 55b, HH Exempel 3]
  g('', [ lt(T.minskar, [5, -5, 57, u('−5n + 57')], '52\t47\t42\t37'), lt(T.minskar, [3, -3, 40, u('−3n + 40')], '37\t34\t31\t28') ]),
  // [HH 53a, 55a, 55b]
  g('', [ foljdUttr('19\t25\t31\t37', '6n + 13'), foljdUttr('73\t66\t59\t52', '−7n + 80'), foljdUttr('−3\t1\t5\t9', '4n − 7'),
          foljdUttr('10\t6\t2\t−2', '−4n + 14'), foljdUttr('13\t22\t31\t40', '9n + 4'), foljdUttr('27\t21\t15\t9', '−6n + 33') ]),
  // [HH Tillsammans] femkronor i T-form
  g('', [ figur('femkronor'), antal({ text: 'Antalet mynt i figur n är __' }.text, '3n − 2') ]),
  // [JJ 77] triangelremsa
  g('', [ figur('triangelremsa'), antal({ text: 'Antalet stickor i figur n är __' }.text, '4n − 1') ]),
  // [GG 2167c] ram av blå rutor runt vita
  g('', [ figur('ram'), antal({ text: 'Antalet blå rutor i figur n är __' }.text, '2n + 8') ]),
  // [KK 87d, LL 1015] bollar i två rader
  g('', [ figur('bollarTva'), antal({ text: 'Antalet bollar i figur n är __' }.text, '3n + 2') ]),
  // [GG 2180a, HH 52]
  g('', [ lt({ text: 'Talföljden börjar på 51 och minskar med 6 varje gång.\tUttrycket är __' }.text, [u('−6n + 57')]),
          lt({ text: 'Det andra talet i talföljden är 27 och differensen är 4.\tUttrycket är __' }.text, [u('4n + 19')]) ]),
  // [HH 55b, HH 45b]
  g({ rubrik: 'Vilket uttryck passar talföljden 31\t27\t23\t19?' }.rubrik, [ v('', abc('−4n + 35', '4n + 31', '−4n + 31', 'A')) ])
] }; };

BLAD['2B'] = function(){ return { titel: TITEL, intro: T.blad2, grupper: [
  g('', [ lt(T.minskar, [4, -4, 61, u('−4n + 61')], '57\t53\t49\t45'), lt(T.minskar, [6, -6, 70, u('−6n + 70')], '64\t58\t52\t46') ]),
  g('', [ foljdUttr('22\t29\t36\t43', '7n + 15'), foljdUttr('63\t58\t53\t48', '−5n + 68'), foljdUttr('−2\t1\t4\t7', '3n − 5'),
          foljdUttr('9\t6\t3\t0', '−3n + 12'), foljdUttr('17\t25\t33\t41', '8n + 9'), foljdUttr('37\t29\t21\t13', '−8n + 45') ]),
  g('', [ figur('ram'), antal({ text: 'Antalet blå rutor i figur n är __' }.text, '2n + 8') ]),
  g('', [ figur('femkronor'), antal({ text: 'Antalet mynt i figur n är __' }.text, '3n − 2') ]),
  g('', [ figur('triangelremsa'), antal({ text: 'Antalet stickor i figur n är __' }.text, '4n − 1') ]),
  // [HH 35] knappar i vinkel
  g('', [ figur('knapparVinkel'), antal({ text: 'Antalet knappar i figur n är __' }.text, '2n') ]),
  g('', [ lt({ text: 'Talföljden börjar på 56 och minskar med 7 varje gång.\tUttrycket är __' }.text, [u('−7n + 63')]),
          lt({ text: 'Det andra talet i talföljden är 24 och differensen är 9.\tUttrycket är __' }.text, [u('9n + 6')]) ]),
  g({ rubrik: 'Vilket uttryck passar talföljden 26\t23\t20\t17?' }.rubrik, [ v('', abc('3n + 26', '−3n + 26', '−3n + 29', 'C')) ])
] }; };

/* ══ BLAD 3 — ökad svårighet: hitta felet, delmönster, två uttryck för samma figur, uttryck ur två tal ══ */
BLAD['3A'] = function(){ return { titel: TITEL, grupper: [
  // [författad, HH 45b, GG 2163]
  g({ rubrik: 'Moa skriver uttrycket n + 5 för talföljden 20\t25\t30\t35. n är talets nummer. Vilket uttryck är rätt?' }.rubrik,
    [ v('', abc('5n + 20', '5n + 15', '15n + 5', 'B')) ]),
  // [författad, HH 36c, GG 2163] rosor med lavendel
  g({ rubrik: 'Elsa skriver att antalet lavendelplantor i figur n är 4n + 6, eftersom figur 1 har 6 lavendelplantor. Skriv rätt uttryck.' }.rubrik,
    [ figur('rosor'), lt(T.ratt, [u('4n + 2')]) ]),
  // [författad, HH 55b, GG 2163]
  g({ rubrik: 'Hugo skriver uttrycket 6n + 52 för talföljden 46\t40\t34\t28. n är talets nummer. Vilket uttryck är rätt?' }.rubrik,
    [ v('', abc('−6n + 46', '6n − 52', '−6n + 52', 'C')) ]),
  // [GG 2167c, LL 1006] blå och röda kulor
  g('', [ figur('blaRoda'), antal({ text: 'Antalet blå kulor i figur n är __' }.text, '4n'), antal({ text: 'Antalet röda kulor i figur n är __' }.text, '2n − 1'),
          antal({ text: 'Antalet kulor totalt i figur n är __' }.text, '6n − 1') ]),
  // [GG 2167c] ram av blå rutor runt vita
  g('', [ figur('ram'), antal({ text: 'Antalet vita rutor i figur n är __' }.text, '2n'), antal({ text: 'Antalet blå rutor i figur n är __' }.text, '2n + 8'),
          antal({ text: 'Antalet rutor totalt i figur n är __' }.text, '4n + 8') ]),
  // [HH Tillsammans A]
  g(T.vem, [ v({ fraga: 'Lina: 2n − 1\tKim: −1 + 2n' }.fraga, lk('C'), 'kulorRad'), v({ fraga: 'Lina: 5n\tKim: 4n + 1' }.fraga, lk('A'), 'kvadraterDiagonal'),
             v({ fraga: 'Lina: 6n − 1\tKim: 5n + 1' }.fraga, lk('B'), 'sexhorningar') ]),
  // [HH 52, HH 56]
  g({ rubrik: 'I ett mönster ökar antalet lika mycket i varje ny figur. Figur 3 har 32 och figur 4 har 36. Skriv uttrycket för figur n.' }.rubrik,
    [ lt(T.ut, [u('4n + 20')]) ]),
  // [HH 52, 55b]
  g({ rubrik: 'I en talföljd är det andra talet 30 och det tredje talet 26. Talföljden fortsätter på samma sätt. Skriv uttrycket. n är talets nummer.' }.rubrik,
    [ lt(T.ut, [u('−4n + 38')]) ])
] }; };

BLAD['3B'] = function(){ return { titel: TITEL, grupper: [
  g({ rubrik: 'Liam skriver uttrycket n + 6 för talföljden 22\t28\t34\t40. n är talets nummer. Vilket uttryck är rätt?' }.rubrik,
    [ v('', abc('16n + 6', '6n + 22', '6n + 16', 'C')) ]),
  // [författad, HH 36c, GG 2163] långbord
  g({ rubrik: 'Emil skriver att antalet platser i figur n är 6n + 8, eftersom figur 1 har 8 platser. Skriv rätt uttryck.' }.rubrik,
    [ figur('langbord'), lt(T.ratt, [u('6n + 2')]) ]),
  g({ rubrik: 'Ella skriver uttrycket 7n + 61 för talföljden 54\t47\t40\t33. n är talets nummer. Vilket uttryck är rätt?' }.rubrik,
    [ v('', abc('−7n + 61', '−7n + 54', '7n − 61', 'A')) ]),
  g('', [ figur('ram'), antal({ text: 'Antalet vita rutor i figur n är __' }.text, '2n'), antal({ text: 'Antalet blå rutor i figur n är __' }.text, '2n + 8'),
          antal({ text: 'Antalet rutor totalt i figur n är __' }.text, '4n + 8') ]),
  g('', [ figur('blaRoda'), antal({ text: 'Antalet blå kulor i figur n är __' }.text, '4n'), antal({ text: 'Antalet röda kulor i figur n är __' }.text, '2n − 1'),
          antal({ text: 'Antalet kulor totalt i figur n är __' }.text, '6n − 1') ]),
  g(T.vem, [ v({ fraga: 'Lina: 2n + 2\tKim: 2 + 2n' }.fraga, lk('C'), 'bordRad'), v({ fraga: 'Lina: n + 4\tKim: 4n' }.fraga, lk('B'), 'kulorBlock'),
             v({ fraga: 'Lina: 3n\tKim: 2n + 1' }.fraga, lk('A'), 'fristaendeTrianglar') ]),
  g({ rubrik: 'I ett mönster ökar antalet lika mycket i varje ny figur. Figur 3 har 35 och figur 4 har 41. Skriv uttrycket för figur n.' }.rubrik,
    [ lt(T.ut, [u('6n + 17')]) ]),
  g({ rubrik: 'I en talföljd är det andra talet 37 och det tredje talet 32. Talföljden fortsätter på samma sätt. Skriv uttrycket. n är talets nummer.' }.rubrik,
    [ lt(T.ut, [u('−5n + 47')]) ])
] }; };

/* MOMENTET: Blad 1–3 med varianterna A och B. Spärren (NivaRad, §3): nyckeln k3d2_naddNiva3_skapa. */
var MOMENT = { titel: TITEL, varianter: ['A', 'B'],
  nivaPrefix: 'k3d2', nivaId: 'skapa', nivaKrav: { andel: 0.8 },
  blad: [ { nr: 1, titel: '' }, { nr: 2, titel: '' }, { nr: 3, titel: '' } ] };

window.BLAD_K3_D2_SKAPA = {
  MOMENT: MOMENT,
  blad: function(id){ var f = BLAD[String(id || '').toUpperCase()]; return f ? f() : null; },
  idn: function(){ return Object.keys(BLAD); }
};
})();
