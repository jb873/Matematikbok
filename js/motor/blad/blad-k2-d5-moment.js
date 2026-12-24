/* blad-k2-d5-moment.js — BRÅK D5 ADDITION OCH SUBTRAKTION I K1-FORMATET (åk 7, kapitel 2 Bråk, delkapitel 5). Order Joachim
   2026-12-23, "Bygg om Bråk d5 i k1-formatet", som d1–d4: tre moment, ett per löv, Blad 1–3 i A och B och
   "<Momentet>, Test 1".
     Addition med bråk      (moment-id as-add)     lövet brak-add:rakna     kärna i åk 7, metodträning raknaEngine('addition')
     Heltal minus bråk      (moment-id as-heltal)  lövet brak-sub:heltal    kärna i åk 7, ingen metodträning tills vidare
     Subtraktion med bråk   (moment-id as-sub)     lövet brak-sub:rakna     kärna i åk 7, metodträning raknaEngine('subtraktion')
   Blad 1 Metod (A och B), Blad 2 Lästal, Blad 3 Svårare. Låna i blandad form (brak-lana:rakna, åk 8) ingår inte: lövet och
   lanaEngine står kvar orörda, lånuppgifterna följer inte med. Räkna med former (d2:s formkedja RK) och Rest av en tid
   flyttar hit från d2.
   INNEHÅLLET: doc/innehall/k2-d5-addsub-brak-k1.md (innehållschatten, kontrollräknad av ramverkschatten 2026-12-23),
   ordagrant: uppgifterna, facit och rutorna. Kommentaren säger varifrån uppgiften kommer ("dagens" = flyttad ur
   blad-k2-d5.js, "d2 RK" = ur d2:s Räkna med former, hakparentesen är förlagan). Ändra innehållsfilen först, sedan här.
   SVARSRADERNA (bladkärnan b, blad-karna-b.js; dagens d5-rader och d2:s formkedja, flyttade dit, inga nya radtyper):
     brakSvar    bråksvarsraden ur blad-k2-d5.js: svaret i enklaste form, över 1 i blandad form, rättat exakt (heltal,
                 täljare och nämnare var för sig), så att 9/6 underkänns där 1 1/2 krävs. rad.steg: den femledade
                 uppställningen när nämnarna skiljer sig (Joachim 2026-10-25, mellanledet krävs). rad.fraga: "Vilket tal
                 ska adderas …". rad.lucka: luckraden "☐ − 3/4 = 1 1/4" (Subtraktion Blad 3 nr 4, beslut 2026-12-23):
                 luckan rättas som svarsrutan och godtar ett heltal när svaret är ett heltal (2). Utan uttryck och
                 fråga: lästalets "Svar: ▢ km" (rubriken är lästalet).
     luckraden   lucka med tabb, luckan i täljaren ("3/10 + __/10 = 7/10"), heltalssvar (dagens brakSaknad).
     flerled     formkedjan med decimalrutan: "via decimalform" (vänsterledet står, ett decimaltal) och minuterna
                 (heltalssvar i den vanliga talrutan).
     formKedja   d2:s Räkna med former (uppgift = mellanled = svar, Likhetsrattare.provaFormledKedja) och blandKedja
     blandKedja  ("Heltal och bråk – svara i blandad form", frivilliga led). Radens rubrik (svarsformen) står på bokstavens
                 rad (rad.fraga, ur RK_RUBRIK).
   POOL FÖR NYTT BLAD (avvikelse 2): d2:s sex RK-pooler, ordagrant, delade efter räknesätt: Addition alla med +
     (29), Heltal minus bråk heltal − bråk (7), Subtraktion alla övriga med − utom de fyra med lån (40). Blad 3 (A och
     B) i varje moment har "Nytt blad med andra tal": bladet ritas om med nya tal i Räkna med former (lika många rader,
     grupperna dragna ur momentets pool, inget tal som stod på bladet); resten av bladet står kvar.
   LOGGNINGEN (avvikelse 1): varje grupp loggar på momentets löv i kapitel 2:s store (loggStore 'k2' → MasteryK2):
     addition i blandad form på brak-add:rakna, subtraktion utan lån på brak-sub:rakna, heltal minus bråk (också RK:s)
     på brak-sub:heltal; raderna via decimalform efter räknesättet (+ och − i samma rad: brak-sub).
   SPÄRREN: NivaRad per moment (k2d5_naddNiva<n>_as-<moment>), Blad 1 och 2 alltid öppna, Blad 3 vid 80 % rätta rutor
   på Blad 2. DE GAMLA NYCKLARNA (brak5_naddNiva2_<flik>, nivå 2 i dagens flikar, och brak2_naddNiva2_rakna, nivå 2 i
   d2:s Räkna med former) översätts generöst när filen laddas, bara tillägg (oversattSparren).
   DE GAMLA ADRESSERNA (index.html?visa=uppgift:<n>, dagens fyra Öva-flikar, med elevens nivå i brak5_niva_<flik>, och
   ?visa=rakna från d2): GAMLA ger bladet där de flesta av flikens uppgifter står nu.
   EVIDENSEN: dagens blad loggade inte (blad-k2-d5.js har ingen loggning); d2:s Räkna med former loggade på
   brak-add:rakna och brak-sub:rakna, samma löv som nu. Ingen post att flytta (js/mastery-k2.js, flyttaD5: heltal minus
   bråk ur RK på brak-sub:rakna går inte att skilja från övriga — loggen bär inte uppgiften).
   METODTRÄNINGEN: lövets befintliga drill i k2-ramen (raknaEngine('addition') och raknaEngine('subtraktion')),
   oförändrad; Heltal minus bråk har ingen egen drill ("Kommer senare").
   Node + webbläsare. Ingen nätväg. */
(function(){
'use strict';
var W = typeof window !== 'undefined' ? window : global;

/* ── RÄKNA MED BRÅK (exakt, heltal) ── */
function gcd(a, b){ a = Math.abs(a); b = Math.abs(b); while(b){ var t = b; b = a % b; a = t; } return a || 1; }
function lcm(a, b){ return a / gcd(a, b) * b; }
function red(t, n){ var g = gcd(t, n); return { t: t / g, n: n / g }; }
// Kanonisk (enklaste) blandad form av t/n, t ≥ 0: { hel, t, n }; heltal → { hel, t: 0, n: 1 }.
function kanonisk(t, n){
  if(n < 0){ t = -t; n = -n; }
  var r = red(t, n), hel = Math.floor(r.t / r.n), rest = r.t - hel * r.n;
  return rest === 0 ? { hel: hel, t: 0, n: 1 } : { hel: hel, t: rest, n: r.n };
}
// En term i texten: "3", "3/4", "1 3/4", "0,75" → exakt bråk.
function termVarde(s){
  var m;
  if((m = /^(\d+) (\d+)\/(\d+)$/.exec(s))) return { t: +m[1] * +m[3] + +m[2], n: +m[3] };
  if((m = /^(\d+)\/(\d+)$/.exec(s))) return { t: +m[1], n: +m[2] };
  if((m = /^(\d+)(?:,(\d+))?$/.exec(s))){ var d = m[2] || '', p = Math.pow(10, d.length); return { t: +m[1] * p + (d ? +d : 0), n: p }; }
  throw new Error('blad-k2-d5-moment: okänd term "' + s + '"');
}
// Uttrycket "1/4 + 1/3 − 1/6" → termerna med tecken ('+' eller '-').
function termer(u){
  var delar = String(u).trim().split(/\s([+\u2212-])\s/), ut = [{ op: null, text: delar[0] }];
  for(var i = 1; i < delar.length; i += 2) ut.push({ op: delar[i] === '+' ? '+' : '-', text: delar[i + 1] });
  return ut;
}
function varde(u){
  var v = { t: 0, n: 1 };
  termer(u).forEach(function(x){ var f = termVarde(x.text), s = x.op === '-' ? -1 : 1; v = red(v.t * f.n + s * f.t * v.n, v.n * f.n); });
  return v;
}
function lika(a, b){ return a.t * b.n === b.t * a.n; }
// Svarstexten ("1 1/6", "5/6", "2") → { hel, t, n }; svaret måste stå i enklaste form, över 1 i blandad form.
function svarAv(s){
  var v = termVarde(s), k = kanonisk(v.t, v.n), txt = k.t === 0 ? String(k.hel) : (k.hel ? k.hel + ' ' : '') + k.t + '/' + k.n;
  if(txt !== s) throw new Error('blad-k2-d5-moment: svaret "' + s + '" står inte i enklaste form (' + txt + ')');
  return k;
}
/* Den femledade uppställningen (dagens femledSteg, Joachim 2026-10-25): varje bråk förlängs med faktorn f = L/n till den
   minsta gemensamma nämnaren L, ett bråk som redan har nämnaren L står kvar (f = 1); sedan sammanslaget och svaret. */
function femled(u){
  var T = termer(u).map(function(x){ var f = termVarde(x.text); if(!/^\d+\/\d+$/.test(x.text)) throw new Error('blad-k2-d5-moment: femled kräver bråk: ' + u); return { op: x.op, t: f.t, n: f.n }; });
  var L = T.reduce(function(a, x){ return lcm(a, x.n); }, 1), komb = 0;
  var steg = T.map(function(x, i){ var f = L / x.n, nt = x.t * f; komb += (i > 0 && x.op === '-') ? -nt : nt; return { op: i > 0 ? x.op : null, t: x.t, n: x.n, f: f, nt: nt }; });
  return { termer: steg, L: L, kombT: komb, kombN: L, svar: kanonisk(komb, L) };
}

/* ── BYGGSTENAR ── */
// Bråksvarsraden: uttrycket och svaret (be), med den femledade uppställningen (fem).
function be(u, s){ return { typ: 'brakSvar', uttryck: u, svar: svarAv(s) }; }
function fem(u, s){ var r = be(u, s); r.steg = femled(u); return r; }
// Lästalets "Svar: ▢ km" (kontroll: räkningen, för kontrollen när filen laddas; ritas inte).
function ls(s, enhet, kontroll){ var r = { typ: 'brakSvar', svar: svarAv(s), kontroll: kontroll }; if(enhet) r.enhet = enhet; return r; }
// "Vilket tal ska adderas med 3/4 för att summan ska bli 1 1/4?" och svaret.
function fr(fraga, s, kontroll){ return { typ: 'brakSvar', fraga: fraga, svar: svarAv(s), kontroll: kontroll }; }
// Luckraden ☐ − bråk: luckan är svarsrutan ("☐ − 3/4 = 1 1/4" → 2).
function lk(lucka, s){ return { typ: 'brakSvar', lucka: lucka, svar: svarAv(s) }; }
// Luckraden med luckan i täljaren ("3/10 + __/10 = 7/10").
function luc(text, svar){ return { typ: 'lucka', tabb: true, text: text, svar: [].concat(svar) }; }
// Via decimalform: vänsterledet står, svaret är ett decimaltal (decimalrutan).
function dc(u, v){ return { typ: 'flerled', vansterText: u, led: [ { form: 'decimal', svar: v } ] }; }
// Heltalssvar med enhet (minuter) i den vanliga talrutan.
function tal(v, enhet){ return { typ: 'flerled', led: [ { form: 'decimal', svar: v, enhet: enhet } ] }; }
function g(rubrik, rader){ return { rubrik: rubrik, rader: rader }; }
// En grupp där varje rad har den femledade uppställningen: kravet i datan (data-mellanled, verktyg/mellanled-grind.js).
function gm(rubrik, rader){ return { rubrik: rubrik, mellanled: 'kravt', rader: rader }; }

/* ── RÄKNA MED FORMER (ur blad-k2-d2.js, oförändrat i sak) ── */
// Termtyp: ['int', H], ['frac', T, N] äkta, ['imp', T, N] oäkta, ['mixed', H, T, N], ['dec', '0,75'].
function fracSpan(t, n){ return '<span class="ovn-brak"><span class="ovn-brak-taljare">' + t + '</span><span class="ovn-brak-strecket"></span><span class="ovn-brak-namnare">' + n + '</span></span>'; }
function opSpan(op){ return '<span class="ovn-text" style="margin:0 6px;">' + op + '</span>'; }
function mixedSpan(o){
  if(o.t === 0) return '<span class="ovn-text ovn-num">' + o.hel + '</span>';
  return (o.hel ? '<span class="ovn-text ovn-num" style="margin-right:6px;">' + o.hel + '</span>' : '') + fracSpan(o.t, o.n);
}
function mixedText(o){ return o.t === 0 ? '' + o.hel : (o.hel ? o.hel + ' ' : '') + o.t + '/' + o.n; }
function rkToFrac(term){
  if(term[0] === 'int') return { t: term[1], n: 1 };
  if(term[0] === 'frac' || term[0] === 'imp') return { t: term[1], n: term[2] };
  if(term[0] === 'mixed') return { t: term[1] * term[3] + term[2], n: term[3] };
  if(term[0] === 'dec') return termVarde(term[1]);
  return { t: 0, n: 1 };
}
function rkFiniteDec(n){ if(n <= 0) return false; while(n % 2 === 0) n /= 2; while(n % 5 === 0) n /= 5; return n === 1; }
function rkTermHTML(term){
  if(term[0] === 'int' || term[0] === 'dec') return '<span class="ovn-text ovn-num">' + term[1] + '</span>';
  if(term[0] === 'mixed') return mixedSpan({ hel: term[1], t: term[2], n: term[3] });
  return fracSpan(term[1], term[2]);
}
function rkTermText(term){
  if(term[0] === 'int' || term[0] === 'dec') return String(term[1]);
  if(term[0] === 'mixed') return term[1] + ' ' + term[2] + '/' + term[3];
  return term[1] + '/' + term[2];
}
function rkText(it){ return rkTermText(it[0]) + ' ' + it[1] + ' ' + rkTermText(it[2]); }
function rkUttryckHTML(L, op, R){ return '<span class="rakna-uttryck" style="display:inline-flex;align-items:center;">' + rkTermHTML(L) + opSpan(op) + rkTermHTML(R) + '</span>'; }
// 'brak' när något bråk i förkortad form har en nämnare med andra faktorer än 2 och 5.
function rkFormVag(L, R){
  return [L, R].some(function(term){
    if(term[0] !== 'frac' && term[0] !== 'imp' && term[0] !== 'mixed') return false;
    var f = rkToFrac(term); return !rkFiniteDec(f.n / gcd(f.t, f.n));
  }) ? 'brak' : 'dec';
}
function rkDecText(t, n){ return String(Math.round(t / n * 1e9) / 1e9).replace('.', ',').replace('-', '−'); }
function rkBrakHTML(t, n){ return (t < 0 ? '<span class="ovn-text ovn-num">−</span>' : '') + mixedSpan(kanonisk(Math.abs(t), n)); }
function rkBrakText(t, n){ return (t < 0 ? '−' : '') + mixedText(kanonisk(Math.abs(t), n)); }
// FORMKEDJAN: en väg per uppgift, avgjord av talen (decimalform när båda går exakt, annars bråk med gemensam nämnare).
function radFormKedja(L, op, R){
  var fL = rkToFrac(L), fR = rkToFrac(R), minus = (op === '−' || op === '-'), opTxt = minus ? '−' : '+';
  var ct = fL.t * fR.n + (minus ? -1 : 1) * fR.t * fL.n, cn = fL.n * fR.n, g0 = gcd(ct, cn);
  var vardet = { t: ct / g0, n: cn / g0 }, vag = rkFormVag(L, R);
  var rL = red(fL.t, fL.n), rR = red(fR.t, fR.n), mgn = lcm(rL.n, rR.n);
  var led, ledText, svar, svarText;
  if(vag === 'dec'){
    var dL = rkDecText(fL.t, fL.n), dR = rkDecText(fR.t, fR.n);
    ledText = dL + ' ' + opTxt + ' ' + dR;
    led = '<span class="ovn-text ovn-num">' + dL + '</span>' + opSpan(opTxt) + '<span class="ovn-text ovn-num">' + dR + '</span>';
    svarText = rkDecText(vardet.t, vardet.n);
    svar = '<span class="ovn-text ovn-num">' + svarText + '</span>';
  } else {
    var N = mgn, tL = rL.t * N / rL.n, tR = rR.t * N / rR.n;
    ledText = tL + '/' + N + ' ' + opTxt + ' ' + tR + '/' + N;
    led = fracSpan(tL, N) + opSpan(opTxt) + fracSpan(tR, N);
    svarText = rkBrakText(vardet.t, vardet.n);
    svar = rkBrakHTML(vardet.t, vardet.n);
  }
  var ejExakt = null;
  if(vag === 'brak') [L, R].some(function(term){
    if(term[0] === 'int' || term[0] === 'dec') return false;
    var f = rkToFrac(term), r = red(f.t, f.n);
    if(rkFiniteDec(r.n)) return false;
    ejExakt = r; return true;
  });
  return { typ: 'formKedja', vansterHTML: rkUttryckHTML(L, op, R), mgn: mgn,
    uppg: { termer: [fL, fR], ops: [opTxt], vag: vag, varde: vardet, ejExakt: ejExakt },
    ejExaktHTML: ejExakt ? rkBrakHTML(ejExakt.t, ejExakt.n) : null,
    facitLed: ledText, facitSvar: svarText, facitHTML: '<span class="form-facit">' + led + opSpan('=') + svar + '</span>' };
}
// HELTAL OCH BRÅK: svaret alltid exakt i blandad form, ledet frivilligt.
function radBlandKedja(L, op, R){
  var fL = rkToFrac(L), fR = rkToFrac(R), minus = (op === '−' || op === '-'), opTxt = minus ? '−' : '+';
  var ct = fL.t * fR.n + (minus ? -1 : 1) * fR.t * fL.n, cn = fL.n * fR.n, vardet = red(ct, cn);
  return { typ: 'blandKedja', vansterHTML: rkUttryckHTML(L, op, R), mellanled: 'frivilligt',
    mgn: lcm(red(fL.t, fL.n).n, red(fR.t, fR.n).n), varde: vardet, svar: kanonisk(vardet.t, vardet.n),
    uppg: { termer: [fL, fR], ops: [opTxt], varde: vardet }, facitSvar: rkBrakText(vardet.t, vardet.n),
    facitHTML: '<span class="form-facit">' + rkBrakHTML(vardet.t, vardet.n) + '</span>' };
}

/* ── RK-POOLERNA (ur blad-k2-d2.js, ordagrant; varje element [vänster, tecken, höger]) ── */
var RK = {
  // Nivå 1, grupp 1: heltal ± äkta bråk — varje svar i blandad form.
  G1N1: [
    [['int',3], '−', ['frac',4,5]], [['int',2], '+', ['frac',1,4]], [['int',1], '+', ['frac',3,10]], [['int',4], '−', ['frac',1,2]],
    [['int',2], '−', ['frac',1,5]], [['int',3], '+', ['frac',2,5]], [['int',1], '+', ['frac',7,10]], [['int',2], '−', ['frac',3,4]],
    [['int',5], '−', ['frac',1,10]], [['int',3], '−', ['frac',1,3]], [['int',4], '+', ['frac',1,5]], [['int',2], '+', ['frac',3,5]],
    [['int',1], '+', ['frac',1,4]], [['int',3], '−', ['frac',2,3]], [['int',2], '+', ['frac',9,10]]
  ],
  // Nivå 1, grupp 2: decimal ± äkta bråk.
  G2N1: [
    [['dec','0,5'], '+', ['frac',1,5]], [['frac',3,4], '−', ['dec','0,3']], [['frac',3,4], '+', ['dec','1,1']], [['dec','0,25'], '+', ['frac',1,2]],
    [['frac',1,4], '+', ['dec','0,5']], [['frac',4,5], '−', ['dec','0,4']], [['dec','0,6'], '−', ['frac',1,5]], [['frac',1,2], '+', ['dec','0,75']],
    [['dec','0,7'], '−', ['frac',1,4]], [['frac',3,5], '+', ['dec','0,3']], [['dec','0,9'], '−', ['frac',1,2]], [['frac',1,5], '+', ['dec','0,75']],
    [['dec','1,2'], '−', ['frac',1,2]], [['frac',1,4], '+', ['dec','0,4']]
  ],
  // Nivå 1, grupp 3: blandad form eller oäkta bråk.
  G3N1: [
    [['mixed',1,2,5], '−', ['dec','0,65']], [['imp',8,5], '−', ['mixed',1,1,4]], [['mixed',2,1,4], '−', ['dec','0,75']], [['mixed',1,1,2], '+', ['dec','0,5']],
    [['mixed',1,3,4], '−', ['dec','0,8']], [['imp',7,4], '−', ['frac',1,2]], [['mixed',1,1,5], '+', ['frac',2,5]], [['mixed',2,1,2], '−', ['mixed',1,1,4]],
    [['imp',9,5], '−', ['dec','0,9']], [['mixed',1,2,5], '+', ['dec','0,4']], [['mixed',1,3,5], '−', ['dec','0,55']], [['imp',7,5], '+', ['dec','0,8']],
    [['mixed',2,3,4], '−', ['mixed',1,1,2]], [['mixed',1,1,4], '+', ['dec','0,75']]
  ],
  // Nivå 2, grupp 1: bråk med tredjedelar ± decimal — bråkvägen, exakt svar i bråkform.
  G1N2: [
    [['frac',1,3], '−', ['dec','0,1']], [['dec','0,7'], '−', ['frac',2,3]], [['dec','0,5'], '+', ['frac',1,3]], [['frac',2,3], '+', ['dec','0,2']],
    [['dec','0,8'], '−', ['frac',1,3]], [['frac',1,3], '+', ['dec','0,4']], [['dec','0,9'], '−', ['frac',2,3]], [['frac',2,3], '−', ['dec','0,3']],
    [['dec','1,1'], '−', ['frac',1,3]], [['frac',1,3], '+', ['dec','0,7']], [['dec','0,6'], '+', ['frac',1,3]], [['frac',2,3], '−', ['dec','0,1']],
    [['dec','1,2'], '−', ['frac',2,3]]
  ],
  // Nivå 2, grupp 2: decimal ± exakt bråk (åtton- och femtedelar); gemensam nämnare högst 30.
  G2N2: [
    [['dec','0,4'], '−', ['frac',1,5]], [['dec','0,5'], '−', ['frac',1,8]], [['dec','0,375'], '+', ['frac',1,4]], [['frac',3,8], '+', ['dec','0,25']],
    [['dec','0,625'], '−', ['frac',1,4]], [['frac',5,8], '−', ['dec','0,5']], [['frac',7,8], '−', ['dec','0,5']], [['dec','0,75'], '−', ['frac',1,8]],
    [['frac',3,8], '+', ['dec','0,5']], [['dec','0,7'], '−', ['frac',1,5]], [['frac',5,8], '−', ['dec','0,25']]
  ],
  // Nivå 2, grupp 3: blandad/oäkta − blandad/oäkta, inga negativa svar.
  G3N2: [
    [['mixed',3,3,4], '−', ['mixed',1,3,8]], [['mixed',2,1,4], '−', ['mixed',1,4,5]], [['imp',7,5], '−', ['frac',3,4]], [['mixed',2,1,2], '−', ['mixed',1,3,4]],
    [['imp',9,4], '−', ['mixed',1,1,2]], [['mixed',2,1,2], '−', ['mixed',1,1,4]], [['mixed',3,1,5], '−', ['mixed',1,3,4]], [['imp',11,4], '−', ['mixed',1,3,8]],
    [['mixed',2,3,8], '−', ['mixed',1,1,4]], [['mixed',2,1,2], '−', ['mixed',1,2,5]], [['imp',7,4], '−', ['mixed',1,5,8]], [['mixed',3,1,2], '−', ['mixed',1,7,8]],
    [['mixed',2,1,4], '−', ['mixed',1,1,8]]
  ]
};
var RK_GRUPPER = ['G1N1', 'G2N1', 'G3N1', 'G1N2', 'G2N2', 'G3N2'];
// Radens rubrik per grupp (d2:s RK_RUBRIK, godkända av Joachim 2026-11-10): svarsformen.
var RK_RUBRIK = {
  G1N1: { rubrik: 'Heltal och bråk – svara i blandad form' }.rubrik,
  G2N1: { rubrik: 'Decimaltal och bråk – svara i decimalform' }.rubrik,
  G3N1: { rubrik: 'Blandad form och oäkta bråk – svara i decimalform' }.rubrik,
  G1N2: { rubrik: 'Bråk och decimaltal med tredjedelar – svara i bråkform' }.rubrik,
  G2N2: { rubrik: 'Decimaltal och bråk' }.rubrik,
  G3N2: { rubrik: 'Blandad form och oäkta bråk – svara i decimalform' }.rubrik
};
// Lån i blandad form (åk 8, Låna): i ingen pool (innehållsfilen, "Inte med").
var LAN = ['2 1/4 − 1 4/5', '2 1/2 − 1 3/4', '3 1/5 − 1 3/4', '3 1/2 − 1 7/8'];
// Momentets pool: [{ grupp, tal }] i gruppordning.
function poolFor(mid){
  var ut = [];
  RK_GRUPPER.forEach(function(gk){
    RK[gk].forEach(function(it){
      var plus = it[1] === '+', heltal = gk === 'G1N1' && !plus;
      var med = mid === 'add' ? plus : mid === 'heltal' ? heltal : (!plus && !heltal && LAN.indexOf(rkText(it)) < 0);
      if(med) ut.push({ grupp: gk, tal: it });
    });
  });
  return ut;
}
// En RK-rad: "Heltal och bråk" (G1N1) som blandKedja, de andra som formkedja; radens rubrik på bokstavens rad.
function rkRad(gk, it){
  var r = gk === 'G1N1' ? radBlandKedja(it[0], it[1], it[2]) : radFormKedja(it[0], it[1], it[2]);
  r.fraga = RK_RUBRIK[gk]; r.rk = { grupp: gk, text: rkText(it) };
  return r;
}
var POOL = {};
// Ett tal ur momentets pool, efter texten ("4 + 1/5").
function rk(mid, gk, text){
  var p = (POOL[mid] = POOL[mid] || poolFor(mid)).filter(function(x){ return x.grupp === gk && rkText(x.tal) === text; })[0];
  if(!p) throw new Error('blad-k2-d5-moment: ' + text + ' (' + gk + ') står inte i poolen för ' + mid);
  return rkRad(gk, p.tal);
}
// RK-gruppen: kravet krävs när någon rad är en formkedja; bara "Heltal och bråk" → frivilligt.
function grk(rubrik, rader){
  return { rubrik: rubrik, rk: true, mellanled: rader.some(function(r){ return r.typ === 'formKedja'; }) ? 'kravt' : 'frivilligt', rader: rader };
}

/* ── ELEVTEXT som fält (elevtext-låset ser fältnamnen) ── */
var NAMN = {
  add:    { titel: 'Addition med bråk' }.titel,
  heltal: { titel: 'Heltal minus bråk' }.titel,
  subtr:    { titel: 'Subtraktion med bråk' }.titel
};
var BLADNAMN = { 1: { titel: 'Metod (A och B)' }.titel, 2: { titel: 'Lästal' }.titel, 3: { titel: 'Svårare' }.titel };
var TESTNAMN = { test: { titel: 'Test 1' }.titel };
var R = {
  aSamma:   { rubrik: 'Samma nämnare: addera täljarna, nämnaren står kvar. Beräkna.' }.rubrik,
  aEnkl:    { rubrik: 'Samma nämnare: addera täljarna. Svara i enklaste form.' }.rubrik,
  sSamma:   { rubrik: 'Samma nämnare: subtrahera täljarna, nämnaren står kvar. Beräkna.' }.rubrik,
  sEnkl:    { rubrik: 'Samma nämnare: subtrahera täljarna. Svara i enklaste form.' }.rubrik,
  en:       { rubrik: 'Förläng en nämnare. Skriv mellanledet och svaret.' }.rubrik,
  bada:     { rubrik: 'Förläng båda nämnarna. Skriv mellanledet och svaret.' }.rubrik,
  saknas:   { rubrik: 'Vilket tal saknas för att likheten ska stämma?' }.rubrik,
  gem:      { rubrik: 'Förläng till gemensam nämnare. Skriv mellanledet och svaret.' }.rubrik,
  bland:    { rubrik: 'Räkna med blandad form: heltalen för sig, bråken för sig.' }.rubrik,
  adderas:  { rubrik: 'Vilket tal ska adderas?' }.rubrik,
  former:   { rubrik: 'Räkna med former. Svara i den form som står i rubriken.' }.rubrik,
  formerH:  { rubrik: 'Räkna med former.' }.rubrik,
  viaDec:   { rubrik: 'Räkna med blandad form genom att göra om till decimalform.' }.rubrik,
  ruta:     { rubrik: 'Vilket tal ska stå i rutan?' }.rubrik,
  hel:      { rubrik: 'En hel är lika många delar som nämnaren. Beräkna.' }.rubrik,
  dela:     { rubrik: 'Ta en hel och dela den. Svara i blandad form.' }.rubrik,
  blandSv:  { rubrik: 'Beräkna. Svara i blandad form.' }.rubrik,
  testAdd:  { rubrik: 'Beräkna. Svara i enklaste form.' }.rubrik,
  testSv:   { rubrik: 'Beräkna. Svara i enklaste form eller blandad form.' }.rubrik
};
var F = {
  add1: { fraga: 'Vilket tal ska adderas med 3/4 för att summan ska bli 1 1/4?' }.fraga,
  add2: { fraga: 'Vilket tal ska adderas med 3/4 för att summan ska bli 1 1/8?' }.fraga,
  add3: { fraga: 'Vilket tal ska adderas med 3/4 för att summan ska bli 2 1/12?' }.fraga,
  add4: { fraga: 'Vilket tal ska adderas med 2/3 för att summan ska bli 1 5/6?' }.fraga
};
var E = { km: { enhet: 'km' }.enhet, kg: { enhet: 'kg' }.enhet, dl: { enhet: 'dl' }.enhet, mil: { enhet: 'mil' }.enhet,
          liter: { enhet: 'liter' }.enhet, m: { enhet: 'm' }.enhet, pizzor: { enhet: 'pizzor' }.enhet, minuter: { enhet: 'minuter' }.enhet };

var MID = ['add', 'heltal', 'subtr'];
var LOV = { add: 'brak-add:rakna', heltal: 'brak-sub:heltal', subtr: 'brak-sub:rakna' };
var ID = { add: 'as-add', heltal: 'as-heltal', subtr: 'as-sub' };
var TESTID = { add: 'add1', heltal: 'heltal1', subtr: 'sub1' };
var DRILL = {
  add:    { sida: 'ak7-k2-ram.html', ko: 'brak-add', formaga: 'rakna' },
  heltal: null,
  subtr:    { sida: 'ak7-k2-ram.html', ko: 'brak-sub', formaga: 'rakna' }
};
function dok(mid, blad){
  return { del: 'Del 5 Addition och subtraktion', moment: NAMN[mid], blad: blad, arskurs: 7, roll: 'kärna', kalla: 'doc/innehall/k2-d5-addsub-brak-k1.md' };
}
// Bladets alla grupper loggar på momentets löv, i kapitel 2:s store.
function medNod(mid, b){ b.grupper.forEach(function(gr){ gr.logg = LOV[mid]; gr.loggStore = 'k2'; }); return b; }
function sheet(mid, id, grupper){ return medNod(mid, { titel: NAMN[mid], dokument: dok(mid, id), grupper: grupper }); }
function test(mid, grupper){ return medNod(mid, { titel: NAMN[mid] + ', ' + TESTNAMN.test, grupper: grupper }); }

/* ═════════════ MOMENT 1 ADDITION MED BRÅK (# Moment 1) ═════════════ */
function bladen_add(){
  function s(id, gr){ return sheet('add', id, gr); }
  return {
    '1A': function(){ return s('1A', [
      // 1 [dagens blad Förläng en nämnare: Beräkna; GG 4061, II G47, OO G52]
      g(R.aSamma, [ be('2/6 + 3/6', '5/6'), be('1/5 + 2/5', '3/5'), be('2/7 + 3/7', '5/7') ]),
      // 2 [dagens blad Förläng en nämnare: enklaste form; II G48, OO B45, PP 3305]
      g(R.aEnkl, [ be('3/10 + 2/10', '1/2'), be('4/5 + 2/5', '1 1/5'), be('7/9 + 8/9', '1 2/3') ]),
      // 3 [dagens blad Förläng en nämnare: förläng en nämnare; II G53, OO G58, PP 3308]
      gm(R.en, [ fem('1/3 + 5/6', '1 1/6'), fem('3/10 + 2/5', '7/10'), fem('1/4 + 3/8', '5/8') ]),
      // 4 [dagens blad Förläng båda nämnarna nivå 1; II G56, OO G62, PP 3310]
      gm(R.bada, [ fem('3/4 + 1/3', '1 1/12'), fem('3/5 + 1/3', '14/15') ]),
      // 5 [dagens blad Förläng en nämnare: vilket tal saknas; II G50, GG 4077]
      g(R.saknas, [ luc('3/10 + __/10 = 7/10', 4), luc('3/4 + __/8 = 1 1/8', 3) ])
    ]); },
    '1B': function(){ return s('1B', [
      g(R.aSamma, [ be('3/8 + 4/8', '7/8'), be('2/9 + 6/9', '8/9'), be('1/6 + 4/6', '5/6') ]),
      g(R.aEnkl, [ be('5/12 + 3/12', '2/3'), be('5/6 + 4/6', '1 1/2'), be('7/10 + 9/10', '1 3/5') ]),
      gm(R.en, [ fem('2/5 + 3/10', '7/10'), fem('1/6 + 2/3', '5/6'), fem('3/8 + 1/4', '5/8') ]),
      // 4 [dagens blad Förläng båda nämnarna nivå 1]
      gm(R.bada, [ fem('3/4 + 5/6', '1 7/12'), fem('5/8 + 3/5', '1 9/40') ]),
      // 5 [dagens blad Förläng en nämnare: vilket tal saknas]
      g(R.saknas, [ luc('3/7 + __/14 = 13/14', 7), luc('2/5 + __/10 = 9/10', 5) ])
    ]); },
    '2A': function(){ return s('2A', [
      // 1 [GG 4067, QQ 52]
      g({ rubrik: 'Ali springer 3/4 km på måndagen och 4/5 km på tisdagen. Hur långt springer han sammanlagt?' }.rubrik, [ ls('1 11/20', E.km, '3/4 + 4/5') ]),
      // 2 [QQ 52, PP 3304]
      g({ rubrik: 'Moa fångar en gädda som väger 2 1/2 kg och en abborre som väger 3/8 kg. Hur mycket väger fiskarna tillsammans?' }.rubrik, [ ls('2 7/8', E.kg, '2 1/2 + 3/8') ]),
      // 3 [II G11, QQ B8]
      g({ rubrik: 'En familj äter 5/8 av en pizza till lunch och 1/4 av samma pizza till middag. Hur stor del av pizzan har de ätit?' }.rubrik, [ ls('7/8', null, '5/8 + 1/4') ]),
      // 4 [GG 4067, OO B42]
      g({ rubrik: 'I ett recept står 2/3 dl socker och 1/6 dl farinsocker. Hur mycket socker är det sammanlagt?' }.rubrik, [ ls('5/6', E.dl, '2/3 + 1/6') ])
    ]); },
    '2B': function(){ return s('2B', [
      g({ rubrik: 'Sara cyklar 5/6 mil till skolan och 2/3 mil till träningen. Hur långt cyklar hon sammanlagt?' }.rubrik, [ ls('1 1/2', E.mil, '5/6 + 2/3') ]),
      g({ rubrik: 'Leo köper 1 1/4 kg äpplen och 2/5 kg päron. Hur mycket väger frukten tillsammans?' }.rubrik, [ ls('1 13/20', E.kg, '1 1/4 + 2/5') ]),
      g({ rubrik: 'En klass äter 3/8 av en tårta på förmiddagen och 1/3 av samma tårta på eftermiddagen. Hur stor del av tårtan har de ätit?' }.rubrik, [ ls('17/24', null, '3/8 + 1/3') ]),
      g({ rubrik: 'I en sås ska det vara 5/8 dl mjölk och 1/6 dl grädde. Hur mycket vätska är det sammanlagt?' }.rubrik, [ ls('19/24', E.dl, '5/8 + 1/6') ])
    ]); },
    '3A': function(){ return s('3A', [
      // 1 [dagens blad Förläng båda nämnarna nivå 2; GG 4073, OO R19]
      gm(R.bada, [ fem('4/9 + 5/6', '1 5/18'), fem('7/10 + 5/6', '1 8/15') ]),
      // 2 [dagens blad Förläng båda nämnarna nivå 2; II G49, OO R25]
      gm(R.gem, [ fem('1/4 + 1/3 + 1/6', '3/4'), fem('2/3 + 3/4 + 1/6', '1 7/12') ]),
      // 3 [dagens blad Blandad form blad 1; PP 3304, RR B4:5]
      g(R.bland, [ be('1 3/4 + 1 2/4', '3 1/4'), be('4 2/5 + 3 2/3', '8 1/15') ]),
      // 4 [dagens blad Förläng en nämnare: vilket tal ska adderas; II G50]
      g(R.adderas, [ fr(F.add1, '1/2', '1 1/4 − 3/4'), fr(F.add2, '3/8', '1 1/8 − 3/4') ]),
      // 5 [d2 RK, första bladet; QQ 51, OO G75, QQ R4]
      grk(R.former, [ rk('add', 'G1N1', '4 + 1/5'), rk('add', 'G2N1', '0,5 + 1/5'), rk('add', 'G1N2', '0,5 + 1/3') ]),
      // 6 [dagens blad Blandad form blad 1; QQ R3]
      g(R.viaDec, [ dc('3 7/10 + 1 3/5', 5.3) ])
    ]); },
    '3B': function(){ return s('3B', [
      gm(R.bada, [ fem('3/7 + 1/6', '25/42'), fem('3/8 + 5/6', '1 5/24') ]),
      gm(R.gem, [ fem('1/2 + 1/5 + 1/10', '4/5'), fem('3/4 + 1/6 + 2/3', '1 7/12') ]),
      g(R.bland, [ be('2 1/3 + 1 5/6', '4 1/6'), be('3 3/4 + 2 2/5', '6 3/20') ]),
      g(R.adderas, [ fr(F.add3, '1 1/3', '2 1/12 − 3/4'), fr(F.add4, '1 1/6', '1 5/6 − 2/3') ]),
      grk(R.former, [ rk('add', 'G2N1', '3/4 + 1,1'), rk('add', 'G2N2', '0,375 + 1/4') ]),
      g(R.viaDec, [ dc('1/2 + 3/4 + 2 3/10', 3.55) ])
    ]); }
  };
}

/* ═════════════ MOMENT 2 HELTAL MINUS BRÅK (# Moment 2) ═════════════ */
function bladen_heltal(){
  function s(id, gr){ return sheet('heltal', id, gr); }
  return {
    '1A': function(){ return s('1A', [
      // 1 [II G47, OO G52, QQ 49]
      g(R.hel, [ be('1 − 3/8', '5/8'), be('1 − 2/5', '3/5'), be('1 − 5/9', '4/9'), be('1 − 1/6', '5/6') ]),
      // 2 [OO R20, QQ R2]
      g(R.dela, [ be('2 − 1/4', '1 3/4'), be('3 − 2/7', '2 5/7'), be('4 − 5/6', '3 1/6') ]),
      // 3 [GG 4077, II G50]
      g(R.saknas, [ luc('3/7 + __/7 = 1', 4), luc('2/9 + __/9 = 1', 7) ])
    ]); },
    '1B': function(){ return s('1B', [
      g(R.hel, [ be('1 − 5/8', '3/8'), be('1 − 3/10', '7/10'), be('1 − 2/9', '7/9'), be('1 − 3/4', '1/4') ]),
      g(R.dela, [ be('2 − 2/3', '1 1/3'), be('3 − 4/9', '2 5/9'), be('5 − 3/10', '4 7/10') ]),
      g(R.saknas, [ luc('5/8 + __/8 = 1', 3), luc('1/6 + __/6 = 1', 5) ])
    ]); },
    '2A': function(){ return s('2A', [
      // 1 [II G46, QQ 45] (Rest av en tid, flyttad från d2)
      g({ rubrik: 'En lektion är 60 minuter. Under 1/4 av lektionen har klassen genomgång. Hur stor del av lektionen är kvar?' }.rubrik, [ ls('3/4', null, '1 − 1/4') ]),
      // 2 [II G46, QQ 45]
      g({ rubrik: 'En film är 2 timmar lång. Ida har sett 3/8 av filmen. Hur stor del av filmen är kvar?' }.rubrik, [ ls('5/8', null, '1 − 3/8') ]),
      // 3 [RR B3:7, GG 4079]
      g({ rubrik: 'Leo har 3 pizzor. Han äter 1/4 pizza. Hur mycket pizza är kvar?' }.rubrik, [ ls('2 3/4', E.pizzor, '3 − 1/4') ])
    ]); },
    '2B': function(){ return s('2B', [
      g({ rubrik: 'Ett träningspass är 90 minuter. Under 1/5 av passet värmer laget upp. Hur stor del av passet är kvar?' }.rubrik, [ ls('4/5', null, '1 − 1/5') ]),
      g({ rubrik: 'Moa har läst 5/9 av en bok. Hur stor del av boken är kvar?' }.rubrik, [ ls('4/9', null, '1 − 5/9') ]),
      g({ rubrik: 'Ali har 2 liter saft. Han häller upp 3/10 liter. Hur mycket saft är kvar?' }.rubrik, [ ls('1 7/10', E.liter, '2 − 3/10') ])
    ]); },
    '3A': function(){ return s('3A', [
      // 1 [OO R20, QQ R2]
      g(R.blandSv, [ be('5 − 3/8', '4 5/8'), be('2 − 7/10', '1 3/10') ]),
      // 2 [d2 RK, första bladet; OO R20, QQ R2]
      grk(R.formerH, [ rk('heltal', 'G1N1', '3 − 2/3') ]),
      // 3 [QQ 45, II G46]
      g({ rubrik: 'En lektion har 1/3 genomgång och 1/6 prov. Resten av lektionen räknar eleverna. Hur stor del av lektionen räknar de?' }.rubrik, [ ls('1/2', null, '1 − 1/3 − 1/6') ]),
      // 4 [QQ D11, QQ B33]
      g({ rubrik: 'I en klass cyklar 2/5 av eleverna till skolan och 1/3 går. Resten åker buss. Hur stor del av klassen åker buss?' }.rubrik, [ ls('4/15', null, '1 − 2/5 − 1/3') ]),
      // 5 [QQ 45, II G46] — heltalssvar i den vanliga talrutan
      g({ rubrik: 'En lektion är 60 minuter. 1/4 av lektionen är genomgång och 1/3 är grupparbete. Resten är eget arbete. Hur många minuter är eget arbete?' }.rubrik, [ tal(25, E.minuter) ])
    ]); },
    '3B': function(){ return s('3B', [
      g(R.blandSv, [ be('6 − 2/9', '5 7/9'), be('3 − 5/12', '2 7/12') ]),
      grk(R.formerH, [ rk('heltal', 'G1N1', '5 − 1/10') ]),
      g({ rubrik: 'Under ett dygn sover Nils 1/3 av tiden och är i skolan 1/4 av tiden. Hur stor del av dygnet är kvar?' }.rubrik, [ ls('5/12', null, '1 − 1/3 − 1/4') ]),
      g({ rubrik: 'Isak äter 3/8 av en pizza och Hussein äter 1/4 av samma pizza. Hur stor del av pizzan är kvar?' }.rubrik, [ ls('3/8', null, '1 − 3/8 − 1/4') ]),
      g({ rubrik: 'Ett träningspass är 90 minuter. 1/5 av passet är uppvärmning och 1/2 är match. Hur många minuter är kvar?' }.rubrik, [ tal(27, E.minuter) ])
    ]); }
  };
}

/* ═════════════ MOMENT 3 SUBTRAKTION MED BRÅK (# Moment 3) ═════════════ */
function bladen_sub(){
  function s(id, gr){ return sheet('subtr', id, gr); }
  return {
    '1A': function(){ return s('1A', [
      // 1 [dagens blad Förläng en nämnare: Beräkna; GG 4062, II G47, OO G53]
      g(R.sSamma, [ be('3/4 − 1/4', '1/2'), be('7/9 − 3/9', '4/9'), be('5/8 − 2/8', '3/8') ]),
      // 2 [dagens blad Förläng en nämnare: enklaste form; PP 3306, RR B3:3]
      g(R.sEnkl, [ be('5/6 − 1/6', '2/3'), be('9/10 − 7/10', '1/5'), be('7/8 − 1/8', '3/4') ]),
      // 3 [dagens blad Förläng en nämnare: förläng en nämnare; II G54, OO G59, PP 3309]
      gm(R.en, [ fem('7/10 − 1/5', '1/2'), fem('7/9 − 1/3', '4/9'), fem('5/6 − 1/3', '1/2') ]),
      // 4 [dagens blad Förläng båda nämnarna nivå 1; II G57, OO G63, PP 3320]
      gm(R.bada, [ fem('2/3 − 1/4', '5/12'), fem('3/4 − 2/5', '7/20') ])
    ]); },
    '1B': function(){ return s('1B', [
      g(R.sSamma, [ be('6/7 − 2/7', '4/7'), be('5/9 − 1/9', '4/9'), be('7/10 − 4/10', '3/10') ]),
      g(R.sEnkl, [ be('9/10 − 1/10', '4/5'), be('5/8 − 1/8', '1/2'), be('8/9 − 2/9', '2/3') ]),
      gm(R.en, [ fem('5/8 − 1/4', '3/8'), fem('9/10 − 2/5', '1/2'), fem('2/3 − 1/6', '1/2') ]),
      // 4 [dagens blad Förläng båda nämnarna nivå 1]
      gm(R.bada, [ fem('7/9 − 1/6', '11/18'), fem('7/8 − 5/6', '1/24') ])
    ]); },
    '2A': function(){ return s('2A', [
      // 1 [OO D16, OO UB-B]
      g({ rubrik: 'En kanna innehåller 3/4 liter saft. Elsa häller ut 1/3 liter. Hur mycket saft är kvar i kannan?' }.rubrik, [ ls('5/12', E.liter, '3/4 − 1/3') ]),
      // 2 [GG 4067, RR B4:3]
      g({ rubrik: 'Omar springer 5/6 km och Nils springer 2/3 km. Hur mycket längre springer Omar?' }.rubrik, [ ls('1/6', E.km, '5/6 − 2/3') ]),
      // 3 [QQ R3, PP 3314]
      g({ rubrik: 'Ett band är 2 1/2 m långt. Moa klipper av 1 1/4 m. Hur långt är bandet som är kvar?' }.rubrik, [ ls('1 1/4', E.m, '2 1/2 − 1 1/4') ]),
      // 4 [QQ 52, GG 4067]
      g({ rubrik: 'Ett paket väger 7/8 kg och ett annat paket väger 3/5 kg. Hur mycket tyngre är det första paketet?' }.rubrik, [ ls('11/40', E.kg, '7/8 − 3/5') ])
    ]); },
    '2B': function(){ return s('2B', [
      g({ rubrik: 'En kanna innehåller 5/6 liter mjölk. Adam häller ut 1/4 liter. Hur mycket mjölk är kvar i kannan?' }.rubrik, [ ls('7/12', E.liter, '5/6 − 1/4') ]),
      g({ rubrik: 'Lina cyklar 7/10 mil och Alva cyklar 2/5 mil. Hur mycket längre cyklar Lina?' }.rubrik, [ ls('3/10', E.mil, '7/10 − 2/5') ]),
      g({ rubrik: 'Ett rep är 3 3/4 m långt. Isak klipper av 1 1/2 m. Hur långt är repet som är kvar?' }.rubrik, [ ls('2 1/4', E.m, '3 3/4 − 1 1/2') ]),
      g({ rubrik: 'En melon väger 7/9 kg och en annan väger 1/2 kg. Hur mycket tyngre är den första melonen?' }.rubrik, [ ls('5/18', E.kg, '7/9 − 1/2') ])
    ]); },
    '3A': function(){ return s('3A', [
      // 1 [GG 4074, OO R19]
      gm(R.bada, [ fem('5/6 − 4/9', '7/18'), fem('9/10 − 2/3', '7/30') ]),
      // 2 [dagens blad Förläng båda nämnarna nivå 2; RR B3:10, OO R25]
      gm(R.gem, [ fem('3/4 + 5/6 − 3/8', '1 5/24') ]),
      // 3 [dagens blad Blandad form blad 1; PP 3314, RR B3:8]
      g(R.bland, [ be('4 3/5 − 2 1/5', '2 2/5'), be('4 3/4 − 1 1/6', '3 7/12') ]),
      // 4 [dagens blad Förläng en nämnare: vilket tal ska subtraheras; II G50] — luckraden (beslut 2026-12-23)
      g(R.ruta, [ lk(' − 3/4 = 1 1/4', '2'), lk(' − 3/4 = 1 1/8', '1 7/8') ]),
      // 5 [d2 RK, första bladet; QQ 51, OO G75, QQ R4]
      grk(R.former, [ rk('subtr', 'G2N1', '3/4 − 0,3'), rk('subtr', 'G3N1', '1 2/5 − 0,65'), rk('subtr', 'G1N2', '1/3 − 0,1'),
                      rk('subtr', 'G2N2', '0,4 − 1/5'), rk('subtr', 'G3N2', '3 3/4 − 1 3/8') ]),
      // 6 [dagens blad Blandad form blad 1 och 2; QQ R3]
      g(R.viaDec, [ dc('2 3/4 − 1 3/10', 1.45), dc('7 73/100 − 5 4/5', 1.93) ])
    ]); },
    '3B': function(){ return s('3B', [
      gm(R.bada, [ fem('7/8 − 1/6', '17/24'), fem('4/5 − 3/7', '13/35') ]),
      // 2 (avvikelse 4: facit räknar 18/30 − 25/30 + 21/30 i ett steg)
      gm(R.gem, [ fem('3/5 − 5/6 + 7/10', '7/15') ]),
      g(R.bland, [ be('5 7/8 − 3 1/3', '2 13/24'), be('6 4/5 − 1 1/2', '5 3/10') ]),
      g(R.ruta, [ lk(' − 3/4 = 2 1/12', '2 5/6'), lk(' − 2/3 = 1/6', '5/6') ]),
      grk(R.former, [ rk('subtr', 'G3N1', '8/5 − 1 1/4'), rk('subtr', 'G3N1', '2 1/4 − 0,75'), rk('subtr', 'G1N2', '0,7 − 2/3'),
                      rk('subtr', 'G2N2', '0,5 − 1/8'), rk('subtr', 'G3N2', '7/5 − 3/4') ]),
      g(R.viaDec, [ dc('5 23/100 − 3 9/10', 1.33), dc('2/5 + 1 1/4 − 7/10', 0.95) ])
    ]); }
  };
}

/* ═════════════ TESTEN: "<Momentet>, Test 1" (innehållsfilen, "## <Moment>, Test 1") ═════════════ */
var TEST = {
  'add1': function(){ return test('add', [
    // 1 [GG 4061, II G56] — b med den femledade uppställningen (radens krav)
    g(R.testAdd, [ be('2/9 + 4/9', '2/3'), fem('1/6 + 5/8', '19/24'), be('2 1/5 + 1 1/2', '3 7/10') ]),
    // 2 [GG 4067]
    g({ rubrik: 'Ebba springer 3/5 km före lunch och 4/5 km efter lunch. Hur långt springer hon sammanlagt?' }.rubrik, [ ls('1 2/5', E.km, '3/5 + 4/5') ])
  ]); },
  'heltal1': function(){ return test('heltal', [
    // 1 [II G47, OO R20]
    g(R.testSv, [ be('1 − 4/9', '5/9'), be('3 − 1/6', '2 5/6') ]),
    // 2 [II G46]
    g({ rubrik: 'Sam har sprungit 5/8 av en bana. Hur stor del av banan är kvar?' }.rubrik, [ ls('3/8', null, '1 − 5/8') ])
  ]); },
  'sub1': function(){ return test('subtr', [
    // 1 [GG 4062, II G57, PP 3314]
    g(R.testSv, [ be('5/9 − 2/9', '1/3'), fem('5/6 − 1/4', '7/12'), be('3 5/6 − 1 1/3', '2 1/2') ]),
    // 2 [OO D16]
    g({ rubrik: 'En flaska innehåller 4/5 liter vatten. Mia dricker 1/2 liter. Hur mycket vatten är kvar?' }.rubrik, [ ls('3/10', E.liter, '4/5 − 1/2') ])
  ]); }
};
var TESTER = MID.map(function(mid){ return { id: TESTID[mid], titel: NAMN[mid] + ', ' + TESTNAMN.test, moment: ID[mid] }; });

/* ── NYTT BLAD (Blad 3, A och B; avvikelse 2): Räkna med former ritas om med andra tal ur momentets pool. Lika många rader
   som på bladet; raderna får olika grupper (så många olika som det finns), i gruppordning, och inget tal som står på
   bladet nu. Resten av bladet står kvar. rnd: en slumpfunktion (Math.random). ── */
function blad3Nytt(mid, B, variant, forra, rnd){
  rnd = rnd || Math.random;
  var ny = B['3' + variant](), pool = POOL[mid] = POOL[mid] || poolFor(mid);
  var forraRk = ((forra || ny).grupper || []).filter(function(gr){ return gr.rk; })[0];
  var nu = forraRk ? forraRk.rader.map(function(r){ return r.rk.text; }) : [];
  ny.grupper.forEach(function(gr, gi){
    if(!gr.rk) return;
    var k = gr.rader.length, grupper = RK_GRUPPER.filter(function(gk){ return pool.some(function(p){ return p.grupp === gk; }); });
    // k olika grupper (så många som finns), slumpade, i gruppordning; finns färre grupper än rader dras resten ur alla.
    var val = grupper.slice();
    for(var i = val.length - 1; i > 0; i--){ var j = Math.floor(rnd() * (i + 1)), t = val[i]; val[i] = val[j]; val[j] = t; }
    val = val.slice(0, Math.min(k, val.length));
    while(val.length < k) val.push(grupper[Math.floor(rnd() * grupper.length)]);
    val.sort(function(a, b){ return RK_GRUPPER.indexOf(a) - RK_GRUPPER.indexOf(b); });
    var tagna = nu.slice();
    var rader = val.map(function(gk){
      var kand = pool.filter(function(p){ return p.grupp === gk && tagna.indexOf(rkText(p.tal)) < 0; });
      if(!kand.length) kand = pool.filter(function(p){ return p.grupp === gk; });
      var p = kand[Math.floor(rnd() * kand.length)];
      tagna.push(rkText(p.tal));
      return rkRad(gk, p.tal);
    });
    var gr2 = grk(gr.rubrik, rader); gr2.logg = gr.logg; gr2.loggStore = gr.loggStore;
    ny.grupper[gi] = gr2;
  });
  return ny;
}
function medNytt(mid, B, variant, blad){
  blad.kanGenerera = true;
  blad.nyttBlad = function(rotEl){
    var ny = medNytt(mid, B, variant, blad3Nytt(mid, B, variant, this));
    ny.onResultat = this.onResultat;
    if(W.bygg_blad) W.bygg_blad(rotEl, ny);
  };
  return blad;
}

/* ── KONTROLL NÄR FILEN LADDAS: varje grupp på momentets löv; varje svar räknat om (uttrycket, lästalets räkning,
   luckan, frågan och decimaltalet) och i enklaste form; den femledade uppställningen med gemensam nämnare högst 42;
   en grupp med kravet bara med uppställningen; inget tal i Räkna med former utanför momentets pool. ── */
function kolla(mid, namn, bl0){
  function fel(i, s){ throw new Error('blad-k2-d5-moment: ' + NAMN[mid] + ' ' + namn + ' uppgift ' + (i + 1) + ': ' + s); }
  bl0.grupper.forEach(function(gr, i){
    if(gr.logg !== LOV[mid] || gr.loggStore !== 'k2') fel(i, 'fel löv');
    gr.rader.forEach(function(r){
      var sv = r.svar && r.typ === 'brakSvar' ? { t: r.svar.hel * r.svar.n + r.svar.t, n: r.svar.n } : null;
      if(r.typ === 'brakSvar'){
        if(r.uttryck != null && !lika(varde(r.uttryck), sv)) fel(i, r.uttryck + ' är inte ' + mixedText(r.svar));
        if(r.kontroll != null && !lika(varde(r.kontroll), sv)) fel(i, r.kontroll + ' är inte ' + mixedText(r.svar));
        if(r.lucka != null){ var lr = r.lucka.split(' = '); if(!lika(varde(mixedText(r.svar) + lr[0]), varde(lr[1]))) fel(i, 'luckan ' + mixedText(r.svar) + r.lucka); }
        if(r.uttryck == null && r.kontroll == null && r.lucka == null) fel(i, 'svaret går inte att kontrollera');
        if(r.steg && r.steg.L > 42) fel(i, 'gemensam nämnare ' + r.steg.L + ' över 42');
        if(r.steg && !lika({ t: r.steg.kombT, n: r.steg.kombN }, sv)) fel(i, 'uppställningen');
      } else if(r.typ === 'lucka'){
        var lt = r.text.replace('__', String(r.svar[0])).split(' = ');
        if(!lika(varde(lt[0]), varde(lt[1]))) fel(i, 'luckan ' + r.text);
      } else if(r.typ === 'flerled'){
        r.led.forEach(function(l){ if(l.form !== 'decimal') fel(i, 'ruta ' + l.form); });
        if(r.vansterText != null){ var v = varde(r.vansterText); if(Math.abs(v.t / v.n - r.led[0].svar) > 1e-9) fel(i, r.vansterText + ' är inte ' + r.led[0].svar); }
      } else if(r.typ === 'formKedja' || r.typ === 'blandKedja'){
        if(!gr.rk) fel(i, 'Räkna med former utanför sin grupp');
        var pool = POOL[mid] = POOL[mid] || poolFor(mid);
        if(!pool.some(function(p){ return p.grupp === r.rk.grupp && rkText(p.tal) === r.rk.text; })) fel(i, r.rk.text + ' utanför poolen');
      } else fel(i, 'okänd radtyp ' + r.typ);
    });
    if(gr.mellanled === 'kravt' && !gr.rk && !gr.rader.every(function(r){ return r.steg; })) fel(i, 'kravet utan uppställning');
  });
}
function moment(mid, B){
  Object.keys(B).forEach(function(nyckel){ kolla(mid, nyckel, B[nyckel]()); });
  /* Märket ur taxonomin (Momentsida.horisontLov på lövet): alla tre löven har ak7 mål. */
  var MO = { titel: NAMN[mid], varianter: ['A', 'B'], roll: 'karna', nod: LOV[mid],
             nivaPrefix: 'k2d5', nivaId: ID[mid], nivaKrav: { andel: 0.8 },
             blad: [1, 2, 3].map(function(n){ return { nr: n, titel: BLADNAMN[n] }; }) };
  return {
    MOMENT: MO,
    blad: function(bid){
      var id = String(bid || '').toUpperCase(), f = B[id];
      if(!f) return null;
      var b = f();
      return id.charAt(0) === '3' ? medNytt(mid, B, id.charAt(1), b) : b;
    },
    idn: function(){ return Object.keys(B); },
    drill: DRILL[mid],
    pool: function(){ return (POOL[mid] = POOL[mid] || poolFor(mid)).slice(); },
    nyttBlad3: function(variant, forra, rnd){ return blad3Nytt(mid, B, String(variant || 'A').toUpperCase(), forra, rnd); }
  };
}
Object.keys(TEST).forEach(function(id){ var mid = MID.filter(function(m){ return TESTID[m] === id; })[0]; kolla(mid, id, TEST[id]()); });

/* ── SPÄRRENS GAMLA NYCKLAR → de nya momentens Blad 3, generöst, bara tillägg. Dagens flikar hade två nivåer
   (brak5_naddNiva2_<flik> = nivå 2 öppen). Förläng båda nämnarnas nivå 2 (olika nämnare, tre termer) står nu i Addition
   och Subtraktion Blad 3; Blandad forms nivå 2 (blandad form, via decimalform) likaså. d2:s Räkna med former nivå 2
   (brak2_naddNiva2_rakna) står i Blad 3 i alla tre momenten. ── */
var OVERSATT = [ { gammal: 'brak5_naddNiva2_forlang2', moment: ['add', 'subtr'] },
                 { gammal: 'brak5_naddNiva2_blandad', moment: ['add', 'subtr'] },
                 { gammal: 'brak2_naddNiva2_rakna', moment: ['add', 'heltal', 'subtr'] } ];
function oversattSparren(){
  try {
    var lsr = W.localStorage; if(!lsr) return;
    OVERSATT.forEach(function(o){
      if(lsr.getItem(o.gammal) !== '1') return;
      o.moment.forEach(function(mid){
        var ny = 'k2d5_naddNiva3_' + ID[mid];
        if(lsr.getItem(ny) !== '1') lsr.setItem(ny, '1');
      });
    });
  } catch(e){}
}
oversattSparren();

/* ── DE GAMLA ADRESSERNA: index.html?visa=uppgift:<n>[:<grupp>] (dagens fyra Öva-flikar i ordning, nivån i
   brak5_niva_<flik>) och ?visa=rakna (d2:s Räkna med former, d2:s gamla adress ?visa=uppgift:3) → bladet där de flesta
   av flikens uppgifter står nu (innehållsfilen, "Flyttat"):
     1 Förläng en nämnare (21: 13 i Addition, 10 av dem i Blad 1; 8 i Subtraktion) → Addition Blad 1
     2 Förläng båda nämnarna nivå 1 (8: 4 i Addition Blad 1, 4 i Subtraktion Blad 1) → Addition Blad 1 (lika många)
     2 Förläng båda nämnarna nivå 2 (7: 5 i Addition Blad 3, 2 i Subtraktion Blad 3) → Addition Blad 3
     3 Blandad form blad 1 (7: 4 i Addition Blad 3, 3 i Subtraktion Blad 3) → Addition Blad 3
     3 Blandad form blad 2 (3, alla i Subtraktion Blad 3; lånen följer inte med) → Subtraktion Blad 3
     4 Problem (tom) → ingen (sidan visas som vanligt)
     rakna Räkna med former (första bladen: 10 i Subtraktion Blad 3, 5 i Addition Blad 3, 2 i Heltal minus bråk Blad 3)
           → Subtraktion Blad 3
   niva: elevens nivå i fliken (1 eller 2); utan den läses brak5_niva_<flik>, annars nivå 1. ── */
var GAMLA = { 1: { flik: 'forlang1', 1: { moment: ID.add, blad: 1 }, 2: { moment: ID.add, blad: 1 } },
              2: { flik: 'forlang2', 1: { moment: ID.add, blad: 1 }, 2: { moment: ID.add, blad: 3 } },
              3: { flik: 'blandad', 1: { moment: ID.add, blad: 3 }, 2: { moment: ID.subtr, blad: 3 } },
              rakna: { moment: ID.subtr, blad: 3 } };
function gammalAdress(visa, niva){
  var s = String(visa || '');
  if(/^rakna$/i.test(s)) return { moment: GAMLA.rakna.moment, blad: GAMLA.rakna.blad + 'A' };
  var m = /^uppgift:(\d+)(?::\d+)?$/i.exec(s);
  var g0 = m && GAMLA[m[1]];
  if(!g0) return null;
  if(niva == null){ try { niva = W.localStorage && W.localStorage.getItem('brak5_niva_' + g0.flik) === '2' ? 2 : 1; } catch(e){ niva = 1; } }
  var mal = g0[niva === 2 || niva === '2' ? 2 : 1];
  return { moment: mal.moment, blad: mal.blad + 'A' };
}

W.BLAD_K2_AS_ADD    = moment('add', bladen_add());
W.BLAD_K2_AS_HELTAL = moment('heltal', bladen_heltal());
W.BLAD_K2_AS_SUB    = moment('subtr', bladen_sub());
W.BLAD_K2_AS = {
  ID: ID, LOV: LOV, NAMN: NAMN,
  momenten: function(){ return [W.BLAD_K2_AS_ADD, W.BLAD_K2_AS_HELTAL, W.BLAD_K2_AS_SUB]; },
  TESTER: TESTER,
  test: function(id){ var fn = TEST[String(id || '')]; return fn ? fn() : null; },
  idn: function(){ return Object.keys(TEST); },
  GAMLA: GAMLA, gammalAdress: gammalAdress, oversattSparren: oversattSparren,
  RK: RK, RK_GRUPPER: RK_GRUPPER, LAN: LAN, rkText: rkText, svarAv: svarAv
};
})();
