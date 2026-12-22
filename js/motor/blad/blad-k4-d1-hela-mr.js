/* blad-k4-d1-hela-mr.js — SVARSRADEN FÖR DET HELA MED MINIRÄKNARE (åk 7, kapitel 4 Procent; F i åk 7, kärna i åk 8).
   Sedan 2026-12-22 (order Joachim, "Bygg om Delen och Det hela i k1-formatet") står miniräknarbladen (oförändrade) och
   testet i momentfilen blad-k4-hela-moment.js, momentet Det hela med miniräknare (he-miniraknare, lövet
   proc-helamr:rakna); den här filen bär bara radtyperna (TYPER). Bladen finns i historiken (före 2026-12-22).
   SVARSRADEN (Joachim 2026-12-05): den spegelvända stegraden med mr (KONVENTIONER: DET HELAS RAD MED MINIRÄKNARE), ingen
   ny radtyp: "▢ % = ▢ kr" och "100 % = ▢/▢ ≈ ▢ kr" — delen över decimalformen (formruta: 0,23 godkänns, 23 och 23/100
   underkänns), svaret med decimaler (0 eller 1, EXAKT: "=") och enhet. Mittraden och raden "100 % = ▢ · ▢" faller bort.
   RESTEN-RADEN "Resten = ▢ − ▢ = ▢" som i sjuans Det hela: TOM (restTom) där uppgiften frågar efter det hela, rest där
   den krävs. LOGGNINGEN: raden loggar ett försök (rad.loggRad), rätt bara om alla rutor är rätt; en tom Resten-rad som
   får stå tom räknas inte. En uppgift med två delar ("Butik A:", "Butik B:") är en rad. g(rubrik, rader, meningar):
   gruppen med meningar under rubriken (Vem har räknat rätt, Hitta felet). Ingen nätväg. */
(function(){
'use strict';
var P = window.BLAD_K4_D1_PROCENT; if(!P) return;
var Y = P.TYPER;
function g(rubrik, rader, meningar){ var gr = Y.g(rubrik, rader); if(meningar) gr.meningar = meningar; return gr; }
/* EN DEL: procenttalet, delen, svarets decimaler (null: exakt, "="), enheten. o.etikett ovanför; o.rest / o.restTom:
   Resten-raden; o.enhetSvar: svarets enhet när den är en annan. */
function del(procent, delen, d, enhet, o){
  var x = { procent: procent, del: delen };
  if(d != null) x.decimaler = d;
  if(enhet) x.enhet = enhet;
  if(o) Object.keys(o).forEach(function(k){ x[k] = o[k]; });
  return x;
}
var EXAKT = null, TOM = { restTom: true };
/* SVARSRADEN: en spegelvänd stegrad med mr — delarna. r.fraga: frågan på bokstavens rad och raderna under; r.forts. */
function rad(delar, r){
  var x = { typ: 'stegrad', spegel: true, loggRad: true, mr: delar };
  if(r && r.fraga) x.fraga = r.fraga;
  if(r && r.forts) x.forts = true;
  return x;
}
function ett(procent, delen, d, enhet, o, r){ return rad([ del(procent, delen, d, enhet, o) ], r); }
// Flerval och sant/falskt med valrutan: ett rätt alternativ.
function val(alt, ratt, fraga, forts){ var r = { typ: 'valruta', matte: true, alt: alt, ratt: [ratt] }; if(fraga) r.fraga = fraga; if(forts) r.forts = true; return r; }
/* DELAT MED ETT DECIMALTAL, staplat ("93 / 0,17 ≈ 547,1 kg"): bråkets markering som brakUt ger heltalsbråken. brakUt
   läser bara heltal och skulle göra 0,17 till 0 och ,17 (KO), så bråket skrivs här. Talen är matematik. */
function delat(t, n){ return '<span class="ovn-brak"><span class="ovn-brak-taljare">' + t + '</span><span class="ovn-brak-strecket"></span><span class="ovn-brak-namnare">' + n + '</span></span>'; }

window.BLAD_K4_D1_HELA_MR = {
  // Svarsraden, valrutan, gruppen och det staplade bråket för momentfilens Det hela med miniräknare.
  TYPER: { g: g, del: del, rad: rad, ett: ett, val: val, EXAKT: EXAKT, TOM: TOM, delat: delat }
};
})();
