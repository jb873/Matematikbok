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

/* STORARNA (nattens order 1c, 2026-12-07): benet mäter nu VARJE uppgiftssida i nytt format, inte bara kapitel 4:s.
   Gruppens data-logg-store väljer storen som kärnan (blad-karna-b.js): "k4" → MasteryK4, "k3" → MasteryK3, inget →
   Mastery (k1); "k2" → MasteryK2 (bråken, 2026-12-26). Noden prövas mot sin stores taxonomi. Problemlösningens sidor
   (k3 d5, .prob-uppg med data-nod) mäts med egen fyllning, se PROBLEMLÖSNINGEN i proben. */
/* K2 (Joachim 2026-12-26, svar efter d8cccf2): bråkens uppgiftssidor (k2 d1–d7) loggar i MasteryK2 (data-logg-store="k2"). */
const STORAR = { '': { tax: 'js/data/k1-taxonomi.js', namn: 'K1_TAXONOMI' }, k2: { tax: 'js/data/k2-taxonomi.js', namn: 'K2_TAXONOMI' },
                 k3: { tax: 'js/data/k3-taxonomi.js', namn: 'K3_TAXONOMI' },
                 k4: { tax: 'js/data/k4-taxonomi.js', namn: 'K4_TAXONOMI' } };
function noder(){
  const ut = {};
  Object.keys(STORAR).forEach(k => { const w = {}; vm.runInNewContext(fs.readFileSync(path.join(ROOT, STORAR[k].tax), 'utf8'), { window: w });
    ut[k] = new Set(w[STORAR[k].namn].noder.map(n => n.id)); });
  return ut;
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
    var ST = { '': window.Mastery, k2: window.MasteryK2, k3: window.MasteryK3, k4: window.MasteryK4 };
    if(!ST[''] && !ST.k2 && !ST.k3 && !ST.k4) return res({ ingenStore: true });
    var SABBA = window.__SABBA || null;
    Object.keys(ST).forEach(function(k){ var S = ST[k]; if(!S || !S.loggaForsok) return;
      if(SABBA === 'tyst') S.loggaForsok = function(){};
      if(SABBA === 'dubbel'){ var o = S.loggaForsok; S.loggaForsok = function(){ o.apply(this, arguments); o.apply(this, arguments); }; } });
    if(SABBA === 'nod'){ var g0 = m.querySelector('.ovn-grupp[data-logg]'); if(g0) g0.setAttribute('data-logg', 'finns-inte:rakna'); }
    /* PROBLEMLÖSNINGEN (k3 d5 i nytt format; Joachim 2026-12-26, svar efter d8cccf2): ProbBlad/ProbBlad2 ritar .prob-uppg
       med data-nod (k3-storen), inte bladkärnans grupper. Varje uppgift fylls med motorns eget lösningsförslag
       (ProbModell.losningsforslag: delarnas namn och uttryck, ekvationen, kedjan, insättningen, svaret), rättas två
       gånger och ska ge EXAKT ett försök 'ratt' till sin nod (data-loggat på uppgiften), ett andra tryck inget. En uppgift
       utan nod är bara godtagen som kategori 3.2 (typ 'rabatter': åttans stoff, Joachims beslut, prob-bank-ak7.js). */
    if(m.querySelector('.prob-kort') && window.ProbBankAk7 && window.ProbModell){
      var BK = window.ProbBankAk7, PM = window.ProbModell, Q = new URLSearchParams(location.search), bl;
      if(Q.get('test')) bl = BK.testBlad(Q.get('test')) || BK.testBlad('test1');
      else if(Q.get('blandade')){ var cfgB = BK.blandade(parseInt(Q.get('blandade'), 10)), bidB = m.getAttribute('data-blad');
        bl = ((window.ProbBlandade && cfgB) ? window.ProbBlandade.bladen(cfgB) : []).filter(function(x){ return x.id === bidB; })[0] || { uppgifter: [] }; }
      else { var ty = BK.typ(Q.get('typ') || Q.get('blad')) || BK.TYPER[0]; bl = BK.blad(ty.id, (Q.get('blad') || 'A').toUpperCase()); }
      var pu = [].slice.call(m.querySelectorAll('.prob-uppg'));
      if(SABBA === 'nod' && pu[0]) pu[0].setAttribute('data-nod', 'finns-inte:problem');
      function sk(y, v){ if(!y) return; var f = y.querySelector('.seg-text') || (y.matches && y.matches('input') ? y : null); if(!f) return; f.value = v; f.dispatchEvent(new Event('input', { bubbles: true })); }
      function insatt(ut, x, v){ return String(ut).replace(new RegExp('(\\d)\\s*' + v, 'g'), '$1·(' + x + ')').replace(new RegExp(v, 'g'), '(' + x + ')').replace(/\(([0-9]+)\)/g, '$1'); }
      var pd = { data: [], enheter: pu.length, utanNod: 0, enhetNoder: {}, live: null, ejLost: [] };
      pu.forEach(function(el, i){ var u = bl.uppgifter[i] || {}, n = el.getAttribute('data-nod');
        if(n && n !== 'undefined' && n !== 'null') pd.data.push({ grupp: 'uppgift ' + (i + 1), logg: n, store: 'k3', loggarEj: null });
        else pd.data.push({ grupp: 'uppgift ' + (i + 1), logg: null, store: 'k3',
          loggarEj: u.typ === 'rabatter' ? 'kategori 3.2 (rabatter) hör till åttan, Joachims beslut (prob-bank-ak7.js)' : null });
        if(n && n !== 'undefined' && n !== 'null') pd.enhetNoder[n + '|k3'] = 1; });
      var fore0 = rakna();
      pu.forEach(function(el, i){
        var u = bl.uppgifter[i]; if(!u) return; var l = PM.losningsforslag(u); if(!l){ pd.ejLost.push((i + 1) + ' (inget lösningsförslag)'); return; }
        var nyk = PM.nycklarAv(u), v = u.variabel || 'x', x = l.varden[l.valdDel];
        var namn = {}; (u.delar || []).forEach(function(d){ namn[d.nyckel] = d.namn; });
        if(el.querySelectorAll('.prob-delrad').length){
          var nd = el.querySelector('.prob-nydel'), g = 0;
          while(el.querySelectorAll('.prob-delrad').length < nyk.length && nd && g++ < 9) nd.click();
          nyk.forEach(function(k, ri){
            var dr = el.querySelectorAll('.prob-delrad')[ri], ir = el.querySelectorAll('.prob-insattrad')[ri];
            var nm = dr && dr.querySelector('.prob-namn'); if(nm){ nm.value = namn[k] || k; nm.dispatchEvent(new Event('input', { bubbles: true })); }
            sk(dr && dr.querySelector('.prob-uttryck'), l.uttryck[k]);
            var be = ir && ir.querySelector('.prob-berakning'); if(be && !be.hidden) sk(be, insatt(l.uttryck[k], x, v));
            sk(ir && ir.querySelector('.prob-varde'), l.insattning[k]);
            var sr = [].filter.call(el.querySelectorAll('.prob-svarrad2'), function(r){ return !r.classList.contains('prob-svarrad-en'); })[ri];
            sk(sr && sr.querySelector('.prob-svar'), l.svar[k]);
          });
          var en = el.querySelector('.prob-svarrad-en .prob-svar');
          if(en) sk(en, (u.svarDelar || nyk).map(function(k){ return (namn[k] || k) + ' ' + l.svar[k]; }).join(' och '));
        } else sk(el.querySelector('.prob-svar'), l.svar[nyk[0]]);
        if(el.querySelector('.prob-foljd') && u.foljdfraga){
          var mal = PM.utvardera(u.foljdfraga.uttryck, l.varden); sk(el.querySelector('.prob-foljd'), String(mal).replace('.', ',') + ' ' + u.foljdfraga.enhet); }
        var rader = [l.ekvation].concat(l.kedja);
        var kn0 = [].filter.call(el.querySelectorAll('.mini-btn'), function(b){ return !b.classList.contains('prob-nydel'); })[0], g2 = 0;
        while(el.querySelectorAll('.eq-vl .seg-text').length < rader.length && kn0 && g2++ < 9) kn0.click();
        var evl = el.querySelectorAll('.eq-vl .seg-text'), ehl = el.querySelectorAll('.eq-hl .seg-text');
        rader.forEach(function(r, ri){ if(!evl[ri]) return; evl[ri].value = r.vl; ehl[ri].value = r.hl;
          evl[ri].dispatchEvent(new Event('input', { bubbles: true })); ehl[ri].dispatchEvent(new Event('input', { bubbles: true })); });
      });
      var knp = m.querySelector('[data-action="kontroll"]');
      knp.click(); await vanta(300);
      var ef1 = rakna(); knp.click(); await vanta(300); var ef2 = rakna();
      var vantP = {};
      pu.forEach(function(el, i){ var n = el.getAttribute('data-nod'), ok = !!el.querySelector('.uppg-klar.show');
        if(bl.uppgifter[i] && bl.uppgifter[i].nod && !ok) pd.ejLost.push((i + 1) + ' (' + ((el.querySelector('.uppg-besked') || {}).textContent || 'inte klar').slice(0, 80) + ')');
        if(el.hasAttribute('data-loggat') && n) vantP['k3·' + n + '|ratt'] = (vantP['k3·' + n + '|ratt'] || 0) + 1; });
      pd.live = { nya: skillnad(fore0, ef1), andraTrycket: skillnad(ef1, ef2), vant: vantP };
      return res(Object.assign(pd, { prob: true, jsFel: window.__e || [] }));
    }
    function dek(s){ try { return decodeURIComponent(s); } catch(e){ return s; } }
    function rakna(){ var n = {}; Object.keys(ST).forEach(function(s){ if(!ST[s] || !ST[s].lasMatris) return; var x = ST[s].lasMatris() || {};
      Object.keys(x).forEach(function(k){ (x[k] || []).forEach(function(p){ var y = s + '·' + k + '|' + p.resultat; n[y] = (n[y] || 0) + 1; }); }); }); return n; }
    function skillnad(a, b){ var d = {}; Object.keys(b).forEach(function(k){ var x = b[k] - (a[k] || 0); if(x) d[k] = x; }); return d; }
    function nodAv(el){ var g = el.closest('[data-logg]'); return g ? { nod: g.getAttribute('data-logg'), store: g.getAttribute('data-logg-store') || '' } : null; }
    // DATA
    var ut = { data: [], enheter: 0, utanNod: 0, live: null };
    [].forEach.call(m.querySelectorAll('.ovn-grupp'), function(g, gi){
      var r = (g.querySelector('.ovn-grupp-rubrik') || {}).textContent || '';
      ut.data.push({ grupp: (gi + 1) + ' ' + r.replace(/\s+/g, ' ').trim().slice(0, 40), logg: g.getAttribute('data-logg'), store: g.getAttribute('data-logg-store'),
                     loggarEj: g.hasAttribute('data-loggar-ej') ? g.getAttribute('data-loggar-ej') : null,
                     // RADENS EGEN NOD (kärnan (e), d1:s lövtaggning): gruppen utan logg är hel om varje svarsenhet har en rad med nod.
                     radLogg: g.querySelectorAll('[data-logg]').length,
                     enheterUtanRad: [].filter.call(g.querySelectorAll('.ovn-in, .valruta-grid, .ovn-tecken, .ovn-ftrad'), function(e){
                       var n = e.closest('[data-logg]'); return !(n && g.contains(n)); }).length });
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
    function skriv(i, x){ i.value = x; i.dispatchEvent(new Event('input', { bubbles: true })); }
    function primf(n){ var f = [], d = 2; while(n > 1){ while(n % d === 0){ f.push(d); n /= d; } d++; } return f; }
    function tradAv(n){ var f = primf(n); if(f.length === 1) return { v: String(n), p: true, b: null };
      return { v: String(n), p: false, b: [ { v: String(f[0]), p: true, b: null }, tradAv(n / f[0]) ] }; }
    function facitAv(i){ var d = i.dataset; if(d.brakdel != null){ var p = String(d.visa).split('/'); return d.brakdel === 't' ? p[0] : p[1]; }
      if(d.pform != null) return d.visa; if(d.visa0 || d.visa) return d.visa0 || d.visa;
      // Tomt facit (data-visa="", Resten-raden som ska stå tom, 2026-11-29): rutan lämnas tom, som eleven gör.
      if(d.visa === '' && d.svar === undefined) return '';
      return String(d.svar).replace('.', ','); }
    // d1:s rutor (2026-12-07): faktorparet (första paret i radens data-parvisa), intervallet (ett tal inuti), faktorträdet.
    [].forEach.call(m.querySelectorAll('.ovn-in'), function(i){ if(i.offsetParent === null) return;
      // Bråkrutorna (k2 d5–d7) och "tre olika sätt" (k2 d1) fylls för sig, nedan.
      if(i.classList.contains('brak5-cell') || i.classList.contains('ovn-tresatt-in')) return;
      var rad = i.closest('.ovn-rad');
      if(i.dataset.faktorpar !== undefined && rad){ var par = [].slice.call(rad.querySelectorAll('input[data-faktorpar]')),
        pp = (rad.dataset.parvisa || '').split(',')[0].split('·').map(function(x){ return x.trim(); }); return skriv(i, pp[par.indexOf(i)]); }
      if(i.dataset.min !== undefined && i.dataset.max !== undefined && rad){ var lo = parseFloat(i.dataset.min), hi = parseFloat(i.dataset.max),
        pr = [].slice.call(rad.querySelectorAll('input[data-min]')), x = lo + (hi - lo) * (pr.indexOf(i) ? 0.75 : 0.5);
        return skriv(i, String(Math.round(x * 1e6) / 1e6).replace('.', ',')); }
      // d2:s rutor (2026-12-07): mellanledet (första godkända formen), enheten, dela upp i termer (två termer med rätt summa),
      // två tal (talet på rutans plats). Räkneytans siffror fylls efteråt.
      if(i.dataset.mellan && i.dataset.svar === undefined && i.dataset.visa === undefined) return skriv(i, i.dataset.mellan.split('|')[0]);
      // Mellanledet utan parentes (k3 d3 Parenteser, data-parentesmellan; 2026-12-08): rutan har inget eget facit, så
      // proben skrev "undefined". Nu skrivs kärnans facit, byggt av rättarens egen funktion som facitvisningen
      // (blad-karna-b.js, MellanledRattare.facitTermer), både när ledet krävs och när det är frivilligt.
      if(i.dataset.parentesmellan !== undefined && window.MellanledRattare){
        var mt = window.MellanledRattare.facitTermer(dek(i.dataset.parentesmellan));
        if(mt) return skriv(i, mt.map(function(x, k){ return k === 0 ? x : (String(x)[0] === '-' ? ' - ' + String(x).slice(1) : ' + ' + x); }).join(''));
      }
      // Ett frivilligt led utan facit lämnas tomt, som eleven får göra (data-krav="frivilligt": tomt är varken fel eller
      // räknat).
      if(i.dataset.krav === 'frivilligt' && i.dataset.svar === undefined && i.dataset.visa === undefined) return skriv(i, '');
      if(i.dataset.enhet) return skriv(i, i.dataset.enhet);
      if(i.dataset.term !== undefined){ var T = parseFloat(i.dataset.term), h = Math.floor(T / 2); return skriv(i, h + ' + ' + (T - h)); }
      if(i.dataset.tvatal !== undefined) return skriv(i, i.dataset.tvatal.split(',')[+i.dataset.pos].replace('.', ','));
      skriv(i, facitAv(i)); });
    /* TRE OLIKA SÄTT (k2 d1 Hela tal i bråkform, .ovn-tresatt; Joachim 2026-12-27, svar efter 249687e): rutorna har inget
       facit, och proben skrev "undefined" i dem, så raden loggade fel (1A, 1B, 3A, 3B). Nu tre olika bråk med radens värde
       (data-varde): v/1, 2v/2, 3v/3, som innehållsfilens "t.ex. 2/1, 4/2, 6/3". */
    [].forEach.call(m.querySelectorAll('.ovn-tresatt'), function(r){ if(!r.offsetParent) return; var v = parseInt(r.dataset.varde, 10);
      [].forEach.call(r.querySelectorAll('.brak-svar-frak'), function(f, k){
        var t = f.querySelector('[data-brakdel="t"]'), n = f.querySelector('[data-brakdel="n"]');
        if(t) skriv(t, String(v * (k + 1))); if(n) skriv(n, String(k + 1)); }); });
    /* BRÅKRUTORNA (k2 d5–d7, .brak5-cell; Joachim 2026-12-27, svar efter 249687e): facit ur innehållsfilen, inte ur sidan
       (verktyg/k2-brak-facit.js, i window.__K2FACIT per adress). Raden hittas på uppgiftens nummer (gruppens rubrik) och
       bokstaven; enheterna (.brak-svar) fylls i ordning: heltal i heltalsrutan, bråk i täljare och nämnare, blandad form
       i alla tre. En rad utan facit i filen, eller med fler enheter än filen har svar, blir ett brott (brakFel). */
    var K2F = null, adr = decodeURIComponent(location.href);
    Object.keys(window.__K2FACIT || {}).forEach(function(k){ if(adr.slice(-k.length) === k) K2F = window.__K2FACIT[k]; });
    ut.brakFel = []; ut.brakEnheter = 0;
    var grupper = [].slice.call(m.querySelectorAll('.ovn-grupp')), sedda = [];
    [].forEach.call(m.querySelectorAll('.brak-svar'), function(e){
      if(!e.querySelector('.brak5-cell') || !e.offsetParent) return;
      var rad = e.closest('.ovn-brak-rad, .ovn-rad'), g = e.closest('.ovn-grupp');
      if(!rad || sedda.indexOf(rad) >= 0) return; sedda.push(rad);
      var nr = String(parseInt(((g && g.querySelector('.ovn-grupp-rubrik')) || {}).textContent, 10) || (grupper.indexOf(g) + 1));
      var lb = rad.querySelector('.ovn-label'), bo = lb ? lb.textContent.replace(/[)\s]/g, '') : '';
      // En uppgift med en enda deluppgift (a) visar ingen bokstav på sidan: då gäller uppgiftens enda svar.
      var ettSvar = K2F && K2F[nr] && Object.keys(K2F[nr]).length === 1 ? K2F[nr][Object.keys(K2F[nr])[0]] : null;
      var svarL = K2F && K2F[nr] && (K2F[nr][bo] || ettSvar);
      var enh = [].filter.call(rad.querySelectorAll('.brak-svar'), function(x){ return x.querySelector('.brak5-cell'); });
      if(!svarL){ ut.brakFel.push('uppg ' + nr + (bo ? ' ' + bo + ')' : '') + ': ' + (K2F ? 'inget facit i innehållsfilen' : 'adressen saknas i innehållsfilens facit')); return; }
      if(svarL.length !== enh.length){ ut.brakFel.push('uppg ' + nr + (bo ? ' ' + bo + ')' : '') + ': ' + enh.length + ' enheter på sidan, ' + svarL.length + ' svar i innehållsfilen'); return; }
      enh.forEach(function(x, k){
        var s = String(svarL[k]), mm = /^(?:(\d+) )?(\d+)\/(\d+)$/.exec(s), hel = mm ? (mm[1] || '') : s, t = mm ? mm[2] : '', n = mm ? mm[3] : '';
        var ch = x.querySelector('.brak-hel'), ct = x.querySelector('.brak-t'), cn = x.querySelector('.brak-n');
        if(ch) skriv(ch, hel); if(ct) skriv(ct, t); if(cn) skriv(cn, n);
        if(!ch && hel) ut.brakFel.push('uppg ' + nr + (bo ? ' ' + bo + ')' : '') + ': svaret ' + s + ' har ett heltal men enheten saknar heltalsruta');
        ut.brakEnheter++; });
    });
    [].forEach.call(m.querySelectorAll('.ovn-uppst .mult-upp-ans'), function(c){ if(c.offsetParent) skriv(c, c.dataset.expect); });
    [].forEach.call(m.querySelectorAll('.ovn-ftrad'), function(d){ if(d.__ft && d.offsetParent) d.__ft.satt(tradAv(parseInt(d.dataset.ftrad, 10))); });
    [].forEach.call(m.querySelectorAll('.valruta-grid:not(.ovn-typval-grid)'), function(g){ if(!g.offsetParent) return; var r = dek(g.dataset.ratt).split('|');
      [].forEach.call(g.querySelectorAll('.valruta-btn'), function(b){ if(r.indexOf(dek(b.dataset.val)) >= 0) b.click(); }); });
    [].forEach.call(m.querySelectorAll('.ovn-tecken'), function(s){ var r = dek(s.dataset.ratt); var c = [].filter.call(s.querySelectorAll('.ak8-chip'), function(x){ return x.dataset.val === r; })[0]; if(c) c.click(); });
    var kn = m.querySelector('[data-action="kontroll"]');
    kn.click(); await vanta(300);
    var efter1 = rakna(); kn.click(); await vanta(300); var efter2 = rakna();
    // Väntat: varje enhet som bär data-loggat (första försöket loggat) — ett försök 'ratt' till sin nod.
    var vant = {};
    [].forEach.call(m.querySelectorAll('[data-loggat]'), function(e){ var n = nodAv(e); if(n){ var y = n.store + '·' + n.nod + '|ratt'; vant[y] = (vant[y] || 0) + 1; } });
    ut.live = { nya: skillnad(fore, efter1), andraTrycket: skillnad(efter1, efter2), vant: vant };
    res(Object.assign(ut, { jsFel: window.__e || [] }));
  })().catch(function(e){ res({ FEL: e.message }); });
})`;

/* kor({ sabba, bara }) → antal brott; skriver raderna med console.log. */
function kor(opt){
  opt = opt || {};
  const NODER = noder(), US = require('./uppgiftssidor');
  /* Uppgiftssidorna: varje uppgiftssida i nytt format (verktyg/uppgiftssidor.js, hittad på skalet) — sedan nattens
     order 1c (2026-12-07) alla, inte bara de som laddar k4-storen; d1 Positionssystem och kapitel 3:s algebra med. */
  /* Sidorna med balanskedjan (k3 d4 Ekvationer, ekvationer-balans.js) har ingen bladkärna att fylla: de mäts av
     loggnings-grindens ben KEDJAN, adress för adress (2026-12-26). */
  const kedja = f => fs.readFileSync(path.join(ROOT, f.split('?')[0]), 'utf8').indexOf('ekvationer-balans/ekvationer-balans.js') >= 0;
  const sidor = US.sidor().filter(s => !kedja(s)).concat(drillar()).filter(s => !opt.bara || s.indexOf(opt.bara) >= 0);
  const TMP = path.join(os.tmpdir(), 'loggningsgrind-k4-' + process.pid + '.js');
  fs.writeFileSync(TMP, PROBE);
  // Bråkrutornas facit (k2 d5–d7) ur innehållsfilerna, verktyg/k2-brak-facit.js (Joachim 2026-12-27, svar efter 249687e).
  const K2 = require('./k2-brak-facit').facit();
  const PRE = US.preLas("window.__e=[]; window.addEventListener('error', function(e){ window.__e.push(String(e.message)); });"
    + ' window.__K2FACIT=' + JSON.stringify(K2.facit) + ';'
    + (opt.sabba ? ' window.__SABBA=' + JSON.stringify(opt.sabba) + ';' : ''), { utanTypval: true });   // proben gör typvalet själv
  let fel = 0, matta = 0, forsok = 0;
  console.log('\nUPPGIFTSSIDORNA I NYTT FORMAT — uppgiftssidorna och kapitel 4:s drillar loggar i sin store (hittade på skalet: ' + sidor.length + ' sidor)' + (opt.sabba ? ' · SABOTAGE: ' + opt.sabba : ''));
  if(!sidor.length){ fel++; console.log('✗ inga uppgiftssidor hittades — benet mäter ingenting'); }
  K2.fel.filter(f => !opt.bara || f.adress.indexOf(opt.bara) >= 0).forEach(f => { fel++;
    console.log('✗ ' + f.adress + ': innehållsfilens facit, uppg ' + f.uppgift + (f.bokstav ? ' ' + f.bokstav + ')' : '') + ': ' + f.varfor); });
  sidor.forEach(sida => {
    const fil = sida.split('?')[0], fraga = sida.slice(fil.length);
    const r = spawnSync('node', [path.join(__dirname, 'cdp-kor.js'), fileUrl(path.join(ROOT, fil)) + fraga, TMP, '--pre', PRE, '--vanta-pa', 'laddad',
      '--viewport', '1366x768', '--timeout', '120000'], { encoding: 'utf8', timeout: 180000 });
    let u = null; try { u = JSON.parse((r.stdout || '').trim().split('\n').filter(l => l.trim().startsWith('{')).pop()); } catch(e){}
    const kort = sida.replace(/^ak7\/k4\//, '').replace(/^js\/motor\/arbetsyta\//, '');
    if(!u || u.FEL){ fel++; console.log('✗ ' + kort + ': ' + (u ? u.FEL : 'inget svar')); return; }
    if(u.ingenStore){ fel++; console.log('✗ ' + kort + ': sidan laddar ingen store (Mastery, MasteryK2, MasteryK3, MasteryK4) — ingenting kan loggas'); return; }
    let b = 0;
    const brott = t => { b++; fel++; console.log('✗ ' + kort + ': ' + t); };
    if(u.jsFel && u.jsFel.length) brott('JS-fel: ' + u.jsFel.slice(0, 3).join(' | '));
    // DATA
    u.data.forEach(g => {
      if(!g.logg && g.loggarEj === null && !(g.radLogg && !g.enheterUtanRad))
        return brott('DATA grupp ' + g.grupp + ': varken data-logg eller data-loggar-ej' + (g.radLogg ? ' (' + g.enheterUtanRad + ' svarsenheter utan radens nod)' : ''));
      if(g.loggarEj !== null && !g.loggarEj.trim()) brott('DATA grupp ' + g.grupp + ': loggarEj utan skäl');
      const st = g.store || '';
      if(g.logg && !NODER[st]) brott('DATA grupp ' + g.grupp + ': okänd store data-logg-store="' + st + '"');
      else if(g.logg && !NODER[st].has(g.logg)) brott('DATA grupp ' + g.grupp + ': noden "' + g.logg + '" finns inte i ' + (st || 'k1') + '-taxonomin');
    });
    if(u.utanNod) brott('DATA ' + u.utanNod + ' svarsenheter utan nod ovanför sig');
    Object.keys(u.enhetNoder).forEach(k => { const [n, s] = k.split('|');
      if(!NODER[s || '']) brott('DATA en svarsenhet med noden "' + n + '" har okänd store "' + s + '"');
      else if(!NODER[s || ''].has(n)) brott('DATA en svarsenhet loggar till "' + n + '", som inte finns i ' + (s || 'k1') + '-taxonomin'); });
    // LIVE
    (u.brakFel || []).forEach(t => brott('LIVE bråkrutorna, ' + t));
    (u.ejLost || []).forEach(t => brott('LIVE problemuppgift ' + t + ' blev inte löst av lösningsförslaget — grinden kan inte mäta loggningen'));
    const L = u.live, nycklar = new Set(Object.keys(L.vant).concat(Object.keys(L.nya)));
    if(!Object.keys(L.vant).length) brott('LIVE inga loggade enheter efter rättningen — grinden kan inte mäta loggningen');
    [...nycklar].forEach(k => { if((L.nya[k] || 0) !== (L.vant[k] || 0)) brott('LIVE ' + k.replace('|', ' ') + ' fick ' + (L.nya[k] || 0) + ' nya försök, väntat ' + (L.vant[k] || 0)); });
    Object.keys(L.andraTrycket).forEach(k => brott('LIVE ett andra Kontrollera loggade ' + L.andraTrycket[k] + ' till ' + k.replace('|', ' ') + ' (första försöket ska räknas)'));
    matta++; Object.keys(L.nya).forEach(k => { forsok += L.nya[k]; });
    if(!b) console.log('✓ ' + kort + ': ' + u.data.length + ' grupper → ' + Object.keys(L.nya).map(k => k.replace('|ratt', '') + ' +' + L.nya[k]).join(', ')
      + (u.brakEnheter ? ' (' + u.brakEnheter + ' bråkenheter ur innehållsfilen)' : ''));
  });
  try { fs.unlinkSync(TMP); fs.unlinkSync(PRE); } catch(e){}
  console.log('  uppgiftssidorna i nytt format: ' + matta + ' sidor mätta, ' + forsok + ' försök');
  return fel;
}
module.exports = { kor: kor, drillar: drillar };
