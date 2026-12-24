/* blad-k2-d3.js — DAGENS GENERATORER OCH POOLER FÖR BRÅK D3 (Förlänga och förkorta), BANTAD 2026-12-23 (order Joachim
   2026-12-23, "Bygg om Bråk d3 i k1-formatet"). Delkapitlets blad står nu i k1-formatet: blad-k2-d3-moment.js
   (ak7/k2/d3-forlanga-forkorta/index.html och uppgift.html); mellanledsraden och stambråksraden ligger i bladkärnan
   (blad-karna-b.js). Kvar här är bara det som andra läser:
     · talbanken (window.BLAD_K2_D3.talBank) — k2-ramens test (ak7-k2-ram.html, bankPost) för brak-forlanga och
       brak-forkorta;
     · poolerna (FORL_*, MGN_PAIRS, FORK_*) och generatorerna (GRUND_/GEN_FORLANGA_N1/N2, GRUND_/GEN_FORKORTA_N1/N2) med
       radbyggarna — verktyg/spec-fuzz-k2-blad.js prövar dem, och talbanken byggs ur dem.
   FORL_TECKEN (Tecken < = >) följer inte med till k1-formatet; den flyttar till d4 (brak-jmf-lika) när d4 migreras och
   står kvar här tills dess. Utdata (generatorerna med samma slump, talbanken, poolerna) är oförändrad mot före bantningen.
   Renderingen, rättningen, låsen, flikarna och dev-märket är borta: ingen sida använde dem (de gamla flikarna är
   momentsidan nu, och de delade hjälparna definieras också av blad-k2-d5.js och -d6.js, som k2-ramen laddar efter).
   Ingen sida bygger blad ur filen. */
// ============================================================
//  HJÄLPARE
// ============================================================
function gPick(arr){ return arr[Math.floor(Math.random() * arr.length)]; }
function gcd(a, b){ a = Math.abs(a); b = Math.abs(b); while(b){ var t = b; b = a % b; a = t; } return a || 1; }

// Plocka k unika element ur en lista (utan återläggning)
function gSample(arr, k){
  var kopia = arr.slice();
  for(var i = kopia.length - 1; i > 0; i--){ var j = Math.floor(Math.random() * (i + 1)); var t = kopia[i]; kopia[i] = kopia[j]; kopia[j] = t; }
  return kopia.slice(0, k);
}

// ============================================================
//  DELKAPITEL 3 · FÖRLÄNGA  (innehåll)
// ============================================================
// Radbyggare
/* MELLANLEDET (Joachim 2026-10-25). En förlängning per uppgift, bråket i enklaste form, nämnare 3–10,
   och förlängningen visas alltid som ett led eleven skriver: 2/9 = (2 · 3)/(9 · 3) = 6/27.
   Förkortningen likadant: 4/14 = (4/2)/(14/2) = 2/7, där T/N är i enklaste form och faktorn är
   största gemensamma delaren. Kravet står i gruppens data (mellanled: 'kravt'); rubriken säger det
   för eleven, men grindarna läser flaggan. */
function radMellanled(slag, t, n, k, extra){
  var r = {typ:'mellanled', slag:slag, t:t, n:n, k:k};
  if(extra) Object.keys(extra).forEach(function(e){ r[e] = extra[e]; });
  return r;
}
function radForlangMed(p, k){ return radMellanled('forlang', p[0], p[1], k); }
function radForlangTill(p, malN){ return radMellanled('forlang', p[0], p[1], malN / p[1], {fastN:true}); }
function radTecken(t1, n1, t2, n2){
  var v = t1 * n2 - t2 * n1;
  var s = v < 0 ? '<' : (v > 0 ? '>' : '=');
  return {typ:'tecken', a:[t1,n1], b:[t2,n2], svar:s};
}
function radMC(o){ return {typ:'mc', mal:o.mal, alternativ:o.alternativ, ratt:o.ratt}; }
function radKedja(led){ return {typ:'kedja', led: led}; }
// "Vilket tal saknas?" — ett steg: 3/5 = ▢/20
function radLucka(p){ return radKedja([{t:p[0], n:p[1]}, {t:p[0] * p[2] / p[1], n:p[2], bt:true}]); }
function radMGN(t1, n1, t2, n2){ var M = n1 * n2 / gcd(n1, n2); return {typ:'mgn', a:[t1,n1], b:[t2,n2], M:M}; }

// Pooler — [täljare, nämnare] i enklaste form, nämnare 3–10
var FORL_MED2 = [[4,5],[3,4],[2,5],[1,5],[2,3],[3,7],[5,9],[7,10]];
var FORL_MED3 = [[2,9],[3,4],[4,7],[5,8],[1,6],[2,5],[3,10],[5,7]];
// Tecken och flerval i samma talområde (Joachim 2026-10-25): det givna bråket i enklaste form med nämnare
// 3–10; det andra är ett sådant bråk eller en förlängning av ett (då står likhetstecknet).
var FORL_TECKEN = [ // [t1,n1,t2,n2]
  [5,9,7,9],[3,4,3,8],[4,9,8,18],[3,5,6,10],[5,6,7,8],[3,5,7,10],[7,10,2,3]
];
var FORL_LUCKA = [[3,5,20],[2,3,12],[3,4,20],[4,9,27],[5,6,24],[2,7,21]];   // [t, n, ny nämnare]
var FORL_MC = [
  {mal:[2,5], alternativ:[[3,6],[4,10],[4,7],[2,10],[5,8]], ratt:1},
  {mal:[2,3], alternativ:[[3,4],[4,6],[3,5],[5,6],[4,5]], ratt:1},
  {mal:[6,7], alternativ:[[6,8],[12,14],[7,8],[5,7],[12,13]], ratt:1},
  {mal:[3,4], alternativ:[[3,5],[6,8],[4,6],[9,16],[2,3]], ratt:1},
  {mal:[1,3], alternativ:[[1,4],[2,5],[2,6],[3,6],[2,3]], ratt:2}
];
var FORL_TILL   = [[3,8,24],[5,6,30],[4,9,36],[7,10,50],[2,7,28],[3,5,45]];   // [t, n, nämnaren som står]
var FORL_TILL60 = [[5,6],[7,10],[3,4],[2,5],[1,3]];
var MGN_PAIRS   = [[1,3,1,4],[2,3,1,4],[3,4,1,6],[2,5,1,4],[3,10,1,4]];

function bladForlanga(niva, forsta){
  if(niva === 2){
    var till = forsta ? FORL_TILL.slice(0,3)   : gSample(FORL_TILL, 3);
    var t60  = forsta ? FORL_TILL60.slice(0,3) : gSample(FORL_TILL60, 3);
    var mgn  = forsta ? MGN_PAIRS.slice(0,2)   : gSample(MGN_PAIRS, 2);
    return {
      titel: 'Förlänga – nivå 2',
      grupper: [
        {rubrik:'Förläng till nämnaren som står – skriv mellanledet och svaret', mellanled:'kravt', rader: till.map(function(p){ return radForlangTill(p, p[2]); })},
        {rubrik:'Förläng så att nämnaren blir 60', mellanled:'kravt', rader: t60.map(function(p){ return radForlangTill(p, 60); })},
        {rubrik:'Förläng två bråk till minsta gemensamma nämnare', mellanled:'kravt', rader: mgn.map(function(p){ return radMGN(p[0], p[1], p[2], p[3]); })}
      ]
    };
  }
  var med2   = forsta ? FORL_MED2.slice(0,3)   : gSample(FORL_MED2, 3);
  var med3   = forsta ? FORL_MED3.slice(0,3)   : gSample(FORL_MED3, 3);
  var tecken = forsta ? FORL_TECKEN.slice(0,4) : gSample(FORL_TECKEN, 4);
  var lucka  = forsta ? FORL_LUCKA.slice(0,3)  : gSample(FORL_LUCKA, 3);
  var mc     = forsta ? FORL_MC.slice(0,2)     : gSample(FORL_MC, 2);
  return {
    titel: 'Förlänga – nivå 1',
    grupper: [
      {rubrik:'Förläng med 2 – skriv mellanledet och svaret', mellanled:'kravt', rader: med2.map(function(p){ return radForlangMed(p, 2); })},
      {rubrik:'Förläng med 3 – skriv mellanledet och svaret', mellanled:'kravt', rader: med3.map(function(p){ return radForlangMed(p, 3); })},
      {rubrik:'Vilket tecken ska stå mellan bråken? <, = eller >', rader: tecken.map(function(p){ return radTecken(p[0], p[1], p[2], p[3]); })},
      {rubrik:'Vilket tal saknas?', rader: lucka.map(radLucka)},
      {rubrik:'Vilket bråk är likvärdigt? Välj rätt alternativ', rader: mc.map(function(x){ return radMC(x); })}
    ]
  };
}
function GRUND_FORLANGA_N1(){ return bladForlanga(1, true); }
function GEN_FORLANGA_N1(){ return bladForlanga(1, false); }
function GRUND_FORLANGA_N2(){ return bladForlanga(2, true); }
function GEN_FORLANGA_N2(){ return bladForlanga(2, false); }

// ============================================================
//  DELKAPITEL 3 · FÖRKORTA  (innehåll)
// ============================================================
// Talen är (T · f)/(N · f): T/N i enklaste form, N 3–10. Nivå 1 f 2–6, nivå 2 f ∈ {4, 6, 8, 9, 12}.
function radForkorta(p){ return radMellanled('forkort', p[0], p[1], gcd(p[0], p[1])); }
function radBlandadForkort(p){ return radMellanled('forkort', p[0], p[1], gcd(p[0], p[1]), {blandad:true}); }
function radStam(){ return {typ:'stambrak'}; }
function radPara(par){ return {typ:'para', par: par}; }

var FORK_MED2  = [[4,6],[4,14],[6,8],[10,12],[8,10],[6,14],[14,16],[10,18]];
var FORK_MED5  = [[10,15],[15,20],[20,25],[5,30],[35,40],[15,50],[10,45]];
var FORK_ENK1  = [[16,20],[15,25],[24,30],[6,9],[8,12],[9,15]];
var FORK_LANG  = [[16,40],[24,54],[27,36],[48,60],[36,48],[40,72],[42,54],[20,36]];
var FORK_BLAND = [[72,20],[96,18],[63,36],[88,24],[60,16],[84,36]];
var FORK_PARA  = [
  [[4,8],[6,9],[9,12],[4,10]],
  [[6,8],[10,15],[8,10],[3,12]],
  [[2,6],[6,8],[10,12],[4,5]]
];

function bladForkorta(niva, forsta){
  if(niva === 2){
    var lang  = forsta ? FORK_LANG.slice(0,4)  : gSample(FORK_LANG, 4);
    var bland = forsta ? FORK_BLAND.slice(0,3) : gSample(FORK_BLAND, 3);
    return {
      titel: 'Förkorta – nivå 2',
      grupper: [
        {rubrik:'Förkorta så långt som möjligt – skriv mellanledet och svaret', mellanled:'kravt', rader: lang.map(radForkorta)},
        {rubrik:'Förkorta till blandad form – skriv mellanledet och svaret', mellanled:'kravt', rader: bland.map(radBlandadForkort)}
      ]
    };
  }
  var m2   = forsta ? FORK_MED2.slice(0,3) : gSample(FORK_MED2, 3);
  var m5   = forsta ? FORK_MED5.slice(0,3) : gSample(FORK_MED5, 3);
  var enk  = forsta ? FORK_ENK1.slice(0,3) : gSample(FORK_ENK1, 3);
  var para = forsta ? FORK_PARA[0]         : gPick(FORK_PARA);
  return {
    titel: 'Förkorta – nivå 1',
    grupper: [
      {rubrik:'Förkorta med 2 – skriv mellanledet och svaret', mellanled:'kravt', rader: m2.map(radForkorta)},
      {rubrik:'Förkorta med 5 – skriv mellanledet och svaret', mellanled:'kravt', rader: m5.map(radForkorta)},
      {rubrik:'Förkorta till enklaste form – skriv mellanledet och svaret', mellanled:'kravt', rader: enk.map(radForkorta)},
      {rubrik:'Skriv ett stambråk (1 i täljaren)', rader: [radStam(), radStam(), radStam()]},
      {rubrik:'Para ihop bråk som har samma värde', rader: [radPara(para)]}
    ]
  };
}
function GRUND_FORKORTA_N1(){ return bladForkorta(1, true); }
function GEN_FORKORTA_N1(){ return bladForkorta(1, false); }
function GRUND_FORKORTA_N2(){ return bladForkorta(2, true); }
function GEN_FORKORTA_N2(){ return bladForkorta(2, false); }

// ══ TALBANK — testets tal ur ÖVA-bladets data (order 2026-09-23). Se blad-k2-d5.js. ════════════
window.BLAD_K2_D3 = (function(){
  var bank = {};
  function lagg(nod, post){ (bank[nod] = bank[nod] || []).push(post); }
  var blad = [];
  [GRUND_FORLANGA_N1, GRUND_FORLANGA_N2, GRUND_FORKORTA_N1, GRUND_FORKORTA_N2].forEach(function(bygg){
    if(typeof bygg !== 'function') return;
    try { blad.push(bygg()); } catch(e){}
  });
  blad.forEach(function(b){
    (b.grupper || []).forEach(function(g){
      (g.rader || []).forEach(function(r){
        if(r.typ === 'mellanled' && r.slag === 'forlang') lagg('brak-forlanga:rakna', { slag:'forlang', t:r.t, n:r.n, malN:r.n * r.k });
        else if(r.typ === 'mellanled' && !r.blandad) lagg('brak-forkorta:rakna', { slag:'forkorta', t:r.t, n:r.n, f:r.k });
        else if(r.typ === 'tecken') lagg('brak-jmf-lika:begrepp', { slag:'tecken', a:r.a, b:r.b, svar:r.svar });
        else if(r.typ === 'mgn') lagg('brak-mgn:rakna', { slag:'mgn', t1:r.t1, n1:r.n1, t2:r.t2, n2:r.n2 });
      });
    });
  });
  return { talBank: function(nod){ return (bank[String(nod)] || []).slice(); } };
})();
