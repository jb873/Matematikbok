/* loggning-k4.js — LOGGNINGSGRINDENS BEN FÖR KAPITEL 4 PROCENT (Joachim 2026-11-28, kön: "Loggningsgrinden mäter inte
   procentsidorna"). Anropas av verktyg/loggnings-grind.js. Mäter kapitel 4:s store (window.MasteryK4).

   SIDORNA hittas på skalet, inte på namnet: uppgiftssidorna i nytt format som laddar k4-storen — ak7/k4 och åttans
   ak8/k3 (verktyg/uppgiftssidor.js —
   varje moment, blad, variant och test ur sidans egna datafiler) och metodträningens drillar (varje löv med en bank i
   trädet som kapitel 4:s momentsidor visar, BLAD_*_METOD.trad()). Ett nytt blad, test eller löv mäts utan att listan
   här ändras.

   TVÅ BEN, som grindens övriga:
     DATA    varje grupp bär data-logg (en nod i k4-taxonomin, i k4-storen: data-logg-store="k4") eller data-loggar-ej
             med ett skäl; varje svarsenhet (ruta, valrutnät, teckenruta, typval) har en nod ovanför sig som finns.
     LIVE    sidan fylls med facit (typvalet: rätt val först) och rättas. Varje nod får EXAKT så många nya försök
             'ratt' som sidan har loggade enheter med den noden (enheterna bär data-loggat efter rättningen — första
             försöket per enhet), ingen annan nod något, inget försök 'fel', och ett andra Kontrollera loggar inget.
   --sabba tyst|dubbel|nod   loggningen avslagen, varje försök loggat två gånger, eller gruppens nod bytt mot en som
             inte finns. Varje sabotage ska fälla.
   Noll nätväg; ingen fil ändras (proben skriver bara till den tillfälliga webbläsarens localStorage). */
'use strict';
const path = require('path'), fs = require('fs'), os = require('os'), vm = require('vm'), { spawnSync } = require('child_process');
const ROOT = path.resolve(__dirname, '..');
const fileUrl = p => 'file:///' + p.replace(/\\/g, '/').replace(/ /g, '%20');

function noder(){
  const w = {}; vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'js/data/k4-taxonomi.js'), 'utf8'), { window: w });
  return new Set(w.K4_TAXONOMI.noder.map(n => n.id));
}
// Momentsidorna i kapitel 4 (skalet: momentsida.js) och drillarna i deras träd.
function drillar(){
  const dir = path.join(ROOT, 'ak7/k4'), ut = [];
  fs.readdirSync(dir, { withFileTypes: true }).filter(e => e.isDirectory()).forEach(e => {
    const fil = path.join(dir, e.name, 'index.html');
    if(!fs.existsSync(fil)) return;
    const html = fs.readFileSync(fil, 'utf8');
    if(!/js\/motor\/arbetsyta\/momentsida\.js/.test(html)) return;
    const ctx = {}; ctx.window = ctx; ctx.document = { getElementById(){ return null; }, querySelector(){ return null; }, querySelectorAll(){ return []; },
      createElement(){ return { style: {}, setAttribute(){}, appendChild(){} }; } }; vm.createContext(ctx);
    (html.match(/<script src="[^"?]+\.js(\?[^"]*)?"/g) || []).forEach(t => {   // länken bär ?v=<märke>
      const src = path.resolve(path.dirname(fil), /src="([^"?]+)/.exec(t)[1]);
      if(!/js[\\/](data|motor[\\/](blad|figur|ovamer))[\\/]/.test(src)) return;
      try { vm.runInContext(fs.readFileSync(src, 'utf8'), ctx, { filename: src }); } catch(x){}
    });
    Object.keys(ctx).filter(k => /^BLAD_\w+_METOD$/.test(k) && ctx[k] && typeof ctx[k].trad === 'function').forEach(k => {
      const t = ctx[k].trad();
      (t.kategorier || []).forEach(kat => (kat.lov || []).forEach(l => { if(l.bank && ut.indexOf(l.bank) < 0) ut.push(l.bank); }));
    });
  });
  return ut.map(b => 'js/motor/arbetsyta/drill.html?bank=' + b);
}

const PROBE = String.raw`new Promise(function(res){
  var vanta = function(ms){ return new Promise(function(r){ setTimeout(r, ms); }); };
  (async function(){
    function rot(){ return document.querySelector('.fk-d1-blad') || [].filter.call(document.querySelectorAll('.nf-mount'), function(x){ return !x.hidden; })[0]; }
    for(var t = 0; t < 60 && !(rot() && rot().querySelector('[data-action="kontroll"]')); t++) await vanta(100);
    var m = rot();
    if(!m) return res({ FEL: 'inget blad' });
    if(!window.MasteryK4) return res({ ingenStore: true });
    var SABBA = window.__SABBA || null;
    if(SABBA === 'tyst') MasteryK4.loggaForsok = function(){};
    if(SABBA === 'dubbel'){ var o = MasteryK4.loggaForsok; MasteryK4.loggaForsok = function(){ o.apply(this, arguments); o.apply(this, arguments); }; }
    if(SABBA === 'nod'){ var g0 = m.querySelector('.ovn-grupp[data-logg]'); if(g0) g0.setAttribute('data-logg', 'finns-inte:rakna'); }
    function dek(s){ try { return decodeURIComponent(s); } catch(e){ return s; } }
    function rakna(){ var x = MasteryK4.lasMatris() || {}, n = {}; Object.keys(x).forEach(function(k){ (x[k] || []).forEach(function(p){ var y = k + '|' + p.resultat; n[y] = (n[y] || 0) + 1; }); }); return n; }
    function skillnad(a, b){ var d = {}; Object.keys(b).forEach(function(k){ var x = b[k] - (a[k] || 0); if(x) d[k] = x; }); return d; }
    function nodAv(el){ var g = el.closest('[data-logg]'); return g ? { nod: g.getAttribute('data-logg'), store: g.getAttribute('data-logg-store') || '' } : null; }
    // DATA
    var ut = { data: [], enheter: 0, utanNod: 0, live: null };
    [].forEach.call(m.querySelectorAll('.ovn-grupp'), function(g, gi){
      var r = (g.querySelector('.ovn-grupp-rubrik') || {}).textContent || '';
      ut.data.push({ grupp: (gi + 1) + ' ' + r.replace(/\s+/g, ' ').trim().slice(0, 40), logg: g.getAttribute('data-logg'), store: g.getAttribute('data-logg-store'),
                     loggarEj: g.hasAttribute('data-loggar-ej') ? g.getAttribute('data-loggar-ej') : null });
    });
    var enheter = [].slice.call(m.querySelectorAll('.ovn-in, .valruta-grid, .ovn-tecken'));
    ut.enheter = enheter.length;
    ut.enhetNoder = {};
    enheter.forEach(function(e){ var n = nodAv(e); if(!n){ if(!e.closest('[data-loggar-ej]')) ut.utanNod++; return; } ut.enhetNoder[n.nod + '|' + n.store] = 1; });
    // LIVE: typvalet rätt först, sedan facit i varje synlig ruta, rätt val i valrutorna och teckenrutorna.
    var fore = rakna();
    [].forEach.call(m.querySelectorAll('.ovn-typval-grid'), function(g){ var r = dek(g.dataset.ratt);
      var b = [].filter.call(g.querySelectorAll('.valruta-btn'), function(x){ return dek(x.dataset.val) === r; })[0]; if(b) b.click(); });
    await vanta(150);
    function facitAv(i){ var d = i.dataset; if(d.brakdel != null){ var p = String(d.visa).split('/'); return d.brakdel === 't' ? p[0] : p[1]; }
      if(d.pform != null) return d.visa; if(d.visa0 || d.visa) return d.visa0 || d.visa;
      // Tomt facit (data-visa="", Resten-raden som ska stå tom, 2026-11-29): rutan lämnas tom, som eleven gör.
      if(d.visa === '' && d.svar === undefined) return '';
      return String(d.svar).replace('.', ','); }
    [].forEach.call(m.querySelectorAll('.ovn-in'), function(i){ if(i.offsetParent === null) return; i.value = facitAv(i); i.dispatchEvent(new Event('input', { bubbles: true })); });
    [].forEach.call(m.querySelectorAll('.valruta-grid:not(.ovn-typval-grid)'), function(g){ if(!g.offsetParent) return; var r = dek(g.dataset.ratt).split('|');
      [].forEach.call(g.querySelectorAll('.valruta-btn'), function(b){ if(r.indexOf(dek(b.dataset.val)) >= 0) b.click(); }); });
    [].forEach.call(m.querySelectorAll('.ovn-tecken'), function(s){ var r = dek(s.dataset.ratt); var c = [].filter.call(s.querySelectorAll('.ak8-chip'), function(x){ return x.dataset.val === r; })[0]; if(c) c.click(); });
    var kn = m.querySelector('[data-action="kontroll"]');
    kn.click(); await vanta(300);
    var efter1 = rakna(); kn.click(); await vanta(300); var efter2 = rakna();
    // Väntat: varje enhet som bär data-loggat (första försöket loggat) — ett försök 'ratt' till sin nod.
    var vant = {};
    [].forEach.call(m.querySelectorAll('[data-loggat]'), function(e){ var n = nodAv(e); if(n) vant[n.nod + '|ratt'] = (vant[n.nod + '|ratt'] || 0) + 1; });
    ut.live = { nya: skillnad(fore, efter1), andraTrycket: skillnad(efter1, efter2), vant: vant };
    res(Object.assign(ut, { jsFel: window.__e || [] }));
  })().catch(function(e){ res({ FEL: e.message }); });
})`;

/* kor({ sabba, bara }) → antal brott; skriver raderna med console.log. */
function kor(opt){
  opt = opt || {};
  const NODER = noder(), US = require('./uppgiftssidor');
  /* Uppgiftssidorna som loggar i k4-storen hittas på storen (sidan laddar js/mastery-k4.js), inte på mappen: sjuans
     ak7/k4 och åttans kapitel 3 Procent (ak8/k3, samma löv, Joachim 2026-12-04). */
  const k4store = s => { try { return /js\/mastery-k4\.js/.test(fs.readFileSync(path.join(ROOT, s.split('?')[0]), 'utf8')); } catch(e){ return false; } };
  const sidor = US.sidor().filter(k4store).concat(drillar()).filter(s => !opt.bara || s.indexOf(opt.bara) >= 0);
  const TMP = path.join(os.tmpdir(), 'loggningsgrind-k4-' + process.pid + '.js');
  fs.writeFileSync(TMP, PROBE);
  const PRE = US.preLas("window.__e=[]; window.addEventListener('error', function(e){ window.__e.push(String(e.message)); });"
    + (opt.sabba ? ' window.__SABBA=' + JSON.stringify(opt.sabba) + ';' : ''), { utanTypval: true });   // proben gör typvalet själv
  let fel = 0, matta = 0, forsok = 0;
  console.log('\nKAPITEL 4 PROCENT — uppgiftssidorna och drillarna loggar i k4-storen (hittade på skalet: ' + sidor.length + ' sidor)' + (opt.sabba ? ' · SABOTAGE: ' + opt.sabba : ''));
  if(!sidor.length){ fel++; console.log('✗ inga procentsidor hittades — benet mäter ingenting'); }
  sidor.forEach(sida => {
    const fil = sida.split('?')[0], fraga = sida.slice(fil.length);
    const r = spawnSync('node', [path.join(__dirname, 'cdp-kor.js'), fileUrl(path.join(ROOT, fil)) + fraga, TMP, '--pre', PRE, '--vanta-pa', 'laddad',
      '--viewport', '1366x768', '--timeout', '120000'], { encoding: 'utf8', timeout: 180000 });
    let u = null; try { u = JSON.parse((r.stdout || '').trim().split('\n').filter(l => l.trim().startsWith('{')).pop()); } catch(e){}
    const kort = sida.replace(/^ak7\/k4\//, '').replace(/^js\/motor\/arbetsyta\//, '');
    if(!u || u.FEL){ fel++; console.log('✗ ' + kort + ': ' + (u ? u.FEL : 'inget svar')); return; }
    if(u.ingenStore){ fel++; console.log('✗ ' + kort + ': sidan laddar ingen k4-store (window.MasteryK4) — ingenting kan loggas'); return; }
    let b = 0;
    const brott = t => { b++; fel++; console.log('✗ ' + kort + ': ' + t); };
    if(u.jsFel && u.jsFel.length) brott('JS-fel: ' + u.jsFel.slice(0, 3).join(' | '));
    // DATA
    u.data.forEach(g => {
      if(!g.logg && g.loggarEj === null) return brott('DATA grupp ' + g.grupp + ': varken data-logg eller data-loggar-ej');
      if(g.loggarEj !== null && !g.loggarEj.trim()) brott('DATA grupp ' + g.grupp + ': loggarEj utan skäl');
      if(g.logg && !NODER.has(g.logg)) brott('DATA grupp ' + g.grupp + ': noden "' + g.logg + '" finns inte i k4-taxonomin');
      if(g.logg && g.store !== 'k4') brott('DATA grupp ' + g.grupp + ': noden "' + g.logg + '" loggar inte i k4-storen (data-logg-store="' + (g.store || '') + '")');
    });
    if(u.utanNod) brott('DATA ' + u.utanNod + ' svarsenheter utan nod ovanför sig');
    Object.keys(u.enhetNoder).forEach(k => { const [n, s] = k.split('|');
      if(!NODER.has(n)) brott('DATA en svarsenhet loggar till "' + n + '", som inte finns i k4-taxonomin');
      else if(s !== 'k4') brott('DATA en svarsenhet med noden "' + n + '" loggar inte i k4-storen'); });
    // LIVE
    const L = u.live, nycklar = new Set(Object.keys(L.vant).concat(Object.keys(L.nya)));
    if(!Object.keys(L.vant).length) brott('LIVE inga loggade enheter efter rättningen — grinden kan inte mäta loggningen');
    [...nycklar].forEach(k => { if((L.nya[k] || 0) !== (L.vant[k] || 0)) brott('LIVE ' + k.replace('|', ' ') + ' fick ' + (L.nya[k] || 0) + ' nya försök, väntat ' + (L.vant[k] || 0)); });
    Object.keys(L.andraTrycket).forEach(k => brott('LIVE ett andra Kontrollera loggade ' + L.andraTrycket[k] + ' till ' + k.replace('|', ' ') + ' (första försöket ska räknas)'));
    matta++; Object.keys(L.nya).forEach(k => { forsok += L.nya[k]; });
    if(!b) console.log('✓ ' + kort + ': ' + u.data.length + ' grupper → ' + Object.keys(L.nya).map(k => k.replace('|ratt', '') + ' +' + L.nya[k]).join(', '));
  });
  try { fs.unlinkSync(TMP); fs.unlinkSync(PRE); } catch(e){}
  console.log('  kapitel 4: ' + matta + ' sidor mätta, ' + forsok + ' försök');
  return fel;
}
module.exports = { kor: kor, drillar: drillar };
