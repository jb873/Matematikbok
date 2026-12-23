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
  // ── FLYTT: METODTRÄNINGENS EVIDENS TILL FÖRÄNDRINGENS NYA LÖV (order Joachim 2026-12-22, Förändring i k1-formatet) ──
  // Avsnittet Förändring har tre moment med var sitt löv. F2 och F5 loggade förr på proc-forandring:rakna och loggar nu på
  // proc-nyttvarde:rakna, F3 och F4 på proc-overhundra:rakna. Samma regel som för Procentenheter: det som redan ligger på
  // proc-forandring:rakna flyttas där drillens post visar lövet (nf-k4d1-F2 … -F5). F1 hör till momentet Procentuell
  // förändring och ligger kvar; dagens F6 fördelades på momenten efter uppgift, men posten visar inte vilken av F6:s
  // uppgifter den kommer från, så den ligger kvar (F6 behåller sitt löv-id, momentet Procentuell förändring). Bladen,
  // testet och Terminsprovet ligger kvar.
  // ── FLYTT: METODTRÄNINGENS EVIDENS TILL ANDELENS NYA LÖV (order Joachim 2026-12-22, Andelen i k1-formatet) ──
  // Avsnittet Andelen har sex moment med var sitt löv. A1 loggade förr på proc-andelen:rakna och loggar nu på
  // proc-andelforlanga:rakna, A2 på proc-andelforkorta:rakna, A3 på proc-andelenklast:rakna och A7 på
  // proc-andeljamfor:rakna. Samma regel: det som redan ligger på proc-andelen:rakna flyttas där drillens post visar lövet
  // (nf-k4d1-A1, -A2, -A3, -A7). Posten följer sitt löv-id, som F6: A7 behåller sitt id och hör till momentet Jämföra och
  // hitta felet (dagens A7 nr 2, 5 och 8 står nu i A7b, A7c och A7d, men posten visar inte vilken uppgift den kommer
  // från). A4–A6 hör till momentet Lästal (proc-andelen:rakna) och ligger kvar, liksom bladen, testet, Terminsprovet och
  // dagens miniräknarblad (posten visar inte vilket blad den kommer från).
  // ── FLYTT: METODTRÄNINGENS EVIDENS TILL DELENS OCH DET HELAS NYA LÖV (order Joachim 2026-12-22, Delen och Det hela i
  // k1-formatet) ── Samma regel. Delen: D1 → proc-delenenprocent:rakna, D2 → proc-delentioprocent:rakna, D3 och D6 →
  // proc-delenbrak:rakna, D7 → proc-delenjamfor:rakna; D4 och D5 hör till Lästal (proc-delen:rakna) och ligger kvar. Det
  // hela: H1 → proc-helaenprocent:rakna, H2 → proc-helatioprocent:rakna, H3, H4 och H6 → proc-helabrak:rakna, H7 →
  // proc-helajamfor:rakna; H5 hör till Lästal (proc-hela:rakna) och ligger kvar. D6, D7, H4, H6 och H7 behåller sina id i
  // det moment som fick flest av deras uppgifter; posten visar inte vilken uppgift den kommer från, så den följer id:t.
  // Bladen, testen, Terminsprovet och dagens miniräknarblad ligger kvar.
  // ── FLYTT: METODTRÄNINGENS EVIDENS TILL GRUNDERS NYA LÖV (order Joachim 2026-12-22, Grunder i k1-formatet) ── Samma
  // regel. B2 → proc-standardbrak:rakna, B3 → proc-formenklast:rakna, B4 och B5 → proc-hundradelar:rakna (förr
  // proc-tillprocent:rakna), B7 → proc-hundraprocent:rakna (förr proc-franprocent:rakna). B1 hör till Tre former
  // (proc-tillprocent:rakna) och B6 till Från procent (proc-franprocent:rakna) och ligger kvar. Dagens blad 1–5 och testet
  // loggade på de två löven utan att posten visar bladet, så de ligger kvar, liksom pluggen, åttans repetition och
  // Terminsprovet ("till procent").
  var FLYTTAR = [
    { fran: 'proc-procentenheter:rakna',
      lov: { 'nf-k4d1-E1': 'proc-jamfor:rakna', 'nf-k4d1-E2': 'proc-jamfor:rakna', 'nf-k4d1-E6': 'proc-jamforandelar:rakna' } },
    { fran: 'proc-forandring:rakna',
      lov: { 'nf-k4d1-F2': 'proc-nyttvarde:rakna', 'nf-k4d1-F5': 'proc-nyttvarde:rakna',
             'nf-k4d1-F3': 'proc-overhundra:rakna', 'nf-k4d1-F4': 'proc-overhundra:rakna' } },
    { fran: 'proc-andelen:rakna',
      lov: { 'nf-k4d1-A1': 'proc-andelforlanga:rakna', 'nf-k4d1-A2': 'proc-andelforkorta:rakna',
             'nf-k4d1-A3': 'proc-andelenklast:rakna', 'nf-k4d1-A7': 'proc-andeljamfor:rakna' } },
    { fran: 'proc-delen:rakna',
      lov: { 'nf-k4d1-D1': 'proc-delenenprocent:rakna', 'nf-k4d1-D2': 'proc-delentioprocent:rakna',
             'nf-k4d1-D3': 'proc-delenbrak:rakna', 'nf-k4d1-D6': 'proc-delenbrak:rakna', 'nf-k4d1-D7': 'proc-delenjamfor:rakna' } },
    { fran: 'proc-hela:rakna',
      lov: { 'nf-k4d1-H1': 'proc-helaenprocent:rakna', 'nf-k4d1-H2': 'proc-helatioprocent:rakna',
             'nf-k4d1-H3': 'proc-helabrak:rakna', 'nf-k4d1-H4': 'proc-helabrak:rakna', 'nf-k4d1-H6': 'proc-helabrak:rakna',
             'nf-k4d1-H7': 'proc-helajamfor:rakna' } },
    { fran: 'proc-tillprocent:rakna',
      lov: { 'nf-k4d1-B2': 'proc-standardbrak:rakna', 'nf-k4d1-B3': 'proc-formenklast:rakna',
             'nf-k4d1-B4': 'proc-hundradelar:rakna', 'nf-k4d1-B5': 'proc-hundradelar:rakna' } },
    { fran: 'proc-franprocent:rakna',
      lov: { 'nf-k4d1-B7': 'proc-hundraprocent:rakna' } }
  ];
  function flytta(F){
    try {
      var m = M.lasMatris(), fran = m[F.fran];
      if(!fran || !fran.length) return 0;
      var kvar = [], mal = {}, n = 0;
      fran.forEach(function(post){
        var t = post && F.lov[post.lov];
        if(t){ (mal[t] = mal[t] || []).push(post); n++; } else kvar.push(post);
      });
      if(!n) return 0;
      Object.keys(mal).forEach(function(t){
        m[t] = (m[t] || []).concat(mal[t]).sort(function(a, b){ return (a.ts || 0) - (b.ts || 0); });
      });
      if(kvar.length) m[F.fran] = kvar; else delete m[F.fran];
      M.sparMatris(m);
      var lard = M.lasLard();
      Object.keys(mal).forEach(function(t){ lard[t] = true; });
      if(!kvar.length) delete lard[F.fran];
      localStorage.setItem(M.LARD_KEY, JSON.stringify(lard));
      return n;
    } catch(e){ return 0; }
  }
  function flyttaProcentenheter(){ return flytta(FLYTTAR[0]); }
  function flyttaForandring(){ return flytta(FLYTTAR[1]); }
  function flyttaAndelen(){ return flytta(FLYTTAR[2]); }
  function flyttaDelen(){ return flytta(FLYTTAR[3]); }
  function flyttaHela(){ return flytta(FLYTTAR[4]); }
  function flyttaGrunder(){ return flytta(FLYTTAR[5]) + flytta(FLYTTAR[6]); }
  flyttaProcentenheter();
  flyttaForandring();
  flyttaAndelen();
  flyttaDelen();
  flyttaHela();
  flyttaGrunder();
  M.flyttaProcentenheter = flyttaProcentenheter;
  M.flyttaForandring = flyttaForandring;
  M.flyttaAndelen = flyttaAndelen;
  M.flyttaDelen = flyttaDelen;
  M.flyttaHela = flyttaHela;
  M.flyttaGrunder = flyttaGrunder;
})();
