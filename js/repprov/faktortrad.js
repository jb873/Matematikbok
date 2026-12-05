/* faktortrad.js — FAKTORTRÄDET I REPETITIONSPROVET (window.Faktortrad), Joachim 2026-12-05.

   Interaktivt och utan vägledning. Trädet visar starttalet, och under det "Tryck på talet för att börja." tills eleven
   har delat upp eller markerat starttalet (Joachim 2026-12-05). Eleven trycker på ett tal och väljer:
     Dela upp  två tomma rutor snett under talet; linjerna går från mitten av talet ovanför till mitten av talet under
     Primtal   talet får en grön ring
   Inget förhindras: eleven får markera vad som helst som primtal (också 1) och dela upp i 1 · n. Ett val görs om
   med samma knapp (Dela upp → Ta bort delning, Primtal → bort med markeringen).

   RÄTTNINGEN (vid avslut, Faktortrad.ratta): rätt om och endast om
     varje uppdelning stämmer: barnens produkt är talet ovanför (Joachim 2026-12-05; 18 → 3 · 5 är fel),
     de markerade primtalen multipliceras till starttalet,
     varje markerat tal verkligen är ett primtal (1 är inte ett primtal),
     ingen gren slutar i ett omarkerat eller felmarkerat tal, och
     ingen uppdelning har faktorn 1.
   Ett träd där eleven inte har gjort något är obesvarat ('tom'). Starttalet är aldrig ett primtal; det vaktar
   verktyg/repprov-grind.js.

   Värdet (det som sparas): { v: '18', p: false, b: null | [nod, nod] }. Det metodträningens faktorträd
   (js/motor/metod/metod-faktortrad.js) gör är en annan sak: det vägleder. Det här gör det inte. */
(function(){
'use strict';

// ELEVTEXTEN, i fält som elevtext-låset ser
var TEXT = { meny: { rubrik: 'Tryck på ett tal:' }, dela: { titel: 'Dela upp' }, taBort: { titel: 'Ta bort delning' },
  primtal: { titel: 'Primtal' }, etikett: { etikett: 'primtal' }, faktor: { etikett: 'Faktor' }, rot: { etikett: 'Starttalet {n}' },
  borja: { intro: 'Tryck på talet för att börja.' } };   // under starttalet tills eleven har börjat (Joachim 2026-12-05)
var MAX_DJUP = 6;               // en kedja av 1 · n tar slut någonstans; djupare än så går inte att dela
var DX = 3.1, DY = 3.7, D = 2.5; // avstånd i sidled och höjdled, cirkelns diameter (em)
var HOJD = 15.5, BREDD = 24;    // ytan trädet ritas i (em); ett större träd krymps in

function isPrime(n){
  if(window.ProvbyggarMotor && window.ProvbyggarMotor.isPrime) return window.ProvbyggarMotor.isPrime(n);
  if(n < 2) return false;
  for(var i = 2; i * i <= n; i++) if(n % i === 0) return false;
  return true;
}
function heltal(s){ var t = String(s == null ? '' : s).replace(/\s/g, ''); return /^\d+$/.test(t) ? parseInt(t, 10) : NaN; }

function ratta(tal, trad){
  if(!trad || (!trad.b && !trad.p)) return 'tom';
  var ok = true, produkt = 1;
  (function gaIgenom(n, rot){
    var v = rot ? tal : heltal(n.v);
    if(n.b){
      if(n.p) ok = false;                                        // ett uppdelat tal kan inte vara en grens slut
      // VARJE UPPDELNING STÄMMER (Joachim 2026-12-05): barnens produkt är talet ovanför. 18 → 3 · 5 är fel,
      // också om primtalen till sist ger 18 (5 → 2 · 3).
      if(heltal(n.b[0].v) * heltal(n.b[1].v) !== v) ok = false;
      n.b.forEach(function(c){ if(heltal(c.v) === 1) ok = false; gaIgenom(c, false); });
      return;
    }
    if(!n.p || isNaN(v) || !isPrime(v)) { ok = false; return; } // grenen slutar i ett omarkerat eller felmarkerat tal
    produkt *= v;
  })(trad, true);
  return ok && produkt === tal ? 'ratt' : 'fel';
}

function ny(v){ return { v: v == null ? '' : String(v), p: false, b: null }; }
function kopia(x){ return JSON.parse(JSON.stringify(x)); }

/* Faktortrad.skapa({ tal, varde, onAndring(varde), lasta })
   → { el, varde(), lasa(bool), satt(varde) } */
function skapa(opt){
  var tal = opt.tal, rot = opt.varde ? kopia(opt.varde) : ny(tal), last = !!opt.lasta;
  rot.v = String(tal);
  var el = document.createElement('div');
  el.className = 'ft';
  el.setAttribute('data-ingen-svep', '');            // ett svep över trädet bläddrar inte i boken
  var yta = document.createElement('div'); yta.className = 'ft-yta';
  var meny = document.createElement('div'); meny.className = 'ft-meny'; meny.hidden = true;
  meny.setAttribute('role', 'group');
  meny.innerHTML = '<div class="ft-meny-rubrik">' + TEXT.meny.rubrik + '</div>'
    + '<div class="ft-meny-knappar"><button type="button" class="ft-dela"></button><button type="button" class="ft-prim">' + TEXT.primtal.titel + '</button></div>';
  // KOM IGÅNG (Joachim 2026-12-05): en rad under starttalet tills eleven har delat upp eller markerat det
  var borja = document.createElement('p'); borja.className = 'ft-borja'; borja.textContent = TEXT.borja.intro;
  el.appendChild(yta); el.appendChild(borja); el.appendChild(meny);
  var vald = null;   // noden menyn gäller

  function andrat(){ if(opt.onAndring) opt.onAndring(kopia(rot)); }

  // Läget: löven i ordning från vänster; föräldern mitt över sina två barn.
  function lage(){
    var lov = 0, djup = 0, poster = [];
    (function l(n, d, sti){
      djup = Math.max(djup, d);
      var p = { n: n, d: d, sti: sti };
      poster.push(p);
      if(n.b){ var a = l(n.b[0], d + 1, sti + '0'), b = l(n.b[1], d + 1, sti + '1'); p.x = (a.x + b.x) / 2; p.barn = [a, b]; }
      else p.x = lov++;
      return p;
    })(rot, 0, 'r');
    return { poster: poster, lov: lov, djup: djup };
  }

  function rita(fokusSti){
    var L = lage();
    var w = (L.lov - 1) * DX + D, h = L.djup * DY + D + 1.2;   // 1.2: plats för ordet "primtal" under löven
    var skala = Math.min(1, BREDD / w, HOJD / h);
    yta.innerHTML = '';
    var inne = document.createElement('div');
    inne.className = 'ft-inne';
    inne.style.fontSize = (skala * 100).toFixed(1) + '%';
    inne.style.width = w + 'em'; inne.style.height = h + 'em';
    var ns = 'http://www.w3.org/2000/svg', svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('class', 'ft-linjer'); svg.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
    svg.setAttribute('preserveAspectRatio', 'none'); svg.setAttribute('aria-hidden', 'true');
    inne.appendChild(svg);
    var mitt = function(p){ return { x: p.x * DX + D / 2, y: p.d * DY + D / 2 }; };
    L.poster.forEach(function(p){
      if(p.barn) p.barn.forEach(function(c){
        var a = mitt(p), b = mitt(c), ln = document.createElementNS(ns, 'line');
        ln.setAttribute('x1', a.x); ln.setAttribute('y1', a.y); ln.setAttribute('x2', b.x); ln.setAttribute('y2', b.y);
        svg.appendChild(ln);
      });
      var n = p.n, nod;
      if(p.sti === 'r'){
        nod = document.createElement('button'); nod.type = 'button'; nod.textContent = String(tal);
        nod.setAttribute('aria-label', TEXT.rot.etikett.replace('{n}', tal));
        nod.disabled = last;
        nod.addEventListener('click', function(){ oppna(p, nod); });
      } else {
        nod = document.createElement('div');
        var inp = document.createElement('input');
        inp.type = 'text'; inp.className = 'ft-in'; inp.inputMode = 'numeric'; inp.maxLength = 5; inp.autocomplete = 'off';
        inp.value = n.v; inp.disabled = last; inp.setAttribute('aria-label', TEXT.faktor.etikett);
        inp.setAttribute('data-sti', p.sti);
        inp.addEventListener('input', function(){ n.v = inp.value.replace(/[^\d]/g, ''); if(inp.value !== n.v) inp.value = n.v; andrat(); });
        inp.addEventListener('focus', function(){ oppna(p, nod); });
        inp.addEventListener('blur', function(){ setTimeout(function(){ if(!el.contains(document.activeElement)) stang(); }, 0); });
        nod.appendChild(inp);
      }
      nod.className = 'ft-nod' + (p.sti === 'r' ? ' ft-rot' : '') + (n.p ? ' ft-primtal' : '');
      nod.style.left = (p.x * DX) + 'em'; nod.style.top = (p.d * DY) + 'em';
      nod.setAttribute('data-sti', p.sti);
      inne.appendChild(nod);
      if(n.p){
        var et = document.createElement('div'); et.className = 'ft-etikett'; et.innerHTML = '<span>' + TEXT.etikett.etikett + '</span>';
        et.style.left = (p.x * DX) + 'em'; et.style.top = (p.d * DY + D + 0.1) + 'em';
        inne.appendChild(et);
      }
      p.el = nod;
    });
    yta.appendChild(inne);
    borja.hidden = last || !!(rot.b || rot.p);
    if(fokusSti){
      var f = yta.querySelector('input[data-sti="' + fokusSti + '"]') || yta.querySelector('.ft-nod[data-sti="' + fokusSti + '"]');
      if(f) f.focus({ preventScroll: true });
    }
  }

  function oppna(p, nodEl){
    if(last) return;
    vald = p;
    var n = p.n;
    meny.querySelector('.ft-dela').textContent = n.b ? TEXT.taBort.titel : TEXT.dela.titel;
    meny.querySelector('.ft-dela').hidden = !n.b && p.d >= MAX_DJUP;
    var prim = meny.querySelector('.ft-prim');
    prim.classList.toggle('pa', !!n.p); prim.setAttribute('aria-pressed', String(!!n.p));
    meny.hidden = false;
    // bredvid talet, på den sida där det finns plats
    var r = nodEl.getBoundingClientRect(), b = el.getBoundingClientRect();
    var hoger = r.left - b.left + r.width / 2 < b.width / 2;
    meny.style.top = (r.top - b.top + r.height / 2) + 'px';
    meny.style.left = hoger ? (r.right - b.left + 10) + 'px' : '';
    meny.style.right = hoger ? '' : (b.right - r.left + 10) + 'px';
    meny.classList.toggle('ft-meny-vanster', !hoger);
  }
  function stang(){ meny.hidden = true; vald = null; }

  // Knapparna tar inte fokus från rutan (så att eleven kan skriva vidare och menyn står kvar)
  meny.addEventListener('mousedown', function(e){ e.preventDefault(); });
  meny.querySelector('.ft-dela').addEventListener('click', function(){
    if(!vald) return;
    var n = vald.n, sti = vald.sti;
    if(n.b){ n.b = null; rita(sti); }
    else { n.p = false; n.b = [ny(), ny()]; rita(sti + '0'); }
    andrat();
    if(!n.b) stang();
  });
  meny.querySelector('.ft-prim').addEventListener('click', function(){
    if(!vald) return;
    var n = vald.n, sti = vald.sti;
    n.p = !n.p;
    if(n.p) n.b = null;
    rita(null);
    andrat();
    stang();
    var f = yta.querySelector('[data-sti="' + sti + '"]'); if(f && f.blur) { /* fokus släpps: menyn är stängd */ }
  });
  document.addEventListener('mousedown', function(e){ if(!meny.hidden && !el.contains(e.target)) stang(); });

  rita(null);
  return {
    el: el,
    varde: function(){ return kopia(rot); },
    lasa: function(b){ last = !!b; stang(); rita(null); },
    satt: function(v){ rot = v ? kopia(v) : ny(tal); rot.v = String(tal); stang(); rita(null); }
  };
}

window.Faktortrad = { skapa: skapa, ratta: ratta };
})();
