/* uppgiftssidor.js — UPPGIFTSSIDORNA I NYTT FORMAT, delade av uppgift-grind.js och keypad-grind.js (Joachim 2026-11-27).

   Sidan hittas på SKALET, inte på namnet (som momentsida-grind.js sedan cfc1c0d): varje uppgift.html under ak7, ak8 och
   ak9 som laddar js/motor/arbetsyta/arbetsyta.js. Förr bara …-nyformat/uppgift.html — ak7/k4/d1-procent/uppgift.html
   (ingen gammal sida bredvid) mättes då inte alls, och grindarna blev gröna med "0 sidor".

   Ur sidans egna datafiler: varje moment, blad och variant (?moment=…&blad=…, MOMENTEN-kartan) och varje författat
   test (?test=…, BLAD_*_TEST.TESTER) — ett nytt blad eller test mäts utan att listan här ändras.
   preLas(forst): pre-skriptet — grindens egen rad (forst), typvalet (rätt val, verktyg/typval-visa.js), sedan NivaRad:s nyckel <prefix>_naddNiva<n>_<id> för varje moment på sidan, satt innan sidans spärr läser den.
   Ingen nätväg, ingen fil ändras (utom pre-skriptet i os.tmpdir()). */
'use strict';
const path = require('path'), fs = require('fs'), os = require('os'), vm = require('vm');
const ROOT = path.resolve(__dirname, '..');

/* Filerna letas upp i verktyg/sidor.js (Sidor.uppgiftssidor, sidlist-grind 2026-12-24): samma predikat som förut, EN
   upptäckare för alla grindar. */
function sidfiler(){ return require('./sidor').uppgiftssidor(); }
function sidor(){
  const ut = [];
  sidfiler().forEach(sida => {
    const html = fs.readFileSync(path.join(ROOT, sida), 'utf8');
    const karta = /MOMENTEN\s*=\s*\{([^}]*)\}/.exec(html);
    const test = /window\.(BLAD_\w+_TEST)\b/.exec(html);
    /* KAPITEL 2 (sidlist-grind, Joachim 2026-12-24): sidan bygger MOMENTEN ur momentfilens lista,
       "AA.momenten().forEach(…)", och testen står i samma objekt (AA.TESTER) — window.BLAD_K2_<xx>. */
    const lista = /window\.(BLAD_\w+)\s*;[\s\S]*?\.momenten\(\)/.exec(html);
    /* PROBLEMLÖSNING (k3 d5): uppgiftssidan väljer ur banken (js/motor/problemlosning/prob-bank-ak7.js),
       ?typ=<typ>&blad=A|B, ?test=<id> och ?blandade=<nivå>, som momentsidan länkar dem. */
    const prob = /js\/motor\/problemlosning\/prob-bank-ak7\.js/.test(html);
    if(!karta && !test && !lista && !prob) return;
    const ctx = {}; ctx.window = ctx; ctx.document = {}; vm.createContext(ctx);
    // Figurfilerna också (js/motor/figur/*.js), i sidans ordning: Andelens momentfil bygger bladen när den laddas och ritar
    // rutnät med window.SvgAndel (Andelen i k1-formatet, 2026-12-22); utan dem kastar filen och momenten mäts inte.
    (html.match(/<script src="[^"]*js\/motor\/(?:blad\/blad-|figur\/|problemlosning\/prob-bank-ak7)[^"?]*\.js(\?[^"]*)?"/g) || []).forEach(t => {   // länken bär ?v=<märke>
      const fil = path.resolve(path.dirname(path.join(ROOT, sida)), /src="([^"?]+)/.exec(t)[1]);
      try { vm.runInContext(fs.readFileSync(fil, 'utf8'), ctx, { filename: fil }); } catch(e){}
    });
    // Nyckeln får stå inom citattecken och ha bindestreck ('pe-jamfor', Procentenheter i k1-formatet, 2026-12-21).
    (karta ? karta[1].match(/['"]?[\w-]+['"]?\s*:\s*window\.\w+/g) || [] : []).forEach(par => {
      const m = /['"]?([\w-]+)['"]?\s*:\s*window\.(\w+)/.exec(par), M = ctx[m[2]] && ctx[m[2]].MOMENT;
      if(!M) return;
      M.blad.filter(b => !b.kommer).forEach(b => (M.varianter || ['']).forEach(v =>
        ut.push(sida + '?moment=' + m[1] + '&blad=' + b.nr + v)));
    });
    if(test && ctx[test[1]]) (ctx[test[1]].TESTER || []).forEach(t => ut.push(sida + '?test=' + t.id));
    if(lista && ctx[lista[1]] && typeof ctx[lista[1]].momenten === 'function'){
      const AA = ctx[lista[1]];
      AA.momenten().forEach(D => { const M = D && D.MOMENT; if(!M) return;
        M.blad.filter(b => !b.kommer).forEach(b => (M.varianter || ['']).forEach(v =>
          ut.push(sida + '?moment=' + M.nivaId + '&blad=' + b.nr + v))); });
      (AA.TESTER || []).forEach(t => ut.push(sida + '?test=' + t.id));
    }
    if(prob && ctx.ProbBankAk7){
      const B = ctx.ProbBankAk7;
      (B.TYPER || []).forEach(t => ['A', 'B'].forEach(v => ut.push(sida + '?typ=' + t.id + '&blad=' + v)));
      (B.TEST || []).forEach(t => ut.push(sida + '?test=' + t.id));
      Object.keys(B.BLANDADE || {}).forEach(n => { const c = B.blandade && B.blandade(parseInt(n, 10));
        if(c && c.blad && c.blad.length) ut.push(sida + '?blandade=' + n); });
    }
  });
  return ut;
}
// opt.utanTypval: utan typvalets snutt — för loggningsgrinden, som gör valet själv och mäter vad det loggar.
function preLas(forst, opt){
  const fil = path.join(os.tmpdir(), 'uppgiftssidor-pre-' + process.pid + '.js');
  // TYPVALET (2026-11-28): rätt typval görs innan mätningen, så att svarsraden mäts (verktyg/typval-visa.js).
  fs.writeFileSync(fil, (forst || '') + (opt && opt.utanTypval ? '' : require('./typval-visa').snutt) + "(function(){ var v; Object.defineProperty(window, 'NivaRad', { configurable: true,"
    + " get: function(){ return v; }, set: function(x){ v = x; Object.keys(window).forEach(function(k){"
    + " var M = /^BLAD_/.test(k) && window[k] && window[k].MOMENT; if(!M || !M.nivaPrefix) return;"
    // Bladets eget nummer (nr), inte platsen i listan: Konstruera bråk i k2 d4 har Blad 1 och 3 (nyckeln naddNiva3).
    + " M.blad.forEach(function(b, i){ var n = (b && b.nr) || i + 1; if(n >= 2) try { localStorage.setItem(M.nivaPrefix + '_naddNiva' + n + '_' + M.nivaId, '1'); } catch(e){} }); }); } }); })();");
  return fil;
}
// Filerna som adresserna ligger i — det verktygen mäter, skrivet med --lista (sidlist-grind, 2026-12-24).
function filer(){ return sidor().map(a => a.split('?')[0]).filter((f, i, a) => a.indexOf(f) === i).sort(); }
module.exports = { sidfiler, sidor, filer, preLas };
