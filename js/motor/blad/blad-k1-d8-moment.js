/* blad-k1-d8-moment.js — MOMENTEN I NYTT FORMAT för k1 Del 8 Avrundning och överslagsräkning (åk 7):
   Moment 1 Avrundning och Moment 2 Överslagsräkning, Blad 1–4 i A och B, och Test 1 för båda momenten
   (Joachim 2026-12-10).
   KÄLLA: doc/innehall/k1-d8-avrundning.md (bladen) och doc/innehall/k1-d8-metodtraning.md (testen), båda
   kontrollräknade av ramverkschatten 2026-12-10. Uppgifter, tal och facit ordagrant; förlagan [inom hakparentes] och
   lövtaggen ‹…› står bara i källan. Avrundning loggar på avr-avrundning:begrepp, Överslagsräkning på avr-overslag:rakna.
   BESLUTEN i källans avsnitt 4 (godkända 2026-12-10, punkt 1–8): två moment; överslagsraden rättas mot ledet i
   facit, och vid addition och multiplikation godtas båda ordningarna (400 + 500 och 500 + 400) — facit listar dem;
   "välj avrundning så att överslaget blir lätt" tränas med flerval; avrunda uppåt (bilar, kanoter, bussar) står på
   Blad 4 och svaret är exakt; miniräknarbladet är Avrundning Blad 2 ordagrant, med sina rubriker, sin hjälptext och sitt
   intro (flyttat hit ur sidan ak7/k1/d8-avrundning/index.html); exakt värde eller närmevärde är valrutan med två egna
   alternativ.
   SVARSFORMATEN är bladkärnans (blad-karna-b.js): avrundningsregelns ruta (formkedjan med ≈ och en decimalruta med
   decimaler, och enhet i lästalen, som miniräknarbladet), överslagsraden (overslag: "uttryck ≈ ▢ = ▢", med fråga och
   enhet i lästalen), flerval och sant/falskt (valruta), valruta med egna alternativ, teckenrutan, lucka och lästal
   (problem). Spärren: NivaRad — Blad 1 och 2 alltid öppna, Blad 3 och 4 vid 80 % rätta svar på bladet före (nyckeln
   k1d8_naddNiva<n>_<moment>). Metodträningen: blad-k1-d8-metod.js. Node + webbläsare. Ingen nätväg. */
(function(){
'use strict';
var W = typeof window !== 'undefined' ? window : global;
var AVR = 'avr-avrundning:begrepp', OVS = 'avr-overslag:rakna';

/* ── ELEVTEXT som fält (elevtext-låset ser fältnamnen) ── */
var NAMN = {
  avrundning: { titel: 'Avrundning' }.titel,
  overslag:   { titel: 'Överslagsräkning' }.titel
};
var TESTNAMN = { test: { titel: 'Test 1' }.titel };
var R = {
  helaTal:   { rubrik: 'Avrunda hela tal till tiotal, hundratal och tusental' }.rubrik,
  decimal:   { rubrik: 'Avrunda decimaltal till heltal, tiondelar och hundradelar' }.rubrik,
  exakt:     { rubrik: 'Är talet ett exakt värde eller ett närmevärde?' }.rubrik,
  hundratal: { rubrik: 'Gör en överslagsräkning. Avrunda varje tal till hundratal.' }.rubrik,
  enSiffra:  { rubrik: 'Gör en överslagsräkning. Avrunda varje tal till en siffra och nollor.' }.rubrik,
  namnare:   { rubrik: 'Gör en överslagsräkning. Avrunda nämnaren till en siffra och nollor. Avrunda sedan täljaren till det närmaste tal som nämnaren går jämnt upp i.' }.rubrik,
  jamnt:     { rubrik: 'Vilket överslag går jämnt upp?' }.rubrik,
  huvudet:   { rubrik: 'Gör en överslagsräkning i huvudet. Är svaret rimligt?' }.rubrik
};
var EXAKT = [{ alt: 'exakt värde' }.alt, { alt: 'närmevärde' }.alt];
var RIMLIGT = [{ alt: 'rimligt' }.alt, { alt: 'inte rimligt' }.alt];
var JANEJ = [{ alt: 'ja' }.alt, { alt: 'nej' }.alt];
var SF = [{ alt: 'Sant' }.alt, { alt: 'Falskt' }.alt];

/* ── BYGGSTENAR (bladkärnans radtyper, som blad-k1-d7-moment.js) ── */
/* AVRUNDNINGSREGELNS RUTA: uppgiften på bokstavens rad, "4 872 ≈ ▢" under (formkedjan med frågan, som
   miniräknarbladet). dec = antalet decimaler i svaret: bara det korrekt avrundade värdet med så många decimaler godkänns
   (3,0 när uppgiften säger tiondelar). */
function avr(fraga, tal, svar, dec){
  return { typ: 'flerled', fraga: fraga, vansterText: tal, led: [ { tecken: '≈', form: 'decimal', svar: svar, decimaler: dec } ] };
}
// I lästalet: "≈ ▢ km" under uppgiften (miniräknarbladets "≈ ▢ kr").
function avrL(fraga, svar, dec, enhet){
  return { typ: 'flerled', fraga: fraga, led: [ { tecken: '≈', form: 'decimal', svar: svar, decimaler: dec, enhet: enhet } ] };
}
/* ÖVERSLAGSRADEN "387 + 512 ≈ ▢ = ▢": ledet rättas mot facits lista (mellan, "|" mellan formerna), svaret på värde.
   Med fråga står uppgiften på bokstavens rad och raden under; med enhet står enheten efter svaret. */
function ovs(uttryck, mellan, svar){ return { typ: 'overslag', vansterText: uttryck, tecken: '≈', mellan: mellan, svar: svar }; }
function ovsF(fraga, uttryck, mellan, svar, enhet){ var r = ovs(uttryck, mellan, svar); r.fraga = fraga; if(enhet) r.enhet = enhet; return r; }
function luc(text, s){ return { typ: 'lucka', tabb: true, text: text, svar: [].concat(s) }; }
function val(fraga, alt, ratt){ var r = { typ: 'valruta', matte: true, alt: alt, ratt: [].concat(ratt) }; if(fraga) r.fraga = fraga; return r; }
function sf(fraga, ratt){ return val(fraga, SF, ratt); }
function abc(fraga, alt, bokstav){ return val(fraga, alt, alt.filter(function(a){ return a.charAt(0) === bokstav; })); }
function tecken(text, ratt){ return { typ: 'tecken', text: text, alt: ['<', '>', '='], ratt: ratt }; }
function prob(fraga, svar, enhet){ return { typ: 'problem', fraga: fraga, svar: svar, enhet: enhet }; }
function g(rubrik, rader, nod, extra){ var gr = { rubrik: rubrik, logg: nod, rader: rader }; for(var k in extra) gr[k] = extra[k]; return gr; }
function a1(rubrik, rader){ return g(rubrik, rader, AVR); }
// Överslagsgruppen bär mellanledskravet i datan (som k1 d10:s överslag); den blandade gruppen inte.
var KRAVT = { mellanled: 'kravt' };
function o2(rubrik, rader, extra){ return g(rubrik, rader, OVS, extra); }

/* ═════════════ MOMENT 1 AVRUNDNING ═════════════ */
/* BLAD 2 = BLADET AVRUNDA MINIRÄKNARENS SVAR (Joachim 2026-12-04), variant A och B, ordagrant (flyttat ur sidan
   2026-12-10, källans avsnitt 4 punkt 5). Källa: doc/innehall/k1-d8-blad-avrunda-miniraknarens-svar.md, kontrollräknad
   av ramverkschatten 2026-12-04. Hemvist kapitel 1 d8; länkas från procent åk 8, moment 1 (ak8/k3/d1-grundlaggande).
   PROCENTRADEN "visning ≈ ▢ = ▢ %" är formkedjan (flerled med en form per led) med ≈ som första tecken: decimalrutan
   och procentrutan. "≈ ▢ kr": formkedjan utan visning, tecknet före rutan, enheten efter.
   AVRUNDNINGSREGELN (BESLUT 2026-11-27): rutorna bär antalet decimaler (formRuta f.decimaler, blad-karna-b.js) — bara
   det korrekt avrundade värdet med exakt så många decimaler godkänns, avslutande nolla inräknad (0,300 = 30,0 %,
   1,00 = 100 %). En enhet fel i sista siffran: "Nästan – avrunda först i sista steget". Fel antal decimaler:
   "Avrunda som uppgiften säger". Uppgift 5: valrutan A–D och en fortsättningsrad "Rätt svar: visning ≈ ▢ = ▢ %".
   LOGGNINGEN (Joachim 2026-12-05): ett försök per procentrad, rätt bara om både decimalrutan och procentrutan är rätt
   (rad.loggRad, bladkärnan). */
var M12 = (function(){
  var NOD = AVR;
  var T = {
    titel: { titel: 'Avrunda miniräknarens svar' }.titel,
    intro: { intro: 'Miniräknaren visar svaret. Du ska inte räkna, bara avrunda som uppgiften säger.' }.intro,
    r1: { rubrik: 'Avrunda till hundradelar och skriv i procent (hela procent)' }.rubrik,
    m1: { text: 'Titta på tusendelssiffran. Är den 5 eller mer avrundar du uppåt.' }.text,
    r2: { rubrik: 'Avrunda till tusendelar och skriv i procent med en decimal' }.rubrik,
    m2: { text: 'Titta på tiotusendelssiffran. Är den 5 eller mer avrundar du uppåt.' }.text,
    r3: { rubrik: 'Avrunda till hela tal' }.rubrik,
    r5: { rubrik: 'Hitta felet. Vad har eleven gjort? Skriv sedan det rätta svaret.' }.rubrik,
    m5: { text: 'Svarsalternativ i varje uppgift: A Strukit decimalerna i stället för att avrunda.   B Fel antal decimaler.   C Avrundat för tidigt.   D Inget fel.' }.text,
    visar: { text: 'Miniräknaren visar' }.text,
    ratt: { etikett: 'Rätt svar:' }.etikett,
    hela: { text: 'Svara i hela procent.' }.text,
    endec: { text: 'Svara i procent med en decimal.' }.text,
    kr: { text: 'Avrunda till hela kronor.' }.text,
    g: { text: 'Avrunda till hela gram.' }.text,
    elever: { text: 'Avrunda till hela elever.' }.text
  };
  var ENH = { kr: 'kr', g: 'g', elever: 'elever' };
  // Procentraden: visning ≈ decimaltal = procent %. hel = hela procent (hundradelar), annars en decimal (tusendelar).
  // Uppgiftens text (fraga) står på bokstavens rad och kedjan hel på raden under.
  function pr(fraga, visning, d, p, hel){
    return { typ: 'flerled', fraga: fraga, vansterText: visning, loggRad: true, led: [
      { tecken: '≈', form: 'decimal', svar: d, decimaler: hel ? 2 : 3 },
      { form: 'procent', svar: p, decimaler: hel ? 0 : 1 } ] };
  }
  function visar(visning, extra){ return T.visar + ' ' + visning + '.' + (extra ? ' ' + extra : ''); }
  function hp(visning, d, p){ return pr(visar(visning), visning, d, p, true); }          // uppgift 1
  function dp(visning, d, p){ return pr(visar(visning), visning, d, p, false); }         // uppgift 2
  function bl(visning, hel, d, p){ return pr(visar(visning, hel ? T.hela : T.endec), visning, d, p, hel); }   // uppgift 4
  function ht(visning, enh, svar){                                                        // uppgift 3 och 4 g
    return { typ: 'flerled', fraga: visar(visning, T[enh]), led: [ { tecken: '≈', form: 'decimal', svar: svar, decimaler: 0, enhet: ENH[enh] } ] };
  }
  function fel(fraga, ratt, visning, d, p, hel){
    var r = pr(null, visning, d, p, hel); delete r.fraga; r.etikett = T.ratt; r.forts = true;   // "Rätt svar: visning ≈ ▢ = ▢ %" på en rad
    return [ { typ: 'valruta', matte: true, fraga: fraga, alt: ['A', 'B', 'C', 'D'], ratt: [ratt] }, r ];
  }
  function gm(rubrik, rader, meningar){ var gr = { rubrik: rubrik, rader: rader, logg: NOD }; if(meningar) gr.meningar = meningar; return gr; }
  function blad(gr){ return { titel: T.titel, intro: T.intro, grupper: gr }; }
  var A = blad([
    gm(T.r1, [ hp('0,368421053', 0.37, 37), hp('0,294117647', 0.29, 29), hp('0,425', 0.43, 43),
               hp('0,307692308', 0.31, 31), hp('0,578947368', 0.58, 58), hp('0,260869565', 0.26, 26) ], [T.m1]),
    gm(T.r2, [ dp('0,583333333', 0.583, 58.3), dp('0,272727273', 0.273, 27.3), dp('0,299625468', 0.3, 30),
               dp('0,0875', 0.088, 8.8), dp('0,142857143', 0.143, 14.3), dp('0,472222222', 0.472, 47.2) ], [T.m2]),
    gm(T.r3, [ ht('347,826087', 'kr', 348), ht('59,5', 'g', 60), ht('1249,8', 'kr', 1250),
               ht('26,66666667', 'elever', 27), ht('412,48', 'g', 412), ht('186,5', 'elever', 187) ]),
    gm('', [ bl('0,47826087', true, 0.48, 48), bl('0,47826087', false, 0.478, 47.8), bl('0,869565217', false, 0.87, 87),
             bl('0,869565217', true, 0.87, 87), bl('0,9995', true, 1, 100), bl('0,0449', true, 0.04, 4),
             ht('33,33333333', 'kr', 33), bl('0,269230769', false, 0.269, 26.9) ]),
    gm(T.r5, [].concat(
      fel('Miniräknaren visar 0,678. Svara i hela procent. Lisa svarar 67 %.', 'A', '0,678', 0.68, 68, true),
      fel('Miniräknaren visar 0,416666667. Svara i procent med en decimal. Omar svarar 42 %.', 'B', '0,416666667', 0.417, 41.7, false),
      fel('Svara i hela procent. Miniräknaren visar 0,666666667 för andelen 2/3. Kim avrundar först 1/3 ≈ 0,33 och räknar sedan 2 · 0,33 = 0,66 = 66 %.', 'C', '0,666666667', 0.67, 67, true),
      fel('Svara i hela procent. Miniräknaren visar 0,2349. Sam avrundar först 0,2349 ≈ 0,235 och sedan 0,235 ≈ 0,24 = 24 %.', 'C', '0,2349', 0.23, 23, true),
      fel('Miniräknaren visar 0,2996. Svara i procent med en decimal. Ida svarar 30,0 %.', 'D', '0,2996', 0.3, 30, false)), [T.m5])
  ]);
  var B = blad([
    gm(T.r1, [ hp('0,421052632', 0.42, 42), hp('0,352941176', 0.35, 35), hp('0,575', 0.58, 58),
               hp('0,384615385', 0.38, 38), hp('0,684210526', 0.68, 68), hp('0,391304348', 0.39, 39) ], [T.m1]),
    gm(T.r2, [ dp('0,916666667', 0.917, 91.7), dp('0,454545455', 0.455, 45.5), dp('0,799812734', 0.8, 80),
               dp('0,0375', 0.038, 3.8), dp('0,285714286', 0.286, 28.6), dp('0,361111111', 0.361, 36.1) ], [T.m2]),
    gm(T.r3, [ ht('391,3043478', 'kr', 391), ht('74,5', 'g', 75), ht('2499,7', 'kr', 2500),
               ht('53,33333333', 'elever', 53), ht('287,52', 'g', 288), ht('142,5', 'elever', 143) ]),
    gm('', [ bl('0,565217391', true, 0.57, 57), bl('0,565217391', false, 0.565, 56.5), bl('0,199554566', false, 0.2, 20),
             bl('0,199554566', true, 0.2, 20), bl('0,9996', true, 1, 100), bl('0,0551', true, 0.06, 6),
             ht('66,66666667', 'kr', 67), bl('0,192307692', false, 0.192, 19.2) ]),
    gm(T.r5, [].concat(
      fel('Miniräknaren visar 0,589. Svara i hela procent. Lisa svarar 58 %.', 'A', '0,589', 0.59, 59, true),
      fel('Miniräknaren visar 0,316666667. Svara i procent med en decimal. Omar svarar 32 %.', 'B', '0,316666667', 0.317, 31.7, false),
      fel('Svara i hela procent. Miniräknaren visar 0,833333333 för andelen 5/6. Kim avrundar först 1/6 ≈ 0,17 och räknar sedan 5 · 0,17 = 0,85 = 85 %.', 'C', '0,833333333', 0.83, 83, true),
      fel('Svara i hela procent. Miniräknaren visar 0,4449. Sam avrundar först 0,4449 ≈ 0,445 och sedan 0,445 ≈ 0,45 = 45 %.', 'C', '0,4449', 0.44, 44, true),
      fel('Miniräknaren visar 0,0996. Svara i procent med en decimal. Ida svarar 10,0 %.', 'D', '0,0996', 0.1, 10, false)), [T.m5])
  ]);
  return { A: A, B: B };
})();
// Bladdatan behålls under sitt gamla namn (migreringsförslaget: "Bladdatan och dess löv behålls").
W.BLAD_K1_D8_MINIRAKNARE = M12;

var AVRBLAD = {
  '1A': [
    a1(R.helaTal, [ avr('Avrunda 4 872 till tiotal.', '4 872', 4870, 0), avr('Avrunda 4 872 till hundratal.', '4 872', 4900, 0),
                    avr('Avrunda 4 872 till tusental.', '4 872', 5000, 0), avr('Avrunda 3 685 till tiotal.', '3 685', 3690, 0),
                    avr('Avrunda 12 950 till hundratal.', '12 950', 13000, 0) ]),
    a1(R.decimal, [ avr('Avrunda 7,483 till heltal.', '7,483', 7, 0), avr('Avrunda 7,483 till tiondelar.', '7,483', 7.5, 1),
                    avr('Avrunda 7,483 till hundradelar.', '7,483', 7.48, 2), avr('Avrunda 2,96 till tiondelar.', '2,96', 3, 1),
                    avr('Avrunda 0,995 till hundradelar.', '0,995', 1, 2) ]),
    a1(R.exakt, [ val('Maratonloppet är 42,195 km.', EXAKT, 'exakt värde'), val('Jordens diameter är 12 742 km.', EXAKT, 'närmevärde'),
                  val('Biljetten kostar 85 kr.', EXAKT, 'exakt värde') ]),
    a1('', [ abc('Vilket tal blir 6,0 när det avrundas till en decimal?', ['A) 6,04', 'B) 5,94', 'C) 6,08', 'D) 5,9'], 'A'),
             avr('Avrunda 38 455 till tusental.', '38 455', 38000, 0), avr('Avrunda 0,0849 till hundradelar.', '0,0849', 0.08, 2) ])
  ],
  '1B': [
    a1(R.helaTal, [ avr('Avrunda 6 347 till tiotal.', '6 347', 6350, 0), avr('Avrunda 6 347 till hundratal.', '6 347', 6300, 0),
                    avr('Avrunda 6 347 till tusental.', '6 347', 6000, 0), avr('Avrunda 5 215 till tiotal.', '5 215', 5220, 0),
                    avr('Avrunda 23 960 till hundratal.', '23 960', 24000, 0) ]),
    a1(R.decimal, [ avr('Avrunda 5,617 till heltal.', '5,617', 6, 0), avr('Avrunda 5,617 till tiondelar.', '5,617', 5.6, 1),
                    avr('Avrunda 5,617 till hundradelar.', '5,617', 5.62, 2), avr('Avrunda 4,97 till tiondelar.', '4,97', 5, 1),
                    avr('Avrunda 1,996 till hundradelar.', '1,996', 2, 2) ]),
    a1(R.exakt, [ val('Klassen har 27 elever.', EXAKT, 'exakt värde'), val('Tomas väger 64 kg.', EXAKT, 'närmevärde'),
                  val('Avståndet till månen är 384 400 km.', EXAKT, 'närmevärde') ]),
    a1('', [ abc('Vilket tal blir 2,0 när det avrundas till en decimal?', ['A) 2,05', 'B) 1,92', 'C) 2,13', 'D) 1,96'], 'D'),
             avr('Avrunda 74 512 till tusental.', '74 512', 75000, 0), avr('Avrunda 0,0361 till hundradelar.', '0,0361', 0.04, 2) ])
  ],
  '2A': M12.A.grupper,
  '2B': M12.B.grupper,
  '3A': [
    a1('', [ avrL('Ett maratonlopp är 42,195 km. Avrunda till hela kilometer.', 42, 0, 'km') ]),
    a1('', [ avrL('Staden har 74 836 invånare. Avrunda till tusental.', 75000, 0, 'invånare') ]),
    a1('', [ avrL('Ost kostar 129 kr per kg. Mia köper 0,46 kg. Det kostar 59,34 kr. Avrunda till hela kronor.', 59, 0, 'kr') ]),
    a1('', [ avrL('Leo springer 3 km på 17 minuter. Miniräknaren visar att en kilometer tar 5,666666667 minuter. Avrunda till en decimal.', 5.7, 1, 'min') ]),
    a1('', [ avrL('En bil körde 37 mil på 25 liter bensin. Miniräknaren visar 0,675675676 liter per mil. Avrunda till två decimaler.', 0.68, 2, 'liter') ])
  ],
  '3B': [
    a1('', [ avrL('Ett halvmaraton är 21,098 km. Avrunda till hela kilometer.', 21, 0, 'km') ]),
    a1('', [ avrL('Arenan tog emot 38 271 besökare under en vecka. Avrunda till tusental.', 38000, 0, 'besökare') ]),
    a1('', [ avrL('Skinka kostar 189 kr per kg. Ali köper 0,35 kg. Det kostar 66,15 kr. Avrunda till hela kronor.', 66, 0, 'kr') ]),
    a1('', [ avrL('Sara springer 3 km på 19 minuter. Miniräknaren visar att en kilometer tar 6,333333333 minuter. Avrunda till en decimal.', 6.3, 1, 'min') ]),
    a1('', [ avrL('En bil körde 46 mil på 29 liter bensin. Miniräknaren visar 0,630434783 liter per mil. Avrunda till två decimaler.', 0.63, 2, 'liter') ])
  ],
  '4A': [
    a1('', [ abc('Amanda avrundar 63,48 till heltal så här: 63,48 ≈ 63,5 ≈ 64. Vilket är rätt?',
                 ['A) Amanda har rätt', 'B) 63,48 ≈ 63', 'C) 63,48 ≈ 63,4', 'D) 63,48 ≈ 60'], 'B') ]),
    a1('', [ luc('Det minsta heltal som blir 70 när det avrundas till tiotal är __.', 65),
             luc('Det största heltal som blir 70 när det avrundas till tiotal är __.', 74) ]),
    a1('', [ abc('Vilket tal har närmevärdet 8,7 när det avrundas till en decimal?', ['A) 8,64', 'B) 8,76', 'C) 8,649', 'D) 8,705'], 'D') ]),
    a1('', [ prob('29 elever ska åka till en tävling. Varje bil har plats för 4 elever. Hur många bilar behövs? Svara i hela bilar.', 8, 'bilar') ])
  ],
  '4B': [
    a1('', [ abc('Emil avrundar 3 448 till tusental så här: 3 448 ≈ 3 450 ≈ 3 500 ≈ 4 000. Vilket är rätt?',
                 ['A) 3 448 ≈ 3 400', 'B) Emil har rätt', 'C) 3 448 ≈ 3 000', 'D) 3 448 ≈ 3 500'], 'C') ]),
    a1('', [ luc('Det minsta heltal som blir 400 när det avrundas till hundratal är __.', 350),
             luc('Det största heltal som blir 400 när det avrundas till hundratal är __.', 449) ]),
    a1('', [ abc('Vilket tal har närmevärdet 3,4 när det avrundas till en decimal?', ['A) 3,45', 'B) 3,349', 'C) 3,351', 'D) 3,46'], 'C') ]),
    a1('', [ prob('34 personer ska paddla. Varje kanot har plats för 3 personer. Hur många kanoter behövs? Svara i hela kanoter.', 12, 'kanoter') ])
  ]
};

/* ═════════════ MOMENT 2 ÖVERSLAGSRÄKNING ═════════════ */
/* Ledet i facit: vid addition och multiplikation båda ordningarna (källans "mellanledet godtas som … eller …").
   Kärnan godtar dessutom varje ordning där termer och faktorer kan byta plats, också tre termer och "19 · 52 / 11"
   (Joachim 2026-12-10, nattorder del 2 punkt 1); subtraktion och division står som facit skriver. */
var OVSBLAD = {
  '1A': [
    o2(R.hundratal, [ ovs('387 + 512', '400 + 500|500 + 400', 900), ovs('1 238 + 671', '1200 + 700|700 + 1200', 1900),
                      ovs('846 − 291', '800 − 300', 500) ], KRAVT),
    o2(R.enSiffra, [ ovs('38 · 52', '40 · 50|50 · 40', 2000), ovs('6,8 · 31', '7 · 30|30 · 7', 210),
                     ovs('412 · 19', '400 · 20|20 · 400', 8000) ], KRAVT),
    o2(R.namnare, [ ovs('418 / 6,9', '420 / 7', 60), ovs('2 520 / 51', '2500 / 50', 50), ovs('358 / 5,9', '360 / 6', 60) ], KRAVT),
    o2('', [ abc('Miniräknaren visar svaret på 38,6 · 4,9 utan decimaltecken: 18914. Vilket svar är rätt?',
                 ['A) 1,8914', 'B) 18,914', 'C) 189,14', 'D) 1891,4'], 'C'),
             ovsF('Avrunda varje tal till tusental.', '7 912 − 2 087', '8000 − 2000', 6000),
             sf('När man avrundar varje tal till en siffra och nollor blir överslaget för 28 · 43 lika med 30 · 40.', 'Sant') ])
  ],
  '1B': [
    o2(R.hundratal, [ ovs('419 + 284', '400 + 300|300 + 400', 700), ovs('2 352 + 438', '2400 + 400|400 + 2400', 2800),
                      ovs('973 − 618', '1000 − 600', 400) ], KRAVT),
    o2(R.enSiffra, [ ovs('47 · 61', '50 · 60|60 · 50', 3000), ovs('8,9 · 22', '9 · 20|20 · 9', 180),
                     ovs('583 · 29', '600 · 30|30 · 600', 18000) ], KRAVT),
    o2(R.namnare, [ ovs('637 / 7,9', '640 / 8', 80), ovs('3 580 / 89', '3600 / 90', 40), ovs('281 / 6,8', '280 / 7', 40) ], KRAVT),
    o2('', [ abc('Miniräknaren visar svaret på 7,2 · 28,4 utan decimaltecken: 20448. Vilket svar är rätt?',
                 ['A) 2044,8', 'B) 204,48', 'C) 20,448', 'D) 2,0448'], 'B'),
             ovsF('Avrunda varje tal till tusental.', '9 136 − 3 921', '9000 − 4000', 5000),
             sf('När man avrundar varje tal till en siffra och nollor blir överslaget för 46 · 57 lika med 50 · 50.', 'Falskt') ])
  ],
  '2A': [
    o2(R.jamnt, [ abc('Vilket överslag går jämnt upp för 543 / 8,7?', ['A) 500 / 9', 'B) 543 / 9', 'C) 540 / 9', 'D) 550 / 8,7'], 'C') ]),
    o2(R.enSiffra, [ ovs('0,29 · 593', '0,3 · 600|600 · 0,3', 180), ovs('0,48 · 812', '0,5 · 800|800 · 0,5', 400) ], KRAVT),
    o2(R.huvudet, [ val('Simon räknar 16 / 0,51 ≈ 3,1.', RIMLIGT, 'inte rimligt'), val('Ali räknar 4,8 · 21 ≈ 100.', RIMLIGT, 'rimligt') ]),
    o2('', [ ovsF('Avrunda varje tal till hundratal.', '1 847 + 3 162 + 915', '1800 + 3200 + 900', 5900),
             tecken('49 · 21 ___ 1200', '<') ])
  ],
  '2B': [
    o2(R.jamnt, [ abc('Vilket överslag går jämnt upp för 4 210 / 69?', ['A) 4 200 / 70', 'B) 4 000 / 69', 'C) 4 210 / 70', 'D) 4 300 / 70'], 'A') ]),
    o2(R.enSiffra, [ ovs('0,19 · 412', '0,2 · 400|400 · 0,2', 80), ovs('0,71 · 297', '0,7 · 300|300 · 0,7', 210) ], KRAVT),
    o2(R.huvudet, [ val('Lisa räknar 25 / 0,48 ≈ 5,2.', RIMLIGT, 'inte rimligt'), val('Omar räknar 6,1 · 39 ≈ 240.', RIMLIGT, 'rimligt') ]),
    o2('', [ ovsF('Avrunda varje tal till hundratal.', '2 634 + 1 271 + 862', '2600 + 1300 + 900', 4800),
             tecken('31 · 39 ___ 1000', '>') ])
  ],
  '3A': [
    o2('', [ ovsF('Elin köper tre varor för 48,90 kr, 31,50 kr och 19,95 kr. Ungefär hur mycket kostar de? Avrunda varje pris till tiotal.',
                  '48,90 + 31,50 + 19,95', '50 + 30 + 20', 100, 'kr') ]),
    o2('', [ val('Sara har 200 kr. Hon vill köpa 4 böcker som kostar 41 kr styck. Räcker pengarna? Gör en överslagsräkning i huvudet.', JANEJ, 'ja') ]),
    o2('', [ ovsF('Ett kilo äpplen kostar 28,90 kr. Ungefär vad kostar 3,1 kg? Avrunda varje tal till en siffra och nollor.',
                  '28,90 · 3,1', '30 · 3|3 · 30', 90, 'kr') ]),
    o2('', [ ovsF('En bil kör 92 km i timmen. Ungefär hur långt kör den på 3,8 timmar? Avrunda varje tal till en siffra och nollor.',
                  '92 · 3,8', '90 · 4|4 · 90', 360, 'km') ]),
    o2('', [ ovsF('29 elever delar lika på 612 kr. Ungefär hur mycket får var och en? Avrunda nämnaren till en siffra och nollor och täljaren till det närmaste tal som nämnaren går jämnt upp i.',
                  '612 / 29', '600 / 30', 20, 'kr') ])
  ],
  '3B': [
    o2('', [ ovsF('Omar köper tre varor för 59,90 kr, 22,50 kr och 38,95 kr. Ungefär hur mycket kostar de? Avrunda varje pris till tiotal.',
                  '59,90 + 22,50 + 38,95', '60 + 20 + 40', 120, 'kr') ]),
    o2('', [ val('Nils har 150 kr. Han vill köpa 3 tröjor som kostar 59 kr styck. Räcker pengarna? Gör en överslagsräkning i huvudet.', JANEJ, 'nej') ]),
    o2('', [ ovsF('Ett kilo bananer kostar 21,50 kr. Ungefär vad kostar 4,2 kg? Avrunda varje tal till en siffra och nollor.',
                  '21,50 · 4,2', '20 · 4|4 · 20', 80, 'kr') ]),
    o2('', [ ovsF('Ett tåg kör 187 km i timmen. Ungefär hur långt kör det på 2,9 timmar? Avrunda varje tal till en siffra och nollor.',
                  '187 · 2,9', '200 · 3|3 · 200', 600, 'km') ]),
    o2('', [ ovsF('38 elever delar lika på 815 kr. Ungefär hur mycket får var och en? Avrunda nämnaren till en siffra och nollor och täljaren till det närmaste tal som nämnaren går jämnt upp i.',
                  '815 / 38', '800 / 40', 20, 'kr') ])
  ],
  '4A': [
    o2('', [ abc('Jonas gör överslaget 4,92 · 31 ≈ 5 · 3 = 15. Vilket är rätt?',
                 ['A) Jonas har rätt', 'B) 4,92 · 31 ≈ 5 · 30 = 150', 'C) 4,92 · 31 ≈ 4 · 30 = 120', 'D) 4,92 · 31 ≈ 5 · 31 = 155'], 'B') ]),
    o2('', [ abc('Vilket överslag ligger närmast det exakta värdet av 46 · 35?',
                 ['A) 50 · 40 = 2000', 'B) 40 · 30 = 1200', 'C) 50 · 30 = 1500', 'D) 40 · 40 = 1600'], 'D') ]),
    o2('', [ sf('Överslaget 400 + 300 för 386 + 271 är större än det exakta svaret.', 'Sant') ]),
    o2('', [ abc('Ungefär hur många timmar har ett år?', ['A) 90', 'B) 900', 'C) 9 000', 'D) 90 000'], 'C') ]),
    o2('', [ ovsF('En skola köper 19 lådor med 52 pennor i varje. Pennorna delas lika mellan 11 klasser. Ungefär hur många pennor får varje klass? Avrunda varje tal till en siffra och nollor.',
                  '19 · 52 / 11', '20 · 50 / 10', 100, 'pennor') ])
  ],
  '4B': [
    o2('', [ abc('Moa gör överslaget 812 / 3,9 ≈ 800 / 4 = 2. Vilket är rätt?',
                 ['A) 812 / 3,9 ≈ 800 / 4 = 20', 'B) 812 / 3,9 ≈ 812 / 4 = 203', 'C) Moa har rätt', 'D) 812 / 3,9 ≈ 800 / 4 = 200'], 'D') ]),
    o2('', [ abc('Vilket överslag ligger närmast det exakta värdet av 58 · 74?',
                 ['A) 60 · 70 = 4200', 'B) 60 · 80 = 4800', 'C) 70 · 70 = 4900', 'D) 90 · 70 = 6300'], 'A') ]),
    o2('', [ sf('Överslaget 50 · 40 för 52 · 43 är större än det exakta svaret.', 'Falskt') ]),
    o2('', [ abc('Ungefär hur många minuter har en vecka?', ['A) 100', 'B) 1 000', 'C) 10 000', 'D) 100 000'], 'C') ]),
    o2('', [ ovsF('En skola köper 38 lådor med 21 böcker i varje. Böckerna delas lika mellan 5 klasser. Ungefär hur många böcker får varje klass? Avrunda varje tal till en siffra och nollor.',
                  '38 · 21 / 5', '40 · 20 / 5', 160, 'böcker') ])
  ]
};

/* ═════════════ TESTEN (doc/innehall/k1-d8-metodtraning.md) ═════════════ */
var TEST = {
  'avrundning-test1': function(){ return { titel: NAMN.avrundning + ', ' + TESTNAMN.test, stegvis: false, grupper: [
    a1(R.helaTal, [ avr('Avrunda 5 436 till tiotal.', '5 436', 5440, 0), avr('Avrunda 5 436 till tusental.', '5 436', 5000, 0) ]),
    a1(R.decimal, [ avr('Avrunda 2,748 till tiondelar.', '2,748', 2.7, 1), avr('Avrunda 2,748 till hundradelar.', '2,748', 2.75, 2),
                    avr('Avrunda 0,96 till tiondelar.', '0,96', 1, 1) ]),
    a1(R.exakt, [ val('En fotbollsmatch har 22 spelare på planen.', EXAKT, 'exakt värde') ]),
    a1('', [ abc('Vilket tal blir 4,0 när det avrundas till en decimal?', ['A) 3,94', 'B) 4,06', 'C) 3,96', 'D) 4,15'], 'C') ]),
    a1('', [ luc('Det minsta heltal som blir 90 när det avrundas till tiotal är __.', 85) ]),
    a1('', [ avrL('En bil körde 28 mil på 20 liter bensin. Miniräknaren visar 0,714285714 liter per mil. Avrunda till två decimaler.', 0.71, 2, 'liter') ]),
    a1('', [ prob('45 elever ska åka på utflykt. Varje buss har plats för 20 elever. Hur många bussar behövs? Svara i hela bussar.', 3, 'bussar') ])
  ] }; },
  'overslag-test1': function(){ return { titel: NAMN.overslag + ', ' + TESTNAMN.test, stegvis: false, grupper: [
    o2(R.hundratal, [ ovs('678 + 214', '700 + 200|200 + 700', 900) ], KRAVT),
    o2(R.enSiffra, [ ovs('62 · 39', '60 · 40|40 · 60', 2400) ], KRAVT),
    o2(R.namnare, [ ovs('719 / 8,8', '720 / 9', 80) ], KRAVT),
    o2(R.enSiffra, [ ovs('0,38 · 612', '0,4 · 600|600 · 0,4', 240) ], KRAVT),
    o2('', [ abc('Kim gör överslaget 7,1 · 49 ≈ 7 · 5 = 35. Vilket är rätt?',
                 ['A) 7,1 · 49 ≈ 7 · 50 = 350', 'B) Kim har rätt', 'C) 7,1 · 49 ≈ 7 · 40 = 280', 'D) 7,1 · 49 ≈ 70 · 50 = 3500'], 'A') ]),
    o2(R.huvudet, [ val('Ida räknar 18 / 0,52 ≈ 3,5.', RIMLIGT, 'inte rimligt') ]),
    o2('', [ ovsF('Nora köper tre varor för 39,90 kr, 24,50 kr och 9,95 kr. Ungefär hur mycket kostar de? Avrunda varje pris till tiotal.',
                  '39,90 + 24,50 + 9,95', '40 + 20 + 10', 70, 'kr') ])
  ] }; }
};
var TESTER = [ { id: 'avrundning-test1', moment: 'avrundning' }, { id: 'overslag-test1', moment: 'overslag' } ].map(function(t){
  return { id: t.id, titel: NAMN[t.moment] + ', ' + TESTNAMN.test, moment: t.moment };
});

/* ── MOMENTET: Blad 1–4 i A och B. Varje grupp har ett löv. Blad 2 i Avrundning bär miniräknarbladets intro. ── */
var INTRO = { avrundning: { '2A': M12.A.intro, '2B': M12.B.intro } };
function moment(id, titel, B){
  Object.keys(B).forEach(function(nyckel){
    B[nyckel].forEach(function(gr, i){
      if(!gr.logg) throw new Error('blad-k1-d8-moment: ' + titel + ' ' + nyckel + ' uppgift ' + (i + 1) + ' har inget löv');
    });
  });
  var antal = Object.keys(B).length / 2, nr = [];
  for(var k = 1; k <= antal; k++) nr.push(k);
  return {
    MOMENT: { titel: titel, varianter: ['A', 'B'], nivaPrefix: 'k1d8', nivaId: id, nivaKrav: { andel: 0.8 },
              blad: nr.map(function(n){ return { nr: n, titel: '' }; }) },
    blad: function(bid){
      var nyckel = String(bid || '').toUpperCase(), dd = B[nyckel]; if(!dd) return null;
      var bl = { titel: titel, stegvis: false, grupper: JSON.parse(JSON.stringify(dd)) };
      if(INTRO[id] && INTRO[id][nyckel]) bl.intro = INTRO[id][nyckel];
      return bl;
    },
    idn: function(){ return Object.keys(B); }
  };
}
W.BLAD_K1_D8_AVRUNDNING = moment('avrundning', NAMN.avrundning, AVRBLAD);
W.BLAD_K1_D8_OVERSLAG   = moment('overslag',   NAMN.overslag,   OVSBLAD);
W.BLAD_K1_D8_TEST = {
  TESTER: TESTER,
  test: function(id){ var fn = TEST[String(id || '')]; return fn ? fn() : null; },
  idn: function(){ return Object.keys(TEST); }
};
})();
