/* typval-visa.js — TYPVALET I GRINDARNA (Joachim 2026-11-28, procent delkapitel 2 Problemlösning). Svarsraden ligger
   dold tills eleven valt rätt typ ("Vad söks?"), och en grind som mäter rutorna, raderna och figurerna ska mäta
   svarsraden. Snutten läggs i grindarnas pre-skript (verktyg/niva-las-upp.js nyPre, verktyg/uppgiftssidor.js preLas)
   och gör rätt val i varje typval som ritas — också efter Börja om, som döljer raden igen. Ändrar inget i sidan
   utöver elevens eget klick; typvalet självt (rättat direkt, fel val) mäts av röken. Utan typval på sidan gör den
   ingenting. */
'use strict';
const SNUTT = `
(function(){
  function visa(){ try { Array.prototype.forEach.call(document.querySelectorAll('.ovn-typval-grid:not([data-klar])'), function(g){
    var r = decodeURIComponent(g.dataset.ratt);
    var b = Array.prototype.filter.call(g.querySelectorAll('.valruta-btn'), function(x){ return decodeURIComponent(x.dataset.val) === r; })[0];
    if(b) b.click(); }); } catch(e){} }
  var mo = new MutationObserver(function(){ setTimeout(visa, 0); });
  document.addEventListener('DOMContentLoaded', function(){
    mo.observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden'] }); setTimeout(visa, 0); });
})();
`;
module.exports = { snutt: SNUTT };
