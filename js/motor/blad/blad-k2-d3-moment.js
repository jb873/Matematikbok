/* blad-k2-d3-moment.js — BRÅK D3 FÖRLÄNGA OCH FÖRKORTA I K1-FORMATET (åk 7, kapitel 2 Bråk, delkapitel 3). Order Joachim
   2026-12-23, "Bygg om Bråk d3 i k1-formatet", som d1 och d2: fyra moment, ett per befintligt löv, Blad 1–3 i A och B och
   "<Momentet>, Test 1".
     Förlänga bråk               (moment-id ff-forlanga)   lövet brak-forlanga:rakna    kärna i åk 7
     Likformiga bråk             (moment-id ff-likformig)  lövet brak-likformig:rakna   kärna i åk 7
     Förkorta bråk               (moment-id ff-forkorta)   lövet brak-forkorta:rakna    kärna i åk 7
     Minsta gemensamma nämnare   (moment-id ff-mgn)        lövet brak-mgn:rakna         märket ur taxonomin (ak8 mål)
   Blad 1 Metod (A och B), Blad 2 Lästal, Blad 3 Svårare. Inga nya löv. Tecken < = > (FORL_TECKEN) följer inte med: det
   flyttade till d4 (blad-k2-d4-moment.js, brak-jmf-lika) 2026-12-23, och poolen är borta ur blad-k2-d3.js.
   INNEHÅLLET: doc/innehall/k2-d3-forlanga-forkorta-k1.md (innehållschatten, kontrollräknad av ramverkschatten 2026-12-23),
   ordagrant: uppgifterna, facit och rutorna. Kommentaren säger varifrån uppgiften kommer ("dagens" = flyttad ur
   blad-k2-d3.js, hakparentesen är förlagan). Ändra innehållsfilen först, sedan här.
   SVARSRADERNA (bladkärnan b, blad-karna-b.js; dagens d3-rader, inga nya radtyper):
     mellanledsraden  typ 'mellanled' (flyttad ur blad-k2-d3.js, Joachim 2026-10-25, rättas som i dag): förläng
                      2/9 = (2 · 3)/(9 · 3) = 6/27, förkorta 4/14 = (4/2)/(14/2) = 2/7; samma faktor uppe och nere, rätt
                      faktor, ett led som redan är svaret fälls. fastN: nämnaren står ("= ▢/24"). blandad: "= 18/5 =
                      3 3/5". Flera bråk i samma deluppgift (Minsta gemensamma nämnare): en rad per bråk, "och" efter
                      raden, de följande fortsättningsrader med indrag (ingen egen bokstav).
     luckraden        lucka med tabb ("3/5 = ▢/20"), och faktorn i täljare och nämnare (brakLucka, luckaPos 'bada':
                      "3/7 = (3 · ▢)/(7 · ▢) = 12/28", "21/28 = (21/▢)/(28/▢) = 3/4").
     valrutan         fem alternativ, ett rätt (dagens FORL_MC).
     stambråksraden   typ 'stambrak', öppen (alla 1/n med n ≥ 2), en gång per blad.
     parningen        paraihop: A–D med de förkortade bråken, varje bråk till sin bokstav.
   RUTORNA (innehållsfilen, "Rutvalet": ingen ruta får godta ett svar där eleven inte har förlängt eller förkortat):
     taljare ("▢/15", nämnaren står), enklaste ("Svara i enklaste form", "Vilket bråk var det från början?"), exakt (bråk:
     "6/12, 8/12 och 9/12"), och "▢/100 = ▢" som taljare med nämnaren 100 följd av decimal. "formRuta exakt" vid ett
     heltalssvar (bitar, faktorn, den minsta gemensamma nämnaren) är den vanliga talrutan som rättas på värde
     (formRuta decimal), inte den staplade bråkrutan (Joachim 2026-12-23). Inget led med form 'brak' (värde-lika).
   MASTERY: varje grupp loggar på momentets löv i kapitel 2:s store (loggStore 'k2' → MasteryK2).
   SPÄRREN: NivaRad per moment (k2d3_naddNiva<n>_ff-<moment>), Blad 1 och 2 alltid öppna, Blad 3 vid 80 % rätta rutor
   på Blad 2. DE GAMLA NYCKLARNA (brak3_naddNiva2_<flik>, nivå 2 i dagens flikar) översätts generöst när filen laddas,
   bara tillägg (oversattSparren).
   DE GAMLA ADRESSERNA (index.html?visa=uppgift:<n>, dagens två Öva-flikar Förlänga och Förkorta, med elevens nivå i
   brak3_niva_<flik>): GAMLA ger bladet där de flesta av flikens uppgifter står nu.
   EVIDENSEN: dagens blad loggade inte (blad-k2-d3.js har ingen loggning), så det finns ingen evidens att flytta; drillarna
   loggar på samma löv som förut.
   METODTRÄNINGEN: lövets befintliga drill i k2-ramen (forlangaEngine, likformigEngine, forkortaEngine, mgnEngine),
   oförändrad.
   Node + webbläsare. Ingen nätväg. */
(function(){
'use strict';
var W = typeof window !== 'undefined' ? window : global;

/* ── BYGGSTENAR ── */
// Mellanledsraden: förläng (fl) eller förkorta (fk) t/n med faktorn k. o: fastN, blandad, fore, efter, forts, indrag.
function ml(slag, t, n, k, o){ var r = { typ: 'mellanled', slag: slag, t: t, n: n, k: k }; if(o) Object.keys(o).forEach(function(x){ r[x] = o[x]; }); return r; }
function fl(t, n, k, o){ return ml('forlang', t, n, k, o); }
function fk(t, n, k, o){ return ml('forkort', t, n, k, o); }
function fN(t, n, k){ return fl(t, n, k, { fastN: true }); }                       // nämnaren står
// En deluppgift med flera bråk (Minsta gemensamma nämnare): "1/3 = ▢ = ▢ och" och under den "1/4 = ▢ = ▢".
function flera(lista){
  return lista.map(function(p, i){
    var o = {}; if(i > 0){ o.forts = true; o.indrag = true; } if(i < lista.length - 1) o.efter = OCH;
    return fl(p[0], p[1], p[2], o);
  });
}
function ta(svar, namnare, enhet){ var f = { form: 'taljare', svar: svar, namnare: namnare }; if(enhet) f.enhet = enhet; return f; }
function en(s){ return { form: 'enklaste', svar: s }; }
function ex(s){ return { form: 'exakt', svar: s }; }
function de(v, enhet){ var f = { form: 'decimal', svar: v }; if(enhet) f.enhet = enhet; return f; }
function med(f, tecken){ f.tecken = tecken; return f; }
// Formkedjan utan vänsterled ("Svar: ▢/15"), med etikett ("4 och 6: ▢").
function kedja(led, etikett){ var r = { typ: 'flerled', led: [].concat(led) }; if(etikett) r.etikett = etikett; return r; }
// HEL KEDJA (Joachim 2026-12-24): "____/100 = ____" är rätt bara när båda rutorna är rätt; en tom ruta = inte klar.
// Raden loggar en gång (loggRad). Se bladkärnans rättning (rad.helKedja).
function hel(r){ r.helKedja = true; r.loggRad = true; return r; }
// Luckraden (☐): "3/5 = __/20".
function luc(text, svar){ return { typ: 'lucka', tabb: true, text: text, svar: [].concat(svar) }; }
// Faktorn i täljare och nämnare: "3/7 = (3 · ▢)/(7 · ▢) = 12/28" (forlang) och "21/28 = (21/▢)/(28/▢) = 3/4" (forkort).
function fak(slag, t, n, k){
  var s = slag === 'forlang' ? ' · __' : '/__', T = slag === 'forlang' ? t * k : t / k, N = slag === 'forlang' ? n * k : n / k;
  return { typ: 'brakLucka', luckaPos: 'bada', vanster: t + '/' + n, taljare: t + s, namnare: n + s, hoger: T + '/' + N, svar: k };
}
// Valrutan: bråket och fem alternativ, ett rätt.
function val(fraga, alt, ratt){ return { typ: 'valruta', matte: true, fraga: fraga, alt: alt, ratt: [ratt] }; }
// Parningen: poster [bråk, förkortat bråk], lista = de förkortade bråken (A–D).
// BLANDAS VID VARJE BESÖK (Joachim 2026-12-24, som dagens blad): bokstävernas ordning dras om när bladet byggs.
var BOKST = ['A', 'B', 'C', 'D'];
function blanda(arr){
  var k = arr.slice();
  for(var i = k.length - 1; i > 0; i--){ var j = Math.floor(Math.random() * (i + 1)); var x = k[i]; k[i] = k[j]; k[j] = x; }
  return k;
}
function para(poster, lista){
  lista = blanda(lista);
  return { typ: 'paraihop', matte: true, meningar: lista.map(function(f, i){ return BOKST[i] + '. ' + f; }),
           par: poster.map(function(p){ return { fraga: p[0], ratt: BOKST[lista.indexOf(p[1])] }; }), alt: BOKST.slice(0, lista.length) };
}
function stam(){ return { typ: 'stambrak' }; }
function g(rubrik, rader){ return { rubrik: rubrik, rader: rader }; }
// En grupp med mellanledsrader: kravet i datan (data-mellanled, verktyg/mellanled-grind.js).
function gm(rubrik, rader){ return { rubrik: rubrik, mellanled: 'kravt', rader: rader }; }

/* ── ELEVTEXT som fält (elevtext-låset ser fältnamnen) ── */
var NAMN = {
  forlanga:  { titel: 'Förlänga bråk' }.titel,
  likformig: { titel: 'Likformiga bråk' }.titel,
  forkorta:  { titel: 'Förkorta bråk' }.titel,
  mgn:       { titel: 'Minsta gemensamma nämnare' }.titel
};
var BLADNAMN = { 1: { titel: 'Metod (A och B)' }.titel, 2: { titel: 'Lästal' }.titel, 3: { titel: 'Svårare' }.titel };
var TESTNAMN = { test: { titel: 'Test 1' }.titel };
var OCH = { text: 'och' }.text;
var R = {
  fMed2:    { rubrik: 'Förläng med 2. Multiplicera täljare och nämnare med 2. Skriv mellanledet och svaret.' }.rubrik,
  fMed3:    { rubrik: 'Förläng med 3. Multiplicera täljare och nämnare med 3. Skriv mellanledet och svaret.' }.rubrik,
  likv:     { rubrik: 'Vilket bråk är likvärdigt? Välj rätt alternativ.' }.rubrik,
  fVilket:  { rubrik: 'Förläng. Vilket tal har bråket förlängts med?' }.rubrik,
  fStar:    { rubrik: 'Förläng med talet som står. Skriv mellanledet och svaret.' }.rubrik,
  fMed4:    { rubrik: 'Förläng med 4. Skriv mellanledet och svaret.' }.rubrik,
  fVilketT: { rubrik: 'Vilket tal har bråket förlängts med?' }.rubrik,
  tillN:    { rubrik: 'Förläng till nämnaren som står. Skriv mellanledet och svaret.' }.rubrik,
  saknas:   { rubrik: 'Vilket tal saknas?' }.rubrik,
  till12:   { rubrik: 'Förläng så att nämnaren blir 12. Skriv mellanledet och svaret.' }.rubrik,
  till24:   { rubrik: 'Förläng så att nämnaren blir 24. Skriv mellanledet och svaret.' }.rubrik,
  till60:   { rubrik: 'Förläng så att nämnaren blir 60. Skriv mellanledet och svaret.' }.rubrik,
  hundra:   { rubrik: 'Förläng till hundradelar. Skriv mellanledet och svaret.' }.rubrik,
  kMed2:    { rubrik: 'Förkorta med 2. Dela täljare och nämnare med 2. Skriv mellanledet och svaret.' }.rubrik,
  kMed5:    { rubrik: 'Förkorta med 5. Dela täljare och nämnare med 5. Skriv mellanledet och svaret.' }.rubrik,
  kEnkl:    { rubrik: 'Förkorta till enklaste form. Dela täljare och nämnare med samma tal. Skriv mellanledet och svaret.' }.rubrik,
  stam:     { rubrik: 'Skriv ett stambråk (1 i täljaren).' }.rubrik,
  para:     { rubrik: 'Para ihop bråk som har samma värde.' }.rubrik,
  kLangt:   { rubrik: 'Förkorta så långt som möjligt. Skriv mellanledet och svaret.' }.rubrik,
  kBland:   { rubrik: 'Förkorta till blandad form. Skriv mellanledet och svaret.' }.rubrik,
  kVilket:  { rubrik: 'Vilket tal har bråket förkortats med?' }.rubrik,
  kEnklT:   { rubrik: 'Förkorta till enklaste form. Skriv mellanledet och svaret.' }.rubrik,
  ena:      { rubrik: 'Förläng det ena bråket så att bråken får samma nämnare. Skriv mellanledet och svaret.' }.rubrik,
  tva:      { rubrik: 'Förläng två bråk till minsta gemensamma nämnare. Skriv mellanledet och svaret.' }.rubrik,
  mgnTal:   { rubrik: 'Vilken är den minsta gemensamma nämnaren?' }.rubrik,
  tre:      { rubrik: 'Förläng tre bråk till minsta gemensamma nämnare. Skriv mellanledet och svaret.' }.rubrik
};
// "Förläng med talet som står" (Blad 3): talet står före bråket.
function star(k){ return { fore: 'Förläng med ' + k + ':' }.fore; }
var E = { bitar: { enhet: 'bitar' }.enhet, dl: { enhet: 'dl' }.enhet, km: { enhet: 'km' }.enhet, mil: { enhet: 'mil' }.enhet };

var MID = ['forlanga', 'likformig', 'forkorta', 'mgn'];
var LOV = { forlanga: 'brak-forlanga:rakna', likformig: 'brak-likformig:rakna', forkorta: 'brak-forkorta:rakna', mgn: 'brak-mgn:rakna' };
var ID = { forlanga: 'ff-forlanga', likformig: 'ff-likformig', forkorta: 'ff-forkorta', mgn: 'ff-mgn' };
var TESTID = { forlanga: 'forlanga1', likformig: 'likformig1', forkorta: 'forkorta1', mgn: 'mgn1' };
var DRILL = {
  forlanga:  { sida: 'ak7-k2-ram.html', ko: 'brak-forlanga', formaga: 'rakna' },
  likformig: { sida: 'ak7-k2-ram.html', ko: 'brak-likformig', formaga: 'rakna' },
  forkorta:  { sida: 'ak7-k2-ram.html', ko: 'brak-forkorta', formaga: 'rakna' },
  mgn:       { sida: 'ak7-k2-ram.html', ko: 'brak-mgn', formaga: 'rakna' }
};
function dok(mid, blad){
  return { del: 'Del 3 Förlänga och förkorta', moment: NAMN[mid], blad: blad, arskurs: 7, roll: 'kärna', kalla: 'doc/innehall/k2-d3-forlanga-forkorta-k1.md' };
}
// Bladets alla grupper loggar på momentets löv, i kapitel 2:s store.
function medNod(mid, b){ b.grupper.forEach(function(gr){ gr.logg = LOV[mid]; gr.loggStore = 'k2'; }); return b; }
function sheet(mid, id, grupper){ return medNod(mid, { titel: NAMN[mid], dokument: dok(mid, id), grupper: grupper }); }
function test(mid, grupper){ return medNod(mid, { titel: NAMN[mid] + ', ' + TESTNAMN.test, grupper: grupper }); }

/* ═════════════ MOMENT 1 FÖRLÄNGA BRÅK (# Moment 1) ═════════════ */
function bladen_forlanga(){
  function s(id, gr){ return sheet('forlanga', id, gr); }
  return {
    '1A': function(){ return s('1A', [
      // 1 [dagens blad Förlänga nivå 1; GG 4031, II G33, OO G38]
      gm(R.fMed2, [ fl(4, 5, 2), fl(3, 4, 2), fl(2, 5, 2), fl(5, 9, 2) ]),
      // 2 [dagens blad Förlänga nivå 1; GG 4032, II G34, OO G39]
      gm(R.fMed3, [ fl(2, 9, 3), fl(3, 4, 3), fl(4, 7, 3), fl(3, 10, 3) ]),
      // 3 [dagens blad Förlänga nivå 1; II G19, G20]
      g(R.likv, [ val('2/5', ['3/6', '4/10', '4/7', '2/10', '5/8'], '4/10'), val('2/3', ['3/4', '4/6', '3/5', '5/6', '4/5'], '4/6'),
                  val('1/3', ['1/4', '2/5', '2/6', '3/6', '2/3'], '2/6') ]),
      // 4 [II G30, OO G48, B36]
      g(R.fVilket, [ fak('forlang', 3, 7, 4), fak('forlang', 2, 5, 5), fak('forlang', 5, 6, 6) ])
    ]); },
    '1B': function(){ return s('1B', [
      gm(R.fMed2, [ fl(1, 5, 2), fl(2, 3, 2), fl(3, 7, 2), fl(7, 10, 2) ]),
      gm(R.fMed3, [ fl(5, 8, 3), fl(1, 6, 3), fl(2, 5, 3), fl(5, 7, 3) ]),
      g(R.likv, [ val('6/7', ['6/8', '12/14', '7/8', '5/7', '12/13'], '12/14'), val('3/4', ['3/5', '6/8', '4/6', '9/16', '2/3'], '6/8'),
                  val('4/5', ['5/6', '8/10', '4/10', '8/5', '6/7'], '8/10') ]),
      g(R.fVilket, [ fak('forlang', 4, 9, 5), fak('forlang', 3, 8, 6), fak('forlang', 1, 4, 7) ])
    ]); },
    '2A': function(){ return s('2A', [
      // 1 [GG 4049, II G21]
      g({ rubrik: 'En chokladkaka har 5 rader. Sam äter 2 rader, alltså 2/5 av kakan. Varje rad har 3 rutor. Hur stor del av kakan har Sam ätit, skrivet i femtondelar?' }.rubrik, [ kedja(ta(6, 15)) ]),
      // 2 [GG 4049, OO G38]
      g({ rubrik: 'En tårta är delad i 6 bitar. Ida äter 1 bit, alltså 1/6. Varje bit delas sedan i 4 mindre bitar. Hur stor del har Ida ätit, skrivet i tjugofjärdedelar?' }.rubrik, [ kedja(ta(4, 24)) ]),
      // 3 [II G30, OO B36]
      g({ rubrik: 'Ett bråk förlängs med 4 och blir 12/20. Vilket bråk var det från början?' }.rubrik, [ kedja(en('3/5')) ]),
      // 4 [GG 4032, II G30]
      g({ rubrik: 'Noah förlänger 2/3 med 5. Sedan förlänger han svaret med 2. Vilket tal har 2/3 förlängts med sammanlagt?' }.rubrik, [ kedja(de(10)) ])
    ]); },
    '2B': function(){ return s('2B', [
      g({ rubrik: 'En chokladkaka har 4 rader. Elsa äter 3 rader, alltså 3/4 av kakan. Varje rad har 5 rutor. Hur stor del av kakan har Elsa ätit, skrivet i tjugondelar?' }.rubrik, [ kedja(ta(15, 20)) ]),
      g({ rubrik: 'En pizza är delad i 8 bitar. Omar äter 3 bitar, alltså 3/8. Varje bit delas sedan i 2 mindre bitar. Hur stor del har Omar ätit, skrivet i sextondelar?' }.rubrik, [ kedja(ta(6, 16)) ]),
      g({ rubrik: 'Ett bråk förlängs med 6 och blir 30/42. Vilket bråk var det från början?' }.rubrik, [ kedja(en('5/7')) ]),
      g({ rubrik: 'Lina förlänger 3/4 med 3. Sedan förlänger hon svaret med 4. Vilket tal har 3/4 förlängts med sammanlagt?' }.rubrik, [ kedja(de(12)) ])
    ]); },
    '3A': function(){ return s('3A', [
      // 1 [GG 4041, OO B35]
      gm(R.fStar, [ fl(5, 7, 8, { fore: star(8) }), fl(7, 9, 6, { fore: star(6) }), fl(4, 3, 7, { fore: star(7) }), fl(9, 10, 12, { fore: star(12) }) ])
    ]); },
    '3B': function(){ return s('3B', [
      gm(R.fStar, [ fl(3, 8, 9, { fore: star(9) }), fl(6, 7, 7, { fore: star(7) }), fl(5, 4, 6, { fore: star(6) }), fl(7, 12, 5, { fore: star(5) }) ])
    ]); }
  };
}

/* ═════════════ MOMENT 2 LIKFORMIGA BRÅK (# Moment 2) ═════════════ */
function bladen_likformig(){
  function s(id, gr){ return sheet('likformig', id, gr); }
  return {
    '1A': function(){ return s('1A', [
      // 1 [dagens blad Förlänga nivå 2; GG 4035, II G36, OO G41]
      gm(R.tillN, [ fN(3, 8, 3), fN(5, 6, 5), fN(4, 9, 4) ]),
      // 2 [dagens blad Förlänga nivå 1; OO D9, B37]
      g(R.saknas, [ luc('3/5 = __/20', 12), luc('2/3 = __/12', 8), luc('3/4 = __/20', 15) ]),
      // 3 [II G36, G37, D8]
      gm(R.till12, [ fN(1, 2, 6), fN(2, 3, 4), fN(3, 4, 3), fN(5, 6, 2) ])
    ]); },
    '1B': function(){ return s('1B', [
      gm(R.tillN, [ fN(7, 10, 5), fN(2, 7, 4), fN(3, 5, 9) ]),
      g(R.saknas, [ luc('4/9 = __/27', 12), luc('5/6 = __/24', 20), luc('2/7 = __/21', 6) ]),
      // 3 [OO G41, D9, B37]
      gm(R.till24, [ fN(1, 3, 8), fN(5, 8, 3), fN(3, 4, 6), fN(7, 12, 2) ])
    ]); },
    '2A': function(){ return s('2A', [
      // 1 [II G36, OO G41]
      g({ rubrik: 'En pizza är delad i 8 lika bitar. Ella ska äta 3/4 av pizzan. Hur många bitar ska hon ta?' }.rubrik, [ kedja(de(6, E.bitar)) ]),
      // 2 [II G62, OO G68] — två rutor i samma rad: förlängningen först, sedan decimaltalet (0,6 utan 60/100 fälls)
      g({ rubrik: 'Max har läst 3/5 av en bok. Förläng till hundradelar. Skriv sedan andelen som decimaltal.' }.rubrik, [ hel(kedja([ta(60, 100), de(0.6)])) ]),
      // 3 [QQ 44, II G36]
      g({ rubrik: 'En timme är 60 minuter. Skriv 3/4 timme i sextiondelar av en timme.' }.rubrik, [ kedja(ta(45, 60)) ]),
      // 4 [OO G41, GG 4035]
      g({ rubrik: 'Ett recept behöver 2/3 dl socker. Måttet har bara streck för sjättedels dl. Skriv mängden i sjättedels dl.' }.rubrik, [ kedja(ta(4, 6, E.dl)) ])
    ]); },
    '2B': function(){ return s('2B', [
      g({ rubrik: 'En pizza är delad i 12 lika bitar. Adam ska äta 5/6 av pizzan. Hur många bitar ska han ta?' }.rubrik, [ kedja(de(10, E.bitar)) ]),
      g({ rubrik: 'Nora har sparat 7/20 av pengarna hon behöver. Förläng till hundradelar. Skriv sedan andelen som decimaltal.' }.rubrik, [ hel(kedja([ta(35, 100), de(0.35)])) ]),
      g({ rubrik: 'En timme är 60 minuter. Skriv 2/3 timme i sextiondelar av en timme.' }.rubrik, [ kedja(ta(40, 60)) ]),
      g({ rubrik: 'Ett recept behöver 3/4 dl mjölk. Måttet har bara streck för åttondels dl. Skriv mängden i åttondels dl.' }.rubrik, [ kedja(ta(6, 8, E.dl)) ])
    ]); },
    '3A': function(){ return s('3A', [
      // 1 [dagens blad Förlänga nivå 2; QQ 44]
      gm(R.till60, [ fN(5, 6, 10), fN(7, 10, 6), fN(3, 4, 15) ]),
      // 2 [II G62, D14; OO G68, G69]
      gm(R.hundra, [ fN(4, 25, 4), fN(7, 20, 5), fN(9, 50, 2) ]),
      // 3 [OO D9, B37]
      g(R.saknas, [ luc('7/9 = __/63', 49), luc('5/12 = __/72', 30) ])
    ]); },
    '3B': function(){ return s('3B', [
      gm(R.till60, [ fN(2, 5, 12), fN(1, 3, 20), fN(5, 12, 5) ]),
      gm(R.hundra, [ fN(3, 25, 4), fN(13, 20, 5), fN(7, 50, 2) ]),
      g(R.saknas, [ luc('4/7 = __/56', 32), luc('7/11 = __/77', 49) ])
    ]); }
  };
}

/* ═════════════ MOMENT 3 FÖRKORTA BRÅK (# Moment 3) ═════════════ */
function bladen_forkorta(){
  function s(id, gr){ return sheet('forkorta', id, gr); }
  return {
    '1A': function(){ return s('1A', [
      // 1 [dagens blad Förkorta nivå 1; GG 4033, II G26, OO G44]
      gm(R.kMed2, [ fk(4, 6, 2), fk(4, 14, 2), fk(6, 8, 2), fk(10, 12, 2) ]),
      // 2 [dagens blad Förkorta nivå 1; GG 4034, II G27, OO G45]
      gm(R.kMed5, [ fk(10, 15, 5), fk(15, 20, 5), fk(20, 25, 5), fk(5, 30, 5) ]),
      // 3 [dagens blad Förkorta nivå 1; II D7, OO D8]
      gm(R.kEnkl, [ fk(16, 20, 4), fk(15, 25, 5), fk(24, 30, 6) ]),
      // 4 [dagens blad Förkorta nivå 1]
      g(R.stam, [ stam() ]),
      // 5 [dagens blad Förkorta nivå 1; GG 4048]
      g(R.para, [ para([['4/8', '1/2'], ['6/9', '2/3'], ['9/12', '3/4'], ['4/10', '2/5']], ['2/5', '1/2', '2/3', '3/4']) ])
    ]); },
    '1B': function(){ return s('1B', [
      gm(R.kMed2, [ fk(8, 10, 2), fk(6, 14, 2), fk(14, 16, 2), fk(10, 18, 2) ]),
      gm(R.kMed5, [ fk(35, 40, 5), fk(15, 50, 5), fk(10, 45, 5), fk(25, 35, 5) ]),
      gm(R.kEnkl, [ fk(6, 9, 3), fk(8, 12, 4), fk(9, 15, 3) ]),
      g(R.stam, [ stam() ]),
      g(R.para, [ para([['6/8', '3/4'], ['10/15', '2/3'], ['8/10', '4/5'], ['3/12', '1/4']], ['1/4', '2/3', '3/4', '4/5']) ])
    ]); },
    '2A': function(){ return s('2A', [
      // 1 [GG 4039, GG 4040]
      g({ rubrik: 'I en klass med 24 elever spelar 20 fotboll. Hur stor andel av eleverna spelar fotboll? Svara i enklaste form.' }.rubrik, [ kedja(en('5/6')) ]),
      // 2 [GG 4050, OO B38]
      g({ rubrik: 'Ett band är 30 cm långt. Leo klipper av 12 cm. Hur stor del av bandet klipper han av? Svara i enklaste form.' }.rubrik, [ kedja(en('2/5')) ]),
      // 3 [GG 4039]
      g({ rubrik: 'I en låda finns 40 äpplen. 15 av dem är röda. Hur stor andel är röda? Svara i enklaste form.' }.rubrik, [ kedja(en('3/8')) ]),
      // 4 [GG 4059]
      g({ rubrik: 'En match är 60 minuter. Laget leder i 55 minuter. Under hur stor del av matchen leder laget? Svara i enklaste form.' }.rubrik, [ kedja(en('11/12')) ])
    ]); },
    '2B': function(){ return s('2B', [
      g({ rubrik: 'I en klass med 28 elever spelar 21 innebandy. Hur stor andel av eleverna spelar innebandy? Svara i enklaste form.' }.rubrik, [ kedja(en('3/4')) ]),
      g({ rubrik: 'Ett snöre är 36 cm långt. Mira klipper av 16 cm. Hur stor del av snöret klipper hon av? Svara i enklaste form.' }.rubrik, [ kedja(en('4/9')) ]),
      g({ rubrik: 'I en skål finns 45 päron. 18 av dem är gula. Hur stor andel är gula? Svara i enklaste form.' }.rubrik, [ kedja(en('2/5')) ]),
      g({ rubrik: 'En match är 60 minuter. Laget leder i 36 minuter. Under hur stor del av matchen leder laget? Svara i enklaste form.' }.rubrik, [ kedja(en('3/5')) ])
    ]); },
    '3A': function(){ return s('3A', [
      // 1 [dagens blad Förkorta nivå 2; GG 4051, OO R14]
      gm(R.kLangt, [ fk(16, 40, 8), fk(24, 54, 6), fk(27, 36, 9), fk(48, 60, 12) ]),
      // 2 [dagens blad Förkorta nivå 2; OO R15, R16]
      gm(R.kBland, [ fk(72, 20, 4, { blandad: true }), fk(96, 18, 6, { blandad: true }), fk(63, 36, 9, { blandad: true }) ]),
      // 3 [II G30, OO B39]
      g(R.kVilket, [ fak('forkort', 21, 28, 7), fak('forkort', 30, 45, 15) ]),
      // 4 [GG 4036, OO B40]
      g(R.saknas, [ luc('15/20 = __/4', 3), luc('12/30 = __/5', 2) ]),
      // 5 [dagens blad Förkorta nivå 1; GG 4054]
      g(R.para, [ para([['2/6', '1/3'], ['6/8', '3/4'], ['10/12', '5/6'], ['4/5', '4/5']], ['1/3', '3/4', '4/5', '5/6']) ])
    ]); },
    '3B': function(){ return s('3B', [
      gm(R.kLangt, [ fk(36, 48, 12), fk(40, 72, 8), fk(42, 54, 6), fk(20, 36, 4) ]),
      gm(R.kBland, [ fk(88, 24, 8, { blandad: true }), fk(60, 16, 4, { blandad: true }), fk(84, 36, 12, { blandad: true }) ]),
      g(R.kVilket, [ fak('forkort', 24, 40, 8), fak('forkort', 28, 42, 14) ]),
      g(R.saknas, [ luc('21/28 = __/4', 3), luc('18/27 = __/3', 2) ]),
      // 5 [GG 4048, GG 4054]
      g(R.para, [ para([['3/9', '1/3'], ['12/16', '3/4'], ['10/25', '2/5'], ['14/16', '7/8']], ['1/3', '2/5', '3/4', '7/8']) ])
    ]); }
  };
}

/* ═════════════ MOMENT 4 MINSTA GEMENSAMMA NÄMNARE (# Moment 4) ═════════════ */
function bladen_mgn(){
  function s(id, gr){ return sheet('mgn', id, gr); }
  // "Förläng det ena bråket": bråket med rätt nämnare står utan rutor efter raden (avvikelse 5).
  function ena(t, n, k, annat){ return fl(t, n, k, { efter: OCH + ' ' + annat }); }
  return {
    '1A': function(){ return s('1A', [
      // 1 [II G53, G54; OO G58, G59]
      gm(R.ena, [ ena(1, 2, 4, '3/8'), ena(2, 3, 3, '5/9'), ena(3, 4, 3, '7/12') ]),
      // 2 [dagens blad Förlänga nivå 2; II G56, OO G62, R9]
      gm(R.tva, [].concat(flera([[1, 3, 4], [1, 4, 3]]), flera([[2, 3, 4], [1, 4, 3]]), flera([[3, 4, 3], [1, 6, 2]]))),
      // 3 [OO R9]
      g(R.mgnTal, [ kedja(de(12), '4 och 6:'), kedja(de(24), '6 och 8:'), kedja(de(15), '3 och 5:') ])
    ]); },
    '1B': function(){ return s('1B', [
      gm(R.ena, [ ena(1, 3, 2, '5/6'), ena(3, 5, 2, '7/10'), ena(1, 4, 2, '5/8') ]),
      gm(R.tva, [].concat(flera([[2, 5, 4], [1, 4, 5]]), flera([[3, 10, 2], [1, 4, 5]]), flera([[2, 3, 5], [1, 5, 3]]))),
      g(R.mgnTal, [ kedja(de(18), '6 och 9:'), kedja(de(20), '4 och 10:'), kedja(de(14), '2 och 7:') ])
    ]); },
    '2A': function(){ return s('2A', [
      // 1 [GG 4057, II G55]
      g({ rubrik: 'Mia äter 1/3 av en pizza och Ali äter 1/4 av en likadan pizza. Skriv båda delarna i tolftedelar.' }.rubrik, [ kedja([ta(4, 12), med(ta(3, 12), OCH)]) ]),
      // 2 [OO R9]
      g({ rubrik: 'En kaka ska delas i lika stora bitar så att både 1/2 och 1/5 av kakan blir hela bitar. Hur många bitar blir det minst?' }.rubrik, [ kedja(de(10, E.bitar)) ]),
      // 3 [OO R10, GG 4056]
      g({ rubrik: 'Skriv 1/2, 2/3 och 3/4 med minsta gemensamma nämnare.' }.rubrik, [ kedja([ex('6/12'), med(ex('8/12'), ','), med(ex('9/12'), OCH)]) ]),
      // 4 [II G55, OO G60]
      g({ rubrik: 'Saga springer 3/4 km och Leo springer 5/6 km. Skriv båda sträckorna i tolftedels km.' }.rubrik, [ kedja([ta(9, 12), med(ta(10, 12, E.km), OCH)]) ])
    ]); },
    '2B': function(){ return s('2B', [
      g({ rubrik: 'Ebba äter 1/2 av en tårta och Nils äter 1/3 av en likadan tårta. Skriv båda delarna i sjättedelar.' }.rubrik, [ kedja([ta(3, 6), med(ta(2, 6), OCH)]) ]),
      g({ rubrik: 'En kaka ska delas i lika stora bitar så att både 1/4 och 1/6 av kakan blir hela bitar. Hur många bitar blir det minst?' }.rubrik, [ kedja(de(12, E.bitar)) ]),
      g({ rubrik: 'Skriv 1/3, 1/6 och 3/4 med minsta gemensamma nämnare.' }.rubrik, [ kedja([ex('4/12'), med(ex('2/12'), ','), med(ex('9/12'), OCH)]) ]),
      g({ rubrik: 'Alva cyklar 2/3 mil och Isak cyklar 4/5 mil. Skriv båda sträckorna i femtondels mil.' }.rubrik, [ kedja([ta(10, 15), med(ta(12, 15, E.mil), OCH)]) ])
    ]); },
    '3A': function(){ return s('3A', [
      // 1 [OO R9, GG 4073]
      gm(R.tva, [].concat(flera([[5, 6, 4], [3, 8, 3]]), flera([[4, 9, 4], [5, 12, 3]]))),
      // 2 [OO R10, GG 4056]
      gm(R.tre, [].concat(flera([[1, 2, 6], [1, 3, 4], [1, 4, 3]]), flera([[3, 4, 6], [5, 6, 4], [7, 8, 3]])))
    ]); },
    '3B': function(){ return s('3B', [
      gm(R.tva, [].concat(flera([[7, 10, 3], [4, 15, 2]]), flera([[5, 8, 3], [7, 12, 2]]))),
      gm(R.tre, [].concat(flera([[2, 3, 4], [1, 4, 3], [5, 6, 2]]), flera([[1, 6, 12], [3, 8, 9], [2, 9, 8]])))
    ]); }
  };
}

/* ═════════════ TESTEN: "<Momentet>, Test 1" (innehållsfilen, "## <Moment>, Test 1") ═════════════ */
var TEST = {
  'forlanga1': function(){ return test('forlanga', [
    // 1 [GG 4031, OO G38]
    gm(R.fMed4, [ fl(3, 5, 4), fl(5, 8, 4) ]),
    // 2 [II G30, OO G48]
    g(R.fVilketT, [ fak('forlang', 2, 7, 5) ]),
    // 3 [II G19, G20]
    g(R.likv, [ val('3/8', ['6/16', '4/9', '6/8', '3/16', '9/16'], '6/16') ])
  ]); },
  'likformig1': function(){ return test('likformig', [
    // 1 [GG 4035, OO G41]
    gm(R.tillN, [ fN(5, 9, 5), fN(3, 7, 6) ]),
    // 2 [OO D9]
    g(R.saknas, [ luc('4/5 = __/35', 28) ]),
    // 3 [II G36]
    g({ rubrik: 'En pizza är delad i 10 lika bitar. Sara ska äta 3/5 av pizzan. Hur många bitar ska hon ta?' }.rubrik, [ kedja(de(6, E.bitar)) ])
  ]); },
  'forkorta1': function(){ return test('forkorta', [
    // 1 [GG 4033, II D7]
    gm(R.kEnklT, [ fk(9, 12, 3), fk(18, 45, 9) ]),
    // 2 [GG 4039]
    g({ rubrik: 'I en klass med 36 elever har 27 en cykel. Hur stor andel av eleverna har en cykel? Svara i enklaste form.' }.rubrik, [ kedja(en('3/4')) ])
  ]); },
  'mgn1': function(){ return test('mgn', [
    // 1 [II G56, OO R9]
    gm(R.tva, [].concat(flera([[1, 2, 7], [2, 7, 2]]), flera([[3, 8, 3], [1, 6, 4]]))),
    // 2 [OO R9]
    g(R.mgnTal, [ kedja(de(30), '6 och 10:') ])
  ]); }
};
var TESTER = MID.map(function(mid){ return { id: TESTID[mid], titel: NAMN[mid] + ', ' + TESTNAMN.test, moment: ID[mid] }; });

/* ── KONTROLL NÄR FILEN LADDAS: varje grupp på momentets löv, och inget led godtar ett svar utan förlängning eller
   förkortning (ingen värde-lik bråkruta, form 'brak'). ── */
function kolla(mid, namn, bl0){
  bl0.grupper.forEach(function(gr, i){
    if(gr.logg !== LOV[mid] || gr.loggStore !== 'k2') throw new Error('blad-k2-d3-moment: ' + NAMN[mid] + ' ' + namn + ' uppgift ' + (i + 1) + ' har fel löv');
    gr.rader.forEach(function(r){
      (r.led || []).forEach(function(l){ if(l.form === 'brak') throw new Error('blad-k2-d3-moment: ' + NAMN[mid] + ' ' + namn + ' uppgift ' + (i + 1) + ' har en värde-lik bråkruta'); });
    });
  });
}
function moment(mid, B){
  Object.keys(B).forEach(function(nyckel){ kolla(mid, nyckel, B[nyckel]()); });
  /* Märket ur taxonomin (Momentsida.horisontLov på lövet): Minsta gemensamma nämnare har ak8 mål, de andra ak7 mål. */
  var MO = { titel: NAMN[mid], varianter: ['A', 'B'], roll: 'karna', nod: LOV[mid],
             nivaPrefix: 'k2d3', nivaId: ID[mid], nivaKrav: { andel: 0.8 },
             blad: [1, 2, 3].map(function(n){ return { nr: n, titel: BLADNAMN[n] }; }) };
  return {
    MOMENT: MO,
    blad: function(bid){ var f = B[String(bid || '').toUpperCase()]; return f ? f() : null; },
    idn: function(){ return Object.keys(B); },
    drill: DRILL[mid]
  };
}
Object.keys(TEST).forEach(function(id){ var mid = MID.filter(function(m){ return TESTID[m] === id; })[0]; kolla(mid, id, TEST[id]()); });

/* ── SPÄRRENS GAMLA NYCKLAR → de nya momentens Blad 3, generöst, bara tillägg. Dagens flikar hade två nivåer
   (brak3_naddNiva2_<flik> = nivå 2 öppen). Förlängas nivå 2 (till nämnaren som står, till 60, två bråk till minsta
   gemensamma nämnare) står nu i Likformiga bråk och Minsta gemensamma nämnare; Förlänga bråk Blad 3 följer med.
   Förkortas nivå 2 står i Förkorta bråk Blad 3. ── */
var OVERSATT = [ { gammal: 'brak3_naddNiva2_forlanga', moment: ['forlanga', 'likformig', 'mgn'] },
                 { gammal: 'brak3_naddNiva2_forkorta', moment: ['forkorta'] } ];
function oversattSparren(){
  try {
    var ls = W.localStorage; if(!ls) return;
    OVERSATT.forEach(function(o){
      if(ls.getItem(o.gammal) !== '1') return;
      o.moment.forEach(function(mid){
        var ny = 'k2d3_naddNiva3_' + ID[mid];
        if(ls.getItem(ny) !== '1') ls.setItem(ny, '1');
      });
    });
  } catch(e){}
}
oversattSparren();

/* ── DE GAMLA ADRESSERNA: index.html?visa=uppgift:<n>[:<grupp>] (dagens två Öva-flikar i ordning, nivån i
   brak3_niva_<flik>) → bladet där de flesta av flikens uppgifter står nu (innehållsfilen, "Flyttat"):
     1 Förlänga nivå 1 (15: 8 i Förlänga bråk Blad 1A, 3 i Likformiga bråk Blad 1A, 4 tecken till d4) → Förlänga bråk Blad 1
     1 Förlänga nivå 2 (8: 3 i Likformiga bråk Blad 1A, 3 i Blad 3A, 2 i Minsta gemensamma nämnare Blad 1A)
                                                              → Likformiga bråk Blad 1 (lika många i Blad 3; Blad 1 är öppet)
     2 Förkorta nivå 1 (13, alla i Förkorta bråk Blad 1A) → Förkorta bråk Blad 1
     2 Förkorta nivå 2 (7, alla i Förkorta bråk Blad 3A) → Förkorta bråk Blad 3
   niva: elevens nivå i fliken (1 eller 2); utan den läses brak3_niva_<flik>, annars nivå 1. ── */
var GAMLA = { 1: { flik: 'forlanga', 1: { moment: ID.forlanga, blad: 1 }, 2: { moment: ID.likformig, blad: 1 } },
              2: { flik: 'forkorta', 1: { moment: ID.forkorta, blad: 1 }, 2: { moment: ID.forkorta, blad: 3 } } };
function gammalAdress(visa, niva){
  var m = /^uppgift:(\d+)(?::\d+)?$/i.exec(String(visa || ''));
  var g0 = m && GAMLA[m[1]];
  if(!g0) return null;
  if(niva == null){ try { niva = W.localStorage && W.localStorage.getItem('brak3_niva_' + g0.flik) === '2' ? 2 : 1; } catch(e){ niva = 1; } }
  var mal = g0[niva === 2 || niva === '2' ? 2 : 1];
  return { moment: mal.moment, blad: mal.blad + 'A' };
}

W.BLAD_K2_FF_FORLANGA  = moment('forlanga', bladen_forlanga());
W.BLAD_K2_FF_LIKFORMIG = moment('likformig', bladen_likformig());
W.BLAD_K2_FF_FORKORTA  = moment('forkorta', bladen_forkorta());
W.BLAD_K2_FF_MGN       = moment('mgn', bladen_mgn());
W.BLAD_K2_FF = {
  ID: ID, LOV: LOV, NAMN: NAMN,
  momenten: function(){ return [W.BLAD_K2_FF_FORLANGA, W.BLAD_K2_FF_LIKFORMIG, W.BLAD_K2_FF_FORKORTA, W.BLAD_K2_FF_MGN]; },
  TESTER: TESTER,
  test: function(id){ var fn = TEST[String(id || '')]; return fn ? fn() : null; },
  idn: function(){ return Object.keys(TEST); },
  GAMLA: GAMLA, gammalAdress: gammalAdress, oversattSparren: oversattSparren
};
})();
