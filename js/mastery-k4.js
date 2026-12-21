/* mastery-k4.js — elev-lokal mastery-loggning för procent (kapitel 4, åk 7). TUNT SKAL över mastery-karna.js,
   som mastery-k3.js. Noderna: js/data/k4-taxonomi.js. Bladkärnan loggar hit när gruppen bär loggStore 'k4'
   (Joachim 2026-11-26).
   ── INTEGRITETSGRÄNS: all elevdata bor i localStorage och lämnar ALDRIG enheten.
      Ingen fetch/XHR/WebSocket/sendBeacon finns i den här filen. ──
   Laddas EFTER mastery-karna.js. */
(function(){
  'use strict';
  var M = window.MasteryK4 = window.MasteryKarna.skapa({
    matrisKey:   'k4.procent.mastery.v1',
    lardKey:     'k4.procent.lard.v1',
    proxyFlagga: '__masteryK4Wrapped'
  });

  // ── FLYTT: METODTRÄNINGENS EVIDENS TILL PROCENTENHETERNAS NYA LÖV (Joachim 2026-12-21, svar 3 efter d8e995d) ─────────
  // Avsnittet Procentenheter har sedan d8e995d tre moment med var sitt löv. E1 och E2 loggade förr på
  // proc-procentenheter:rakna och loggar nu på proc-jamfor:rakna, E6 på proc-jamforandelar:rakna. Det som redan ligger på
  // proc-procentenheter:rakna flyttas dit där loggen visar vilken uppgift posten kommer från: drillens post bär lövet
  // (fältet lov, mastery-karna.js, LÖVBRYGGAN: nf-k4d1-E1, -E2, -E6). Övriga poster (bladen, testet, Terminsprovet, E3–E5)
  // ligger kvar. Försöken flyttas med sina tidsstämplar och står i tidsordning hos målet; målet får har-varit-lärd-flaggan,
  // och källan behåller sin om något ligger kvar där. Körs vid varje laddning och är idempotent: en flyttad post finns
  // inte längre hos källan, och nya poster från E1, E2 och E6 loggas direkt på de nya löven.
  var FLYTT_FRAN = 'proc-procentenheter:rakna';
  var FLYTT_LOV = { 'nf-k4d1-E1': 'proc-jamfor:rakna', 'nf-k4d1-E2': 'proc-jamfor:rakna', 'nf-k4d1-E6': 'proc-jamforandelar:rakna' };
  function flyttaProcentenheter(){
    try {
      var m = M.lasMatris(), fran = m[FLYTT_FRAN];
      if(!fran || !fran.length) return 0;
      var kvar = [], mal = {}, n = 0;
      fran.forEach(function(post){
        var t = post && FLYTT_LOV[post.lov];
        if(t){ (mal[t] = mal[t] || []).push(post); n++; } else kvar.push(post);
      });
      if(!n) return 0;
      Object.keys(mal).forEach(function(t){
        m[t] = (m[t] || []).concat(mal[t]).sort(function(a, b){ return (a.ts || 0) - (b.ts || 0); });
      });
      if(kvar.length) m[FLYTT_FRAN] = kvar; else delete m[FLYTT_FRAN];
      M.sparMatris(m);
      var lard = M.lasLard();
      Object.keys(mal).forEach(function(t){ lard[t] = true; });
      if(!kvar.length) delete lard[FLYTT_FRAN];
      localStorage.setItem(M.LARD_KEY, JSON.stringify(lard));
      return n;
    } catch(e){ return 0; }
  }
  flyttaProcentenheter();
  M.flyttaProcentenheter = flyttaProcentenheter;
})();
