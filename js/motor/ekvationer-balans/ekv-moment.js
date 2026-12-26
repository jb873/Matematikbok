/* ekv-moment.js — BALANSKEDJAN PÅ UPPGIFTSSIDAN I K1-FORMATET (sjuans Ekvationer d4, order Joachim 2026-12-26).

   Bladet ritas av ekvationer-balans.js genom datavägen som finns: EkvBlad.stegUrData(data) och EkvBlad.renderSteg —
   samma väg som åttans Ekvationer steg 1 (window.EKV_STEG). ekvationer-balans.js och ekv-parser.js ändras inte. Den här
   filen lägger till det kedjan inte har, på bladet den ritat:
     PRÖVA      knappraden Ja / Nej (valrutans knappar, .valruta-grid / .valruta-btn, som bladkärnans): ett val per rad,
                rättat vid Kontrollera (grönt eller rött på det valda), första valet loggat på radens löv (MasteryK3).
     LÄSTALET   gruppens text är rubriken; staplade bråk i texten ([t|n], t.ex. "[x|3] − 5 = 7") ritas staplade.
                Uppgiftens ekvation står tryckt i texten och är kedjans första rad (ingen etikett "a)": en uppgift).
     SPÄRREN    efter varje Kontrollera: lösta ekvationer och rätta pröva-val av bladets alla deluppgifter → onResultat
                (sidan skickar det till NivaRad).
   Kedjans egen rättning, loggning (första försöket) och Återställ är ekvationer-balans.js:s; Återställ ritar om bladet,
   och tilläggen ritas då om här. Data: js/motor/blad/blad-k3-d4-moment.js (grupperna, data.regler, pröva och lästal).
   Ingen ny elevtext: frågorna och knapparna står i datafilen. Ingen nätväg. */
(function(){
'use strict';

function esc(s){ return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
// Löptext med staplade bråk: [t|n] → täljare över nämnare (kedjans .seg-brak), resten som text.
function textHtml(s){
  return String(s).split(/(\[[^\[\]|]*\|[^\[\]|]*\])/).map(function(del){
    var m = /^\[([^\[\]|]*)\|([^\[\]|]*)\]$/.exec(del);
    if(!m) return esc(del);
    return '<span class="seg-brak ekv-text-brak"><span>' + esc(m[1]) + '</span><span class="brak-streck"></span><span>' + esc(m[2]) + '</span></span>';
  }).join('');
}

function provaRad(p, i){
  var rad = document.createElement('div'); rad.className = 'ekv-prova'; rad.setAttribute('data-nod', p.nod);
  var et = document.createElement('div'); et.className = 'uppg-etikett'; et.textContent = String.fromCharCode(97 + i) + ')';
  var fr = document.createElement('div'); fr.className = 'ekv-prova-fraga'; fr.innerHTML = textHtml(p.fraga);
  var grid = document.createElement('div'); grid.className = 'valruta-grid'; grid.setAttribute('data-ratt', p.ratt);
  // Knapparnas text är datans (p.alt, blad-k3-d4-moment.js).
  p.alt.forEach(function(a){
    var b = document.createElement('button'); b.type = 'button'; b.className = 'valruta-btn'; b.setAttribute('data-val', a); b.textContent = a;
    b.addEventListener('click', function(){
      [].forEach.call(grid.querySelectorAll('.valruta-btn'), function(x){ x.classList.remove('is-vald', 'correct', 'wrong'); });
      b.classList.add('is-vald');
    });
    grid.appendChild(b);
  });
  rad.appendChild(et); rad.appendChild(fr); rad.appendChild(grid);
  return rad;
}

// Tilläggen på det ritade bladet (efter renderSteg, och igen efter Återställ).
function dekorera(yta, blad){
  var grupper = yta.querySelectorAll('.eq-grupp');
  blad.grupper.forEach(function(gr, gi){
    var gEl = grupper[gi]; if(!gEl) return;
    var rub = gEl.querySelector('.eq-grupp-rubrik');
    if(rub && /\[[^\[\]|]*\|[^\[\]|]*\]/.test(gr.rubrik)) rub.innerHTML = esc((gi + 1) + '. ') + textHtml(gr.rubrik);
    if(gr.lastal){
      gEl.classList.add('ekv-lastal');
      [].forEach.call(gEl.querySelectorAll('.uppgift > .uppg-etikett'), function(e){ e.textContent = ''; e.setAttribute('aria-hidden', 'true'); });
    }
    if(gr.prova){
      gEl.classList.add('ekv-prova-grupp');
      gr.prova.forEach(function(p, i){ gEl.appendChild(provaRad(p, i)); });
    }
  });
}

// Efter kedjans Kontrollera: pröva-raderna rättas och loggas, och bladets resultat går till spärren.
function kontrollera(yta, blad, stegId, o){
  var prova = [].slice.call(yta.querySelectorAll('.ekv-prova')), ratt = 0, totalt = 0;
  prova.forEach(function(rad){
    var grid = rad.querySelector('.valruta-grid'), vald = grid.querySelector('.valruta-btn.is-vald');
    totalt++;
    if(!vald) return;
    var ok = vald.getAttribute('data-val') === grid.getAttribute('data-ratt');
    vald.classList.remove('correct', 'wrong'); vald.classList.add(ok ? 'correct' : 'wrong');
    if(ok) ratt++;
    if(window.AK8_UI && AK8_UI.loggaForstaForsoket) AK8_UI.loggaForstaForsoket(rad, window.MasteryK3, rad.getAttribute('data-nod'), ok);
  });
  var kedjor = window.EkvBlad ? EkvBlad.uppgifter().filter(function(u){ return u.steg === stegId; }) : [];
  kedjor.forEach(function(u){ totalt++; if(u.klarEl && u.klarEl.classList.contains('show')) ratt++; });
  if(o.onResultat) o.onResultat(ratt, totalt);
}

/* rita(mount, blad, { id, onResultat }): bladet (blad-k3-d4-moment.js) i mount. id: kedjans steg-id, unikt per blad och
   variant (EkvBlad håller alla sidans uppgifter i en lista och skiljer bladen med det). */
function rita(mount, blad, o){
  o = o || {};
  var steg = EkvBlad.stegUrData({ data: blad.data, niva: 1, mount: null, id: o.id });
  EkvBlad.renderSteg(mount, steg);
  dekorera(mount, blad);
  // Kedjans knappar har sina egna handlare (onclick); den här lyssnaren på bladet körs efter dem (bubblingen).
  mount.addEventListener('click', function(ev){
    var t = ev.target && ev.target.closest ? ev.target.closest('button') : null;
    if(!t || !t.classList.contains('btn')) return;
    if(t.classList.contains('subtle')) dekorera(mount, blad);               // Återställ: bladet ritades om
    else if(t.classList.contains('primary')) kontrollera(mount, blad, steg.id, o);
  });
  return steg;
}

window.EkvMoment = { rita: rita, textHtml: textHtml };
})();
