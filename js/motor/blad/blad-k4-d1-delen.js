/* blad-k4-d1-delen.js — DELENS SVARSRADER (åk 7, kapitel 4 Procent). Sedan 2026-12-22 (order Joachim, "Bygg om Delen
   och Det hela i k1-formatet") står bladen i js/motor/blad/blad-k4-delen-moment.js (sex moment, innehållet ur
   doc/innehall/ak7-procent-delen-k1.md); här finns bara radernas byggare (TYPER), som momentfilen, testen
   (blad-k4-d1-test.js), metodträningen (blad-k4-d1-metod.js), Problemlösningen (blad-k4-d2-problemlosning.js), pluggen
   (blad-k4-d3-plugg.js) och åttans repetition (blad-ak8-k3-d2-repetition.js) läser. Bladen före 2026-12-22 finns i
   historiken.
   STEGRADEN (Joachim 2026-11-27, bladkärnans 'stegrad'):
       100 % = ▢          ▢ % = ▢/▢ = ▢          ▢ % = ▢ · ▢ = ▢
     eleven väljer steget själv (1, 2, 4, 5, 10, 20, 25 eller 50 %); rättningen gäller värdet och att leden hänger ihop.
     Facit visar facitvägen (rad.steg). Står steget redan på det sökta procenttalet får tredje raden vara tom. Enheten
     efter rutan följer uppgiften; där svaret har en egen enhet (48 barn av 800 besökare) står den sist.
   BRÅKRADEN ('brakrad'): 25 % = ▢ , (▢ · 800)/▢ = ▢ · ▢ = ▢ kr — bråket i enklaste form, övriga led på värde.
   TVÅSTEG (Joachim 2026-11-28, stegradens tillägg rad.helheter + rad.kombo): en stegrad per helhet — med två helheter
     märkta med namn ("7A:", "7B:") — och sist kombinationsraden "▢ + ▢ = ▢ elever" (eller "−"), rättad på värde.
   Mastery: lövet "Delen" (proc-delen:rakna, js/data/k4-taxonomi.js), Delens Lästal. Ingen nätväg. */
(function(){
'use strict';
var DELEN = 'proc-delen:rakna';
/* STEGRADEN: fraga (deluppgiftens text eller ingen), det hela, det sökta procenttalet, facitvägens steg, enheten
   (rad 1–2) och svarets enhet när den är en annan. */
function st(fraga, hela, procent, steg, enhet, enhetSvar){
  var r = { typ: 'stegrad', hela: hela, procent: procent, steg: steg, enhet: enhet };
  if(fraga) r.fraga = fraga;
  if(enhetSvar) r.enhetSvar = enhetSvar;
  return r;
}
// BRÅKRADEN: procenttalet som bråk i enklaste form.
function br(fraga, hela, procent, brak, enhet){ return { typ: 'brakrad', fraga: fraga, hela: hela, procent: procent, brak: brak, enhet: enhet }; }
/* TVÅSTEG: helheterna (en stegrad var, etikett vid två) och kombinationsraden a tecken b = svaret, med enheten. */
function hel(etikett, hela, procent, steg, enhet){ var h = { hela: hela, procent: procent, steg: steg, enhet: enhet }; if(etikett) h.etikett = etikett; return h; }
function tva(helheter, tecken, a, b, enhet){ return { typ: 'stegrad', helheter: helheter, kombo: { tecken: tecken, a: a, b: b, enhet: enhet } }; }
function val(alt, ratt, fraga, flera){
  var r = { typ: 'valruta', matte: true, alt: alt, ratt: [].concat(ratt) };
  if(fraga) r.fraga = fraga;
  if(flera) r.flera = true;
  return r;
}
// Enheterna efter rutorna (samma som förut).
var E = { kr: 'kr', elever: 'elever', g: 'g', besokare: 'besökare', barn: 'barn', m: 'm', trad: 'träd', ekar: 'ekar',
          bocker: 'böcker', sidor: 'sidor', lampor: 'lampor', platser: 'platser', min: 'min', mal: 'mål', mossor: 'mössor',
          mm: 'mm', rutor: 'rutor', l: 'l', ml: 'ml', koppar: 'koppar', bjorkar: 'björkar', vantar: 'vantar' };

window.BLAD_K4_D1_DELEN = {
  // Stegraden, bråkraden, tvåstegsraden, valrutan och enheterna: momentfilen, testen, metodträningen,
  // Problemlösningen, pluggen och åttans repetition.
  TYPER: { st: st, br: br, hel: hel, tva: tva, val: val, E: E, DELEN: DELEN }
};
})();
