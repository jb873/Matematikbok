/* blad-k4-d1-procent.js — SVARSRADERNAS BYGGARE OCH RUBRIKERNA I PROCENT (åk 7, kapitel 4, Del 1).
   Sedan 2026-12-22 (order Joachim, "Bygg om Grunder i k1-formatet") står Grunders blad och test i momentfilen
   blad-k4-grunder-moment.js (sex moment, ur doc/innehall/ak7-procent-grunder-k1.md). Här står bara byggstenarna (TYPER),
   som momentfilerna, testet (blad-k4-d1-test.js), metodträningen (blad-k4-d1-metod.js), Problemlösning, Plugga till
   provet och åttans Repetition läser: formkedjan (12/16 = 3/4 = 0,75 = 75 %) — bladkärnans flerled med en form per led,
   bråket staplat, varje ruta rättas på värde och form (bråk, likvärdiga godtas; enklaste form; hundradelar;
   decimalform; procentform), "≈" för tredjedelarna — sant eller falskt, "▢ %", och rubrikerna och instruktionerna (R, I)
   ordagrant ur doc/innehall/k4-d1-procent-moment1.md. Mastery (kapitel 4:s store, loggStore 'k4'): medNod sätter
   gruppernas löv; TILL = proc-tillprocent:rakna, FRAN = proc-franprocent:rakna. Ingen nätväg. */
(function(){
'use strict';
function g(rubrik, rader){ return { rubrik: rubrik, rader: rader }; }
var TILL = 'proc-tillprocent:rakna', FRAN = 'proc-franprocent:rakna';
// Bladets alla grupper loggar till noden, i kapitel 4:s store.
function medNod(nod, blad){ blad.grupper.forEach(function(gr){ gr.logg = nod; gr.loggStore = 'k4'; }); return blad; }
// Formkedjans led: bråk (likvärdiga godtas), enklaste form, hundradelar, decimalform, procentform, given text.
function br(s){ return { form: 'brak', svar: s }; }
function enk(s){ return { form: 'enklaste', svar: s }; }
function hun(s){ return { form: 'hundradelar', svar: s }; }
function dec(v){ return { form: 'decimal', svar: v }; }
function pro(v){ return { form: 'procent', svar: v }; }
function txt(s){ return { text: s }; }
function ca(l){ l.tecken = '≈'; return l; }
function kedja(vanster, led, extra){
  var r = { typ: 'flerled', led: led };
  if(vanster != null) r.vansterText = vanster;
  if(extra) Object.keys(extra).forEach(function(k){ r[k] = extra[k]; });
  return r;
}
function upp(n){ var ut = []; for(var i = 0; i < n; i++) ut.push(i); return ut; }   // de n första rutorna färgade
function sant(fraga, ratt){ return { typ: 'valruta', matte: true, fraga: fraga, alt: ['Sant', 'Falskt'], ratt: [ratt] }; }
/* Elevtext i fält (elevtext-låset läser bara kända fält): instruktionerna (I) och rubrikerna (R) ordagrant. */
var I = {
  b2: { intro: 'Skriv bråket i decimalform och sedan i procentform.' }.intro,
  b3: { intro: 'Skriv bråket i enklaste form. Skriv det sedan i decimalform och procentform.' }.intro,
  b4: { intro: 'Skriv bråket i hundradelar. Skriv det sedan i decimalform och procentform.' }.intro
};
var R = {
  b1n1: { rubrik: 'Hur stor del av figuren är färgad? Skriv i bråkform, decimalform och procentform.' }.rubrik,
  b1n2: { rubrik: 'Kvadraten består av 100 rutor. Skriv hur stor del av kvadraten varje färg är, i bråkform, decimalform och procentform.' }.rubrik,
  b1n3: { rubrik: 'Tallinjen har tre rader. Fyll i talen som saknas.' }.rubrik,
  b1n4: { rubrik: 'Fyll i det som saknas i tabellen.' }.rubrik,
  b1n5: { rubrik: 'Ringa in alla tal som är lika mycket värda som 2/5.' }.rubrik,
  sant: { rubrik: 'Stämmer det? Ringa in Sant eller Falskt.' }.rubrik,
  b1n7: { rubrik: 'Para ihop talen med samma värde.' }.rubrik,
  n10:  { rubrik: 'Nämnaren 10' }.rubrik,
  n100: { rubrik: 'Nämnaren 100' }.rubrik,
  n24:  { rubrik: 'Nämnaren 2 och 4' }.rubrik,
  n5:   { rubrik: 'Nämnaren 5' }.rubrik,
  n3:   { rubrik: 'Nämnaren 3. Avrunda decimaltalet till två decimaler.' }.rubrik,
  bland:{ rubrik: 'Blandade nämnare' }.rubrik,
  linj: { rubrik: 'Vad ska stå på linjerna?' }.rubrik,
  halv: { rubrik: 'Halvor och fjärdedelar' }.rubrik,
  femt: { rubrik: 'Femtedelar' }.rubrik,
  stor: { rubrik: 'Större tal' }.rubrik,
  valj: { rubrik: 'Välj bråket i enklaste form.' }.rubrik,
  d20:  { rubrik: '20-delar' }.rubrik,
  d25:  { rubrik: '25-delar' }.rubrik,
  d50:  { rubrik: '50-delar' }.rubrik,
  d200: { rubrik: '200-delar till 600-delar' }.rubrik,
  d700: { rubrik: '700-delar till 1200-delar' }.rubrik,
  blandat: { rubrik: 'Blandat' }.rubrik,
  tal:  { rubrik: 'Större täljare' }.rubrik,
  b5n1: { rubrik: 'Skriv procenten i hundradelar, i enklaste form och i decimalform. Hela tiotal.' }.rubrik,
  b5n2: { rubrik: 'Skriv procenten i hundradelar, i enklaste form och i decimalform. Övriga.' }.rubrik,
  hela: { rubrik: 'Det hela är 100 %' }.rubrik,
  kvar: { rubrik: 'Det som är kvar' }.rubrik
};
// Kedjorna per bladtyp ("3/4 = ▢ = ▢ %", "6/8 = ▢ = ▢ = ▢ %", "7/20 = ▢ = ▢ = ▢ %", "30 % = ▢ = ▢ = ▢") och "▢ %".
function dp(b, d, p){ return kedja(b, [dec(d), pro(p)]); }
function edp(b, e, d, p){ return kedja(b, [enk(e), dec(d), pro(p)]); }
function hdp(b, h, d, p){ return kedja(b, [hun(h), dec(d), pro(p)]); }
function hed(p, h, e, d){ return kedja(p, [hun(h), enk(e), dec(d)]); }
function rest(fraga, svar){ return { typ: 'text', fraga: fraga, svar: svar, enhet: '%' }; }
function hp(b, p){ return hdp(b, p + '/100', p / 100, p); }
function pk(p, e){ return hed(p + ' %', p + '/100', e, p / 100); }

window.BLAD_K4_D1_PROCENT = {
  /* Bladens byggstenar och rubriker, delade med momentfilerna, testet (blad-k4-d1-test.js) och metodträningen
     (blad-k4-d1-metod.js): samma komponenter och samma rättning — ingen kopia. */
  TYPER: { g: g, medNod: medNod, TILL: TILL, FRAN: FRAN, br: br, enk: enk, hun: hun, dec: dec, pro: pro, txt: txt, ca: ca,
           kedja: kedja, upp: upp, sant: sant, rest: rest, dp: dp, edp: edp, hdp: hdp, hed: hed, hp: hp, pk: pk, R: R, I: I }
};
})();
