/* blad-k4-d1-hela.js — SVARSRADERNA FÖR DET HELA (åk 7, kapitel 4 Procent, avsnitt 4).
   Sedan 2026-12-22 (order Joachim, "Bygg om Delen och Det hela i k1-formatet") står bladen och testen i momentfilen
   blad-k4-hela-moment.js (sex moment, BLAD_K4_HE); den här filen bär bara radtyperna (TYPER), som momentfilen,
   metodträningen (blad-k4-d1-metod.js, H1–H7), Problemlösningen (blad-k4-d2-problemlosning.js), pluggen inför provet
   (blad-k4-d3-plugg.js) och åttans repetition (blad-ak8-k3-d2-repetition.js) läser. Bladen finns i historiken (före
   2026-12-22).
   SVARSRADEN är stegraden från Delen, spegelvänd (bladkärnans 'stegrad' med spegel, Joachim 2026-11-27):
       ▢ % = ▢          ▢ % = ▢/▢ = ▢          100 % = ▢ · ▢ = ▢
     det givna procenttalet / delningstalet = steget, steget · faktorn = 100, och varje led har rätt värde. Mittraden
     får stå tom när det givna procenttalet redan är ett steg. Facit visar facits första väg (steg).
   RESTEN-RADEN (Joachims beslut 2026-11-29): "Resten = ▢ − ▢ = ▢". Frågar uppgiften efter det hela står raden tom, och
     ifylld underkänns den (tom: rad.restTom); frågar uppgiften efter det som är kvar krävs den (rest: rad.rest), rättad
     på värde; restEnhet: Resten-radens enhet när den är en annan (kvinnor av medlemmarna).
   TVÅSTEG (Joachims beslut 2026-11-29): Delens tvåstegsrad — en spegelvänd stegrad per helhet (hel) och sist
     kombinationsraden "▢ + ▢ = ▢" / "▢ − ▢ = ▢" (tva), rättad på värde.
   g(rubrik, rader, meningar): gruppen med meningar under rubriken (Vem har räknat rätt, Tre jackor). val: flerval och
   tecknet med valrutan. fig: figuren (svgfigur). E: enheterna efter rutorna. Mastery: HELA = lövet Det hela
   (proc-hela:rakna). Ingen nätväg. */
(function(){
'use strict';
var P = window.BLAD_K4_D1_PROCENT; if(!P) return;
var Y = P.TYPER, HELA = 'proc-hela:rakna';
function g(rubrik, rader, meningar){ var gr = Y.g(rubrik, rader); if(meningar) gr.meningar = meningar; return gr; }
/* SPEGELVÄND STEGRAD: fraga (deluppgiftens text eller ingen), det givna procenttalet, delen, facitvägens steg, enheten
   (rad 1–2), svarets enhet när den är en annan; rest = fjärde raden. */
function h(fraga, procent, del, steg, enhet, enhetSvar){
  var r = { typ: 'stegrad', spegel: true, procent: procent, del: del, steg: steg, enhet: enhet };
  if(fraga) r.fraga = fraga;
  if(enhetSvar) r.enhetSvar = enhetSvar;
  return r;
}
// Resten-raden: rest = det som är kvar efterfrågas (raden krävs); tom = det hela efterfrågas (raden står tom).
function rest(r){ r.rest = true; return r; }
function tom(r){ r.restTom = true; return r; }
function restEnhet(r, e){ r.enhetRest = e; return r; }
/* TVÅSTEG: helheterna (en spegelvänd stegrad var, etikett vid två) och kombinationsraden a tecken b = svaret. */
function hel(etikett, procent, del, steg, enhet){ var x = { spegel: true, procent: procent, del: del, steg: steg, enhet: enhet }; if(etikett) x.etikett = etikett; return x; }
function tva(helheter, tecken, a, b, enhet){ return { typ: 'stegrad', helheter: helheter, kombo: { tecken: tecken, a: a, b: b, enhet: enhet } }; }
function val(alt, ratt, fraga){ var r = { typ: 'valruta', matte: true, alt: alt, ratt: [ratt] }; if(fraga) r.fraga = fraga; return r; }
function fig(svg){ return { typ: 'svgfigur', svg: svg }; }
var E = { kr: 'kr', elever: 'elever', km: 'km', apple: 'äpplen', langder: 'längder', m2: 'm²', besokare: 'besökare', inlagg: 'inlägg',
          platser: 'platser', sidor: 'sidor', lampor: 'lampor', medlemmar: 'medlemmar', godis: 'godisbitar', cm: 'cm', mm: 'mm',
          liter: 'liter', rutor: 'rutor', bilar: 'bilar', kg: 'kg', m: 'm', spelare: 'spelare',
          glas: 'glas', agg: 'ägg', kvinnor: 'kvinnor', kulor: 'kulor', meddelanden: 'meddelanden', uppgifter: 'uppgifter' };

window.BLAD_K4_D1_HELA = {
  // Svarsraderna, valrutan, figuren och gruppen för momentfilen, metodträningen, Problemlösningen, pluggen och åk 8.
  TYPER: { h: h, rest: rest, tom: tom, restEnhet: restEnhet, hel: hel, tva: tva, val: val, fig: fig, g: g, E: E, HELA: HELA }
};
})();
