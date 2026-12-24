/* blad-k2-d6-moment.js — BRÅK D6 MULTIPLIKATION MED BRÅK I K1-FORMATET (åk 7, kapitel 2 Bråk, delkapitel 6). Order Joachim
   2026-12-23, "Bygg om Bråk d6 i k1-formatet", som d1–d5: ett moment (beslut A), Blad 1–3 i A och B och
   "Multiplikation med bråk, Test 1".
     Multiplikation med bråk  (moment-id mb-mult)  lövet brak-mult-rakna:rakna  kärna i åk 7, metodträning multBrakEngine
   Blad 1 Metod (A och B), Blad 2 Lästal, Blad 3 Svårare. Förkorta innan multiplikation (brak-mult-forkorta:rakna, åk 8)
   ingår inte: lövet och multForkortaEngine står kvar orörda i åttan. Dagens Stora tal (förkorta korsvis, Joachims tal
   2026-10-25 och 10-26) står under "Inte med" i innehållsfilen och i doc/KO.md, och datan står kvar i blad-k2-d6.js tills
   åttan har tagit dem.
   INNEHÅLLET: doc/innehall/k2-d6-mult-brak-k1.md (innehållschatten, kontrollräknad av ramverkschatten 2026-12-23),
   ordagrant: uppgifterna, facit och rutorna. Kommentaren säger varifrån uppgiften kommer ("dagens" = flyttad ur
   blad-k2-d6.js, hakparentesen är förlagan). Ändra innehållsfilen först, sedan här.
   SVARSRADERNA (bladkärnan b, blad-karna-b.js; dagens d6-rader, flyttade dit, inga nya radtyper):
     mulHeltal   heltal · bråk med mellanledet (h · t)/n = (ht)/n och svaret i enklaste form, över 1 i blandad form, rättat
                 exakt (heltal, täljare och nämnare var för sig, provaBrak5), så att 6/15 underkänns där 2/5 krävs.
     mulAndel    andel av ett antal med mellanledet (t · N)/n = (tN)/n; svaret är ett heltal (en talruta).
     mulBrak     bråk · bråk och "av" med mellanledet (t · t)/(n · n) = (tt)/(nn) och svaret som mulHeltal.
     mulEkvation "Vilket tal ska stå istället för x?": x i enklaste form, över 1 i blandad form.
     brakSvar    blandad form · blandad form (uttrycket och svaret) och lästalens "Svar: ▢ kg" (rubriken är lästalet).
     flerled     lästal med heltalssvar: den vanliga talrutan med enheten (som d5:s minuter).
     valruta     knappraden Sant / Falskt per produkt (som d4): dagens "Markera alla …" med flera rätta.
   LOGGNINGEN: varje grupp loggar på momentets löv brak-mult-rakna:rakna i kapitel 2:s store (loggStore 'k2' → MasteryK2):
   andel av antal som i dag, bråk · bråk och "av" (förr brak-mult-forkorta:rakna i dagens talbank) flyttade hit.
   SPÄRREN: NivaRad (k2d6_naddNiva<n>_mb-mult), Blad 1 och 2 alltid öppna, Blad 3 vid 80 % rätta rutor på Blad 2. DE
   GAMLA NYCKLARNA (brak6_naddNiva2_<flik>, nivå 2 i dagens fyra Öva-flikar) öppnar Blad 3, generöst, bara tillägg.
   DE GAMLA ADRESSERNA (index.html?visa=uppgift:<n>, dagens Öva-flikar i ordning, med elevens nivå i brak6_niva_<flik>):
   bladet där de flesta av flikens uppgifter står nu; Stora tal leder till momentsidan.
   EVIDENSEN: dagens blad loggade inte (blad-k2-d6.js har ingen loggning, bara talbanken som k2-ramens test läser); ingen
   post att flytta.
   METODTRÄNINGEN: lövets befintliga drill i k2-ramen (multBrakEngine, ?ko=brak-mult-rakna&formaga=rakna), oförändrad.
   Node + webbläsare. Ingen nätväg. */
(function(){
'use strict';
var W = typeof window !== 'undefined' ? window : global;

/* ── RÄKNA MED BRÅK (exakt, heltal) ── */
function gcd(a, b){ a = Math.abs(a); b = Math.abs(b); while(b){ var t = b; b = a % b; a = t; } return a || 1; }
function red(t, n){ var g = gcd(t, n); return { t: t / g, n: n / g }; }
// Kanonisk (enklaste) blandad form av t/n, t ≥ 0: { hel, t, n }; heltal → { hel, t: 0, n: 1 }.
function kanonisk(t, n){
  var r = red(t, n), hel = Math.floor(r.t / r.n), rest = r.t - hel * r.n;
  return rest === 0 ? { hel: hel, t: 0, n: 1 } : { hel: hel, t: rest, n: r.n };
}
// En faktor i texten: "3", "3/4", "1 3/4" → exakt bråk.
function termVarde(s){
  var m;
  if((m = /^(\d+) (\d+)\/(\d+)$/.exec(s))) return { t: +m[1] * +m[3] + +m[2], n: +m[3] };
  if((m = /^(\d+)\/(\d+)$/.exec(s))) return { t: +m[1], n: +m[2] };
  if((m = /^(\d+)$/.exec(s))) return { t: +m[1], n: 1 };
  throw new Error('blad-k2-d6-moment: okänd faktor "' + s + '"');
}
// Produkten "2/3 · 2", "1/2 av 1/2", "1 1/2 · 2 1/3" → exakt bråk.
function produkt(u){
  return String(u).trim().split(/ (?:·|av) /).reduce(function(v, f){ var x = termVarde(f.trim()); return red(v.t * x.t, v.n * x.n); }, { t: 1, n: 1 });
}
function lika(a, b){ return a.t * b.n === b.t * a.n; }
function mixedText(o){ return o.t === 0 ? '' + o.hel : (o.hel ? o.hel + ' ' : '') + o.t + '/' + o.n; }
// Svarstexten ("2 2/11", "1/9", "10") → { hel, t, n }; svaret måste stå i enklaste form, över 1 i blandad form.
function svarAv(s){
  var v = termVarde(s), k = kanonisk(v.t, v.n);
  if(mixedText(k) !== s) throw new Error('blad-k2-d6-moment: svaret "' + s + '" står inte i enklaste form (' + mixedText(k) + ')');
  return k;
}

/* ── BYGGSTENAR (dagens d6-rader) ── */
// Heltal · bråk: h · t/n = (h · t)/n = (ht)/n = svaret.
function hb(h, t, n, s){ return { typ: 'mulHeltal', h: h, t: t, n: n, svar: svarAv(s) }; }
// Andel av ett antal: t/n av N = (t · N)/n = (tN)/n = svaret (heltal).
function an(t, n, N, s){ return { typ: 'mulAndel', t: t, n: n, N: N, svar: svarAv(String(s)) }; }
// Bråk · bråk: t1/n1 · t2/n2 = (t1 · t2)/(n1 · n2) = (t1t2)/(n1n2) = svaret.
function bb(t1, n1, t2, n2, s){ return { typ: 'mulBrak', t1: t1, n1: n1, t2: t2, n2: n2, svar: svarAv(s) }; }
// "Av": t1/n1 av t2/n2, samma uträkning som produkten.
function av(t1, n1, t2, n2, s){ var r = bb(t1, n1, t2, n2, s); r.ord = 'av'; return r; }
// Blandad form · blandad form: uttrycket och svaret.
function bl(u, s){ return { typ: 'brakSvar', uttryck: u, svar: svarAv(s) }; }
// "Vilket tal ska stå istället för x?": ekvationen och x.
function ek(u, s){ return { typ: 'mulEkvation', uttryck: u, svar: svarAv(s) }; }
// Knappraden Sant / Falskt per produkt (som d4); produkten på bokstavens rad.
var SF = [{ alt: 'Sant' }.alt, { alt: 'Falskt' }.alt];
function sf(u, ratt){ return { typ: 'valruta', matte: true, fraga: u, alt: SF, ratt: [ratt === 'S' ? SF[0] : SF[1]] }; }
// Lästalets "Svar: ▢ kg" (kontroll: facits räkning, prövas när filen laddas; ritas inte).
function ls(s, enhet, kontroll){ return { typ: 'brakSvar', svar: svarAv(s), enhet: enhet, kontroll: kontroll }; }
// Lästal med heltalssvar i den vanliga talrutan, enheten efter rutan.
function tal(v, enhet, kontroll){ return { typ: 'flerled', led: [ { form: 'decimal', svar: v, enhet: enhet } ], kontroll: kontroll }; }
function g(rubrik, rader){ return { rubrik: rubrik, rader: rader }; }
// Grupp med Sant / Falskt och villkoret (prövas när filen laddas): över ett bråk, eller mellan två.
function gs(rubrik, villkor, rader){ return { rubrik: rubrik, villkor: villkor, rader: rader }; }

/* ── ELEVTEXT som fält (elevtext-låset ser fältnamnen) ── */
var NAMN = { mult: { titel: 'Multiplikation med bråk' }.titel };
var BLADNAMN = { 1: { titel: 'Metod (A och B)' }.titel, 2: { titel: 'Lästal' }.titel, 3: { titel: 'Svårare' }.titel };
var TESTNAMN = { test: { titel: 'Test 1' }.titel };
var R = {
  hel1:   { rubrik: 'Multiplicera heltalet med täljaren, nämnaren står kvar. Beräkna.' }.rubrik,
  andel1: { rubrik: 'Beräkna andelen av antalet. Multiplicera täljaren med antalet, dela med nämnaren.' }.rubrik,
  over1:  { rubrik: 'Vilka av produkterna är större än 1? Välj sant eller falskt för varje produkt.' }.rubrik,
  bb1:    { rubrik: 'Täljare gånger täljare, nämnare gånger nämnare. Beräkna.' }.rubrik,
  av1:    { rubrik: 'Hur mycket är …? "Av" betyder gånger.' }.rubrik,
  over35: { rubrik: 'Vilka av produkterna är större än 3/5? Välj sant eller falskt för varje produkt.' }.rubrik,
  over23: { rubrik: 'Vilka av produkterna är större än 2/3? Välj sant eller falskt för varje produkt.' }.rubrik,
  bl1:    { rubrik: 'Skriv om till bråkform först. Multiplicera tal i blandad form.' }.rubrik,
  ber:    { rubrik: 'Beräkna.' }.rubrik,
  andel:  { rubrik: 'Beräkna andelen av antalet.' }.rubrik,
  mellan: { rubrik: 'Vilka av produkterna är mellan 0,5 och 1? Välj sant eller falskt för varje produkt.' }.rubrik,
  av:     { rubrik: 'Hur mycket är …?' }.rubrik,
  x:      { rubrik: 'Vilket tal ska stå istället för x?' }.rubrik,
  bl:     { rubrik: 'Multiplicera tal i blandad form.' }.rubrik
};
var L = {
  a1: { rubrik: 'En påse innehåller 3/4 kg godis. Hur mycket godis är det i 6 påsar?' }.rubrik,
  a2: { rubrik: 'Av skolans 240 elever åker 5/8 buss till skolan. Hur många elever åker buss?' }.rubrik,
  a3: { rubrik: 'I en sats bullar ska det vara 2/3 dl socker. Lisa gör en halv sats. Hur mycket socker behöver hon?' }.rubrik,
  a4: { rubrik: 'Ett rep är 2 1/2 m långt. Hur långt är 3/5 av repet?' }.rubrik,
  b1: { rubrik: 'En flaska rymmer 2/5 liter. Hur mycket rymmer 7 flaskor?' }.rubrik,
  b2: { rubrik: 'Ali har 360 kr. Han använder 3/4 av pengarna till en jacka. Hur mycket kostar jackan?' }.rubrik,
  b3: { rubrik: 'I en sås ska det vara 3/4 dl grädde. Omar gör 2/3 av satsen. Hur mycket grädde behöver han?' }.rubrik,
  b4: { rubrik: 'En planka är 3 1/3 m lång. Hur långt är 3/5 av plankan?' }.rubrik,
  t3: { rubrik: 'En stig är 4 1/2 km lång. Hur långt är 2/3 av stigen?' }.rubrik
};
var E = { kg: { enhet: 'kg' }.enhet, elever: { enhet: 'elever' }.enhet, dl: { enhet: 'dl' }.enhet, m: { enhet: 'm' }.enhet,
          liter: { enhet: 'liter' }.enhet, kr: { enhet: 'kr' }.enhet, km: { enhet: 'km' }.enhet };
// Villkoren för Sant / Falskt (filens rubriker): större än 1, 3/5 eller 2/3; mellan 0,5 och 1.
var V = { over1: { over: { t: 1, n: 1 } }, over35: { over: { t: 3, n: 5 } }, over23: { over: { t: 2, n: 3 } },
          mellan: { mellan: [{ t: 1, n: 2 }, { t: 1, n: 1 }] } };

var LOV = 'brak-mult-rakna:rakna', ID = 'mb-mult', TESTID = 'mult1';
var DRILL = { sida: 'ak7-k2-ram.html', ko: 'brak-mult-rakna', formaga: 'rakna' };
function dok(blad){
  return { del: 'Del 6 Multiplikation med bråk', moment: NAMN.mult, blad: blad, arskurs: 7, roll: 'kärna', kalla: 'doc/innehall/k2-d6-mult-brak-k1.md' };
}
// Bladets alla grupper loggar på momentets löv, i kapitel 2:s store.
function medNod(b){ b.grupper.forEach(function(gr){ gr.logg = LOV; gr.loggStore = 'k2'; }); return b; }
function sheet(id, grupper){ return medNod({ titel: NAMN.mult, dokument: dok(id), grupper: grupper }); }

/* ═════════════ MOMENT 1 MULTIPLIKATION MED BRÅK (# Moment 1) ═════════════ */
var BLAD = {
  '1A': function(){ return sheet('1A', [
    // 1 [dagens blad Heltal · bråk blad 1; RR B5:7, B6:6]
    g(R.hel1, [ hb(6, 4, 11, '2 2/11'), hb(5, 3, 4, '3 3/4'), hb(3, 7, 8, '2 5/8'), hb(3, 5, 9, '1 2/3') ]),
    // 2 [dagens blad Heltal · bråk blad 1; II G42, OO G20, QQ 38, RR B6:1]
    g(R.andel1, [ an(3, 4, 80, 60), an(2, 3, 24, 16), an(4, 5, 200, 160), an(2, 7, 210, 60) ]),
    // 3 [dagens blad Heltal · bråk blad 1; RR B5:15] ("Markera alla" → sant eller falskt)
    gs(R.over1, V.over1, [ sf('2/3 · 2', 'S'), sf('3/17 · 5', 'F'), sf('7 · 1/8', 'F'), sf('5 · 2/9', 'S'), sf('9/20 · 2', 'F'), sf('5/36 · 7', 'F') ]),
    // 4 [dagens blad Bråk · bråk blad 1; RR B5:4, B5:5]
    g(R.bb1, [ bb(1, 6, 2, 3, '1/9'), bb(3, 5, 2, 5, '6/25'), bb(6, 7, 1, 4, '3/14'), bb(3, 4, 3, 7, '9/28') ]),
    // 5 [dagens blad Bråk · bråk blad 1; RR B6:9, B6:10]
    g(R.av1, [ av(1, 2, 1, 2, '1/4'), av(1, 3, 1, 2, '1/6'), av(1, 3, 1, 4, '1/12') ]),
    // 6 [dagens blad Bråk · bråk blad 1; RR B5:13] ("Markera alla" → sant eller falskt)
    gs(R.over35, V.over35, [ sf('1/4 · 3/5', 'F'), sf('8/9 · 3/5', 'F'), sf('9/4 · 3/5', 'S'), sf('3/5 · 6/5', 'S'), sf('3/5 · 9/10', 'F'), sf('5/5 · 3/5', 'F') ]),
    // 7 [dagens blad Blandad form blad 1; RR B5:8, B5:16]
    g(R.bl1, [ bl('3 4/7 · 2 4/5', '10'), bl('1 1/2 · 2 1/3', '3 1/2'), bl('2 1/4 · 1 2/3', '3 3/4'), bl('1 3/5 · 3 1/2', '5 3/5') ])
  ]); },
  '1B': function(){ return sheet('1B', [
    // 1 [RR B5:7, B6:6]
    g(R.hel1, [ hb(3, 3, 10, '9/10'), hb(5, 3, 8, '1 7/8'), hb(2, 5, 7, '1 3/7'), hb(4, 2, 9, '8/9') ]),
    // 2 [II G42, OO G20, QQ 38, RR B6:1]
    g(R.andel1, [ an(2, 5, 60, 24), an(3, 8, 40, 15), an(5, 6, 300, 250), an(3, 7, 140, 60) ]),
    // 3 [RR B5:15]
    gs(R.over1, V.over1, [ sf('3/4 · 2', 'S'), sf('2/9 · 4', 'F'), sf('6 · 1/5', 'S'), sf('3 · 2/7', 'F'), sf('7/15 · 2', 'F'), sf('4/25 · 7', 'S') ]),
    // 4 [RR B5:4, B5:5]
    g(R.bb1, [ bb(2, 3, 4, 5, '8/15'), bb(1, 2, 5, 6, '5/12'), bb(5, 8, 3, 7, '15/56'), bb(2, 5, 4, 9, '8/45') ]),
    // 5 [RR B6:9, B6:10]
    g(R.av1, [ av(1, 4, 1, 2, '1/8'), av(1, 5, 1, 3, '1/15'), av(2, 3, 1, 5, '2/15') ]),
    // 6 [RR B5:13]
    gs(R.over23, V.over23, [ sf('1/3 · 2/3', 'F'), sf('7/8 · 2/3', 'F'), sf('5/4 · 2/3', 'S'), sf('2/3 · 3/2', 'S'), sf('2/3 · 11/10', 'S'), sf('4/4 · 2/3', 'F') ]),
    // 7 [RR B5:8, B5:16]
    g(R.bl1, [ bl('1 1/4 · 2 2/3', '3 1/3'), bl('2 1/2 · 1 3/5', '4'), bl('1 2/3 · 1 1/2', '2 1/2'), bl('3 1/3 · 1 1/4', '4 1/6') ])
  ]); },
  '2A': function(){ return sheet('2A', [
    g(L.a1, [ ls('4 1/2', E.kg, '6 · 3/4') ]),          // 1 [RR B5:7, B6:6]
    g(L.a2, [ tal(150, E.elever, '5/8 av 240') ]),      // 2 [QQ 38, PP 3406]
    g(L.a3, [ ls('1/3', E.dl, '1/2 · 2/3') ]),          // 3 [RR B6:9, B6:10]
    g(L.a4, [ ls('1 1/2', E.m, '3/5 · 5/2') ])          // 4 [RR B6:11, B6:12]
  ]); },
  '2B': function(){ return sheet('2B', [
    g(L.b1, [ ls('2 4/5', E.liter, '7 · 2/5') ]),       // 1 [RR B5:7, B6:6]
    g(L.b2, [ tal(270, E.kr, '3/4 av 360') ]),          // 2 [QQ 38, PP 3406]
    g(L.b3, [ ls('1/2', E.dl, '2/3 · 3/4') ]),          // 3 [RR B6:9, B6:10]
    g(L.b4, [ tal(2, E.m, '3/5 · 10/3') ])              // 4 [RR B6:11, B6:12] (vanlig talruta)
  ]); },
  '3A': function(){ return sheet('3A', [
    // 1 [dagens blad Heltal · bråk blad 2; RR B5:15]
    g(R.ber, [ hb(9, 5, 7, '6 3/7'), hb(6, 5, 11, '2 8/11'), hb(12, 4, 5, '9 3/5') ]),
    // 2 [dagens blad Heltal · bråk blad 2; OO B22, B24]
    g(R.andel, [ an(5, 7, 560, 400), an(7, 9, 8118, 6314), an(5, 12, 480, 200) ]),
    // 3 [dagens blad Heltal · bråk blad 2; RR B5:15] ("Markera alla" → sant eller falskt)
    gs(R.mellan, V.mellan, [ sf('2/7 · 2', 'S'), sf('3/13 · 2', 'F'), sf('5/33 · 7', 'F'), sf('9 · 5/91', 'F'), sf('12 · 5/121', 'F') ]),
    // 4 [dagens blad Bråk · bråk blad 2; RR B5:13, B5:14]
    g(R.ber, [ bb(6, 7, 11, 7, '1 17/49'), bb(7, 9, 10, 11, '70/99'), bb(5, 3, 7, 9, '1 8/27'), bb(7, 2, 9, 17, '1 29/34') ]),
    // 5 [dagens blad Bråk · bråk blad 2; RR B6:9, B6:10]
    g(R.av, [ av(3, 5, 1, 4, '3/20'), av(2, 9, 3, 4, '1/6'), av(3, 8, 2, 5, '3/20') ]),
    // 6 [dagens blad Bråk · bråk blad 2; OO G25, QQ 46]
    g(R.x, [ ek('6/7 · x = 1', '1 1/6'), ek('5/3 · x = 5', '3'), ek('4/9 · x = 1', '2 1/4'), ek('3/16 · x = 3/8', '2'), ek('3/25 · x = 3/5', '5'), ek('x · 8 = 2', '1/4') ]),
    // 7 [dagens blad Blandad form blad 2; RR B5:16]
    g(R.bl, [ bl('2 5/6 · 3 3/4', '10 5/8'), bl('4 1/3 · 2 2/5', '10 2/5'), bl('3 2/7 · 1 3/4', '5 3/4'), bl('2 3/8 · 4 1/2', '10 11/16') ])
  ]); },
  '3B': function(){ return sheet('3B', [
    // 1 [RR B5:15]
    g(R.ber, [ hb(8, 5, 9, '4 4/9'), hb(7, 4, 11, '2 6/11'), hb(10, 3, 4, '7 1/2') ]),
    // 2 [OO B22, B24]
    g(R.andel, [ an(7, 8, 640, 560), an(4, 9, 3600, 1600), an(7, 12, 360, 210) ]),
    // 3 [RR B5:15]
    gs(R.mellan, V.mellan, [ sf('2/9 · 3', 'S'), sf('3/7 · 3', 'F'), sf('2/11 · 5', 'S'), sf('4 · 2/17', 'F'), sf('3 · 7/40', 'S') ]),
    // 4 [RR B5:13, B5:14]
    g(R.ber, [ bb(5, 7, 9, 8, '45/56'), bb(4, 3, 5, 7, '20/21'), bb(7, 4, 5, 6, '1 11/24'), bb(9, 5, 4, 7, '1 1/35') ]),
    // 5 [RR B6:9, B6:10]
    g(R.av, [ av(2, 3, 3, 5, '2/5'), av(3, 4, 2, 7, '3/14'), av(5, 6, 3, 10, '1/4') ]),
    // 6 [OO G25, QQ 46]
    g(R.x, [ ek('3/5 · x = 1', '1 2/3'), ek('7/4 · x = 7', '4'), ek('5/8 · x = 1', '1 3/5'), ek('2/15 · x = 2/5', '3'), ek('4/21 · x = 4/7', '3'), ek('x · 6 = 3', '1/2') ]),
    // 7 [RR B5:16]
    g(R.bl, [ bl('2 1/6 · 1 3/5', '3 7/15'), bl('3 1/4 · 2 2/3', '8 2/3'), bl('4 1/2 · 1 2/7', '5 11/14'), bl('1 5/8 · 2 2/5', '3 9/10') ])
  ]); }
};
// Multiplikation med bråk, Test 1 (filens "## Multiplikation med bråk, Test 1").
function TEST1(){ return medNod({ titel: NAMN.mult + ', ' + TESTNAMN.test, grupper: [
  g(R.ber, [ hb(7, 2, 9, '1 5/9'), bb(2, 3, 3, 8, '1/4'), bl('1 1/2 · 2 2/3', '4') ]),   // 1 [RR B5:7, B5:4]
  g(R.andel, [ an(3, 5, 45, 27) ]),                                                       // 2 [QQ 38]
  g(L.t3, [ tal(3, E.km, '2/3 · 9/2') ])                                                  // 3 [RR B6:11]
] }); }
var TEST = { mult1: TEST1 };
var TESTER = [ { id: TESTID, titel: NAMN.mult + ', ' + TESTNAMN.test, moment: ID } ];

/* ── KONTROLL NÄR FILEN LADDAS: varje grupp på momentets löv; varje svar räknat om ur raden (heltal · bråk, andel av
   antal, bråk · bråk, "av", blandad form, x genom insättning, lästalets räkning) och i enklaste form; andel av antal ger
   heltal; Sant / Falskt mot gruppens villkor, och varje sådan uppgift har både sanna och falska. ── */
function kolla(namn, bl0){
  function fel(i, s){ throw new Error('blad-k2-d6-moment: ' + namn + ' uppgift ' + (i + 1) + ': ' + s); }
  bl0.grupper.forEach(function(gr, i){
    if(gr.logg !== LOV || gr.loggStore !== 'k2') fel(i, 'fel löv');
    var sanna = 0, falska = 0;
    gr.rader.forEach(function(r){
      var sv = r.svar && r.svar.hel != null ? { t: r.svar.hel * r.svar.n + r.svar.t, n: r.svar.n } : null;
      if(r.typ === 'mulHeltal'){ if(!lika({ t: r.h * r.t, n: r.n }, sv)) fel(i, r.h + ' · ' + r.t + '/' + r.n); }
      else if(r.typ === 'mulAndel'){ if((r.t * r.N) % r.n || r.t * r.N / r.n !== r.svar.hel || r.svar.t !== 0) fel(i, r.t + '/' + r.n + ' av ' + r.N); }
      else if(r.typ === 'mulBrak'){ if(!lika({ t: r.t1 * r.t2, n: r.n1 * r.n2 }, sv)) fel(i, r.t1 + '/' + r.n1 + ' · ' + r.t2 + '/' + r.n2); }
      else if(r.typ === 'mulEkvation'){
        var e = r.uttryck.split(' = '), xv = mixedText(r.svar), vl = e[0].replace('x', xv);
        if(!lika(produkt(vl), produkt(e[1]))) fel(i, r.uttryck + ' med x = ' + xv);
      }
      else if(r.typ === 'brakSvar'){
        var u = r.uttryck != null ? r.uttryck : r.kontroll;
        if(u == null) fel(i, 'svaret går inte att kontrollera');
        if(!lika(produkt(u), sv)) fel(i, u + ' är inte ' + mixedText(r.svar));
      }
      else if(r.typ === 'flerled'){
        var p = produkt(r.kontroll);
        if(r.led.length !== 1 || r.led[0].form !== 'decimal' || p.n !== 1 || p.t !== r.led[0].svar) fel(i, r.kontroll + ' är inte ' + r.led[0].svar);
      }
      else if(r.typ === 'valruta'){
        if(!gr.villkor) fel(i, 'Sant / Falskt utan villkor');
        var v = produkt(r.fraga), V0 = gr.villkor, ar;
        if(V0.over) ar = v.t * V0.over.n > V0.over.t * v.n;
        else ar = v.t * V0.mellan[0].n > V0.mellan[0].t * v.n && v.t * V0.mellan[1].n < V0.mellan[1].t * v.n;
        if((ar ? SF[0] : SF[1]) !== r.ratt[0]) fel(i, r.fraga + ' är ' + (ar ? 'sant' : 'falskt'));
        if(ar) sanna++; else falska++;
      }
      else fel(i, 'okänd radtyp ' + r.typ);
    });
    if(gr.villkor && (!sanna || !falska)) fel(i, 'Sant / Falskt utan både sanna och falska');
  });
}
Object.keys(BLAD).forEach(function(k){ kolla(k, BLAD[k]()); });
kolla(TESTID, TEST1());

/* ── SPÄRRENS GAMLA NYCKLAR → Blad 3, generöst, bara tillägg. Dagens fyra Öva-flikar hade två nivåer
   (brak6_naddNiva2_<flik> = nivå 2 öppen); nivå 2 i Heltal · bråk, Bråk · bråk och Blandad form står nu i Blad 3, och
   Stora tals nivå 2 (förkorta korsvis, svårare än Blad 3) räknas också. ── */
var OVERSATT = ['brak6_naddNiva2_heltal', 'brak6_naddNiva2_brakbrak', 'brak6_naddNiva2_blandad', 'brak6_naddNiva2_storatal'];
function oversattSparren(){
  try {
    var lsr = W.localStorage; if(!lsr) return;
    if(OVERSATT.some(function(k){ return lsr.getItem(k) === '1'; }) && lsr.getItem('k2d6_naddNiva3_' + ID) !== '1') lsr.setItem('k2d6_naddNiva3_' + ID, '1');
  } catch(e){}
}
oversattSparren();

/* ── DE GAMLA ADRESSERNA: index.html?visa=uppgift:<n>[:<grupp>] (dagens Öva-flikar i ordning, nivån i
   brak6_niva_<flik>) → bladet där de flesta av flikens uppgifter står nu (innehållsfilen, "Flyttat"):
     1 Heltal · bråk  nivå 1 (14 uppgifter, alla i Blad 1A) → Blad 1; nivå 2 (11, alla i Blad 3A) → Blad 3
     2 Bråk · bråk    nivå 1 (13, alla i Blad 1A) → Blad 1; nivå 2 (13, alla i Blad 3A) → Blad 3
     3 Stora tal (förkorta korsvis, åk 8, inte med) → momentsidan
     4 Blandad form   nivå 1 (4, Blad 1A) → Blad 1; nivå 2 (4, Blad 3A) → Blad 3
     5 Problemlösning (tom) → ingen (sidan visas som vanligt)
   niva: elevens nivå i fliken (1 eller 2); utan den läses brak6_niva_<flik>, annars nivå 1. { moment, blad } eller
   { moment, blad: null } (momentsidan). ── */
var GAMLA = { 1: { flik: 'heltal' }, 2: { flik: 'brakbrak' }, 3: { flik: 'storatal', momentsida: true }, 4: { flik: 'blandad' } };
function gammalAdress(visa, niva){
  var m = /^uppgift:(\d+)(?::\d+)?$/i.exec(String(visa || ''));
  var g0 = m && GAMLA[m[1]];
  if(!g0) return null;
  if(g0.momentsida) return { moment: ID, blad: null };
  if(niva == null){ try { niva = W.localStorage && W.localStorage.getItem('brak6_niva_' + g0.flik) === '2' ? 2 : 1; } catch(e){ niva = 1; } }
  return { moment: ID, blad: (niva === 2 || niva === '2' ? 3 : 1) + 'A' };
}

var MO = { titel: NAMN.mult, varianter: ['A', 'B'], roll: 'karna', nod: LOV,
           nivaPrefix: 'k2d6', nivaId: ID, nivaKrav: { andel: 0.8 },
           blad: [1, 2, 3].map(function(n){ return { nr: n, titel: BLADNAMN[n] }; }) };
W.BLAD_K2_MB_MULT = {
  MOMENT: MO,
  blad: function(bid){ var f = BLAD[String(bid || '').toUpperCase()]; return f ? f() : null; },
  idn: function(){ return Object.keys(BLAD); },
  drill: DRILL
};
W.BLAD_K2_MB = {
  ID: ID, LOV: LOV, NAMN: NAMN,
  momenten: function(){ return [W.BLAD_K2_MB_MULT]; },
  TESTER: TESTER,
  test: function(id){ var fn = TEST[String(id || '')]; return fn ? fn() : null; },
  idn: function(){ return Object.keys(TEST); },
  GAMLA: GAMLA, gammalAdress: gammalAdress, oversattSparren: oversattSparren, produkt: produkt
};
})();
