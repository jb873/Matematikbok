/* blad-k4-d1-andelen.js — SVARSRADEN FÖR ANDELEN (åk 7, kapitel 4 Procent). Sedan 2026-12-22 (order Joachim, "Bygg om
   Andelen i k1-formatet") står bladen och testen i momentfilen blad-k4-andelen-moment.js (sex moment, ur
   doc/innehall/ak7-procent-andelen-k1.md); den här filen bär bara radtyperna (TYPER), som momentfilen, metodträningen
   (blad-k4-d1-metod.js, A1–A7), Problemlösning, Plugga till provet och åttans Repetition läser. Dagens sju blad finns
   i historiken (före 2026-12-22).
   SVARSRADEN är fast (Joachim 2026-11-26): Andelen = ▢ = ▢ = ▢ = ▢ % — bladkärnans formkedja:
     ruta 1  delen / det hela EXAKT, rättas på form (48/600 godkänns, 8/100 inte) — formrutan 'exakt', staplad
     ruta 2  krävs: ett bråk med samma värde (förlängt, förkortat eller förenklat), rättas på värde — formrutan 'brak'
     ruta 3  decimalform, VALFRI: får lämnas tom; ifylld rättas den på värde — formrutan 'decimal' med valfri
     ruta 4  procent, rättas på värde — formrutan 'procent'
   Flerval med valrutan (val). Lövet ANDELEN är proc-andelen:rakna (momentet Lästal). Ingen nätväg. */
(function(){
'use strict';
var P = window.BLAD_K4_D1_PROCENT; if(!P) return;
var ANDELEN = 'proc-andelen:rakna';
function rund(v){ return Math.round(v * 1e6) / 1e6; }
var ORD = { andelen: { vansterText: 'Andelen' }.vansterText };
/* SVARSRADEN: "Andelen = del/hela = mellanled = decimal (valfri) = procent %". fraga: texten före raden ("9 av 20?",
   "Alva:"), eller ingen när frågan är uppgiftens rubrik. */
function andel(fraga, del, hela, mellan){
  var v = del / hela, r = { typ: 'flerled', vansterText: ORD.andelen, led: [
    { form: 'exakt', svar: del + '/' + hela }, { form: 'brak', svar: mellan },
    { form: 'decimal', svar: rund(v), valfri: true }, { form: 'procent', svar: rund(100 * v) } ] };
  if(fraga) r.etikett = fraga;
  return r;
}
// Flerval med valrutan: ett rätt alternativ ("A. Alva").
function val(alt, ratt, fraga){ var r = { typ: 'valruta', matte: true, alt: alt, ratt: [ratt] }; if(fraga) r.fraga = fraga; return r; }

window.BLAD_K4_D1_ANDELEN = {
  // Svarsraden och valrutan (momentfilen, metodträningen, Problemlösning, Plugga till provet, åttans Repetition).
  TYPER: { andel: andel, val: val, ANDELEN: ANDELEN }
};
})();
