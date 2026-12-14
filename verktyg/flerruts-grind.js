/* flerruts-grind.js — GRINDEN mot "grön rad med fel kvar" (order 2026-09-21).
   Bakgrund: i en rad med flera rutor rensade varje ruta hela radens ✓/✗ vid rättning → bara sista rutans bock blev kvar;
   A, B fel + C rätt visade ✓ (sjuans kärna blad-karna-b/blad-karna). Åttans moduler rättade raden som helhet (aldrig ✓
   med fel) men visade inte rutornas egen status. Regeln: VARJE ruta visar sin egen markering, raden är grön bara om alla
   rutor är rätt.
   Kör, per blad i riktig browser: fyll SISTA rutan rätt och övriga FEL i varje flerrutsrad → kräv att raden inte är ✓
   och att rutorna visar egen status (sista ok, övriga fel) för tallinje-/talföljds-/hopp-rader. Facit läses ur bladets
   egen facit-text efter en första rättning (åk8) resp. data-svar (åk7).
   En rad som RÄKNAS men inte PROVAS (facit oläsligt, blir inte grön av rätt svar, en enda ruta …) fäller
   grinden sedan 2026-10-10 — antalet oprovade rader står i utskriften.
   Kör:  node verktyg/flerruts-grind.js [--sida grunder]        Exit 1 vid fel. Noll nätväg, ingen fil ändras. */
'use strict';
const path = require('path'), fs = require('fs'), os = require('os'), { spawnSync } = require('child_process');
const ROOT = path.resolve(__dirname, '..');
const Sidor = require('./sidor');
const LAS_UPP = require('./niva-las-upp').snutt;   // nivåstegen upplåsta innan mätning
const NYTT = require('./niva-las-upp').nyttSnutt;  // och varje steg också efter "Nytt blad" (k = 3)
const MP = require('./matpunkt').skapa('flerruts-grind.js');   // V14
const args = process.argv.slice(2), BARA = (i => i >= 0 ? args[i + 1] : null)(args.indexOf('--sida'));
const fileUrl = p => 'file:///' + p.replace(/\\/g, '/').replace(/ /g, '%20');
const PRE = `(function(){ var s = 0x2F6E2B1; Math.random = function(){ s |= 0; s = s + 0x6D2B79F5 | 0; var t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  window.__onerr = []; window.addEventListener('error', function(e){ window.__onerr.push(e.message + ' @' + (e.filename || '').split('/').pop() + ':' + e.lineno); }); try { localStorage.clear(); } catch(e){} })();`;
// PROBLEMLÖSNINGENS BLAD (d5): varje ruta visar sin EGEN status. Provet: fyll allt rätt ur
// modellen utom EN enhet → den ska bli fel och de andra rätt, och uppgiften får inte bli löst.
const PROBE_D5 = `(function(){
  var ut = { onerr: window.__onerr, blad: [] };
  function synlig(el){ return !!(el.offsetParent) && getComputedStyle(el).visibility !== 'hidden'; }
  function ev(el, t){ el.dispatchEvent(new Event(t, { bubbles:true })); }
  function skrivYta(y, v){ if(!y) return; var f = y.querySelector('.seg-text'); if(!f) return; f.value = v; ev(f, 'input'); }
  function fyllBlad(kort, blad, bryt){
    var M = window.ProbModell, uppgEl = kort.querySelectorAll('.prob-uppg'), brutna = [];
    blad.uppgifter.forEach(function(u, i){
      var el = uppgEl[i]; if(!el) return;
      var l = M.losningsforslag(u); if(!l) return;
      var nycklar = M.nycklarAv(u);
      if(el.querySelectorAll('.prob-delrad').length){
        var nyDel = el.querySelector('.prob-nydel'), v = 0;
        while(el.querySelectorAll('.prob-delrad').length < nycklar.length && nyDel && v++ < 9) nyDel.click();
        nycklar.forEach(function(k, ri){
          var dr = el.querySelectorAll('.prob-delrad')[ri];
          var ir = el.querySelectorAll('.prob-insattrad')[ri], sr = el.querySelectorAll('.prob-svarrad2')[ri];
          var sv = l.svar[k];
          if(bryt === 'sista' && nycklar.length > 1 && ri < nycklar.length - 1){ sv = '999' + (u.enhet ? ' ' + u.enhet : ''); brutna.push(i + ':' + ri); }
          skrivYta(dr && dr.querySelector('.prob-uttryck'), l.uttryck[k]);
          skrivYta(ir && ir.querySelector('.prob-varde'), l.insattning[k]);
          skrivYta(sr && sr.querySelector('.prob-svar'), sv);
        });
      } else {
        skrivYta(el.querySelector('.prob-svar'), l.svar[nycklar[0]]);
      }
      if(el.querySelector('.prob-foljd') && u.foljdfraga){
        var mal = M.utvardera(u.foljdfraga.uttryck, M.varden(u, M.grenarAv(u)[0]).varden);
        skrivYta(el.querySelector('.prob-foljd'), mal + ' ' + u.foljdfraga.enhet);
      }
      var rader = [l.ekvation].concat(l.kedja);
      var knapp = Array.prototype.filter.call(el.querySelectorAll('.mini-btn'), function(b){ return !b.classList.contains('prob-nydel'); })[0];
      var v2 = 0;
      while(el.querySelectorAll('.eq-vl .seg-text').length < rader.length && knapp && v2++ < 9) knapp.click();
      var vl = el.querySelectorAll('.eq-vl .seg-text'), hl = el.querySelectorAll('.eq-hl .seg-text');
      rader.forEach(function(r, ri){ if(!vl[ri]) return; vl[ri].value = r.vl; hl[ri].value = r.hl; ev(vl[ri], 'input'); ev(hl[ri], 'input'); });
    });
    return brutna;
  }
  function bladen(){
    var nav = Array.prototype.slice.call(document.querySelectorAll('#blad-nav .blad-nav-btn, .nr-rad'));
    var B = ['ProbBlad', 'ProbBlad2', 'ProbBlad3', 'ProbBlad4', 'ProbBlad5']
              .map(function(n){ return window[n] && window[n].BLAD; }).filter(Boolean);
    return nav.map(function(k, i){ return { knapp: k, data: B[i] }; }).filter(function(x){ return !!x.data; });
  }
  function oppna(x){
    x.knapp.click();
    var m = Array.prototype.filter.call(document.querySelectorAll('.blad-mount'), function(e){ return !e.hidden && e.offsetParent; })[0];
    return m && m.querySelector('.prob-kort');
  }
  bladen().forEach(function(x){
    var kort = oppna(x); if(!kort) return;
    fyllBlad(kort, x.data, 'sista');
    var kn = kort.querySelector('[data-action="kontroll"]'); if(!kn) return;
    kn.click();
    var b = { blad: x.knapp.textContent.trim().slice(0, 26), rader: 0, provade: 0, gronFastFel: [], perRutaSaknas: [] };
    Array.prototype.forEach.call(kort.querySelectorAll('.prob-uppg'), function(u, ui){
      var sv = Array.prototype.filter.call(u.querySelectorAll('.prob-svar'), synlig);
      if(sv.length < 2) return;                       // en enda svarsruta = ingen flerrutsrad
      b.rader++; b.provade++;
      var st = sv.map(function(y){ return y.classList.contains('fel') ? 'fel' : y.classList.contains('ratt') ? 'ratt' : '-'; });
      if(u.querySelector('.uppg-klar.show')) b.gronFastFel.push('uppg ' + (ui + 1) + ' ✓ trots ' + (sv.length - 1) + ' felaktiga svar');
      if(st[st.length - 1] !== 'ratt') b.gronFastFel.push('uppg ' + (ui + 1) + ' sista rutan rätt men ' + st[st.length - 1]);
      var saknas = st.slice(0, -1).filter(function(s2){ return s2 !== 'fel'; }).length;
      if(saknas) b.perRutaSaknas.push('uppg ' + (ui + 1) + ': ' + saknas + ' felaktiga rutor omarkerade (' + st.join(',') + ')');
    });
    ut.blad.push(b);
  });
  return ut;
})()`;

// ÅK8 (AK8_UI-blad): per blad-flik
const PROBE8 = `(function(){
  var ut = { onerr: window.__onerr, blad: [] };
  function ev(el, t){ el.dispatchEvent(new Event(t, { bubbles:true })); }
  function tal(s){ return (String(s).match(/-?\\d+(?:,\\d+)?/g) || []); }
  var knappar = Array.from(document.querySelectorAll('.blad-nav-btn, .nr-rad'));

  // ── KEDJERADER (fri och fast): samma ledruta, .ak8-cell > .ak8-expr ──
  function skrivLed(cell, txt){
    var i = cell.querySelector('.ak8-exprtxt'); if(!i) return false;
    i.value = txt; ev(i, 'input'); return true;
  }
  function ledCeller(r){
    return Array.prototype.filter.call(r.querySelectorAll('.ak8-cell .ak8-expr'), function(c){
      return !c.closest('.ak8-extra');            // dolda extra-led hör inte till svaret
    });
  }
  // Facittexten → värde. "rätt: 3" · "rätt 9/4" · "rätt 2 1/4" · "−11" · "0,36"
  function facitVarde(txt){
    if(!txt) return null;
    var t = String(txt).replace(/[−–—]/g, '-').replace(/\\s+/g, ' ');
    var i = t.lastIndexOf('rätt');
    if(i >= 0) t = t.slice(i + 4).replace(/^[:\\s]+/, '');
    t = t.split('—')[0].trim();
    // Facit kan vara en HEL kedja ("3³ − 2³ = 27 − 8 = 19") — svaret står sist. Ta SISTA värdet.
    var re = /(-?\\d+(?:[.,]\\d+)?)\\s+(\\d+)\\s*\\/\\s*(\\d+)|(-?\\d+)\\s*\\/\\s*(\\d+)|(-?\\d+(?:[.,]\\d+)?)/g, mm, sista = null;
    while((mm = re.exec(t)) !== null){
      if(mm[1] !== undefined){ var h = parseFloat(mm[1].replace(',', '.')); var v = Math.abs(h) + (+mm[2]) / (+mm[3]); sista = h < 0 ? -v : v; }
      else if(mm[4] !== undefined) sista = (+mm[4]) / (+mm[5]);
      else sista = parseFloat(mm[6].replace(',', '.'));
    }
    return sista;
  }
  // Ett värde skrivet så att ledrutan tolkar det: bråk när det inte går jämnt ut.
  function ledText(v){
    if(Math.abs(v - Math.round(v)) < 1e-9) return String(Math.round(v));
    for(var n = 2; n <= 400; n++){ var t = v * n; if(Math.abs(t - Math.round(t)) < 1e-9) return Math.round(t) + '/' + n; }
    return String(v).replace('.', ',');
  }
  function radGron(r){ var m = r.querySelector('.ovn-mark'); return !!m && m.textContent.indexOf('✓') >= 0; }

  function kedjeProv(m, kn, b){
    var rader = Array.prototype.slice.call(m.querySelectorAll('.ak8-rad-kedja'));
    b.rader += rader.length;
    if(!rader.length) return;

    // 1) fyll allt fel → facit faller ut vid Kontrollera
    var kandidater = [];
    rader.forEach(function(r){
      var celler = ledCeller(r);
      // Ett ENDA led går inte att pröva: det finns inget tidigare led att göra fel.
      // (Raderna där mellanledet är frivilligt, {fri:true}, ritar bara en ruta.)
      if(celler.length < 2 || r.querySelector('.ak8-pot')){ b.ejTackta.push(r.querySelector('.ak8-q') ? r.querySelector('.ak8-q').textContent.trim().slice(0, 26) : 'kedjerad'); return; }
      var ok = celler.every(function(c){ return skrivLed(c, '0'); });
      if(!ok){ b.ejTackta.push('kedjerad (ingen textruta)'); return; }
      kandidater.push({ r: r, celler: celler });
    });
    if(!kandidater.length) return;
    kn.click();
    kandidater.forEach(function(k){
      var f = k.r.querySelector('.ak8-fasit');
      k.varde = f ? facitVarde(f.textContent) : null;
    });

    // 2) ALLA led rätt → raden ska bli grön. Slutledets FORM är bladets krav, inte grindens
    //    gissning, så tre skrivsätt prövas i tur och ordning: ren text, byggt bråk, byggt blandat
    //    tal. Den rad som inte blir grön av något av dem går inte att pröva → ej täckt.
    function brakDelar(v){
      for(var n = 2; n <= 400; n++){ var t = v * n; if(Math.abs(t - Math.round(t)) < 1e-9) return { t: Math.round(t), n: n }; }
      return null;
    }
    function byggBrak(cell, hel, t, n){
      // En redan byggd bråkruta skulle blockera nästa försök (blandad form) — rutan nollställs
      // till en ren textruta först. Keypadens fokus-lyssnare ligger på mount, så den nya rutan följer
      // med. Textrutan hämtas EFTER nollställningen: annars pekar den på ett bortkopplat element.
      if(cell.querySelector('.ovn-brak')) cell.innerHTML = '<input class="ak8-in ak8-exprtxt" inputmode="text" autocomplete="off">';
      var inp = cell.querySelector('.ak8-exprtxt'); if(!inp) return false;
      inp.value = hel ? String(hel) : '';
      inp.focus(); ev(inp, 'focusin'); ev(inp, 'input');
      var key = document.querySelector('.kp-key[data-key="frac"]');
      if(!key) return false;
      key.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, cancelable: true }));
      var fr = cell.querySelector('.ovn-brak'); if(!fr) return false;
      var ft = fr.querySelector('.ak8-frt'), fn = fr.querySelector('.ak8-frn');
      if(!ft || !fn) return false;
      ft.value = String(t); ev(ft, 'input');
      fn.value = String(n); ev(fn, 'input');
      return true;
    }
    function fyllText(k){ k.celler.forEach(function(c){ skrivLed(c, k.txt); }); }

    var provbara = [];
    kandidater.forEach(function(k){
      if(k.varde === null || !isFinite(k.varde)){ b.ejTackta.push('kedjerad (facit oläsligt)'); return; }
      k.txt = ledText(k.varde);
      fyllText(k);
      provbara.push(k);
    });
    if(!provbara.length) return;
    kn.click();
    var prov2 = [], kvar = [];
    provbara.forEach(function(k){ if(radGron(k.r)) prov2.push(k); else kvar.push(k); });

    // försök 2: slutledet som ett BYGGT bråk (t/n) — ett bråksvar är aldrig ren text
    var kvar2 = [];
    if(kvar.length){
      kvar.forEach(function(k){
        var d = brakDelar(k.varde);
        if(!d){ kvar2.push(k); return; }
        fyllText(k);
        var sist = k.celler[k.celler.length - 1];
        k.byggt = byggBrak(sist, 0, d.t, d.n) ? d : null;
        if(!k.byggt) kvar2.push(k);
      });
      kn.click();
      kvar.forEach(function(k){ if(k.byggt && radGron(k.r)) prov2.push(k); else if(k.byggt) kvar2.push(k); });
    }
    // försök 3: slutledet som BLANDAT tal (hel + t/n) — grupper som kräver blandad form
    if(kvar2.length){
      kvar2.forEach(function(k){
        var v = Math.abs(k.varde), tecken = k.varde < 0 ? -1 : 1, hel = Math.floor(v);
        var d = brakDelar(v - hel);
        if(!hel || !d){ k.blandat = null; return; }
        fyllText(k);
        var sist = k.celler[k.celler.length - 1];
        k.blandat = byggBrak(sist, tecken * hel, d.t, d.n) ? d : null;
      });
      kn.click();
      kvar2.forEach(function(k){
        if(k.blandat && radGron(k.r)) prov2.push(k);
        else b.ejTackta.push('kedjerad (blir inte grön av rätt svar: ' + k.txt + ')');
      });
    }
    if(!prov2.length) return;

    // 3) sista ledet rätt, ett TIDIGARE led fel → raden får inte vara grön
    prov2.forEach(function(k){
      // slutledet står kvar precis som när raden blev grön (text eller byggd bråkruta) —
      // bara de TIDIGARE leden görs fel.
      k.celler.forEach(function(c, i){ if(i < k.celler.length - 1) skrivLed(c, ledText(k.varde + 1)); });
    });
    kn.click();
    prov2.forEach(function(k){
      b.provade++;
      if(radGron(k.r)){
        var q = k.r.querySelector('.ak8-q');
        b.gronFastFel.push('kedja: ' + (q ? q.textContent.trim().slice(0, 30) : '?') + ' (sista ' + k.txt + ', tidigare fel)');
      }
    });
  }

  function mat(namn){
    var mount = document.querySelector('[id^="sheet-"]') || document.querySelector('.ovn-sheet'); if(!mount) return;
    var kn = mount.querySelector('[data-kontroll]'); if(!kn) return;
    var rader = Array.from(mount.querySelectorAll('.ak8-rad')).filter(function(r){ return r.querySelectorAll('.ak8-svar[data-idx]').length === 1 && r.querySelectorAll('.ak8-in').length > 1 && !r.querySelector('.ak8-chip, .ak8-vf, .ak8-tal, .ak8-korval, .ovn-brak, .ak8-pot, .ak8-cell'); });
    var b = { blad: namn, rader: rader.length, gronFastFel: [], perRutaSaknas: [], ejTackta: [], provade: 0 };
    rader.forEach(function(r){ r.querySelectorAll('.ak8-in').forEach(function(i){ i.value = '0'; ev(i, 'input'); }); }); kn.click();
    var facit = rader.map(function(r){ var f = r.querySelector('.ak8-fasit'); return f ? tal(f.textContent.replace(/^[^:]*:/, '')) : null; });
    rader.forEach(function(r, ri){ var ins = Array.from(r.querySelectorAll('.ak8-in')), f = facit[ri]; if(!f || f.length !== ins.length) return;
      ins.forEach(function(inp, i){ inp.value = i === ins.length - 1 ? f[i] : String(parseFloat(f[i].replace(',', '.')) + 1).replace('.', ','); ev(inp, 'input'); }); });
    kn.click();
    rader.forEach(function(r, ri){ var ins = Array.from(r.querySelectorAll('.ak8-in')), f = facit[ri]; if(!f || f.length !== ins.length) return;
      b.provade++;
      var rub = ((r.closest('.ovn-grupp, .ak8-grupp') || { querySelector: function(){ return null; } }).querySelector('.ovn-grupp-rubrik') || { textContent: '' }).textContent.trim();
      var mark = (r.querySelector('.ovn-mark') || {}).textContent || '-';
      var st = ins.map(function(i){ return i.classList.contains('ak8-ok') ? 'ok' : i.classList.contains('ak8-fel') ? 'fel' : '-'; });
      if(mark === '✓') b.gronFastFel.push(rub.slice(0, 40) + ' [' + st.join(',') + ']');
      var perRuta = st[st.length - 1] === 'ok' && st.slice(0, -1).every(function(x){ return x === 'fel'; });
      if(/pilarna|talföljd|följd|hopp|tallinje/i.test(rub) && !perRuta) b.perRutaSaknas.push(rub.slice(0, 40) + ' [' + st.join(',') + ']');
    });
    kedjeProv(mount, kn, b);       // åttans kedjerader (fri och fast) — egen fyllning, egen regel
    ut.blad.push(b);
  }
  /* NYTT BLAD (2026-11-10): varje flik mäts också efter "Nytt blad" (k = 3). */
  ${NYTT}
  function medNytt(namn){ var m = document.querySelector('[id^="sheet-"]') || document.querySelector('.ovn-sheet'); if(m) nyttVarv(m, function(i){ mat(namn.slice(0, 24) + ' nytt ' + i); }); }
  if(knappar.length) knappar.forEach(function(k){ k.click(); var nm = k.textContent.trim().slice(0, 30); mat(nm); medNytt(nm); }); else { mat('(enda)'); medNytt('(enda)'); }
  return ut;
})()`;
// ÅK7 (blad-karna-b / blad-karna): per .ovn-sheet, rader med ≥ 2 .ovn-in[data-svar]
const PROBE7 = `(function(){
  /* Nivåstegen upplåsta innan mätningen — delad snutt (verktyg/niva-las-upp.js). */
  ${LAS_UPP}
  ${NYTT}
  var ut = { onerr: window.__onerr, blad: [] };
  function ev(el, t){ el.dispatchEvent(new Event(t, { bubbles:true })); }
  function mat(namn, root){
    var b = { blad: namn, rader: 0, gronFastFel: [], perRutaSaknas: [], provade: 0 };
    // Förlängningens led (d7) räknas med: en rad är fem rutor, och rätt svar i den sista får inte
    // göra hela raden grön. Radklassen är .ovn-brak-rad — bråkrader fanns aldrig i mängden förut.
    /* d10:s flerruterader (order 2026-10-09): ordning/talföljd (data-ordna), mellanled + svar
       (data-mellan), priokedjan (data-prioled), staplat bråksvar (data-brakdel) och tallinjen
       (data-tlsvar, rad = .tl-svarsrad). Utan dem provades 0 rader på Plugg till prov. */
    var SEL = '.ovn-in[data-svar], .ovn-in[data-forenkla], .ovn-in[data-forlprod], .ovn-in[data-forlled], .ovn-in[data-forlbrak], .ovn-in[data-ordna], .ovn-in[data-mellan], .ovn-in[data-prioled]:not([hidden]), .ovn-in[data-brakdel], .ovn-in[data-tlsvar]';
    // .ovn-brak-rad tas med BARA för förlängningens rader. Övriga bråkrader i k2 (brak-femled,
    // förläng-båda) rättar per ruta med klasser men sätter inga ✓/✗-element, och mark-benet nedan
    // mäter då fel sak — den luckan är en egen mätning, inte den här orderns.
    var rader = Array.from(root.querySelectorAll('.ovn-rad, .ovn-brak-rad[data-rad]:has(.ovn-in[data-forlled]), .ovn-brak-rad[data-rad]:has(.ovn-in[data-forlprod]), .ovn-brak-rad[data-rad]:has(.ovn-in[data-brakdel]), .tl-svarsrad')).filter(function(r){ return r.querySelectorAll(SEL).length >= 2; });
    // k2: bråkrader vars facit står på RADEN (data-hel/t/n) och vars rutor är .brak-cell
    var brakRader = Array.from(root.querySelectorAll('.brak-svar-rad, .brak-fragerad')).filter(function(r){ return r.querySelectorAll('.brak-hel, .brak-t, .brak-n').length >= 2; });
    /* FORMKEDJAN (k2 d2 "Räkna med former", 2026-10-10): mellanled + svar i åttans uttrycksceller, facit
       i cellens data-visa (K-B). Raderna saknade .ovn-in och provades aldrig. Samma prov som för övriga
       flerrutsrader: svaret (sista synliga cellen) rätt, ledet fel → raden får inte bli grön, och varje
       cell visar sin egen status. Celler bakom "+ led" som inte lagts till räknas inte. */
    function fkCeller(r){ return Array.from(r.querySelectorAll('.ak8-cell')).filter(function(x){ return !x.closest('.ak8-extra'); }); }
    function byggCell(e, v){
      e.innerHTML = '';
      function txt(s){ var i = document.createElement('input'); i.className = 'ak8-in ak8-exprtxt'; i.value = s; e.appendChild(i); ev(i, 'input'); }
      function brak(t, n){ var sp = document.createElement('span'); sp.className = 'ovn-brak';
        sp.innerHTML = '<span class="ovn-brak-taljare"><input class="ak8-in fr-ruta ak8-frt"></span><span class="ovn-brak-strecket"></span><span class="ovn-brak-namnare"><input class="ak8-in fr-ruta ak8-frn"></span>';
        sp.querySelector('.ak8-frt').value = t; sp.querySelector('.ak8-frn').value = n; e.appendChild(sp); }
      var re = /(\\d+)\\/(\\d+)/g, sist = 0, m;
      while((m = re.exec(v))){ txt(v.slice(sist, m.index).trim()); brak(m[1], m[2]); sist = m.index + m[0].length; }
      txt(v.slice(sist).trim());
    }
    var fkRader = Array.from(root.querySelectorAll('.form-kedja')).filter(function(r){ return fkCeller(r).length >= 2; });
    /* HELTAL OCH BRÅK (k2 d2 nivå 1, 2026-11-10): svaret i tre rutor (heltal, täljare, nämnare) är EN enhet,
       facit ur radens data-varde. Samma prov som bråkraderna: sista rutan rätt, övriga fel → inte grön. */
    var blRader = Array.from(root.querySelectorAll('.bland-kedja')).filter(function(r){ return r.querySelectorAll('.bland-svar .brak-cell').length >= 2; });
    b.rader = rader.length + brakRader.length + fkRader.length + blRader.length; if(!b.rader){ ut.blad.push(b); return; }
    blRader.forEach(function(r){
      var vd = String(r.dataset.varde || '').split('/'), T = +vd[0], N = +vd[1], h = Math.floor(T / N);
      var fac = { hel: h, t: T - h * N, n: N };
      var cel = ['hel', 't', 'n'].map(function(k){ return { el: r.querySelector('.bland-svar .brak-' + k), v: fac[k] }; }).filter(function(x){ return x.el; });
      cel.forEach(function(c, i){ c.el.value = String(i === cel.length - 1 ? c.v : c.v + 1); ev(c.el, 'input'); });
    });
    fkRader.forEach(function(r){ var c = fkCeller(r);
      c.forEach(function(x, i){ var v = x.getAttribute('data-visa') || ''; byggCell(x.querySelector('.ak8-expr'), i === c.length - 1 ? v : v + ' + 1'); }); });
    function plus1(v){ return String(parseFloat(String(v).replace(',', '.')) + 1).replace('.', ','); }
    rader.forEach(function(r){ var ins = Array.from(r.querySelectorAll(SEL)); ins.forEach(function(inp, i){
      var d = inp.dataset, sist = i === ins.length - 1, ratt, felv;
      if(d.forlprod !== undefined){ ratt = d.forlprod; felv = plus1(ratt); }   // produktledet: ett tal
      else if(d.forlled !== undefined){
        ratt = decodeURIComponent(d.forlled) + ' · ' + d.forlfaktor;
        /* FEL FAKTOR: en tiondel av datans faktor ger aldrig ett heltal i nämnaren (datans faktor är den minsta som
           gör det). Förr faktorn · 10 — men sedan förlängningen rättas på värde (Joachim 2026-12-10) är den rätt. */
        felv = decodeURIComponent(d.forlled) + ' · ' + String(Number(d.forlfaktor) / 10).replace('.', ',');
      } else if(d.forlbrak !== undefined){ ratt = d.forlbrak; felv = plus1(ratt); }
      else if(d.forenkla !== undefined){ ratt = d.visa; felv = ratt + ' + 1'; }
      else if(d.ordna !== undefined){ ratt = String(d.ordna).replace('.', ','); felv = plus1(ratt); }
      else if(d.mellan !== undefined){ ratt = String(d.mellan).split('|')[0]; felv = ratt + ' + 1'; }
      else if(d.prioled !== undefined){ ratt = d.visa; felv = ratt + ' + 1'; }
      else if(d.brakdel !== undefined){ ratt = String(d.visa).split('/')[d.brakdel === 't' ? 0 : 1]; felv = plus1(ratt); }
      else if(d.tlsvar !== undefined){ ratt = String(d.tlsvar).replace('.', ','); felv = plus1(ratt); }
      /* AVRUNDADE SVAR (2026-12-04, KONVENTIONER §3): en ruta med data-decimaler godtar bara facit med exakt
         antal decimaler, nolla på slutet med ("30,0"). data-svar är talet (30), facit i rätt form är data-visa. */
      else if(d.decimaler !== undefined){ ratt = d.visa; felv = plus1(ratt); }
      else { ratt = d.svar; felv = plus1(ratt); }
      inp.value = sist ? ratt : felv;   // fel värde i alla utom sista
      ev(inp, 'input'); }); });
    // k2-bråkrader: sista rutan rätt, övriga fel (facit ur radens data)
    brakRader.forEach(function(r){
      var cel = ['hel', 't', 'n'].map(function(k){ return { el: r.querySelector('.brak-' + k), v: r.dataset[k] }; }).filter(function(x){ return x.el; });
      cel.forEach(function(c, i){ c.el.value = (i === cel.length - 1) ? c.v : String(parseInt(c.v, 10) + 1); ev(c.el, 'input'); });
    });
    var kn = root.querySelector('[data-action="kontroll"]') || (root.parentElement && root.parentElement.querySelector('[data-action="kontroll"]')) || document.querySelector('[data-action="kontroll"]'); if(kn) kn.click();
    brakRader.forEach(function(r){
      b.provade++;
      var marks = Array.from(r.querySelectorAll('.ovn-mark')).map(function(m){ return m.textContent; });
      var cel = Array.from(r.querySelectorAll('.brak-hel, .brak-t, .brak-n'));
      var st = cel.map(function(i){ return i.classList.contains('correct') ? 'ok' : i.classList.contains('wrong') ? 'fel' : '-'; });
      if(marks.length && marks.every(function(m){ return m === '\u2713'; })) b.gronFastFel.push('bråkrad [' + st.join(',') + ']');
    });
    blRader.forEach(function(r){
      b.provade++;
      var st = Array.from(r.querySelectorAll('.bland-svar .brak-cell')).map(function(i){ return i.classList.contains('correct') ? 'ok' : i.classList.contains('wrong') ? 'fel' : '-'; });
      var mk = r.querySelector('.ovn-mark');
      if(mk && mk.textContent.indexOf('\\u2713') >= 0) b.gronFastFel.push('heltal och bråk [' + st.join(',') + ']');
    });
    fkRader.forEach(function(r){
      b.provade++;
      var st = fkCeller(r).map(function(x){ return x.querySelector('.ak8-in.ak8-ok') ? 'ok' : x.querySelector('.ak8-in.ak8-fel') ? 'fel' : '-'; });
      var mk = r.querySelector('.ovn-mark');
      if(mk && mk.textContent.indexOf('\\u2713') >= 0) b.gronFastFel.push('formkedja [' + st.join(',') + ']');
      if(st[st.length - 1] !== 'ok' || st.slice(0, -1).some(function(s){ return s !== 'fel'; })) b.perRutaSaknas.push('formkedja [' + st.join(',') + ']');
    });
    rader.forEach(function(r){ var ins = Array.from(r.querySelectorAll(SEL)); b.provade++;
      var marks = ins.map(function(i){ var n = i.nextElementSibling; return (n && n.classList.contains('ovn-mark')) ? n.textContent : '-'; });
      var st = ins.map(function(i){ return i.classList.contains('correct') ? 'ok' : i.classList.contains('wrong') ? 'fel' : '-'; });
      var alla = Array.from(r.querySelectorAll('.ovn-mark')).map(function(m){ return m.textContent; });
      if(alla.length && alla.every(function(m){ return m === '✓'; })) b.gronFastFel.push('[' + st.join(',') + ']');
      /* TRAPPRADEN (förlängningen i d7) har ett ANNAT godkänt beteende: rutorna efter radens
         första fel är tysta — varken bock, kryss eller facit — tills ledet före är rätt
         (Joachims regel 2026-10-07). Provet fyller sista rutan rätt och resten fel, så den
         FÖRSTA rutan ska bära krysset och allt efter den vara omarkerat. Det grundläggande
         kravet är detsamma: raden får inte bli grön medan rutor är fel. */
      var trappa = !!r.querySelector('.ovn-in[data-forlled], .ovn-in[data-forlprod]');
      var per = trappa
        ? (marks[0] === '✗' && marks.slice(1).every(function(m){ return m === '-'; }))
        : (marks[marks.length - 1] === '✓' && marks.slice(0, -1).every(function(m){ return m === '✗'; }));
      if(!per) b.perRutaSaknas.push((trappa ? 'trappa ' : '') + '[' + marks.join('') + ' / ' + st.join(',') + ']');
    });
    ut.blad.push(b);
  }
  // EN FLIK I TAGET, och mätningen MEDAN fliken är framme: ett dolt blad kan fyllas i men inte
  // rättas — motorn sätter inga markeringar på det — och en grind som ändå mäter det rapporterar
  // brott som bara handlar om ögonblicket den valde.
  // \\s, inte \s: proben är en mallsträng, och \s blev "s" — namnen tappade varje s ("Tal y tem").
  function kortNamn(t){ t = String(t).replace(/\\s+/g, ' ').trim(); return t.length > 30 ? '…' + t.slice(-29) : t; }
  var nav = Array.from(document.querySelectorAll('.blad-nav-btn, .blad-subnav-btn, .nr-rad'));
  var seddaBlad = [];
  (nav.length ? nav : [null]).forEach(function(b){
    if(b){ if(b.disabled) return; b.click(); }
    Array.from(document.querySelectorAll('.ovn-sheet')).forEach(function(sh){
      if(seddaBlad.indexOf(sh) >= 0 || !sh.getClientRects().length) return;
      seddaBlad.push(sh);
      var vard = sh.parentElement || sh;
      function stegKnappar(){ return vard.querySelectorAll('.niva-rad .niva-btn'); }
      function namnNu(nr){
        var el = vard.querySelector('.ovn-sheet') || sh, h2 = el.querySelector('h2');
        var bas = kortNamn(h2 ? h2.textContent : 'blad ' + seddaBlad.length);
        return nr ? bas.slice(0, 24) + ' niv\u00e5 ' + nr : bas;
      }
      /* NYTT BLAD (2026-11-10): varje steg mäts också efter "Nytt blad" (arket letas upp på nytt per tryck). */
      function medNytt(namn){ nyttVarv(vard, function(i){ var s = vard.querySelector('.ovn-sheet'); if(s) mat(namn.slice(0, 24) + ' nytt ' + i, s); }); }
      var steg = stegKnappar().length;
      if(steg < 2){ mat(namnNu(0), sh); medNytt(namnNu(0)); return; }
      for(var n = 0; n < steg; n++){
        var nb = stegKnappar()[n]; if(!nb || nb.disabled) continue;
        nb.click();
        var nySh = vard.querySelector('.ovn-sheet'); if(!nySh) continue;
        mat(namnNu(n + 1), nySh);
        medNytt(namnNu(n + 1));
      }
    });
  });
  // Plugg till prov (k1/d10, k3/d7): dokumenten renderas vid klick → öppna varje grupp + dokument
  Array.from(document.querySelectorAll('.plugg-gruppbtn')).forEach(function(g){ g.click(); Array.from(document.querySelectorAll('.plugg-dok')).forEach(function(d){ d.click(); var akt = document.getElementById('plugg-aktivt'); var sh = akt && akt.querySelector('.ovn-sheet'); if(sh) mat(('plugg: ' + d.textContent.replace(/\\s+/g, ' ').trim()).slice(0, 30), sh); }); });
  return ut;
})()`;
const BLADSIDOR = Sidor.alla();   // sanningsmängden ur verktyg/sidor.js (V9)
const SIDOR8 = BLADSIDOR.filter(p => p.indexOf('ak8/k1/') === 0).map(p => [p, PROBE8]);
/* ÅTTANS PROCENT (k3, 2026-12-04) går på sjuans kärna i nytt format, som sjuans k4 — samma prob. */
/* REPETITIONSPROVET (2026-12-05) mäts med sin egen prob (verktyg/repprov-sidprob.js): uppgiften är raden, och en
   uppgift med en fel deluppgift får inte räknas som rätt. */
const RP = require('./repprov-sidprob');
const SIDOR_RP = BLADSIDOR.filter(p => RP.ar(ROOT, p));
const SIDOR7 = BLADSIDOR.filter(p => /^(ak7|ak8\/k[23])\//.test(p) && SIDOR_RP.indexOf(p) < 0).map(p => [p, PROBE7]);
/* Gamla d5-sidan (ak7/k3/d5-problemlosning) mättes förut med PROBE_D5. Den är en olänkad gammal sida och mäts inte
   av grindarna (KONVENTIONER, Joachim 2026-11-26; Sidor.GAMLA). PROBE_D5 står kvar men används inte. */
if(Sidor.lista(args, SIDOR8.concat(SIDOR7).map(x => x[0]).concat(SIDOR_RP))) process.exit(0);
let fel = 0, provade = 0;
console.log('FLERRUTS-GRIND — sista rutan rätt, övriga fel: raden får inte bli ✓; tallinje/talföljd/hopp visar status per ruta\n');
SIDOR8.concat(SIDOR7).forEach(([sida, probe]) => {
  if(BARA && sida.indexOf(BARA) < 0) return;
  MP.forsok(sida);
  const tmp = path.join(os.tmpdir(), 'flerruts-' + process.pid + '.js'), pre = path.join(os.tmpdir(), 'flerruts-pre-' + process.pid + '.js');
  fs.writeFileSync(tmp, probe); fs.writeFileSync(pre, PRE);
  const r = spawnSync('node', [path.join(__dirname, 'cdp-kor.js'), fileUrl(path.join(ROOT, sida)), tmp, '--pre', pre, '--vanta-pa', 'blad', '--timeout', '90000'], { encoding: 'utf8', timeout: 150000 });
  let ut = null; try { ut = JSON.parse((r.stdout || '').trim().split('\n').pop()); } catch(e){}
  if(!ut){ fel++; console.log('✗ ' + sida + ': inget svar — ' + (r.stderr || '').trim().split('\n').pop()); return; }
  if(ut.onerr && ut.onerr.length){ fel++; console.log('✗ ' + sida + ': JS-fel ' + ut.onerr.join(' | ')); }
  MP.rakna(sida, (ut.blad || []).length);
  ut.blad.forEach(b => {
    if(!b.rader) return;
    provade += b.provade;
    /* RÄKNAD MEN INTE PROVAD FÄLLER (Joachim 2026-10-10). En rad grinden räknar men inte provar var
       förr bara en upplysning, och grinden kunde skriva grönt om "0/9 provade" (k2 d2:s formkedja
       innan raderna lärdes in). Varje oprovad rad är nu ett brott, och antalet står i utskriften. */
    const oprovade = Math.max(0, b.rader - b.provade);
    const bad = b.gronFastFel.length + b.perRutaSaknas.length + oprovade; fel += bad;
    MP.varde(sida, b.blad, { provade: b.provade, rader: b.rader });
    console.log((bad ? '✗ ' : '✓ ') + sida.replace(/\/index\.html$/, '') + ' · ' + b.blad + ': ' + b.provade + '/' + b.rader + ' flerrutsrader provade'
      + (oprovade ? ' · OPROVADE ' + oprovade + ' rader (räknade men inte provade)' : '')
      + ((b.ejTackta && b.ejTackta.length) ? ' · ej täckta ' + b.ejTackta.length + ' (' + [...new Set(b.ejTackta)].slice(0, 3).join(' ; ') + ')' : '')
      + (b.gronFastFel.length ? ' · GRÖN FAST FEL: ' + b.gronFastFel.join(' ; ') : '') + (b.perRutaSaknas.length ? ' · status per ruta saknas: ' + b.perRutaSaknas.slice(0, 3).join(' ; ') : ''));
  });
  try { fs.unlinkSync(tmp); fs.unlinkSync(pre); } catch(e){}
});
SIDOR_RP.forEach(sida => {
  if(BARA && sida.indexOf(BARA) < 0) return;
  MP.forsok(sida);
  const tmp = path.join(os.tmpdir(), 'flerruts-rp-' + process.pid + '.js'), pre = path.join(os.tmpdir(), 'flerruts-rppre-' + process.pid + '.js');
  fs.writeFileSync(tmp, RP.probe('flerruts')); fs.writeFileSync(pre, RP.PRE);
  const r = spawnSync('node', [path.join(__dirname, 'cdp-kor.js'), fileUrl(path.join(ROOT, sida)), tmp, '--pre', pre, '--vanta-pa', 'laddad', '--timeout', '120000'].concat(RP.VYPORT), { encoding: 'utf8', timeout: 180000 });
  let u = null; try { u = JSON.parse((r.stdout || '').trim().split('\n').pop()); } catch(e){}
  try { fs.unlinkSync(tmp); fs.unlinkSync(pre); } catch(e){}
  if(!u || !u.uppgifter){ fel++; console.log('✗ ' + sida + ': inget svar — ' + (r.stderr || '').trim().split('\n').pop()); return; }
  const brott = (u.fel || []).slice();
  if(u.onerr && u.onerr.length) brott.push('JS-fel ' + u.onerr.join(' | '));
  const rader = u.uppgifter.filter(x => x.delar > 1).length;
  if(u.ratt != null){
    if(u.ratt !== u.namnare - u.felfyllda) brott.push('en fel deluppgift per uppgift men ' + u.ratt + ' av ' + u.namnare + ' (väntat ' + (u.namnare - u.felfyllda) + ')');
    if(u.rattaUppgifter && u.rattaUppgifter.length) brott.push('GRÖN FAST FEL: uppgift ' + u.rattaUppgifter.join(', ') + ' räknas som rätt med en fel deluppgift');
  }
  provade += u.felfyllda;
  fel += brott.length;
  MP.rakna(sida, u.uppgifter.length);
  MP.varde(sida, 'prov', { provade: u.felfyllda, rader: rader });
  console.log((brott.length ? '✗ ' : '✓ ') + sida.replace(/\/index\.html$/, '') + ' · prov: ' + u.felfyllda + '/' + rader + ' uppgifter med flera deluppgifter provade (en fel, resten rätt → ' + u.ratt + '/' + u.namnare + ')'
    + (brott.length ? '\n     ' + brott.join('\n     ') : ''));
});
fel += MP.granska();   // V14: en sida i listan måste ge minst en mätpunkt
console.log('\n' + (fel ? '✗ FLERRUTS-GRIND RÖD (' + fel + ')' : '✓ FLERRUTS-GRIND GRÖN') + ' · ' + provade + ' rader provade');
process.exit(fel ? 1 : 0);
