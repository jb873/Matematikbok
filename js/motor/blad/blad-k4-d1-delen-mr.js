/* blad-k4-d1-delen-mr.js — DELENS RAD MED MINIRÄKNARE (åk 7, kapitel 4 Procent; F i åk 7, kärna i åk 8). Sedan
   2026-12-22 (order Joachim, "Bygg om Delen och Det hela i k1-formatet") står miniräknarbladen, oförändrade, och testet
   i momentet Delen med miniräknare (js/motor/blad/blad-k4-delen-moment.js, lövet proc-delenmr:rakna); här finns bara
   radens byggare (TYPER). Bladen före 2026-12-22 finns i historiken.
   SVARSRADEN (Joachim 2026-12-05): stegraden med mr (KONVENTIONER: DELENS RAD MED MINIRÄKNARE), ingen ny radtyp.
     ett steg   "▢ % = ▢ · ▢ ≈ ▢ kr"  procenttalet, decimalformen (formruta: 0,17 och 0,125 godkänns, 17 och 17/100
                underkänns), det hela, svaret med decimaler (0 eller 1) och enhet. Faktorerna i fast ordning; bara värdet
                rättas (stegradens krav på steg och faktor gäller inte).
     två steg   exakta rader "▢ % = ▢ · ▢ = ▢" (produkten utan avrundning), sedan kombinationsraden "▢ + ▢ ≈ ▢" eller
                "▢ − ▢ ≈ ▢" (kombo.decimaler). Procent av procent: den första raden exakt, den andra med ≈.
   AVRUNDNINGSREGELN och beskeden som i Andelen (formrutans decimaler, avrundatBesked i blad-karna-b.js).
   LOGGNINGEN: raden loggar ett försök (rad.loggRad, KONVENTIONER: PROCENTRADEN ÄR ETT FÖRSÖK), rätt bara om alla rutor
   är rätt. En uppgift i två steg är en rad. Ingen nätväg. */
(function(){
'use strict';
var P = window.BLAD_K4_D1_PROCENT; if(!P) return;
var Y = P.TYPER;
function g(rubrik, rader, meningar){ var gr = Y.g(rubrik, rader); if(meningar) gr.meningar = meningar; return gr; }
function rund(x){ return Math.round(x * 1e6) / 1e6; }
function produkt(procent, hela){ return rund(procent * hela / 100); }
/* EN RAD "▢ % = ▢ · ▢ ≈ ▢ enhet" (d = decimaler: ≈ och avrundat svar) eller "▢ % = ▢ · ▢ = ▢ enhet" (d null: exakt). */
function rd(etikett, procent, hela, d, enhet){
  var h = { procent: procent, hela: hela };
  if(d != null) h.decimaler = d;
  if(enhet) h.enhet = enhet;
  if(etikett) h.etikett = etikett;
  return h;
}
var EXAKT = null;
/* SVARSRADEN: en stegrad med mr — raderna och ev. kombinationsraden. o.fraga: frågan på bokstavens rad och raden hel
   under; o.forts: ingen bokstav. */
function steg(rader, kombo, o){
  var r = { typ: 'stegrad', loggRad: true, mr: rader };
  if(kombo) r.kombo = kombo;
  if(o && o.fraga) r.fraga = o.fraga;
  if(o && o.forts) r.forts = true;
  return r;
}
function ett(procent, hela, d, enhet, o){ return steg([ rd(null, procent, hela, d, enhet) ], null, o); }
// Kombinationsraden "a + b ≈ svaret" (eller −): a och b är de exakta delarna, d svarets decimaler.
function kombo(tecken, a, b, d, enhet){ var k = { tecken: tecken, a: a, b: b, decimaler: d }; if(enhet) k.enhet = enhet; return k; }
// Flerval, tecken och sant/falskt med valrutan: ett rätt alternativ.
function val(alt, ratt, fraga, forts){ var r = { typ: 'valruta', matte: true, alt: alt, ratt: [ratt] }; if(fraga) r.fraga = fraga; if(forts) r.forts = true; return r; }
window.BLAD_K4_D1_DELEN_MR = {
  // Raden med miniräknare, kombinationen och valrutan: momentet Delen med miniräknare (blad-k4-delen-moment.js).
  TYPER: { g: g, rund: rund, produkt: produkt, rd: rd, EXAKT: EXAKT, steg: steg, ett: ett, kombo: kombo, val: val }
};
})();
