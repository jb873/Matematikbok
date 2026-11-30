/* blad-k3-d2-valja.js — MÖNSTER (åk 7, k3 d2), MOMENT 3 "Välja korrekt uttryck" (steg 3): Blad 1–3 i variant A och B.
   Källa: doc/innehall/k3-d2-monster-steg3.md (A) och doc/innehall/k3-d2-monster-steg3-B.md (B), mönsterchatten
   2026-11-30, kontrollräknade av ramverkschatten. Uppgifter, tal, uttryck och facit ordagrant; förlagan [inom
   hakparentes] står bara här i kommentarerna.
   Byggt som steg 1 och 2: bladen har ingen titel, bladets rubrik är momentets namn, och bara Blad 1 har rubriker för
   den sorterade starten (instruktionen under rubriken, grupp.meningar). n är talets nummer (Blad 1, para ihop) eller
   figurens nummer (Blad 2, bladets intro).
   TALFÖLJDER (KONVENTIONER §3): utan kommatecken, med det fasta mellanrummet — talföljdsraden (rad.tabb), luckan i
   mening med rad.tabb, och ett tabbtecken mellan talen i frågor, alternativ och para ihop. Uttrycken ("3n + 4") står
   i matematiktypsnittet (Source Serif 4; valrutans knappar på Mönster-sidorna, karna-b-monster.css).
   Befintliga svarsformat: rutor, lucka i mening, flerval (valrutan), para ihop; figurerna ur svg-monster.js.
   En fortsättningsrad (rad.forts) hör till deluppgiften före och tar ingen egen bokstav (Blad 2 nr 6: "Stämmer det?").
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
function lt(text, svar){ return { typ: 'lucka', tabb: true, text: text, svar: svar }; }
function lm(text, svar){ return { typ: 'lucka', text: text, svar: svar }; }
// Uttrycket och tre rutor: "2n + 15   ▢   ▢   ▢".
function tre(uttryck, svar){ return { typ: 'talfoljd', tabb: true, fore: uttryck, termer: [null, null, null], facit: svar }; }
function val(fraga, alt, ratt, familj, forts){
  var r = { typ: 'valruta', matte: true, fraga: fraga, alt: alt, ratt: [ratt] };
  if(familj) r.svg = M() ? M().treForsta(familj) : '';
  if(forts) r.forts = true;
  return r;
}
// "A. 3n + 4   B. n + 3   C. 3n + 7": alternativen och det rätta (bokstaven).
function abc(a, b, c, ratt){ var alt = ['A. ' + a, 'B. ' + b, 'C. ' + c]; return { alt: alt, ratt: alt['ABC'.indexOf(ratt)] }; }
function v(fraga, x, familj){ return val(fraga, x.alt, x.ratt, familj); }
// Kontrollera uttrycket (Blad 2 nr 6): påståendet och "… ger: ▢ ▢ ▢", sedan "Stämmer det?" på deluppgiftens rad.
function kontroll(pastaende, uttryck, svar, ratt){
  var r = tre(uttryck + ' ' + T.ger, svar); r.fraga = pastaende;
  return [ r, val(T.stammer, [T.ja, T.nej], ratt === 'A' ? T.ja : T.nej, null, true) ];
}
function para(foljder, uttryck, ratt){
  return { typ: 'paraihop', matte: true, meningar: foljder.concat([''], uttryck), alt: ['1', '2', '3', '4'],
           par: ['A', 'B', 'C', 'D'].map(function(b, k){ return { fraga: b, ratt: ratt[k] }; }) };
}
// Elevtext i fält (elevtext-låset ser bara kända fält). Ordagrant ur klartexten.
var TITEL = { titel: 'Välja korrekt uttryck' }.titel;
var OK = { text: 'Talföljden ökar med __ varje gång.' }.text;
var T = {
  framfor: { rubrik: 'Talet framför n' }.rubrik,
  framforM: { mening: 'n är talets nummer. Hur mycket ökar talföljden varje gång?' }.mening,
  satt: { rubrik: 'Sätt in n = 1, 2 och 3' }.rubrik,
  sattM: { mening: 'Skriv de tre första talen.' }.mening,
  konstant: { rubrik: 'Talet som läggs till eller dras bort' }.rubrik,
  konstantM: { mening: 'Vilket tal ska stå i rutan?' }.mening,
  valj: { rubrik: 'Välj rätt uttryck' }.rubrik,
  blandat: { rubrik: 'Blandat' }.rubrik,
  figurensNr: { intro: 'n är figurens nummer.' }.intro,
  para: { rubrik: 'Para ihop talföljden med rätt uttryck. n är talets nummer.' }.rubrik,
  kontroll: { rubrik: 'Kontrollera uttrycket. Sätt in n = 1, 2 och 3.' }.rubrik,
  ger: { fraga: 'ger:' }.fraga,
  stammer: { fraga: 'Stämmer det?' }.fraga, ja: { alt: 'A. Ja' }.alt, nej: { alt: 'B. Nej' }.alt,
  mening: { rubrik: 'Fyll i meningen.' }.rubrik,
  sexMening: { text: 'I varje ny figur kommer __ stickor till. Därför är uttrycket __ · n + 1.' }.text,
  vem: { rubrik: 'Lina och Kim skriver uttryck för samma figur. Vem har rätt?' }.rubrik,
  linaKim: ['A. Bara Lina', 'B. Bara Kim', 'C. Båda']
};
function lk(ratt){ return { alt: T.linaKim, ratt: T.linaKim['ABC'.indexOf(ratt)] }; }
var BLAD = {};

/* ══ BLAD 1 — sorterad start (talet framför n, sätta in n, konstanten, välja uttryck), sedan blandat ══ */
BLAD['1A'] = function(){ return { titel: TITEL, grupper: [
  // [HH 40b, 41b, 46b, HH Exempel 2b]
  g(T.framfor, [ lt('3n + 2\t' + OK, 3), lt('5n − 1\t' + OK, 5), lt('2n + 7\t' + OK, 2), lt('6n\t' + OK, 6) ], [T.framforM]),
  // [GG 2157, 2169a, HH 34a, 42a]
  g(T.satt, [ tre('2n + 15', [17, 19, 21]), tre('4n + 11', [15, 19, 23]), tre('3n + 8', [11, 14, 17]), tre('7n + 10', [17, 24, 31]) ], [T.sattM]),
  // [HH 40c, 41c, 46c, GG Exempel B]
  g(T.konstant, [ lt('4n + __ ger talföljden 13\t17\t21\t25', 9), lt('2n + __ ger talföljden 12\t14\t16\t18', 10),
                  lt('4n − __ ger talföljden 2\t6\t10\t14', 2), lt('10n − __ ger talföljden 7\t17\t27\t37', 3) ], [T.konstantM]),
  // [HH 45b, II 16, JJ 80d]
  g(T.valj, [ v('7\t10\t13\t16', abc('3n + 4', 'n + 3', '3n + 7', 'A')), v('10\t14\t18\t22', abc('4n + 10', '4n + 6', 'n + 4', 'B')),
              v('9\t14\t19\t24', abc('5n + 9', 'n + 5', '5n + 4', 'C')), v('13\t15\t17\t19', abc('2n + 11', 'n + 2', '2n + 13', 'A')) ]),
  // [HH 34a, 40b, 45b]
  g(T.blandat, [ lm({ text: 'Talföljden 6n + 1 ökar med __ varje gång.' }.text, 6), lm({ text: '2n + 9 när n = 4 blir __' }.text, 17),
                 v({ fraga: 'Vilket uttryck passar talföljden 12\t17\t22\t27?' }.fraga, abc('5n + 7', '5n + 12', 'n + 5', 'A')),
                 lt('3n + __ ger talföljden 10\t13\t16\t19', 7) ])
] }; };

BLAD['1B'] = function(){ return { titel: TITEL, grupper: [
  g(T.framfor, [ lt('4n + 3\t' + OK, 4), lt('7n − 2\t' + OK, 7), lt('3n + 10\t' + OK, 3), lt('8n\t' + OK, 8) ], [T.framforM]),
  g(T.satt, [ tre('2n + 17', [19, 21, 23]), tre('5n + 9', [14, 19, 24]), tre('3n + 13', [16, 19, 22]), tre('6n + 7', [13, 19, 25]) ], [T.sattM]),
  g(T.konstant, [ lt('5n + __ ger talföljden 17\t22\t27\t32', 12), lt('3n + __ ger talföljden 17\t20\t23\t26', 14),
                  lt('8n − __ ger talföljden 2\t10\t18\t26', 6), lt('10n − __ ger talföljden 4\t14\t24\t34', 6) ], [T.konstantM]),
  g(T.valj, [ v('19\t22\t25\t28', abc('3n + 19', '3n + 16', 'n + 3', 'B')), v('11\t17\t23\t29', abc('6n + 5', 'n + 6', '6n + 11', 'A')),
              v('21\t23\t25\t27', abc('2n + 19', 'n + 2', '2n + 21', 'A')), v('15\t22\t29\t36', abc('n + 7', '7n + 8', '7n + 15', 'B')) ]),
  g(T.blandat, [ lm({ text: 'Talföljden 9n + 2 ökar med __ varje gång.' }.text, 9), lm({ text: '3n + 4 när n = 5 blir __' }.text, 19),
                 v({ fraga: 'Vilket uttryck passar talföljden 18\t22\t26\t30?' }.fraga, abc('4n + 18', 'n + 4', '4n + 14', 'C')),
                 lt('6n + __ ger talföljden 10\t16\t22\t28', 4) ])
] }; };

/* ══ BLAD 2 — figurer (n är figurens nummer): välja uttryck, para ihop, kontrollera, fyll i meningen ══ */
BLAD['2A'] = function(){ return { titel: TITEL, intro: T.figurensNr, grupper: [
  // [HH Tillsammans A] femkronor i T-form
  g({ rubrik: 'Vilket uttryck visar antalet mynt i figur n?' }.rubrik, [ v('', abc('3n + 1', 'n + 3', '3n − 2', 'C'), 'femkronor') ]),
  // [HH 36c, JJ 77] triangelremsa
  g({ rubrik: 'Vilket uttryck visar antalet stickor i figur n?' }.rubrik, [ v('', abc('4n − 1', '3n', '4n + 3', 'A'), 'triangelremsa') ]),
  // [II 21, GG 2167] ram av blå rutor runt vita
  g({ rubrik: 'Vilket uttryck visar antalet blå rutor i figur n?' }.rubrik, [ v('', abc('2n + 10', '2n + 8', 'n + 2', 'B'), 'ram') ]),
  // [HH 39b, Mönster N1 8c] bollar i två rader
  g({ rubrik: 'Vilket uttryck visar antalet bollar i figur n?' }.rubrik, [ v('', abc('n + 3', '3n + 5', '3n + 2', 'C'), 'bollarTva') ]),
  // [författad, GG 2160, 2162]
  g(T.para, [ para(['A\t3\t9\t15\t21', 'B\t8\t10\t12\t14', 'C\t16\t20\t24\t28', 'D\t6\t9\t12\t15'],
                   ['1) 4n + 12', '2) 3n + 3', '3) 6n − 3', '4) 2n + 6'], ['3', '4', '1', '2']) ]),
  // [JJ Exempel 2, HH Exempel 1]
  g(T.kontroll, [].concat(
    kontroll({ fraga: 'Ali tror att 2n + 9 passar talföljden 11\t13\t15\t17.' }.fraga, '2n + 9', [11, 13, 15], 'A'),
    kontroll({ fraga: 'Ali tror att 4n + 13 passar talföljden 14\t17\t20\t23.' }.fraga, '4n + 13', [17, 21, 25], 'B'))),
  // [II 20, JJ 79c] kulor i block om 2 · 2
  g({ rubrik: 'Vilket uttryck visar antalet kulor i figur n?' }.rubrik, [ v('', abc('4n', 'n + 4', '4n + 4', 'A'), 'kulorBlock') ]),
  // [HH 40b, HH Exempel 2b] sexhörningar av stickor
  g(T.mening, [ figur('sexhorningar'), lm(T.sexMening, [5, 5]) ])
] }; };

BLAD['2B'] = function(){ return { titel: TITEL, intro: T.figurensNr, grupper: [
  g({ rubrik: 'Vilket uttryck visar antalet kulor i figur n?' }.rubrik, [ v('', abc('2n − 1', '2n + 1', 'n + 2', 'A'), 'kulorRad') ]),
  g({ rubrik: 'Vilket uttryck visar antalet kulor totalt i figur n?' }.rubrik, [ v('', abc('n + 6', '6n − 1', '6n + 5', 'B'), 'blaRoda') ]),
  g({ rubrik: 'Vilket uttryck visar antalet mynt i figur n?' }.rubrik, [ v('', abc('n + 3', '3n + 1', '3n − 2', 'C'), 'femkronor') ]),
  g({ rubrik: 'Vilket uttryck visar antalet platser i figur n?' }.rubrik, [ v('', abc('2n + 2', '2n + 4', 'n + 2', 'A'), 'bordRad') ]),
  g(T.para, [ para(['A\t15\t18\t21\t24', 'B\t15\t17\t19\t21', 'C\t17\t23\t29\t35', 'D\t21\t25\t29\t33'],
                   ['1) 2n + 13', '2) 4n + 17', '3) 3n + 12', '4) 6n + 11'], ['3', '1', '4', '2']) ]),
  g(T.kontroll, [].concat(
    kontroll({ fraga: 'Ali tror att 2n + 14 passar talföljden 16\t18\t20\t22.' }.fraga, '2n + 14', [16, 18, 20], 'A'),
    kontroll({ fraga: 'Ali tror att 3n + 10 passar talföljden 12\t15\t18\t21.' }.fraga, '3n + 10', [13, 16, 19], 'B'))),
  g({ rubrik: 'Vilket uttryck visar antalet stickor i figur n?' }.rubrik, [ v('', abc('5n + 1', '6n', 'n + 6', 'B'), 'fristaendeSexhorningar') ]),
  g(T.mening, [ figur('langaSexhorningar'), lm(T.sexMening, [5, 5]) ])
] }; };

/* ══ BLAD 3 — hitta felet, flera uttryck för samma figur, jämföra uttryck ══ */
BLAD['3A'] = function(){ return { titel: TITEL, grupper: [
  // [författad, HH 45b, GG 2163]
  g({ rubrik: 'Moa säger att uttrycket för talföljden 13\t18\t23\t28 är n + 5. Vad är fel?' }.rubrik,
    [ v('', abc('Inget är fel.', 'Det ska vara 5n + 13.', 'Talföljden ökar med 5, så det ska stå 5 framför n. Rätt uttryck är 5n + 8.', 'C')) ]),
  // [författad, HH 36c, GG 2178] långbord
  g({ rubrik: 'Elsa säger att antalet platser i figur n är 6n + 8, eftersom figur 1 har 8 platser. Vad är fel?' }.rubrik,
    [ v('', abc('Inget är fel.', '6n + 8 ger 14 platser i figur 1. Rätt uttryck är 6n + 2.', 'Det ska vara n + 6.', 'B'), 'langbord') ]),
  // [författad, JJ Exempel 2]
  g({ rubrik: 'Omar sätter in n = 1 i uttrycket 4n + 5 och får 9. Talföljden börjar också på 9, så han säger att 4n + 5 passar talföljden 9\t11\t13\t15. Vad är fel?' }.rubrik,
    [ v('', abc('Han måste kontrollera fler tal. n = 2 ger 13, inte 11. Rätt uttryck är 2n + 7.', 'Inget är fel.', 'Det ska vara 4n + 9.', 'A')) ]),
  // [HH Tillsammans A, Mönster N1 9b]
  g(T.vem, [ v({ fraga: 'Lina: 3n + 1\tKim: 1 + 3n' }.fraga, lk('C'), 'kvadrater'),
             v({ fraga: 'Lina: 5n\tKim: n + 5' }.fraga, lk('A'), 'kvadraterDiagonal'),
             v({ fraga: 'Lina: n + 2\tKim: n + n' }.fraga, lk('B'), 'knapparVinkel') ]),
  // [JJ Exempel 2, HH 34a]
  g({ rubrik: 'Vilket uttryck ger 2 när n = 1 och 9 när n = 2?' }.rubrik, [ v('', abc('7n − 5', 'n + 7', '2n + 7', 'A')) ]),
  // [författad, GG 2169a, JJ 82a]
  g({ rubrik: 'Sara sätter in n = 1, 2 och 3 i uttrycket 8n − 2 och får 6\t14\t23. Vad är fel?' }.rubrik,
    [ v('', abc('Inget är fel.', 'Det första talet ska vara 8.', 'Det tredje talet ska vara 22.', 'C')) ]),
  // [JJ 78, HH 36c] rosor med lavendel
  g({ rubrik: 'Vilket uttryck visar antalet lavendelplantor i figur n?' }.rubrik, [ v('', abc('6n', '4n + 2', '4n + 6', 'B'), 'rosor') ]),
  // [HH Tillsammans A, HH 40c]
  g({ rubrik: 'Mönster P har uttrycket 3n + 4 och mönster Q har uttrycket 3n − 2. Vilket påstående stämmer?' }.rubrik,
    [ v('', abc('P har 6 fler i varje figur.', 'Q har 6 fler i varje figur.', 'P och Q har lika många i figur 6.', 'A')) ])
] }; };

BLAD['3B'] = function(){ return { titel: TITEL, grupper: [
  g({ rubrik: 'Liam säger att uttrycket för talföljden 16\t22\t28\t34 är n + 6. Vad är fel?' }.rubrik,
    [ v('', abc('Det ska vara 6n + 16.', 'Inget är fel.', 'Talföljden ökar med 6, så det ska stå 6 framför n. Rätt uttryck är 6n + 10.', 'C')) ]),
  // [författad, HH 36c, LL 1015] bollar i två rader
  g({ rubrik: 'Emil säger att antalet bollar i figur n är 3n + 5, eftersom figur 1 har 5 bollar. Vad är fel?' }.rubrik,
    [ v('', abc('3n + 5 ger 8 bollar i figur 1. Rätt uttryck är 3n + 2.', 'Inget är fel.', 'Det ska vara n + 3.', 'A'), 'bollarTva') ]),
  g({ rubrik: 'Noah sätter in n = 1 i uttrycket 3n + 12 och får 15. Talföljden börjar också på 15, så han säger att 3n + 12 passar talföljden 15\t20\t25\t30. Vad är fel?' }.rubrik,
    [ v('', abc('Han måste kontrollera fler tal. n = 2 ger 18, inte 20. Rätt uttryck är 5n + 10.', 'Inget är fel.', 'Det ska vara 3n + 15.', 'A')) ]),
  g(T.vem, [ v({ fraga: 'Lina: 2n + 1\tKim: 1 + 2n' }.fraga, lk('C'), 'trianglar'),
             v({ fraga: 'Lina: n + 3\tKim: 3n' }.fraga, lk('B'), 'fristaendeTrianglar'),
             v({ fraga: 'Lina: n + n + n + n\tKim: 4n + 4' }.fraga, lk('A'), 'kulorBlock') ]),
  g({ rubrik: 'Vilket uttryck ger 3 när n = 1 och 11 när n = 2?' }.rubrik, [ v('', abc('n + 9', '8n − 5', '3n + 5', 'B')) ]),
  g({ rubrik: 'Theo sätter in n = 1, 2 och 3 i uttrycket 9n + 1 och får 10\t19\t27. Vad är fel?' }.rubrik,
    [ v('', abc('Det första talet ska vara 9.', 'Inget är fel.', 'Det tredje talet ska vara 28.', 'C')) ]),
  g({ rubrik: 'Vilket uttryck visar antalet stickor i figur n?' }.rubrik, [ v('', abc('3n', '4n + 3', '4n − 1', 'C'), 'triangelremsa') ]),
  g({ rubrik: 'Mönster P har uttrycket 5n + 7 och mönster Q har uttrycket 5n − 1. Vilket påstående stämmer?' }.rubrik,
    [ v('', abc('Q har 8 fler i varje figur.', 'P och Q har lika många i figur 8.', 'P har 8 fler i varje figur.', 'C')) ])
] }; };

function figur(familj){ return { typ: 'figur', familj: familj }; }

/* MOMENTET: Blad 1–3 med varianterna A och B. Spärren (NivaRad, §3): nyckeln k3d2_naddNiva3_valja. */
var MOMENT = { titel: TITEL, varianter: ['A', 'B'],
  nivaPrefix: 'k3d2', nivaId: 'valja', nivaKrav: { andel: 0.8 },
  blad: [ { nr: 1, titel: '' }, { nr: 2, titel: '' }, { nr: 3, titel: '' } ] };

window.BLAD_K3_D2_VALJA = {
  MOMENT: MOMENT,
  blad: function(id){ var f = BLAD[String(id || '').toUpperCase()]; return f ? f() : null; },
  idn: function(){ return Object.keys(BLAD); }
};
})();
