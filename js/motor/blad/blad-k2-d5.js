/* FAMILJ A · ARBETSSIDANS MOTOR — ak7-k2-d5-addsub-brak.html
   Byte-identiskt utbrutet (hela scriptet, logik orörd). Egen generation.
   BANTAD 2026-12-23 (Bråk d5 i k1-formatet, Joachim): bladen står i blad-k2-d5-moment.js (ritade och rättade av
   bladkärnan b). Kvar är det som andra läser: hjälparna, talpoolerna och generatorerna (grundbladen och "nytt blad")
   och talbanken window.BLAD_K2_D5.talBank, som k2-ramens drillar och test läser (ak7-k2-ram.html), och som
   verktyg/spec-fuzz-k2-blad.js prövar. Rendering, rättning, flikar, lås och montering är borttagna (sidan finns inte
   längre); utdata (talbanken, generatorerna, poolerna) oförändrad, kontrollerad med sha256. */
// ============================================================
//  HJÄLPARE
// ============================================================
function gRand(a, b){ return a + Math.floor(Math.random() * (b - a + 1)); }
function gPick(arr){ return arr[Math.floor(Math.random() * arr.length)]; }
function gcd(a, b){ a = Math.abs(a); b = Math.abs(b); while(b){ var t = b; b = a % b; a = t; } return a || 1; }

// Kanonisk (enklaste) blandad form av värdet t/n, n>0, t>=0.
// Returnerar {hel, t, n}. Heltal -> {hel:H, t:0, n:1}. Äkta bråk -> {hel:0, t, n}.
function kanonisk(t, n){
  if(n < 0){ t = -t; n = -n; }
  var g = gcd(t, n); t = t / g; n = n / g;
  var hel = Math.floor(t / n);
  var rem = t - hel * n;
  if(rem === 0) return {hel: hel, t: 0, n: 1};
  return {hel: hel, t: rem, n: n};
}

// Bråk som värde-objekt vid räkning
function frVarde(t1, n1, op, t2, n2){
  if(op === '+') return {t: t1 * n2 + t2 * n1, n: n1 * n2};
  return {t: t1 * n2 - t2 * n1, n: n1 * n2};
}

// ── Visning ──
function fracSpan(t, n){
  return '<span class="ovn-brak"><span class="ovn-brak-taljare">' + t + '</span>'
       + '<span class="ovn-brak-strecket"></span>'
       + '<span class="ovn-brak-namnare">' + n + '</span></span>';
}
function opSpan(op){ return '<span class="ovn-text" style="margin:0 6px;">' + op + '</span>'; }
function mixedSpan(o){
  if(o.t === 0) return '<span class="ovn-text ovn-num">' + o.hel + '</span>';
  var fore = o.hel ? '<span class="ovn-text ovn-num" style="margin-right:6px;">' + o.hel + '</span>' : '';
  return fore + fracSpan(o.t, o.n);
}
function mixedText(o){
  if(o.t === 0) return '' + o.hel;
  return (o.hel ? o.hel + ' ' : '') + o.t + '/' + o.n;
}

// ── Radbyggare ──
// Räkneuttryck med svar i bråkform (svar alltid i enklaste form)
function radBerakna(t1, n1, op, t2, n2){
  var v = frVarde(t1, n1, op, t2, n2);
  var rad = {typ:'brakSvar', vanster: fracSpan(t1,n1) + opSpan(op) + fracSpan(t2,n2),
          likhet:true, svar: kanonisk(v.t, v.n), olikaNamn: (n1 !== n2),
          opnd: {slag:'brak', t1:t1, n1:n1, op:op, t2:t2, n2:n2}};   // testets talbank läser härifrån
  if(n1 !== n2) rad.steg = femledSteg([{t:t1, n:n1}, {op:op, t:t2, n:n2}]);
  return rad;
}

/* Steg-data för femledad uppställning: förläng → samma nämnare → lägg ihop → svar. Två eller tre termer.
   MELLANLEDET (Joachim 2026-10-25): varje förlängt bråk visas med faktorn i täljare och nämnare innan
   additionen eller subtraktionen, (t · f)/(n · f) med f = L/n. Ett bråk som redan har nämnaren L förlängs
   inte (f = 1) och står kvar som det är. */
function femledSteg(termer){
  var L = termer[0].n;
  for(var i = 1; i < termer.length; i++) L = L * termer[i].n / gcd(L, termer[i].n);   // minsta gemensamma nämnare
  var komb = 0;
  var steg = termer.map(function(x, i){
    var f = L / x.n, nt = x.t * f;
    komb += (i > 0 && x.op === '-') ? -nt : nt;
    return {op: i > 0 ? x.op : null, t: x.t, n: x.n, f: f, nt: nt};
  });
  return {termer: steg, L: L, kombT: komb, kombN: L, svar: kanonisk(komb, L)};
}

// ── Blandad form: heltal + bråk ──
// radBland(h1,t1,n1, op, h2,t2,n2): visar två tal i blandad form, svar i enklaste blandad form.
function blandSpan(h, t, n){
  if(t === 0) return '<span class="ovn-text ovn-num">' + h + '</span>';
  var fore = h ? '<span class="ovn-text ovn-num" style="margin-right:5px;">' + h + '</span>' : '';
  return fore + fracSpan(t, n);
}
function radBland(h1, t1, n1, op, h2, t2, n2){
  // exakt värde
  var T1 = h1 * n1 + t1, T2 = h2 * n2 + t2;
  var v = frVarde(T1, n1, op, T2, n2);
  return {typ:'brakSvar',
    vanster: blandSpan(h1,t1,n1) + opSpan(op) + blandSpan(h2,t2,n2),
    likhet:true, svar: kanonisk(v.t, v.n), olikaNamn: (n1 !== n2),
    opnd: {slag:'blandad', h1:h1, t1:t1, n1:n1, op:op, h2:h2, t2:t2, n2:n2}};
}
// Blandad form via decimalform: visar talen, eleven svarar med ETT decimaltal.
// termer: [{h,t,n}, {op,h,t,n}, ...]  dec = facit som decimaltal
function radBlandDec(termer){
  var val = termer[0].h + termer[0].t / termer[0].n;
  var visa = blandSpan(termer[0].h, termer[0].t, termer[0].n);
  for(var i = 1; i < termer.length; i++){
    visa += opSpan(termer[i].op) + blandSpan(termer[i].h, termer[i].t, termer[i].n);
    val += (termer[i].op === '+' ? 1 : -1) * (termer[i].h + termer[i].t / termer[i].n);
  }
  var dec = Math.round(val * 1e6) / 1e6;
  return {typ:'brakDecimal', vanster: visa, svarDec: dec};
}

// Flerterms-uttryck (2 eller 3 termer), svar i enklaste form.
function radTermer(termer){
  var t = termer[0].t, n = termer[0].n;
  var vanster = fracSpan(t, n);
  var olika = false;
  for(var i = 1; i < termer.length; i++){
    vanster += opSpan(termer[i].op) + fracSpan(termer[i].t, termer[i].n);
    if(termer[i].n !== termer[0].n) olika = true;
    var v = frVarde(t, n, termer[i].op, termer[i].t, termer[i].n);
    t = v.t; n = v.n;
  }
  var rad = {typ:'brakSvar', vanster: vanster, likhet:true, svar: kanonisk(t, n), olikaNamn: olika,
    namnare: termer.map(function(x){ return x.n; })};   // uppgiftens nämnare (spec-fuzzen: gemensam nämnare ≤ 42)
  // Femledad uppställning när nämnarna skiljer sig — två eller tre termer (tre termer fick förr inget led)
  if(olika) rad.steg = femledSteg(termer);
  return rad;
}
// Vilket tal saknas (lucka i en täljare). Heltalssvar = x.
function radSaknad(t1, n1, op, nLucka, x){
  var v = frVarde(t1, n1, op, x, nLucka);
  var res = kanonisk(v.t, v.n);
  var luckBrak = '<span class="ovn-brak"><span class="ovn-brak-taljare">@IN@</span>'
    + '<span class="ovn-brak-strecket"></span>'
    + '<span class="ovn-brak-namnare">' + nLucka + '</span></span>';
  var html = fracSpan(t1,n1) + opSpan(op) + luckBrak
    + '<span class="ovn-text" style="margin:0 6px;">=</span>' + mixedSpan(res);
  return {typ:'brakSaknad', html: html, svar: x, namnare: [n1, nLucka]};
}
// "Vilket tal ska adderas med base för att summan ska bli target?"  svar = target - base
function radFragaAdd(bt, bn, tgt){
  var ans = frVarde(tgt.t, tgt.n, '-', bt, bn);
  var fraga = 'Vilket tal ska adderas med ' + fracSpan(bt,bn)
    + ' för att summan ska bli ' + mixedSpan(kanonisk(tgt.t, tgt.n)) + ' ?';
  return {typ:'brakSvar', fraga:true, vanster: fraga, svar: kanonisk(ans.t, ans.n), namnare: [bn, kanonisk(tgt.t, tgt.n).n]};
}
// "Vilket tal ska subtraheras med base för att differensen ska bli target?"  n - base = target -> n = target + base
function radFragaSub(bt, bn, tgt){
  var ans = frVarde(tgt.t, tgt.n, '+', bt, bn);
  var fraga = 'Vilket tal ska subtraheras med ' + fracSpan(bt,bn)
    + ' för att differensen ska bli ' + mixedSpan(kanonisk(tgt.t, tgt.n)) + ' ?';
  return {typ:'brakSvar', fraga:true, vanster: fraga, svar: kanonisk(ans.t, ans.n), namnare: [bn, kanonisk(tgt.t, tgt.n).n]};
}

// ============================================================
//  STENCIL (grundblad) – Joachims original, 2c rättad (1 1/5)
// ============================================================
function GRUND_FORLANG1(){
  return {
    titel: 'Addition och subtraktion med bråk – Stencil 1',
    tabId: 'forlang1',
    kanGenerera: true,
    mellanled: true,
    keypadOps: ['+','−','/','='],
    grupper: [
      {rubrik:'Beräkna', rader:[
        radBerakna(2,6,'+',3,6),
        radBerakna(3,4,'-',1,4),
        radBerakna(1,5,'+',2,5),
        radBerakna(7,9,'-',3,9)
      ]},
      {rubrik:'Beräkna – svara i enklaste form', rader:[
        radBerakna(3,10,'+',2,10),
        radBerakna(5,6,'-',1,6),
        radBerakna(4,5,'+',2,5),
        radBerakna(7,9,'+',8,9)
      ]},
      // Talen (Joachim 2026-10-25): varje bråk i enklaste form med nämnare 3–10, en förlängning per bråk.
      // Förr 1/2 + 3/4, 5/12 − 1/4 och 4/10 + 2/5.
      {rubrik:'Beräkna – förläng en nämnare', mellanled:'kravt', rader:[
        radBerakna(1,3,'+',5,6),
        radBerakna(7,10,'-',1,5),
        radBerakna(3,10,'+',2,5),
        radBerakna(7,9,'-',1,3)
      ]},
      {rubrik:'Vilket tal saknas för att likheten ska stämma?', rader:[
        radSaknad(3,10,'+',10,4),
        radSaknad(3,4,'+',8,3),
        radSaknad(3,7,'+',14,7)
      ]},
      {rubrik:'Vilket tal ska adderas?', rader:[
        radFragaAdd(3,4,{t:5,n:4}),
        radFragaAdd(3,4,{t:9,n:8}),
        radFragaAdd(3,4,{t:25,n:12})
      ]},
      {rubrik:'Vilket tal ska subtraheras?', rader:[
        radFragaSub(3,4,{t:5,n:4}),
        radFragaSub(3,4,{t:9,n:8}),
        radFragaSub(3,4,{t:25,n:12})
      ]}
    ]
  };
}

// ============================================================
//  GENERATOR – nya likvärdiga uppgifter (svar beräknas, aldrig fel facit)
// ============================================================
function genG1(){ // samma nämnare, äkta bråk (svar < 1)
  var n = gPick([4,5,6,8,9,10,12]);
  var op = gPick(['+','-']);
  var a, b;
  if(op === '+'){ a = gRand(1, n-2); b = gRand(1, n-1-a); }
  else { a = gRand(2, n-1); b = gRand(1, a-1); }
  return radBerakna(a, n, op, b, n);
}
function genG2(){ // samma nämnare, kan bli oäkta -> blandad form
  var n = gPick([5,6,8,9,10,12]);
  var op = gPick(['+','+','-']);
  var a, b;
  if(op === '+'){ a = gRand(2, n-1); b = gRand(2, n-1); }
  else { a = gRand(2, n-1); b = gRand(1, a-1); }
  return radBerakna(a, n, op, b, n);
}
var FORLANG_PAR = [[2,4],[2,6],[2,8],[3,6],[3,9],[4,8],[4,12],[5,10],[6,12]];   // luckorna (genG4)
// Förläng en nämnare: båda nämnarna 3–10, den ena delar den andra (Joachim 2026-10-25).
var FORLANG_EN = [[3,6],[3,9],[4,8],[5,10]];
function gTaljare(n){ var t; do{ t = gRand(1, n-1); }while(gcd(t, n) !== 1); return t; }   // bråket i enklaste form
function genG3(){ // förläng EN nämnare (den ena delar den andra)
  var par = gPick(FORLANG_EN);
  var liten = par[0], stor = par[1];
  var op = gPick(['+','-']);
  var tStor = gTaljare(stor);
  var tLiten = gTaljare(liten);
  if(op === '+'){
    // se till att summan inte blir orimligt stor men tillåt oäkta ibland
    return gPick([true,false])
      ? radBerakna(tLiten, liten, '+', tStor, stor)
      : radBerakna(tStor, stor, '+', tLiten, liten);
  } else {
    // större bråk minus mindre -> positivt
    var stortVarde = tStor / stor, litetVarde = tLiten / liten;
    if(stortVarde >= litetVarde) return radBerakna(tStor, stor, '-', tLiten, liten);
    return radBerakna(tLiten, liten, '-', tStor, stor);
  }
}
function genG4(){ // vilket tal saknas (heltalssvar)
  var par = gPick([[10,10],[8,8],[12,12]].concat(FORLANG_PAR));
  var n1 = par[1], nLucka = par[0] === par[1] ? par[1] : par[1]; // håll resultatets nämnare = större
  // bygg så att resultatet blir snyggt positivt
  var nL = par[0] <= par[1] ? par[0] : par[1];
  var nR = par[0] <= par[1] ? par[1] : par[0];
  var t1 = gRand(1, nL-1);
  var x = gRand(1, Math.max(1, nR-1));
  return radSaknad(t1, nL, '+', nR, x);
}
function genG5(){ // adderas med base
  var base = gPick([[3,4],[1,2],[1,4],[2,3],[1,3],[5,6]]);
  var ansT = gRand(1, 5), ansN = gPick([2,3,4,6,8,12]);
  var tgt = frVarde(base[0], base[1], '+', ansT, ansN);
  return radFragaAdd(base[0], base[1], {t: tgt.t, n: tgt.n});
}
function genG6(){ // subtraheras med base
  var base = gPick([[3,4],[1,2],[1,4],[2,3],[1,3],[5,6]]);
  var tgtT = gRand(1, 6), tgtN = gPick([2,3,4,6,8,12]);
  return radFragaSub(base[0], base[1], {t: tgtT, n: tgtN});
}
// Generera flera uppgifter men undvik att samma svar upprepas för ofta.
// genFn() -> rad med rad.svar = {hel,t,n}. maxLika = hur många gånger ett svar får återkomma.
function unika(genFn, antal, maxLika){
  maxLika = maxLika || 1;
  var rader = [], rakning = {}, forsok = 0;
  while(rader.length < antal && forsok < 200){
    forsok++;
    var r = genFn();
    var nyckel = r.svar ? mixedText(r.svar) : ('r' + rader.length);
    if((rakning[nyckel] || 0) >= maxLika) continue;
    rakning[nyckel] = (rakning[nyckel] || 0) + 1;
    rader.push(r);
  }
  while(rader.length < antal) rader.push(genFn()); // säkerhetsnät
  return rader;
}
function GEN_FORLANG1(){
  return {
    titel: 'Addition och subtraktion med bråk',
    tabId: 'forlang1',
    kanGenerera: true,
    mellanled: true,
    keypadOps: ['+','−','/','='],
    grupper: [
      {rubrik:'Beräkna', rader: unika(genG1, 4, 1)},
      {rubrik:'Beräkna – svara i enklaste form', rader: unika(genG2, 4, 1)},
      {rubrik:'Beräkna – förläng en nämnare', mellanled:'kravt', rader: unika(genG3, 4, 1)},
      {rubrik:'Vilket tal saknas för att likheten ska stämma?', rader: unika(genG4, 3, 2)},
      {rubrik:'Vilket tal ska adderas?', rader: unika(genG5, 3, 1)},
      {rubrik:'Vilket tal ska subtraheras?', rader: unika(genG6, 3, 1)}
    ]
  };
}

// ============================================================
//  FLIK 2 · FÖRLÄNG BÅDA NÄMNARNA  (två nivåer)
// ============================================================
function F(t,n){ return {t:t, n:n}; }
function T(op,t,n){ return {op:op, t:t, n:n}; }

// Stencil – nivå 1
function GRUND_FORLANG2_N1(){
  return {
    titel: 'Förläng båda nämnarna – nivå 1',
    mellanled: true,
    grupper: [
      // Förr 3/5 + 1/2 och 2/3 − 1/2 (nämnaren 2, Joachim 2026-10-25: nämnare 3–10).
      {rubrik:'Beräkna med bråk', mellanled:'kravt', rader:[
        radTermer([F(3,4),T('+',1,3)]),
        radTermer([F(3,5),T('+',1,3)]),
        radTermer([F(2,3),T('-',1,4)]),
        radTermer([F(3,4),T('-',2,5)])
      ]},
      {rubrik:'Beräkna med bråk', mellanled:'kravt', rader:[
        radTermer([F(3,4),T('+',5,6)]),
        radTermer([F(5,8),T('+',3,5)]),
        radTermer([F(7,9),T('-',1,6)]),      // förr 7/9 − 3/5 (gemensam nämnare 45; Joachim 2026-10-26: högst 42)
        radTermer([F(7,8),T('-',5,6)])
      ]}
    ]
  };
}
// Stencil – nivå 2
function GRUND_FORLANG2_N2(){
  return {
    titel: 'Förläng båda nämnarna – nivå 2',
    mellanled: true,
    grupper: [
      // Förr 2/9 + 10/11, 1/4 + 1/3 + 1/2 och 3/7 + 3/4 − 1/2 (nämnarna 11 och 2). Gemensam nämnare högst 42
      // (Joachim 2026-10-26): förr 2/9 + 9/10 (90), 3/8 + 1/9 (72) och 3/7 + 3/4 − 3/8 (56).
      {rubrik:'Beräkna med bråk', mellanled:'kravt', rader:[
        radTermer([F(4,9),T('+',5,6)]),
        radTermer([F(7,10),T('+',5,6)]),
        radTermer([F(3,7),T('+',1,6)])
      ]},
      {rubrik:'Beräkna med bråk', mellanled:'kravt', rader:[
        radTermer([F(1,4),T('+',1,3),T('+',1,6)]),
        radTermer([F(2,3),T('+',3,4),T('+',1,6)]),
        radTermer([F(3,4),T('+',5,6),T('-',3,8)]),
        radTermer([F(3,5),T('-',5,6),T('+',7,10)])
      ]}
    ]
  };
}

// Par där NÅGON täljare INTE delar den andra (kräver att båda förlängs)
// Nämnare 3–10 (Joachim 2026-10-25): förr också 2, 11 och 12. Gemensam nämnare högst 42 (2026-10-26):
// förr [5,9] (45), [8,9] (72), [7,8] (56), [7,9] (63), [7,10] (70) och [9,10] (90).
var MAX_GEM_NAMNARE = 42;
var PAR_FB    = [[3,4],[4,5],[4,6],[5,8],[5,6],[3,8],[3,10],[6,8],[3,5],[6,9]];
var PAR_FB_S  = [[9,6],[5,8],[8,6],[7,6],[9,4],[7,4],[7,5],[8,10],[10,6],[10,4]];

function genTvaTerm(pool){
  var par = gPick(pool);
  var d1 = par[0], d2 = par[1];
  var t1 = gTaljare(d1), t2 = gTaljare(d2);
  var op = gPick(['+','-']);
  if(op === '-'){
    // se till att resultatet blir positivt
    if(t1/d1 >= t2/d2) return radTermer([F(t1,d1), T('-',t2,d2)]);
    return radTermer([F(t2,d2), T('-',t1,d1)]);
  }
  return radTermer([F(t1,d1), T('+',t2,d2)]);
}
function genTreTerm(){
  var denoms = [3,4,5,6,8,10];                          // nämnare 3–10 (förr också 2 och 12)
  for(var a=0; a<80; a++){
    var d = [gPick(denoms), gPick(denoms), gPick(denoms)];
    if(d[0]===d[1] && d[1]===d[2]) continue;           // kräv olika nämnare
    var L = d[0] * d[1] / gcd(d[0], d[1]); L = L * d[2] / gcd(L, d[2]);
    if(L > MAX_GEM_NAMNARE) continue;                   // gemensam nämnare högst 42
    var t = [gTaljare(d[0]), gTaljare(d[1]), gTaljare(d[2])];
    var ops = [gPick(['+','-']), gPick(['+','-'])];
    var v = frVarde(t[0], d[0], ops[0], t[1], d[1]);
    v = frVarde(v.t, v.n, ops[1], t[2], d[2]);
    if(v.t <= 0) continue;                              // positivt slutsvar
    return radTermer([F(t[0],d[0]), T(ops[0],t[1],d[1]), T(ops[1],t[2],d[2])]);
  }
  return radTermer([F(1,4), T('+',1,3), T('+',1,6)]);   // reserv
}
function GEN_FORLANG2_N1(){
  return {
    titel: 'Förläng båda nämnarna – nivå 1',
    mellanled: true,
    grupper: [
      {rubrik:'Beräkna med bråk', mellanled:'kravt', rader: unika(function(){ return genTvaTerm(PAR_FB); }, 4, 1)},
      {rubrik:'Beräkna med bråk', mellanled:'kravt', rader: unika(function(){ return genTvaTerm(PAR_FB); }, 4, 1)}
    ]
  };
}
function GEN_FORLANG2_N2(){
  return {
    titel: 'Förläng båda nämnarna – nivå 2',
    mellanled: true,
    grupper: [
      {rubrik:'Beräkna med bråk', mellanled:'kravt', rader: unika(function(){ return genTvaTerm(PAR_FB_S); }, 3, 1)},
      {rubrik:'Beräkna med bråk', mellanled:'kravt', rader: unika(genTreTerm, 4, 1)}
    ]
  };
}

// ============================================================
//  BLANDAD FORM – Joachims stenciler (blad 1 lätt, blad 2 svårare)
// ============================================================
function GRUND_BLANDAD_N1(){
  return {
    titel: 'Räkna med blandad form – blad 1',
    tabId: 'blandad', mellanled: true, keypadOps: ['+','−','/','='],
    grupper: [
      {rubrik:'Räkna med blandad form', rader:[
        radBland(1,3,4,'+',1,2,4),   // 1 3/4 + 1 2/4 = 3 1/4
        radBland(4,3,5,'-',2,1,5),   // 4 3/5 - 2 1/5 = 2 2/5
        radBland(4,2,5,'+',3,2,3),   // 4 2/5 + 3 2/3 = 8 1/15
        radBland(4,3,4,'-',1,1,6)    // 4 3/4 - 1 1/6 = 3 7/12
      ]},
      {rubrik:'Räkna med blandad form genom att göra om till decimalform', rader:[
        radBlandDec([{h:2,t:3,n:4},{op:'-',h:1,t:3,n:10}]),   // 1,45
        radBlandDec([{h:3,t:7,n:10},{op:'+',h:1,t:3,n:5}]),   // 5,3
        radBlandDec([{h:0,t:1,n:2},{op:'+',h:0,t:3,n:4},{op:'+',h:2,t:3,n:10}]) // 3,55
      ]}
    ]
  };
}
function GRUND_BLANDAD_N2(){
  return {
    titel: 'Räkna med blandad form – blad 2',
    tabId: 'blandad', mellanled: true, keypadOps: ['+','−','/','='],
    grupper: [
      {rubrik:'Räkna med blandad form', rader:[
        radBland(5,1,7,'-',2,6,7),   // 2 2/7
        radBland(4,1,12,'-',1,3,4),  // 2 1/3
        radBland(3,1,3,'-',0,1,2)    // 2 5/6
      ]},
      {rubrik:'Beräkna med decimaltal', rader:[
        radBlandDec([{h:5,t:23,n:100},{op:'-',h:3,t:9,n:10}]),            // 1,33
        radBlandDec([{h:0,t:2,n:5},{op:'+',h:1,t:1,n:4},{op:'-',h:0,t:7,n:10}]), // 0,95
        radBlandDec([{h:7,t:73,n:100},{op:'-',h:5,t:4,n:5}])             // 1,93
      ]}
    ]
  };
}
// Genererade blad i samma anda
function gBland(maxHel, namnare, tillatSub){
  var n = gPick(namnare);
  var op = tillatSub ? gPick(['+','+','-']) : '+';
  var h1 = gRand(1, maxHel), h2 = gRand(1, maxHel);
  var t1 = gRand(1, n-1), t2 = gRand(1, n-1);
  if(op === '-'){ // se till att resultatet blir positivt
    if(h1 < h2 || (h1===h2 && t1<t2)){ var H=h1,T=t1; h1=h2;t1=t2; h2=H;t2=T; }
  }
  return radBland(h1,t1,n,op,h2,t2,n);
}
function gBlandOlika(maxHel){
  var par = gPick([[2,3],[3,4],[2,5],[3,5],[4,6],[2,4]]);
  var n1 = par[0], n2 = par[1];
  var op = gPick(['+','+','-']);
  var h1 = gRand(1, maxHel), h2 = gRand(1, maxHel);
  var t1 = gRand(1, n1-1), t2 = gRand(1, n2-1);
  if(op === '-' && (h1 + t1/n1) < (h2 + t2/n2)){ var H=h1,T=t1,N=n1; h1=h2;t1=t2;n1=n2; h2=H;t2=T;n2=N; }
  return radBland(h1,t1,n1,op,h2,t2,n2);
}
function gBlandDec(specs){
  // specs: lista av tillåtna nämnare som ger fina decimaler
  var n1 = gPick([2,4,5,10]), n2 = gPick([2,4,5,10]);
  var op = gPick(['+','-']);
  var h1 = gRand(1,5), h2 = gRand(1,4), t1 = gRand(1,n1-1), t2 = gRand(1,n2-1);
  if(op === '-' && (h1+t1/n1) < (h2+t2/n2)){ var H=h1,T=t1,N=n1; h1=h2;t1=t2;n1=n2; h2=H;t2=T;n2=N; }
  return radBlandDec([{h:h1,t:t1,n:n1},{op:op,h:h2,t:t2,n:n2}]);
}
function GEN_BLANDAD_N1(){
  return {
    titel: 'Räkna med blandad form',
    tabId: 'blandad', mellanled: true, keypadOps: ['+','−','/','='],
    grupper: [
      {rubrik:'Räkna med blandad form (samma nämnare)', rader: unika(function(){ return gBland(5,[4,5,6,8],true); }, 4, 1)},
      {rubrik:'Räkna med blandad form (olika nämnare)', rader: unika(function(){ return gBlandOlika(5); }, 3, 1)},
      {rubrik:'Räkna genom att göra om till decimalform', rader: unika(gBlandDec, 3, 1)}
    ]
  };
}
function GEN_BLANDAD_N2(){
  return {
    titel: 'Räkna med blandad form (svårare)',
    tabId: 'blandad', mellanled: true, keypadOps: ['+','−','/','='],
    grupper: [
      {rubrik:'Räkna med blandad form', rader: unika(function(){ return gBlandOlika(6); }, 4, 1)},
      {rubrik:'Beräkna med decimaltal', rader: unika(gBlandDec, 3, 1)}
    ]
  };
}


// ══ TALBANK — testets tal ur ÖVA-bladets data (order 2026-09-23) ══════════════════════════════
// Byggs HÄR, vid laddning, till ren data: k2:s bladkopior delar globala funktionsnamn, så en sen
// uppslagning skulle hämta fel moduls funktioner. Nyckel = nod-id i k2-taxonomin.
window.BLAD_K2_D5 = (function(){
  var bank = {};
  function lagg(nod, post){ (bank[nod] = bank[nod] || []).push(post); }
  [GRUND_FORLANG1, GRUND_FORLANG2_N1, GRUND_FORLANG2_N2, GRUND_BLANDAD_N1, GRUND_BLANDAD_N2].forEach(function(bygg){
    var blad; try { blad = bygg(); } catch(e){ return; }
    (blad.grupper || []).forEach(function(g){
      (g.rader || []).forEach(function(r){
        var o = r.opnd; if(!o) return;
        if(o.slag === 'blandad') lagg('brak-lana:rakna', o);
        else lagg(o.op === '-' ? 'brak-sub:rakna' : 'brak-add:rakna', o);
      });
    });
  });
  return { talBank: function(nod){ return (bank[String(nod)] || []).slice(); } };
})();
