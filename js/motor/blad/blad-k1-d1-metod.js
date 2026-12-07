/* blad-k1-d1-metod.js — METODTRÄNINGENS BANKER för k1 Del 1 Positionssystem och talförståelse (åk 7)
   (Joachim 2026-12-07, "k1 d1: byt till de nya bladen", punkt 4).
   KÄLLA: doc/innehall/k1-d1-metodtraning.md (taluppfattningschatten 2026-12-07, kontrollerad av ramverkschatten).
   Ett löv per färdighet, alla 19 d1-löv i K1_TAXONOMI; lövets nod är taxonomins id, så elevernas evidens följer med
   (k1-storen, mastery.js). Varje löv har 8 författade uppgifter, ordagrant med facit. Löven med TALREGLER har nya tal
   efter banken (NyaTal.medTalregel, KONVENTIONER "NYA TAL EFTER BANKEN"): mallen först, sedan lövets talregel. Talen
   håller sig inom lövets talregler och inom bankens band (aldrig svårare än banken). Valuppgifter (markera alla,
   sant/falskt, ja/nej), faktorträdets rader och gåtorna har bara författade uppgifter.
   B1 STÄNGT för d1: inget löv i d1:s träd öppnar längre generatordrillen. ('mult-begrepp:metod' står inte i d1:s träd;
   källan föreslår att det döljs — KO.)
   RUBRIKERNA: källans uppgiftstext där den finns. Där källan bara har talet (platsvärde, hopp, mitt emellan, utvecklad
   form, enhetsbyten …) står bladens rubrik för samma uppgiftstyp (blad-k1-d1-moment.js); de nya formuleringarna står i
   RUB nedan och går till Joachim i elevtextlistan. Räkneuppgifterna "2,08 − 0,1 = ▢" har ingen rubrik.
   Ritas med bladkärnan (bygg_blad), samma radtyper som bladen. Källan 'k1d1' i js/motor/ovamer/k3-forfattad-kalla.js.
   Node + webbläsare. Ingen nätväg. */
(function(){
'use strict';
var W = typeof window !== 'undefined' ? window : global;

/* ── ELEVTEXT som fält (elevtext-låset ser fältnamnen) ── */
var ROTNAMN = { titel: 'Positionssystem och talförståelse' }.titel, KAPITEL = { titel: 'Taluppfattning' }.titel;
var RUB = {
  platsvarde: { rubrik: 'Vilket platsvärde har' }.rubrik, iTalet: { rubrik: 'i talet?' }.rubrik,
  bestar: { rubrik: 'Skriv det tal som består av' }.rubrik, rutan: { rubrik: 'Vilket tal ska stå i rutan?' }.rubrik,
  utvecklad: { rubrik: 'Skriv i utvecklad form' }.rubrik, utveckladTal: { rubrik: 'Vilket tal är skrivet i utvecklad form?' }.rubrik,
  h10f: { rubrik: 'Gör tre 10-hopp framåt' }.rubrik, h100b: { rubrik: 'Gör tre 100-hopp bakåt' }.rubrik,
  h01f: { rubrik: 'Gör tre 0,1-hopp framåt' }.rubrik, h025b: { rubrik: 'Gör tre 0,25-hopp bakåt' }.rubrik,
  tva: { rubrik: 'Skriv de två talen som kommer i talföljden' }.rubrik,
  storlek: { rubrik: 'Skriv talen i storleksordning, börja med det minsta' }.rubrik,
  mitt: { rubrik: 'Vilket tal ligger mitt emellan' }.rubrik, tecken: { rubrik: 'Sätt in <, > eller =' }.rubrik,
  tvafaktorer: { rubrik: 'Faktorisera talet i två faktorer' }.rubrik,
  primfakt: { rubrik: 'Skriv hela primtalsfaktoriseringen' }.rubrik,
  faktoriserats: { rubrik: 'Vilket tal har faktoriserats?' }.rubrik,
  siffrorna: { rubrik: 'Siffrorna' }.rubrik,
  storst: { rubrik: 'Skriv det största talet.' }.rubrik, minst: { rubrik: 'Skriv det minsta talet.' }.rubrik,
  narmast: { rubrik: 'Skriv det tal som ligger närmast' }.rubrik, udda: { rubrik: 'Skriv det största udda talet.' }.rubrik,
  jamn: { rubrik: 'Skriv det största jämna talet.' }.rubrik
};
var SIFFERNAMN = ['', { namn: 'ettan' }.namn, { namn: 'tvåan' }.namn, { namn: 'trean' }.namn, { namn: 'fyran' }.namn,
  { namn: 'femman' }.namn, { namn: 'sexan' }.namn, { namn: 'sjuan' }.namn, { namn: 'åttan' }.namn, { namn: 'nian' }.namn];
var OCH = { etikett: 'och' }.etikett;
// Talsorterna (platsvärdets ord): position → ord; decimalernas plural med -ar.
var PLATS = { 4: 'tiotusental', 3: 'tusental', 2: 'hundratal', 1: 'tiotal', 0: 'ental', '-1': 'tiondel', '-2': 'hundradel', '-3': 'tusendel' };

/* ── TAL ── */
function rund(v){ return Math.round(v * 1e9) / 1e9; }
function ri(rnd, a, b){ return a + Math.floor(rnd() * (b - a + 1)); }
function valj(rnd, a){ return a[Math.floor(rnd() * a.length)]; }
function sv(v, d){ return (d == null ? String(rund(v)) : rund(v).toFixed(d)).replace('.', ','); }
function punkt(v, d){ return rund(v).toFixed(d); }          // '2.0', '5.03' — bladkärnans form för talföljd och ordna
function mell(s, fran){                                      // tusentalsmellanrum när heltalsdelen har minst fran siffror
  var p = String(s).split(','), h = p[0];
  if(h.length >= fran) h = h.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return h + (p.length > 1 ? ',' + p[1] : '');
}
function decAv(v){ var s = String(rund(v)), i = s.indexOf('.'); return i < 0 ? 0 : s.length - i - 1; }
function arPrimtal(n){ if(n < 2) return false; for(var d = 2; d * d <= n; d++) if(n % d === 0) return false; return true; }

/* ── RADER (bladkärnans radtyper, som blad-k1-d1-moment.js) ── */
function ordForm(w){ return /tal$/.test(w) ? [w, w + 'et'] : [w, w + 'ar', w + 'en']; }
function ord(fraga, svar){ return { typ: 'ordtext', fraga: fraga, svar: svar, accept: ordForm(svar) }; }
function svarR(v){ return { typ: 'text', fraga: '', ensam: true, svar: v }; }
function enk(text, svar){ var r = { typ: 'enkel', vansterText: text, svar: svar }; if(String(svar).length >= 7) r.bred = true; return r; }
function luc(text, s){ return { typ: 'lucka', tabb: true, text: text, svar: [].concat(s) }; }
function utv(fraga, s){ return { typ: 'uttryck', likhet: true, fraga: fraga, svar: s, accept: [s.replace(/\s/g, '')] }; }
function hopp(start, nasta){ return { typ: 'talfoljd', tabb: true, termer: [start, null, null, null], facit: [null].concat(nasta) }; }
function foljd(givna, nasta){ return { typ: 'talfoljd', tabb: true, termer: givna.concat([null, null]), facit: givna.map(function(){ return null; }).concat(nasta) }; }
function ordna(tal){ return { typ: 'ordna', tal: tal }; }
function tecken(text, ratt){ return { typ: 'tecken', text: text, alt: ['<', '>', '='], ratt: ratt }; }
function val(alt, ratt){ return { typ: 'valruta', alt: alt, ratt: [].concat(ratt) }; }
function jn(ratt){ return val(['Ja', 'Nej'], ratt); }
function sf(ratt){ return val(['Sant', 'Falskt'], ratt); }
function alla(alt, ratt){ var r = val(alt.map(String), ratt.map(String)); r.flera = true; return r; }
function fpar(tal, visa){ return { typ: 'faktor', par: true, tal: tal, visa: visa }; }
function villkor(svar, accept){ return { typ: 'uttryck', fraga: '', svar: svar, accept: accept }; }
function u(rubrik, rader){ return { rubrik: rubrik, rader: rader }; }
var SIFFROR = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];

/* "Minst var tredje": har de två senaste uppgifterna i tiotalet inte egenskapen, sätts kravet (ctx.krav) och bara de
   mallar som kan ge den är valbara. har(x) läser en dragen uppgift; kan = mallarnas index som kan ge egenskapen. */
function varTredje(har, kan, krav){
  return function(ctx){
    var t = ctx.tiotal, n = t.length;
    if(n < 2 || har(t[n - 1]) || har(t[n - 2])) return null;
    ctx.krav = krav || 'krav';
    return kan;
  };
}

/* ════════ SIFFROR OCH TAL (udda/jämnt · antal · störst/minst) ‹siffror:begrepp› ════════
   Uppgift 1–6: fyra olika siffror 0–9, högst en nolla, nollan aldrig först. Det jämna tusentalet ligger mellan det minsta
   och det största talet som går att bilda. Minst var tredje uppgift har en nolla bland siffrorna. 7–8 bara författade. */
function permutationer(d){
  var ut = [];
  (function rek(fore, kvar){
    if(!kvar.length){ if(fore[0] !== 0) ut.push(+fore.join('')); return; }
    kvar.forEach(function(x, i){ rek(fore.concat(x), kvar.slice(0, i).concat(kvar.slice(i + 1))); });
  })([], d);
  return ut.sort(function(a, b){ return a - b; });
}
function sbSvar(d, typ, T){
  var p = permutationer(d);
  if(typ === 'storst') return p[p.length - 1];
  if(typ === 'minst') return p[0];
  if(typ === 'udda'){ var o = p.filter(function(x){ return x % 2 === 1; }); return o.length ? o[o.length - 1] : null; }
  if(typ === 'jamn'){ var j = p.filter(function(x){ return x % 2 === 0; }); return j.length ? j[j.length - 1] : null; }
  var bast = null, bd = Infinity, lika = false;
  p.forEach(function(x){ var a = Math.abs(x - T); if(a < bd){ bd = a; bast = x; lika = false; } else if(a === bd) lika = true; });
  return lika ? null : bast;
}
function sbText(d, typ, T){ return RUB.siffrorna + ' ' + d.join(', ') + '. ' + (typ === 'narmast' ? RUB.narmast + ' ' + T + '.' : RUB[typ]); }
function sbNyckel(typ, d, T){ return 'sb:' + typ + ':' + d.slice().sort().join('') + ':' + (T || ''); }
var SB_TYP = ['storst', 'minst', 'narmast', 'udda', 'jamn', 'narmast'];
var SB_BANK = [ [[3, 9, 1, 6]], [[5, 0, 8, 2]], [[2, 7, 4, 9], 5000], [[6, 1, 8, 3]], [[7, 0, 5, 9]], [[4, 6, 1, 3], 4000] ];
function sbDra(typ){
  return function(rnd, ctx){
    var pool = SIFFROR.map(Number), d = [];
    if(ctx.krav === 'noll'){ pool = pool.slice(1); d.push(0); }
    while(d.length < 4){ var x = pool.splice(Math.floor(rnd() * pool.length), 1)[0]; d.push(x); }
    for(var i = d.length - 1; i > 0; i--){ var k = Math.floor(rnd() * (i + 1)), t = d[i]; d[i] = d[k]; d[k] = t; }
    if(d[0] === 0){ var s = 1 + Math.floor(rnd() * 3); d[0] = d[s]; d[s] = 0; }   // nollan står aldrig först
    var T = null;
    if(typ === 'narmast'){
      var p = permutationer(d), kand = [];
      for(var m = 1000; m <= 9000; m += 1000) if(m > p[0] && m < p[p.length - 1]) kand.push(m);
      if(!kand.length) return null;
      T = valj(rnd, kand);
    }
    var s2 = sbSvar(d, typ, T); if(s2 == null) return null;
    return { nyckel: sbNyckel(typ, d, T), noll: d.indexOf(0) >= 0, u: u(sbText(d, typ, T), [ svarR(s2) ]) };
  };
}

/* ════════ PLATSVÄRDE & BYGGA TAL ‹position:begrepp› ════════
   Platsvärde (1–5): mallens form (siffror före och efter kommat), den efterfrågade siffran 1–9 finns exakt en gång.
   Minst var tredje platsvärdesuppgift har decimaler; minst en per tiotal har siffran efter en nolla (som 1,003).
   Bygga tal (6–8): mallens antal talsorter och största talsort, högst en av varje, minst en talsort hoppas över. */
var PB_FORM = [ { h: 4, d: 0 }, { h: 2, d: 2 }, { h: 3, d: 1 }, { h: 1, d: 3 }, { h: 5, d: 0 } ];
var PB_BANK = [ ['8 413', 3], ['62,95', -1], ['305,7', 2], ['4,026', -3], ['19 284', 4] ];
function pbText(siffra){ return RUB.platsvarde + ' ' + SIFFERNAMN[siffra] + ' ' + RUB.iTalet; }
function pbDra(f){
  return function(rnd, ctx){
    var pos = [], dig = {};
    for(var p = f.h - 1; p >= -f.d; p--){ pos.push(p); dig[p] = ri(rnd, 0, 9); }
    dig[f.h - 1] = ri(rnd, 1, 9); if(f.d) dig[-f.d] = ri(rnd, 1, 9);
    var fr = valj(rnd, pos), efterNoll = false;
    if(ctx.krav === 'noll'){ if(fr + 1 >= f.h - 1) return null; dig[fr + 1] = 0; }   // första siffran är aldrig 0
    if(dig[fr] === 0) dig[fr] = ri(rnd, 1, 9);
    var siffra = dig[fr];
    if(pos.filter(function(q){ return dig[q] === siffra; }).length !== 1) return null;
    if(fr + 1 <= f.h - 1 && dig[fr + 1] === 0) efterNoll = true;
    var hel = '', dec = '';
    pos.forEach(function(q){ if(q >= 0) hel += dig[q]; else dec += dig[q]; });
    var tal = mell(hel, 4) + (dec ? ',' + dec : '');
    return { nyckel: 'pv:' + tal + ':' + fr, dec: f.d > 0, pv: true, efterNoll: efterNoll, u: u(pbText(siffra), [ ord(tal, PLATS[fr]) ]) };
  };
}
var PB_BYGG = [ { topp: 3, botten: 0, k: 3 }, { topp: 0, botten: -2, k: 2 }, { topp: 2, botten: -3, k: 3 } ];
function sortNamn(p, c){ var w = PLATS[p]; return p < 0 && c !== 1 ? w + 'ar' : w; }
function byggText(delar){
  var t = delar.map(function(x){ return x.c + ' ' + sortNamn(x.p, x.c); });
  return RUB.bestar + ' ' + (t.length > 1 ? t.slice(0, -1).join(', ') + ' ' + OCH + ' ' + t[t.length - 1] : t[0]) + '.';
}
function byggDra(f){
  return function(rnd){
    var kvar = []; for(var p = f.topp - 1; p >= f.botten; p--) kvar.push(p);
    var valda = [f.topp];
    while(valda.length < f.k){ valda.push(kvar.splice(Math.floor(rnd() * kvar.length), 1)[0]); }
    valda.sort(function(a, b){ return b - a; });
    if(valda[0] - valda[valda.length - 1] === valda.length - 1) return null;   // en talsort hoppas över
    var delar = valda.map(function(q){ return { p: q, c: ri(rnd, 1, 9) }; });
    var v = rund(delar.reduce(function(s, x){ return s + x.c * Math.pow(10, x.p); }, 0));
    return { nyckel: 'bygg:' + v, u: u(byggText(delar), [ svarR(v) ]) };
  };
}

/* ════════ ENHETSBYTEN ‹position:enhet› ════════
   "a = ▢ talsort" och "n talsort = ▢ talsort", svaret ett heltal 2–1000; varje mall behåller sina talsorter. */
var PE_MALL = [
  function(rnd){ var a = ri(rnd, 11, 99); if(a % 10 === 0) return null; return [String(10 * a) + ' = __ tiotal', a]; },
  function(rnd){ var n = ri(rnd, 2, 9); return [n + ' hundratal = __ tiotal', 10 * n]; },
  function(rnd){ var a = ri(rnd, 11, 99); if(a % 10 === 0) return null; return [sv(a / 10) + ' = __ tiondelar', a]; },
  function(rnd){ var a = ri(rnd, 11, 99); if(a % 10 === 0) return null; return [sv(a / 100) + ' = __ hundradelar', a]; },
  function(rnd){ var n = ri(rnd, 2, 9); return [n + ' ental = __ hundradelar', 100 * n]; },
  function(rnd){ var n = ri(rnd, 2, 9); return [n + ' tiondelar = __ tusendelar', 100 * n]; },
  function(rnd){ var x = ri(rnd, 1, 9), y = ri(rnd, 1, 9); return [sv(x + y / 10) + ' = __ hundradelar', (10 * x + y) * 10]; },
  function(rnd){ var a = ri(rnd, 11, 99); if(a % 10 === 0) return null; return [String(100 * a) + ' = __ hundratal', a]; }
];
var PE_BANK = [ ['230 = __ tiotal', 23], ['4 hundratal = __ tiotal', 40], ['2,7 = __ tiondelar', 27], ['0,35 = __ hundradelar', 35],
                ['6 ental = __ hundradelar', 600], ['3 tiondelar = __ tusendelar', 300], ['5,2 = __ hundradelar', 520], ['1200 = __ hundratal', 12] ];
function peDra(f){ return function(rnd){ var r = f(rnd); return r ? { nyckel: 'pe:' + r[0], u: u(RUB.rutan, [ luc(r[0], r[1]) ]) } : null; }; }

/* ════════ UTVECKLAD FORM ‹utvecklad:metod› och ‹utvecklad:rakna› ════════
   Varje mall behåller sitt mönster: lika många siffror före och efter kommat, nollorna på samma platser; de andra
   siffrorna är nya (1–9). Formen är siffra · platsvärde; nollan skrivs inte. */
function platsTal(p, mellanrum){ var s = p >= 0 ? String(Math.pow(10, p)) : sv(Math.pow(10, p)); return mellanrum ? mell(s, 5) : s; }
function monsterDra(monster, rnd){
  var p = monster.split(','), h = p[0], d = p[1] || '', ny = function(c){ return c === '0' ? '0' : String(ri(rnd, 1, 9)); };
  return { h: h.split('').map(ny).join(''), d: d.split('').map(ny).join('') };
}
function termer(t, mellanrum){
  var ut = [];
  t.h.split('').forEach(function(c, i){ if(c !== '0') ut.push(c + ' · ' + platsTal(t.h.length - 1 - i, mellanrum)); });
  t.d.split('').forEach(function(c, i){ if(c !== '0') ut.push(c + ' · ' + platsTal(-(i + 1), mellanrum)); });
  return ut.join(' + ');
}
function talAv(t){ return t.h + (t.d ? ',' + t.d : ''); }
function inreNoll(t){ return /0/.test(t.d ? t.h + t.d : t.h.replace(/0+$/, '')); }   // 2390: nollan sist är inte inne i talet
var UM_BANK = ['86', '407', '2390', '15062', '5,8', '30,46', '8,105', '12,07'];
var UR_BANK = ['59', '306', '7240', '10083', '4,2', '60,05', '9,107', '200,3'];
function umDra(monster){
  return function(rnd){
    var t = monsterDra(monster, rnd), tal = talAv(t);
    return { nyckel: 'um:' + tal, noll: inreNoll(t), u: u(RUB.utvecklad, [ utv(mell(tal, 5), termer(t, true)) ]) };
  };
}
function urDra(monster){
  return function(rnd){
    var t = monsterDra(monster, rnd), tal = talAv(t);
    return { nyckel: 'ur:' + tal, noll: /0/.test(t.h + t.d), u: u(RUB.utveckladTal, [ enk(termer(t, false) + ' =', parseFloat(tal.replace(',', '.'))) ]) };
  };
}

/* ════════ TALLINJE, TALFÖLJDER & STORLEKSORDNA ‹position:rakna› ════════
   Hopp (1–4): mallens steg och riktning, tre hopp, minst ett hopp passerar ett hundratal, tusental eller heltal.
   Talföljd (5–6): mallens steg, följden passerar ett heltal. Ordna (7–8): mallens antal tal och decimaler, samma
   heltalsdel, minst ett par där det kortare talet är störst; 8 har ett tal med avslutande nolla (0,7 och 0,70). */
var HOPP = [
  { rub: 'h10f', steg: 10, d: 0, fran: function(rnd){ return ri(rnd, 1000, 9900); }, over: 100 },
  { rub: 'h100b', steg: -100, d: 0, fran: function(rnd){ return ri(rnd, 1000, 9999); }, over: 1000 },
  { rub: 'h01f', steg: 0.1, d: 2, fran: function(rnd){ return ri(rnd, 1, 9) + ri(rnd, 1, 99) / 100; }, over: 1 },
  { rub: 'h025b', steg: -0.25, d: 1, fran: function(rnd){ return ri(rnd, 1, 9) + ri(rnd, 1, 9) / 10; }, over: 1 }
];
function hoppDra(h, i){
  return function(rnd){
    var s = rund(h.fran(rnd)); if(h.d && decAv(s) !== h.d) return null;
    var f = [1, 2, 3].map(function(k){ return rund(s + k * h.steg); });
    if(f[2] <= 0 || (h.d === 0 && f[2] < 100)) return null;
    if(Math.floor(s / h.over) === Math.floor(f[2] / h.over)) return null;
    return { nyckel: 'hopp' + i + ':' + s, u: u(RUB[h.rub], [ hopp(h.d ? punkt(s, h.d) : s, f) ]) };
  };
}
var FOLJD = [ { steg: 0.2, d: 1 }, { steg: -0.01, d: 2 } ];
function foljdDra(f, i){
  return function(rnd){
    var s = f.d === 1 ? ri(rnd, 1, 9) + ri(rnd, 0, 9) / 10 : ri(rnd, 1, 9) + ri(rnd, 3, 4) / 100;   // heltalet kommer bland svaren, som 5,03 → 5
    var t = [0, 1, 2, 3, 4].map(function(k){ return rund(s + k * f.steg); });
    if(Math.floor(t[0] + 1e-9) === Math.floor(t[4] + 1e-9)) return null;
    return { nyckel: 'foljd' + i + ':' + rund(s), u: u(RUB.tva, [ foljd(t.slice(0, 3).map(function(v){ return punkt(v, f.d); }), t.slice(3)) ]) };
  };
}
var ORDNA = [ { hel: [1, 9], dec: [1, 2, 3, 2], noll: false }, { hel: [0, 0], dec: [1, 2, 3, 1], noll: true } ];
function ordnaDra(f, i){
  return function(rnd){
    var I = ri(rnd, f.hel[0], f.hel[1]), tal = [], v = [];
    for(var k = 0; k < f.dec.length; k++){
      var d = f.dec[k], x = I;
      for(var j = 1; j <= d; j++) x += (j === d ? ri(rnd, 1, 9) : ri(rnd, 0, 9)) / Math.pow(10, j);
      x = rund(x); if(v.indexOf(x) >= 0) return null; v.push(x); tal.push(punkt(x, d));
    }
    if(f.noll){ var en = tal.filter(function(s){ return s.split('.')[1].length === 1; })[0]; tal.push(en + '0'); }
    var lur = false;
    v.forEach(function(a, x){ v.forEach(function(b, y){ if(decAv(a) < decAv(b) && a > b) lur = true; }); });
    if(!lur) return null;
    // mallens ordning: talen blandas
    for(var m = tal.length - 1; m > 0; m--){ var r = Math.floor(rnd() * (m + 1)), t = tal[m]; tal[m] = tal[r]; tal[r] = t; }
    return { nyckel: 'ordna' + i + ':' + tal.slice().sort().join(' '), u: u(RUB.storlek, [ ordna(tal) ]) };
  };
}

/* ════════ JÄMFÖRA & MITTEMELLAN ‹position:resonera› ════════
   Mitt emellan (1–4): mallens form (en enhet i sista decimalen → svaret får en decimal mer; två heltal; ena talet en
   decimal färre). Jämföra (5–8): mallens par — det längre talet minst, nolla inskjuten, avslutande nolla, x,y mot
   x,(y−1)cd. */
function mittText(a, b){ return RUB.mitt + ' ' + a + ' ' + OCH + ' ' + b + '?'; }
var MITT = [
  function(rnd){ var x = ri(rnd, 1, 9), y = ri(rnd, 1, 8); return [sv(x + y / 10), sv(x + (y + 1) / 10), rund(x + y / 10 + 0.05)]; },
  function(rnd){ var a = ri(rnd, 1, 9), b = ri(rnd, 1, 8); return [sv(a / 10 + b / 100), sv(a / 10 + (b + 1) / 100), rund(a / 10 + b / 100 + 0.005)]; },
  function(rnd){ var n = ri(rnd, 10, 98); return [String(n), String(n + 1), n + 0.5]; },
  function(rnd){ var x = ri(rnd, 1, 9), y = ri(rnd, 1, 9), c = valj(rnd, [1, 3, 5, 7, 9]), s = rund(x + y / 10);
                 return [sv(s + c / 100), sv(s), rund(s + c / 200)]; }
];
function mittDra(f, i){ return function(rnd){ var r = f(rnd); return { nyckel: 'mitt' + i + ':' + r[0] + '|' + r[1], u: u(mittText(r[0], r[1]), [ svarR(r[2]) ]) }; }; }
var JAMFOR = [
  function(rnd){ var a = ri(rnd, 1, 8), b = ri(rnd, 1, 9), c = ri(rnd, a + 1, 9); return ['0,' + a + b + ' ___ 0,' + c, '<']; },
  function(rnd){ var x = ri(rnd, 1, 9), d = ri(rnd, 1, 9); return [x + ',0' + d + ' ___ ' + x + ',' + d, '<']; },
  function(rnd){ var d = ri(rnd, 1, 9); return ['0,' + d + '0 ___ 0,' + d, '=']; },
  function(rnd){ var x = ri(rnd, 1, 9), y = ri(rnd, 1, 9), cd = ri(rnd, 51, 99); if(cd % 10 === 0) return null;
                 return [x + ',' + y + ' ___ ' + x + ',' + (y - 1) + cd, '>']; }
];
function jamforDra(f, i){ return function(rnd){ var r = f(rnd); return r ? { nyckel: 'jamfor:' + r[0], u: u(RUB.tecken, [ tecken(r[0], r[1]) ]) } : null; }; }

/* ════════ ÖKA & MINSKA ‹rakneträning:rakna› ════════
   Mallens steg och riktning, starttalets decimaler och storlek (heltalsdelen som mallens); resultatet passerar en gräns
   (siffran ovanför stegets plats ändras), som i alla bankens uppgifter. Talet är mindre än 10 000. */
var RR = [
  { d: 2, steg: 0.1, tecken: -1, hel: [1, 9], over: 1 },
  { d: 2, steg: 0.01, tecken: 1, hel: [1, 9], over: 0.1 },
  { d: 0, steg: 0.01, tecken: -1, hel: [1, 9], over: 0.1 },
  { d: 3, steg: 0.001, tecken: 1, hel: [0, 0], over: 0.01 },
  { d: 1, tiondelar: true, tecken: 1, hel: [1, 9], over: 1 },
  { d: 2, steg: 0.1, tecken: -1, hel: [10, 99], over: 1 },
  { d: 1, steg: 0.001, tecken: -1, hel: [1, 9], over: 0.01 },
  { d: 2, steg: 0.05, tecken: 1, hel: [1, 9], over: 0.1 }
];
var RR_BANK = [ ['2,08 − 0,1 =', 1.98], ['5,99 + 0,01 =', 6], ['7 − 0,01 =', 6.99], ['0,999 + 0,001 =', 1], ['4,3 + 0,8 =', 5.1],
                ['10,05 − 0,1 =', 9.95], ['3,2 − 0,001 =', 3.199], ['1,96 + 0,05 =', 2.01] ];
function rrDra(f, i){
  return function(rnd){
    var s = ri(rnd, f.hel[0], f.hel[1]);
    for(var j = 1; j <= f.d; j++) s += (j === f.d ? ri(rnd, 1, 9) : ri(rnd, 0, 9)) / Math.pow(10, j);
    s = rund(s);
    var steg = f.tiondelar ? ri(rnd, 2, 9) / 10 : f.steg, r = rund(s + f.tecken * steg);
    if(r <= 0 || r >= 10000) return null;
    if(Math.floor(rund(s / f.over)) === Math.floor(rund(r / f.over))) return null;
    var text = sv(s) + (f.tecken > 0 ? ' + ' : ' − ') + sv(steg) + ' =';
    return { nyckel: 'rr:' + text, u: u('', [ enk(text, r) ]) };
  };
}

/* ════════ FAKTORISERA, PRIMTALSFAKTORISERINGEN, BAKLÄNGES ‹primtal:rakna› ‹primtal:kommunikation› ‹primtal:baklanges› ════════ */
function faktorpar(n){ var p = []; for(var a = 2; a * a <= n; a++) if(n % a === 0) p.push(a + ' · ' + (n / a)); return p.join(', '); }
function ptrDra(rnd){
  var n = ri(rnd, 9, 100); if(arPrimtal(n)) return null;
  return { nyckel: 'ptr:' + n, u: u(RUB.tvafaktorer, [ fpar(n, faktorpar(n)) ]) };
}
function primfaktorer(n){ var f = [], d = 2; while(n > 1){ while(n % d === 0){ f.push(d); n /= d; } d++; } return f; }
function ptkDra(rnd){
  var k = ri(rnd, 3, 5), f = [];
  for(var i = 0; i < k; i++) f.push(valj(rnd, [2, 2, 2, 3, 3, 5, 7, 11, 13]));
  var n = f.reduce(function(a, b){ return a * b; }, 1);
  if(n < 20 || n > 264) return null;
  return { nyckel: 'ptk:' + n, u: u(RUB.primfakt, [ utv(String(n), primfaktorer(n).join(' · ')) ]) };
}
var PTBL_K = [2, 3, 3, 3, 4, 3, 2, 4];
function ptblDra(k){
  return function(rnd){
    var f = [];
    for(var i = 0; i < k; i++) f.push(valj(rnd, [2, 3, 5, 7, 11, 13, 17, 19]));
    f.sort(function(a, b){ return a - b; });
    var n = f.reduce(function(a, b){ return a * b; }, 1);
    if(n < 12 || n > 228) return null;
    return { nyckel: 'ptbl:' + f.join('·'), u: u(RUB.faktoriserats, [ enk(f.join(' · ') + ' =', n) ]) };
  };
}

/* ════════ LÖVEN ════════ uppg = bankens 8 uppgifter (ordagrant); mallar = de uppgifter som har talregel. */
var LOV = {
  'siffror-begrepp': { nod: 'siffror:begrepp', formaga: 'BEGREPP', namn: { namn: 'Siffror och tal (udda/jämnt · antal · störst/minst)' }.namn,
    uppg: [
      u({ rubrik: 'Siffrorna 3, 9, 1, 6. Skriv det största talet.' }.rubrik, [ svarR(9631) ]),
      u({ rubrik: 'Siffrorna 5, 0, 8, 2. Skriv det minsta talet.' }.rubrik, [ svarR(2058) ]),
      u({ rubrik: 'Siffrorna 2, 7, 4, 9. Skriv det tal som ligger närmast 5000.' }.rubrik, [ svarR(4972) ]),
      u({ rubrik: 'Siffrorna 6, 1, 8, 3. Skriv det största udda talet.' }.rubrik, [ svarR(8631) ]),
      u({ rubrik: 'Siffrorna 7, 0, 5, 9. Skriv det största jämna talet.' }.rubrik, [ svarR(9750) ]),
      u({ rubrik: 'Siffrorna 4, 6, 1, 3. Skriv det tal som ligger närmast 4000.' }.rubrik, [ svarR(4136) ]),
      u({ rubrik: 'Markera alla udda tal.' }.rubrik, [ alla([58, 303, 1270, 999, 46, 781], [303, 999, 781]) ]),
      u({ rubrik: 'Markera alla jämna tal.' }.rubrik, [ alla([91, 414, 2005, 688, 1000, 37], [414, 688, 1000]) ]) ],
    mallar: SB_TYP.map(function(typ, i){ return { nyckel: sbNyckel(typ, SB_BANK[i][0], SB_BANK[i][1]), dra: sbDra(typ) }; }),
    valbara: varTredje(function(x){ return x.noll; }, null, 'noll') },
  'siffror-namn': { nod: 'siffror:namn', formaga: 'BEGREPP', namn: { namn: 'Talnamn ↔ siffror' }.namn,
    uppg: [
      u({ rubrik: 'Skriv med siffror: tretusen fyrtio' }.rubrik, [ svarR(3040) ]),
      u({ rubrik: 'Skriv med siffror: sjuhundra åtta' }.rubrik, [ svarR(708) ]),
      u({ rubrik: 'Skriv med siffror: femtiotvåtusen trehundra' }.rubrik, [ svarR(52300) ]),
      u({ rubrik: 'Skriv med siffror: niotusen nio' }.rubrik, [ svarR(9009) ]),
      u({ rubrik: 'Skriv med siffror: två hela och fem tiondelar' }.rubrik, [ svarR(2.5) ]),
      u({ rubrik: 'Skriv med siffror: sex hela och tolv hundradelar' }.rubrik, [ svarR(6.12) ]),
      u({ rubrik: 'Skriv med siffror: åtta tusendelar' }.rubrik, [ svarR(0.008) ]),
      u({ rubrik: 'Skriv med siffror: fyra miljoner sextiotusen' }.rubrik, [ svarR(4060000) ]) ] },
  'position-begrepp': { nod: 'position:begrepp', formaga: 'BEGREPP', namn: { namn: 'Platsvärde & bygga tal' }.namn,
    uppg: [
      u({ rubrik: 'Vilket platsvärde har åttan i talet?' }.rubrik, [ ord('8 413', 'tusental') ]),
      u({ rubrik: 'Vilket platsvärde har nian i talet?' }.rubrik, [ ord('62,95', 'tiondel') ]),
      u({ rubrik: 'Vilket platsvärde har trean i talet?' }.rubrik, [ ord('305,7', 'hundratal') ]),
      u({ rubrik: 'Vilket platsvärde har sexan i talet?' }.rubrik, [ ord('4,026', 'tusendel') ]),
      u({ rubrik: 'Vilket platsvärde har ettan i talet?' }.rubrik, [ ord('19 284', 'tiotusental') ]),
      u({ rubrik: 'Skriv det tal som består av 9 tusental, 2 tiotal och 4 ental.' }.rubrik, [ svarR(9024) ]),
      u({ rubrik: 'Skriv det tal som består av 6 ental och 3 hundradelar.' }.rubrik, [ svarR(6.03) ]),
      u({ rubrik: 'Skriv det tal som består av 5 hundratal, 1 tiondel och 8 tusendelar.' }.rubrik, [ svarR(500.108) ]) ],
    mallar: PB_FORM.map(function(f, i){ return { nyckel: 'pv:' + PB_BANK[i][0] + ':' + PB_BANK[i][1], dra: pbDra(f) }; })
      .concat(PB_BYGG.map(function(f, i){ return { nyckel: 'bygg:' + [9024, 6.03, 500.108][i], dra: byggDra(f) }; })),
    valbara: function(ctx){
      var pv = ctx.tiotal.filter(function(x){ return x.pv; }), n = pv.length;
      if(ctx.pos >= 8 && !ctx.tiotal.some(function(x){ return x.efterNoll; })){ ctx.krav = 'noll'; return [0, 1, 2, 3, 4]; }
      if(n >= 2 && !pv[n - 1].dec && !pv[n - 2].dec) return [1, 2, 3, 5, 6, 7];   // nästa platsvärdesuppgift har decimaler
      return null;
    } },
  'position-enhet': { nod: 'position:enhet', formaga: 'BEGREPP', namn: { namn: 'Enhetsbyten (tiotal, tiondelar …)' }.namn,
    uppg: PE_BANK.map(function(b){ return u(RUB.rutan, [ luc(b[0], b[1]) ]); }),
    mallar: PE_MALL.map(function(f, i){ return { nyckel: 'pe:' + PE_BANK[i][0], dra: peDra(f) }; }) },
  'utvecklad-metod': { nod: 'utvecklad:metod', formaga: 'METOD', namn: { namn: 'Skriv i utvecklad form' }.namn,
    uppg: [
      u(RUB.utvecklad, [ utv('86', '8 · 10 + 6 · 1') ]),
      u(RUB.utvecklad, [ utv('407', '4 · 100 + 7 · 1') ]),
      u(RUB.utvecklad, [ utv('2390', '2 · 1000 + 3 · 100 + 9 · 10') ]),
      u(RUB.utvecklad, [ utv('15 062', '1 · 10 000 + 5 · 1000 + 6 · 10 + 2 · 1') ]),
      u(RUB.utvecklad, [ utv('5,8', '5 · 1 + 8 · 0,1') ]),
      u(RUB.utvecklad, [ utv('30,46', '3 · 10 + 4 · 0,1 + 6 · 0,01') ]),
      u(RUB.utvecklad, [ utv('8,105', '8 · 1 + 1 · 0,1 + 5 · 0,001') ]),
      u(RUB.utvecklad, [ utv('12,07', '1 · 10 + 2 · 1 + 7 · 0,01') ]) ],
    mallar: UM_BANK.map(function(m){ return { nyckel: 'um:' + m, dra: umDra(m) }; }),
    valbara: varTredje(function(x){ return x.noll; }, [1, 3, 5, 6, 7]) },
  'utvecklad-rakna': { nod: 'utvecklad:rakna', formaga: 'RAKNA', namn: { namn: 'Vilket tal står på utvecklad form?' }.namn,
    uppg: [
      u(RUB.utveckladTal, [ enk('5 · 10 + 9 · 1 =', 59) ]),
      u(RUB.utveckladTal, [ enk('3 · 100 + 6 · 1 =', 306) ]),
      u(RUB.utveckladTal, [ enk('7 · 1000 + 2 · 100 + 4 · 10 =', 7240) ]),
      u(RUB.utveckladTal, [ enk('1 · 10000 + 8 · 10 + 3 · 1 =', 10083) ]),
      u(RUB.utveckladTal, [ enk('4 · 1 + 2 · 0,1 =', 4.2) ]),
      u(RUB.utveckladTal, [ enk('6 · 10 + 5 · 0,01 =', 60.05) ]),
      u(RUB.utveckladTal, [ enk('9 · 1 + 1 · 0,1 + 7 · 0,001 =', 9.107) ]),
      u(RUB.utveckladTal, [ enk('2 · 100 + 3 · 0,1 =', 200.3) ]) ],
    mallar: UR_BANK.map(function(m){ return { nyckel: 'ur:' + m, dra: urDra(m) }; }),
    valbara: varTredje(function(x){ return x.noll; }, [1, 2, 3, 5, 6, 7]) },
  'position-rakna': { nod: 'position:rakna', formaga: 'RAKNA', namn: { namn: 'Tallinje, talföljder & storleksordna' }.namn,
    uppg: [
      u(RUB.h10f, [ hopp(3985, [3995, 4005, 4015]) ]),
      u(RUB.h100b, [ hopp(1204, [1104, 1004, 904]) ]),
      u(RUB.h01f, [ hopp('2.87', [2.97, 3.07, 3.17]) ]),
      u(RUB.h025b, [ hopp('6.1', [5.85, 5.6, 5.35]) ]),
      u(RUB.tva, [ foljd(['1.6', '1.8', '2.0'], [2.2, 2.4]) ]),
      u(RUB.tva, [ foljd(['5.03', '5.02', '5.01'], [5, 4.99]) ]),
      u(RUB.storlek, [ ordna(['2.4', '2.38', '2.405', '2.04']) ]),
      u(RUB.storlek, [ ordna(['0.7', '0.65', '0.075', '0.70', '0.6']) ]) ],
    mallar: HOPP.map(function(h, i){ return { nyckel: 'hopp' + i + ':' + [3985, 1204, 2.87, 6.1][i], dra: hoppDra(h, i) }; })
      .concat(FOLJD.map(function(f, i){ return { nyckel: 'foljd' + i + ':' + [1.6, 5.03][i], dra: foljdDra(f, i) }; }))
      .concat(ORDNA.map(function(f, i){ return { nyckel: 'ordna' + i + ':' + [['2.4', '2.38', '2.405', '2.04'], ['0.7', '0.65', '0.075', '0.70', '0.6']][i].sort().join(' '), dra: ordnaDra(f, i) }; })) },
  'position-resonera': { nod: 'position:resonera', formaga: 'RESONERA', namn: { namn: 'Jämföra & mittemellan' }.namn,
    uppg: [
      u({ rubrik: 'Vilket tal ligger mitt emellan 3,6 och 3,7?' }.rubrik, [ svarR(3.65) ]),
      u({ rubrik: 'Vilket tal ligger mitt emellan 0,48 och 0,49?' }.rubrik, [ svarR(0.485) ]),
      u({ rubrik: 'Vilket tal ligger mitt emellan 12 och 13?' }.rubrik, [ svarR(12.5) ]),
      u({ rubrik: 'Vilket tal ligger mitt emellan 2,25 och 2,2?' }.rubrik, [ svarR(2.225) ]),
      u(RUB.tecken, [ tecken('0,12 ___ 0,9', '<') ]),
      u(RUB.tecken, [ tecken('5,07 ___ 5,7', '<') ]),
      u(RUB.tecken, [ tecken('0,50 ___ 0,5', '=') ]),
      u(RUB.tecken, [ tecken('8,3 ___ 8,299', '>') ]) ],
    mallar: MITT.map(function(f, i){ return { nyckel: 'mitt' + i + ':' + [['3,6', '3,7'], ['0,48', '0,49'], ['12', '13'], ['2,25', '2,2']][i].join('|'), dra: mittDra(f, i) }; })
      .concat(JAMFOR.map(function(f, i){ return { nyckel: 'jamfor:' + ['0,12 ___ 0,9', '5,07 ___ 5,7', '0,50 ___ 0,5', '8,3 ___ 8,299'][i], dra: jamforDra(f, i) }; })) },
  'raknetraning-rakna': { nod: 'rakneträning:rakna', formaga: 'RAKNA', namn: { namn: 'Öka & minska (tiondel · hundradel · tusendel)' }.namn,
    uppg: RR_BANK.map(function(b){ return u('', [ enk(b[0], b[1]) ]); }),
    mallar: RR.map(function(f, i){ return { nyckel: 'rr:' + RR_BANK[i][0], dra: rrDra(f, i) }; }) },
  'primtal-begrepp': { nod: 'primtal:begrepp', formaga: 'BEGREPP', namn: { namn: 'Primtal eller sammansatt?' }.namn,
    uppg: [
      u({ rubrik: 'Är 2 ett primtal?' }.rubrik, [ jn('Ja') ]), u({ rubrik: 'Är 9 ett primtal?' }.rubrik, [ jn('Nej') ]),
      u({ rubrik: 'Är 23 ett primtal?' }.rubrik, [ jn('Ja') ]), u({ rubrik: 'Är 39 ett primtal?' }.rubrik, [ jn('Nej') ]),
      u({ rubrik: 'Är 41 ett primtal?' }.rubrik, [ jn('Ja') ]), u({ rubrik: 'Är 1 ett primtal?' }.rubrik, [ jn('Nej') ]),
      u({ rubrik: 'Är 77 ett primtal?' }.rubrik, [ jn('Nej') ]), u({ rubrik: 'Är 97 ett primtal?' }.rubrik, [ jn('Ja') ]) ] },
  'primtal-rakna': { nod: 'primtal:rakna', formaga: 'RAKNA', namn: { namn: 'Faktorisera (2–4 faktorer)' }.namn,
    uppg: [14, 35, 48, 9, 65, 42, 81, 100].map(function(n){ return u(RUB.tvafaktorer, [ fpar(n, faktorpar(n)) ]); }),
    mallar: [14, 35, 48, 9, 65, 42, 81, 100].map(function(n){ return { nyckel: 'ptr:' + n, dra: ptrDra }; }) },
  /* BYGG FAKTORTRÄD (v3, Joachim 2026-12-07): den befintliga drillen, metodträningens vägledande faktorträd
     (js/motor/metod/metod-faktortrad.js i ak7-k1-ram.html), med drillens egna talregler. Ingen ny komponent. Filens bank
     kommer först: starttalen följer med som &forst= (metodtrad.html), drillen tar dem innan sina egna. Varje uppdelning
     ska stämma och 1 · n godtas inte (drillens regel: "Båda faktorerna ska vara minst 2"). Facit: primtalen
     2 · 2 · 5, 3 · 3 · 3, 2 · 3 · 7, 2 · 3 · 11, 2 · 5 · 7, 2 · 2 · 2 · 11, 2 · 2 · 2 · 2 · 2 · 3, 3 · 3 · 3 · 5. */
  'primtal-metod': { nod: 'primtal:metod', formaga: 'METOD', namn: { namn: 'Bygg faktorträd' }.namn,
    drill: { sida: 'ak7-k1-ram.html', ko: 'primtal', formaga: 'metod', forst: '20,27,42,66,70,88,96,135' } },
  'primtal-kommunikation': { nod: 'primtal:kommunikation', formaga: 'KOMMUNIKATION', namn: { namn: 'Skriv hela primtalsfaktoriseringen' }.namn,
    uppg: [ ['20', '2 · 2 · 5'], ['30', '2 · 3 · 5'], ['48', '2 · 2 · 2 · 2 · 3'], ['66', '2 · 3 · 11'], ['98', '2 · 7 · 7'],
            ['108', '2 · 2 · 3 · 3 · 3'], ['130', '2 · 5 · 13'], ['264', '2 · 2 · 2 · 3 · 11'] ].map(function(b){ return u(RUB.primfakt, [ utv(b[0], b[1]) ]); }),
    mallar: [20, 30, 48, 66, 98, 108, 130, 264].map(function(n){ return { nyckel: 'ptk:' + n, dra: ptkDra }; }) },
  'primtal-resonera': { nod: 'primtal:resonera', formaga: 'RESONERA', namn: { namn: 'Förklara varför ett tal är primtal' }.namn,
    uppg: [
      u({ rubrik: 'Ett primtal har exakt två delare: 1 och talet självt.' }.rubrik, [ sf('Sant') ]),
      u({ rubrik: '15 är inte ett primtal eftersom 15 = 3 · 5.' }.rubrik, [ sf('Sant') ]),
      u({ rubrik: 'Alla udda tal är primtal.' }.rubrik, [ sf('Falskt') ]),
      u({ rubrik: 'Ett tal som slutar på 5 och är större än 5 är aldrig ett primtal.' }.rubrik, [ sf('Sant') ]),
      u({ rubrik: '17 är ett primtal eftersom inget av talen 2, 3 och 4 delar 17.' }.rubrik, [ sf('Sant') ]),
      u({ rubrik: 'Produkten av två primtal är alltid ett primtal.' }.rubrik, [ sf('Falskt') ]),
      u({ rubrik: 'Det finns bara ett jämnt primtal.' }.rubrik, [ sf('Sant') ]),
      u({ rubrik: 'Ett sammansatt tal kan skrivas som en produkt av primtal.' }.rubrik, [ sf('Sant') ]) ] },
  'primtal-problem': { nod: 'primtal:problem', formaga: 'PROBLEM', namn: { namn: 'Talgåtor: vilket tal är jag?' }.namn,
    uppg: [
      u({ rubrik: 'Jag är ett primtal mellan 20 och 30. Min siffersumma är 11. Vilket tal är jag?' }.rubrik, [ svarR(29) ]),
      u({ rubrik: 'Jag är ett jämnt tal mellan 40 och 50. Jag är delbart med 3 och med 4. Vilket tal är jag?' }.rubrik, [ svarR(48) ]),
      u({ rubrik: 'Jag är det minsta tvåsiffriga primtalet. Vilket tal är jag?' }.rubrik, [ svarR(11) ]),
      u({ rubrik: 'Jag är det största primtalet som är mindre än 50. Vilket tal är jag?' }.rubrik, [ svarR(47) ]),
      u({ rubrik: 'Jag är ett tvåsiffrigt tal som är delbart med 9. Min tiotalssiffra är 6. Vilket tal är jag?' }.rubrik, [ svarR(63) ]),
      u({ rubrik: 'Jag är produkten av två olika primtal. Summan av primtalen är 10 och jag är udda. Vilket tal är jag?' }.rubrik, [ svarR(21) ]),
      u({ rubrik: 'Jag är ett tal mellan 30 och 40. Jag är delbart med 7. Vilket tal är jag?' }.rubrik, [ svarR(35) ]),
      u({ rubrik: 'Jag är ett tresiffrigt tal. Alla mina siffror är 1, 2 eller 3 och olika. Jag är delbart med 4 och jag är större än 300. Vilket tal är jag?' }.rubrik, [ svarR(312) ]) ] },
  'primtal-baklanges': { nod: 'primtal:baklanges', formaga: 'RAKNA', namn: { namn: 'Faktorisering baklänges' }.namn,
    uppg: [ ['3 · 7 =', 21], ['2 · 2 · 3 =', 12], ['2 · 3 · 5 =', 30], ['5 · 5 · 7 =', 175], ['2 · 2 · 2 · 5 =', 40], ['3 · 3 · 11 =', 99],
            ['2 · 13 =', 26], ['2 · 2 · 3 · 19 =', 228] ].map(function(b){ return u(RUB.faktoriserats, [ enk(b[0], b[1]) ]); }),
    mallar: PTBL_K.map(function(k, i){ return { nyckel: 'ptbl:' + ['3·7', '2·2·3', '2·3·5', '5·5·7', '2·2·2·5', '3·3·11', '2·13', '2·2·3·19'][i], dra: ptblDra(k) }; }) },
  'delbarhet-begrepp': { nod: 'delbarhet:begrepp', formaga: 'BEGREPP', namn: { namn: 'Vad är delbarhet?' }.namn,
    uppg: [
      u({ rubrik: 'Går 18 att dela lika i 3 grupper?' }.rubrik, [ jn('Ja') ]), u({ rubrik: 'Går 25 att dela lika i 2 grupper?' }.rubrik, [ jn('Nej') ]),
      u({ rubrik: 'Är 42 delbart med 7?' }.rubrik, [ jn('Ja') ]), u({ rubrik: 'Är 50 delbart med 4?' }.rubrik, [ jn('Nej') ]),
      u({ rubrik: 'Är 6 en delare till 54?' }.rubrik, [ jn('Ja') ]), u({ rubrik: 'Är 8 en delare till 60?' }.rubrik, [ jn('Nej') ]),
      u({ rubrik: 'Blir 81 / 9 ett heltal?' }.rubrik, [ jn('Ja') ]), u({ rubrik: 'Blir 70 / 3 ett heltal?' }.rubrik, [ jn('Nej') ]) ] },
  'delbarhet-rakna': { nod: 'delbarhet:rakna', formaga: 'RAKNA', namn: { namn: 'Avgör delbarhet snabbt' }.namn,
    uppg: [
      u({ rubrik: 'Markera alla tal som är delbara med 2.' }.rubrik, [ alla([36, 57, 120, 83, 214, 999], [36, 120, 214]) ]),
      u({ rubrik: 'Markera alla tal som är delbara med 5.' }.rubrik, [ alla([52, 65, 100, 503, 780, 15], [65, 100, 780, 15]) ]),
      u({ rubrik: 'Markera alla tal som är delbara med 10.' }.rubrik, [ alla([75, 90, 1005, 400, 310, 51], [90, 400, 310]) ]),
      u({ rubrik: 'Markera alla tal som är delbara med 3.' }.rubrik, [ alla([42, 73, 111, 205, 300, 58], [42, 111, 300]) ]),
      u({ rubrik: 'Markera alla tal som är delbara med 9.' }.rubrik, [ alla([81, 99, 108, 190, 729, 333], [81, 99, 108, 729, 333]) ]),
      u({ rubrik: 'Markera alla tal som är delbara med 4.' }.rubrik, [ alla([14, 24, 100, 118, 312, 42], [24, 100, 312]) ]),
      u({ rubrik: 'Markera alla tal som är delbara med både 2 och 3.' }.rubrik, [ alla([12, 15, 26, 42, 57, 90], [12, 42, 90]) ]),
      u({ rubrik: 'Markera alla tal som är delbara med både 3 och 10.' }.rubrik, [ alla([30, 45, 100, 120, 210, 305], [30, 120, 210]) ]) ] },
  'delbarhet-konstruera': { nod: 'delbarhet:konstruera', formaga: 'RAKNA', namn: { namn: 'Konstruera tal (delbarhet)' }.namn,
    uppg: [
      u({ rubrik: 'Vilka siffror kan stå i rutan så att 7 ▢ blir delbart med 2?' }.rubrik, [ alla(SIFFROR, [0, 2, 4, 6, 8]) ]),
      u({ rubrik: 'Vilka siffror kan stå i rutan så att 3 ▢ 5 blir delbart med 3?' }.rubrik, [ alla(SIFFROR, [1, 4, 7]) ]),
      u({ rubrik: 'Vilka siffror kan stå i rutan så att 1 2 ▢ blir delbart med 5?' }.rubrik, [ alla(SIFFROR, [0, 5]) ]),
      u({ rubrik: 'Vilka siffror kan stå i rutan så att 2 ▢ 4 blir delbart med 9?' }.rubrik, [ alla(SIFFROR, [3]) ]),
      // rättas mot villkoret: alla tresiffriga tal som slutar på 0
      u({ rubrik: 'Skriv ett tresiffrigt tal som är delbart med 2 och 5.' }.rubrik, [ villkor('100', (function(){ var a = []; for(var n = 100; n < 1000; n += 10) a.push(String(n)); return a; })()) ]),
      u({ rubrik: 'Skriv ett tal mellan 50 och 70 som är delbart med 3 och 4.' }.rubrik, [ svarR(60) ]),
      u({ rubrik: 'Vilket är det minsta talet som är delbart med 4 och 6?' }.rubrik, [ svarR(12) ]),
      u({ rubrik: 'Vilket är det minsta talet större än 50 som är delbart med 2, 3 och 5?' }.rubrik, [ svarR(60) ]) ] }
};

/* TRÄDETS GRENAR: samma grupper, löv och ordning som förut (K1_TAXONOMI visning.grupp/gruppordning/radordning). */
var GRENAR = [
  { namn: { namn: 'Siffror och tal' }.namn, lov: ['siffror-begrepp', 'siffror-namn'] },
  { namn: { namn: 'Positionssystemet' }.namn, lov: ['position-begrepp', 'position-rakna', 'position-resonera', 'position-enhet'] },
  { namn: { namn: 'Utvecklad form' }.namn, lov: ['utvecklad-metod', 'utvecklad-rakna'] },
  { namn: { namn: 'Räkneträning' }.namn, lov: ['raknetraning-rakna'] },
  { namn: { namn: 'Primtal & faktorträd' }.namn, lov: ['primtal-begrepp', 'primtal-rakna', 'primtal-metod', 'primtal-kommunikation',
                                                       'primtal-resonera', 'primtal-problem', 'primtal-baklanges'] },
  { namn: { namn: 'Delbarhet' }.namn, lov: ['delbarhet-begrepp', 'delbarhet-rakna', 'delbarhet-konstruera'] }
];

/* Ett blad i drillen: en uppgift, loggad på lövets nod i k1-storen (bladkärnans grupp.logg). */
function bladAv(b, uu){
  var gr = { rubrik: uu.rubrik, rader: JSON.parse(JSON.stringify(uu.rader)), logg: b.nod };
  return { titel: b.namn, stegvis: false, grupper: [gr] };
}
function bladBokstav(i){ return i < 26 ? String.fromCharCode(65 + i) : String(i + 1); }
/* Knappsatsens bokstäver som på uppgiftssidan: ordraderna (platsvärdets ord) skrivs på tangentbordet och räknas inte. */
function utanOrd(blad){
  return { grupper: ((blad && blad.grupper) || []).map(function(g){
    return { rader: (g.rader || []).filter(function(r){ return r.typ !== 'ordtext'; }) }; }) };
}

/* DRILLENS KÄLLA (källan 'k1d1', referens = lövet): en uppgift per blad, banken i ordning, sedan nya tal. */
function drillKalla(ref){
  var id = String(ref || ''), b = LOV[id]; if(!b || !b.uppg) return null;   // Bygg faktorträd har ingen bank (den befintliga drillen)
  var kalla = { arskurs: 7, titel: b.namn,
    instanser: b.uppg.map(function(uu, i){ return { bokstav: bladBokstav(i), blad: bladAv(b, uu) }; }),
    rita: function(mount, bl){
      mount.innerHTML = ''; var m = document.createElement('div'); m.className = 'ovn-wrap fk-d1-blad'; mount.appendChild(m);
      window.bygg_blad(m, bl);
      var kp = document.getElementById('ovn-keypad-shared');
      if(kp && window.AK8_UI && AK8_UI.keypadBokstaver && window.bladBokstaver) AK8_UI.keypadBokstaver(kp, window.bladBokstaver(utanOrd(bl)));
    } };
  if(b.mallar) kalla.mall = { ref: 'k1d1:' + id, talregel: true,
    mallar: b.mallar.map(function(m){ return { nyckel: m.nyckel, dra: m.dra }; }),
    valbara: b.valbara || null,
    bygg: function(ny){ return bladAv(b, ny.u); } };
  return kalla;
}

/* TRÄDET (momentsidans Metodträning, ritat i metodtrad.html): lövets id nf-k1d1-<ref>, nod = taxonomins id. */
function trad(){
  return { rot: { id: 'nf-k1d1', namn: ROTNAMN }, arskursRelevans: { ak7: 'mal' }, arskurs: 'ak7', prefKey: 'k1d1.metodtrad.pref.v1',
    utfalld: ['nf-k1d1'], rotNamn: KAPITEL, orsakFramtid: 'åk 8',
    kategorier: GRENAR.map(function(gr, i){
      return { id: 'nf-k1d1-g' + (i + 1), namn: gr.namn, roll: 'karna', lov: gr.lov.map(function(id){
        var b = LOV[id], l = { id: 'nf-k1d1-' + id, namn: b.namn, nod: b.nod, formaga: b.formaga, roll: 'karna' };
        if(b.drill) l.drill = b.drill; else l.bank = 'k1d1:' + id;   // Bygg faktorträd: den befintliga drillen (se lövet)
        return l;
      }) };
    }) };
}

W.BLAD_K1_D1_METOD = { trad: trad, drillKalla: drillKalla, LOV: Object.keys(LOV).filter(function(id){ return !!LOV[id].uppg; }),
  bank: function(id){ var b = LOV[id]; return b && b.uppg ? { id: id, namn: b.namn, nod: b.nod, mallar: !!b.mallar, uppg: b.uppg } : null; } };
})();
