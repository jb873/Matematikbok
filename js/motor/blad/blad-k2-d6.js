/* BRÅK D6 — TALBANK OCH STORA TAL (bantad 2026-12-23, order Joachim "Bygg om Bråk d6 i k1-formatet").
   Sidan ak7/k2/d6-multiplikation-brak är nu momentsidan i k1-formatet (js/motor/blad/blad-k2-d6-moment.js) och den
   gamla arbetssidans kod (konfetti, rättning, bladHTML, bygg_blad, flikar, lås och nivåer) är borta. Kvar är det som
   andra sidor läser:
     · window.BLAD_K2_D6.talBank — drillens varianttal i ak7-k2-ram.html (multVariant). Bråk · bråk (mulBrak) ligger
       sedan 2026-12-23 på brak-mult-rakna:rakna (förut brak-mult-forkorta:rakna); förkortningens korsvisa rader
       (mulKors) står kvar på brak-mult-forkorta:rakna.
     · byggarna GRUND_… och GEN_… och deras talpooler — verktyg/spec-fuzz-k2-blad.js prövar dem (korsvis förkortning,
       negativa svar, dubbletter).
   STORA TAL (Joachims tal 2026-10-25 och 2026-10-26, GRUND_STORATAL_N1/N2, gStoraRad, gStoraTreRad, radKors,
   radKorsTre) står kvar som data tills åttans migrering (Förkorta innan multiplikation, brak-mult-forkorta) har tagit
   dem, se doc/KO.md. Ta inte bort dem förut. */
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
// ── Blandad form: heltal + bråk ──
function blandSpan(h, t, n){
  if(t === 0) return '<span class="ovn-text ovn-num">' + h + '</span>';
  var fore = h ? '<span class="ovn-text ovn-num" style="margin-right:5px;">' + h + '</span>' : '';
  return fore + fracSpan(t, n);
}

// ── Multiplikation med bråk ──
// heltal × bråk:  h × t/n  med mellanled: (h·t)/n = (ht)/n = svar
function radHeltalGanger(h, t, n){
  return {typ:'mulHeltal', h:h, t:t, n:n,
    prodT:h*t,            // täljarprodukt
    tal:['h'+h, 'f'+t+'/'+n],   // signatur: heltalet och bråket
    svar: kanonisk(h * t, n)};
}
// andel av antal:  t/n av N  med mellanled: (t·N)/n = (tN)/n = svar (heltal)
function radAndel(t, n, N){
  return {typ:'mulAndel', t:t, n:n, N:N,
    taljProd: t*N,        // t·N
    tal:['f'+t+'/'+n, 'N'+N],   // signatur: bråket och antalet
    svar: (t * N) / n};
}
// bråk × bråk:  t1/n1 × t2/n2
function radBrakGanger(t1, n1, t2, n2){
  return {typ:'brakSvar',
    vanster: fracSpan(t1, n1) + '<span class="ovn-text mult-tecken" style="margin:0 7px;">·</span>' + fracSpan(t2, n2),
    tal:['f'+t1+'/'+n1, 'f'+t2+'/'+n2],   // signatur: båda bråken
    opnd: {slag:'bb', t1:t1, n1:n1, t2:t2, n2:n2},
    likhet:true, svar: kanonisk(t1 * t2, n1 * n2)};
}
// blandad form × blandad form:  h1 t1/n1 × h2 t2/n2
function radBlandGanger(h1, t1, n1, h2, t2, n2){
  var T1 = h1 * n1 + t1, T2 = h2 * n2 + t2;
  return {typ:'brakSvar',
    vanster: blandSpan(h1, t1, n1) + '<span class="ovn-text mult-tecken" style="margin:0 7px;">·</span>' + blandSpan(h2, t2, n2),
    tal:['m'+h1+'_'+t1+'/'+n1, 'm'+h2+'_'+t2+'/'+n2],
    opnd: {slag:'mm', h1:h1, t1:t1, n1:n1, h2:h2, t2:t2, n2:n2},
    likhet:true, svar: kanonisk(T1 * T2, n1 * n2)};
}
// bråk × bråk MED mellanled:  t1/n1 · t2/n2 = (t1·t2)/(n1·n2) = (..)/(..) = svar
function radBrakMellan(t1, n1, t2, n2){
  return {typ:'mulBrak', t1:t1, n1:n1, t2:t2, n2:n2,
    prodT:t1*t2, prodN:n1*n2,
    tal:['f'+t1+'/'+n1, 'f'+t2+'/'+n2],
    svar: kanonisk(t1 * t2, n1 * n2)};
}
// bråk av bråk (andel):  t1/n1 av t2/n2 — samma uträkning som produkt, visas med "av"
function radAndelBrak(t1, n1, t2, n2){
  return {typ:'mulBrak', t1:t1, n1:n1, t2:t2, n2:n2, ord:'av',
    prodT:t1*t2, prodN:n1*n2,
    tal:['f'+t1+'/'+n1, 'f'+t2+'/'+n2],
    svar: kanonisk(t1 * t2, n1 * n2)};
}
/* FÖRKORTA KORSVIS MED MELLANLED (Joachim 2026-10-25), samma led som d3:s förkortning:
     6/20 · 10/12 = (6/6 · 10/10)/(20/10 · 12/6) = 1/4
   Eleven skriver varje tal i ledet, delat med faktorn det förkortas med (4/2), eller talet ensamt när det
   inte förkortas. Rättas som EN enhet: varje ruta börjar med sitt givna tal, samma faktorer står i täljaren
   som i nämnaren, och ledet når enklaste form; svaret i enklaste form. Ett ensamt förkortat tal (genvägen)
   fälls. Talen: båda bråken i enklaste form, så förkortningen sker korsvis — g1 = sgd(t1, n2), g2 = sgd(t2, n1).
   TRE BRÅK (Joachim 2026-10-26, "Stora tal – blad 2"): samma led med tre tal uppe och tre nere. Ett tal kan
   förkortas mot flera nämnare (16 mot 4 och 2 → 16/8), så regeln gäller faktorernas PRODUKT: det man delar
   med i täljaren delar man med i nämnaren. Facit räknas fram genom att förkorta korsvis steg för steg tills
   inget tal i täljaren har en gemensam faktor med något tal i nämnaren; varje ruta får sin samlade faktor. */
function korsRad(br){
  var tk = br.map(function(f){ return f[0]; }), nk = br.map(function(f){ return f[1]; }), byt = true;
  while(byt){
    byt = false;
    for(var i = 0; i < tk.length; i++) for(var j = 0; j < nk.length; j++){
      var g = gcd(tk[i], nk[j]);
      if(g > 1){ tk[i] /= g; nk[j] /= g; byt = true; }
    }
  }
  var T = 1, N = 1; br.forEach(function(f){ T *= f[0]; N *= f[1]; });
  var rad = {typ:'mulKors', br: br,
    gT: br.map(function(f, i){ return f[0] / tk[i]; }), gN: br.map(function(f, j){ return f[1] / nk[j]; }),
    tal: br.map(function(f){ return 'f' + f[0] + '/' + f[1]; }),
    svar: kanonisk(T, N)};
  if(br.length === 2){ rad.t1 = br[0][0]; rad.n1 = br[0][1]; rad.t2 = br[1][0]; rad.n2 = br[1][1]; rad.g1 = rad.gT[0]; rad.g2 = rad.gT[1]; }
  return rad;
}
function radKors(t1, n1, t2, n2){ return korsRad([[t1, n1], [t2, n2]]); }
function radKorsTre(t1, n1, t2, n2, t3, n3){ return korsRad([[t1, n1], [t2, n2], [t3, n3]]); }
// Ledets facit för en ruta: talet delat med faktorn, eller talet ensamt (faktorn 1).
function korsLed(tal, g){ return g > 1 ? tal + '/' + g : String(tal); }
// x-ekvation:  (t/n) · x = (ht hela/bråk)  → svar för x. Om vänster är heltal: anvand h-attribut.
// form: vänsterText (HTML) · x = högerText (HTML); svar = kanonisk(svT, svN)
function radEkvation(vansterHTML, hogerHTML, svT, svN, talSig){
  return {typ:'mulEkvation', vansterHTML:vansterHTML, hogerHTML:hogerHTML,
    tal: talSig ? [talSig] : null,
    svar: kanonisk(svT, svN)};
}


// Generera flera uppgifter men undvik att samma svar upprepas för ofta.
// genFn() -> rad med rad.svar = {hel,t,n}. maxLika = hur många gånger ett svar får återkomma.
function unika(genFn, antal, maxLika){
  maxLika = maxLika || 1;
  var rader = [], rakning = {}, anvandaTal = {}, forsok = 0;
  while(rader.length < antal && forsok < 600){
    forsok++;
    var r = genFn();
    var nyckel = r.svar ? mixedText(r.svar) : ('r' + rader.length);
    if((rakning[nyckel] || 0) >= maxLika) continue;
    // Avvisa om uppgiftens egna tal är identiska (t.ex. samma bråk två gånger)
    if(r.tal && new Set(r.tal).size < r.tal.length) continue;
    // Avvisa om något tal (heltal/bråk) redan använts i en tidigare uppgift på bladet
    if(r.tal && r.tal.some(function(x){ return anvandaTal[x]; })) continue;
    rakning[nyckel] = (rakning[nyckel] || 0) + 1;
    if(r.tal) r.tal.forEach(function(x){ anvandaTal[x] = true; });
    rader.push(r);
  }
  // Säkerhetsnät: om vi inte fyllt kvoten, fortsätt men kräv åtminstone att talen är nya
  var nodforsok = 0;
  while(rader.length < antal && nodforsok < 2000){
    nodforsok++;
    var r2 = genFn();
    if(r2.tal && new Set(r2.tal).size < r2.tal.length) continue;
    if(r2.tal && r2.tal.some(function(x){ return anvandaTal[x]; })) continue;
    if(r2.tal) r2.tal.forEach(function(x){ anvandaTal[x] = true; });
    rader.push(r2);
  }
  // Allra sista utväg (ska sällan behövas): fyll upp utan krav
  while(rader.length < antal) rader.push(genFn());
  return rader;
}
// ============================================================
//  MULTIPLIKATION MED BRÅK – blad per flik (nivå 1 + nivå 2)
// ============================================================
// B. Heltal × bråk OCH andel av ett antal
// Hjälpare för uppgift 3: visa en produkt (heltal×bråk eller bråk×heltal) som alternativ
function altHB(h, t, n){ return {html:'<span class="ovn-num">'+h+'</span> <span class="mult-tecken">·</span> '+fracSpan(t,n), ratt:(h*t/n)>1}; }
function altBH(t, n, h){ return {html:fracSpan(t,n)+' <span class="mult-tecken">·</span> <span class="ovn-num">'+h+'</span>', ratt:(t*h/n)>1}; }
function altHBmellan(h, t, n){ var v=h*t/n; return {html:'<span class="ovn-num">'+h+'</span> <span class="mult-tecken">·</span> '+fracSpan(t,n), ratt:(v>0.5 && v<1)}; }
function altBHmellan(t, n, h){ var v=t*h/n; return {html:fracSpan(t,n)+' <span class="mult-tecken">·</span> <span class="ovn-num">'+h+'</span>', ratt:(v>0.5 && v<1)}; }

function GRUND_HELTAL_N1(){
  return { titel:'Heltal × bråk och andel av ett antal – blad 1', tabId:'heltal', keypadOps:['/','='], mellanled:true,
    grupper:[
      {rubrik:'Beräkna', rader:[
        radHeltalGanger(6,4,11), radHeltalGanger(5,3,4), radHeltalGanger(3,7,8), radHeltalGanger(3,5,9)
      ]},
      {rubrik:'Beräkna andelen av antalet', rader:[
        radAndel(3,4,80), radAndel(2,3,24), radAndel(4,5,200), radAndel(2,7,210)
      ]},
      {rubrik:'Vilka av produkterna är större än 1? Markera alla som stämmer.', rader:[
        {typ:'valruta', alt:[ altBH(2,3,2), altBH(3,17,5), altHB(7,1,8), altHB(5,2,9), altBH(9,20,2), altBH(5,36,7) ]}
      ]}
    ]};
}
function GRUND_HELTAL_N2(){
  return { titel:'Heltal × bråk och andel – blad 2 (svårare)', tabId:'heltal', keypadOps:['/','='], mellanled:true,
    grupper:[
      {rubrik:'Beräkna', rader:[
        radHeltalGanger(9,5,7), radHeltalGanger(6,5,11), radHeltalGanger(12,4,5)
      ]},
      {rubrik:'Beräkna andelen av antalet', rader:[
        radAndel(5,7,560), radAndel(7,9,8118), radAndel(5,12,480)
      ]},
      {rubrik:'Vilka av produkterna är mellan 0,5 och 1? Markera alla som stämmer.', rader:[
        {typ:'valruta', alt:[ altBHmellan(2,7,2), altBHmellan(3,13,2), altBHmellan(5,33,7), altHBmellan(9,5,91), altHBmellan(12,5,121) ]}
      ]}
    ]};
}
function gHeltalRad(){ return radHeltalGanger(gRand(2,9), gRand(1,7), gPick([3,4,5,6,7,8,9])); }
function gAndelRad(){ var n=gPick([3,4,5,6,8]); var t=gRand(1,n-1); var bas=gPick([60,80,100,120,150,200,240,300,360,400,560]); var N=Math.round(bas/n)*n; return radAndel(t,n,N); }
function GEN_HELTAL_N1(){
  return { titel:'Heltal × bråk och andel', tabId:'heltal', keypadOps:['/','='], mellanled:true,
    grupper:[
      {rubrik:'Beräkna', rader: unika(gHeltalRad, 4, 1)},
      {rubrik:'Beräkna andelen av antalet', rader: unika(gAndelRad, 3, 1)}
    ]};
}
function GEN_HELTAL_N2(){ return GEN_HELTAL_N1(); }

// C. Bråk × bråk  (med mellanled, två blad + x-ekvationer på blad 2)
function altBB(t1,n1,t2,n2,jmfT,jmfN){ var F=t1*t2, N=n1*n2; var stor=F*jmfN > jmfT*N; return {html:fracSpan(t1,n1)+' <span class="mult-tecken">·</span> '+fracSpan(t2,n2), ratt:stor}; }
function GRUND_BRAKBRAK_N1(){
  return { titel:'Bråk × bråk – blad 1', tabId:'brakbrak', keypadOps:['/','='], mellanled:true,
    grupper:[
      {rubrik:'Beräkna', rader:[
        radBrakMellan(1,6,2,3), radBrakMellan(3,5,2,5), radBrakMellan(6,7,1,4), radBrakMellan(3,4,3,7)
      ]},
      {rubrik:'Hur mycket är', rader:[
        radAndelBrak(1,2,1,2), radAndelBrak(1,3,1,2), radAndelBrak(1,3,1,4)
      ]},
      {rubrik:'Vilka av produkterna är större än 3/5? Markera alla som stämmer.', rader:[
        {typ:'valruta', alt:[ altBB(1,4,3,5,3,5), altBB(8,9,3,5,3,5), altBB(9,4,3,5,3,5), altBB(3,5,6,5,3,5), altBB(3,5,9,10,3,5), altBB(5,5,3,5,3,5) ]}
      ]}
    ]};
}
function GRUND_BRAKBRAK_N2(){
  return { titel:'Bråk × bråk – blad 2 (svårare)', tabId:'brakbrak', keypadOps:['/','='], mellanled:true,
    grupper:[
      {rubrik:'Beräkna', rader:[
        radBrakMellan(6,7,11,7), radBrakMellan(7,9,10,11), radBrakMellan(5,3,7,9), radBrakMellan(7,2,9,17)
      ]},
      {rubrik:'Hur mycket är', rader:[
        radAndelBrak(3,5,1,4), radAndelBrak(2,9,3,4), radAndelBrak(3,8,2,5)
      ]},
      {rubrik:'Vilket tal ska stå istället för x?', rader:[
        radEkvation(fracSpan(6,7)+' <span class="mult-tecken">·</span> x', '<span class="ovn-num">1</span>', 7,6, 'e6/7'),
        radEkvation(fracSpan(5,3)+' <span class="mult-tecken">·</span> x', '<span class="ovn-num">5</span>', 3,1, 'e5/3'),
        radEkvation(fracSpan(4,9)+' <span class="mult-tecken">·</span> x', '<span class="ovn-num">1</span>', 9,4, 'e4/9'),
        radEkvation(fracSpan(3,16)+' <span class="mult-tecken">·</span> x', fracSpan(3,8), 2,1, 'e3/16'),
        radEkvation(fracSpan(3,25)+' <span class="mult-tecken">·</span> x', fracSpan(3,5), 5,1, 'e3/25'),
        radEkvation('x <span class="mult-tecken">·</span> <span class="ovn-num">8</span>', '<span class="ovn-num">2</span>', 1,4, 'ex8')
      ]}
    ]};
}
function gBrakBrakRad(){ return radBrakMellan(gRand(1,6), gPick([2,3,4,5,7]), gRand(1,6), gPick([2,3,5,6,8])); }
function GEN_BRAKBRAK_N1(){ return { titel:'Bråk × bråk', tabId:'brakbrak', keypadOps:['/','='], mellanled:true,
  grupper:[{rubrik:'Beräkna', rader: unika(gBrakBrakRad, 5, 1)}] }; }
function GEN_BRAKBRAK_N2(){ return GEN_BRAKBRAK_N1(); }

// D. Stora tal (förkorta korsvis innan beräkning)
/* Talen (Joachim 2026-10-25, som d3:s förkortning): båda bråken i enklaste form, och svaret i enklaste form
   med nämnare 3–10. Faktorerna 2–6; i den svårare gruppen 4, 6, 8, 9 eller 12. Förr 1/2 · 2/5 (nämnaren 2),
   5/18 · 6/15 (6/15 inte i enklaste form), 21/32 · 8/7 och 26/45 · 9/13 (faktorerna 7 och 13). */
function GRUND_STORATAL_N1(){
  return { titel:'Stora tal – blad 1', tabId:'storatal', keypadOps:['/','='], mellanled:true,
    grupper:[
      {rubrik:'Beräkna – förkorta korsvis innan beräkning', mellanled:'kravt', niva:1, rader:[
        radKors(3,4,2,9), radKors(3,5,1,6), radKors(2,3,9,10)
      ]},
      {rubrik:'Beräkna – förkorta korsvis innan beräkning (svårare)', mellanled:'kravt', niva:2, rader:[
        radKors(8,45,9,16), radKors(20,9,9,28), radKors(7,12,12,5)
      ]}
    ]};
}
/* Blad 2 (Joachim 2026-10-26): samma snedstrecksled med tre bråk. Talen som förkortningen i övrigt: varje bråk i
   enklaste form, svaret i enklaste form med nämnare 3–10. Förr 3/8 · 4/5 · 1/6 (= 1/20), 5/18 · 6/7 · 14/25
   (= 2/15), 11/4 · 9/33 · 16/5 (9/33 inte i enklaste form) och 15/8 · 2/3 · 14/9 (= 35/18); ett tal bytt i varje. */
function GRUND_STORATAL_N2(){
  return { titel:'Stora tal – blad 2 (tre bråk)', tabId:'storatal', keypadOps:['/','='], mellanled:true,
    grupper:[
      {rubrik:'Beräkna – ta bort ett mellanled', mellanled:'kravt', niva:3, rader:[
        radKorsTre(3,8,4,5,5,6), radKorsTre(5,18,6,7,14,15), radKorsTre(11,4,9,22,16,5), radKorsTre(15,8,2,3,14,15)
      ]}
    ]};
}
// Generator blad 1: två bråk i enklaste form som förkortas korsvis. t1 = a·g1 mot n2 = d·g1, t2 = b·g2 mot
// n1 = c·g2; svaret (a·b)/(c·d) i enklaste form med nämnare 3–10, faktorerna 2–6 (g1 får vara 1).
function gStoraRad(){
  for(var i=0;i<400;i++){
    var g1=gPick([1,2,3,4,5,6]), g2=gPick([2,3,4,5,6]), a=gRand(1,5), b=gRand(1,5), c=gRand(1,10), d=gRand(1,10);
    if(c*d < 3 || c*d > 10) continue;
    var t1=a*g1, n1=c*g2, t2=b*g2, n2=d*g1;
    if(gcd(t1,n1)!==1 || gcd(t2,n2)!==1 || gcd(t1,n2)!==g1 || gcd(t2,n1)!==g2 || gcd(a*b,c*d)!==1) continue;
    if(t1+'/'+n1 === t2+'/'+n2) continue;
    return radKors(t1, n1, t2, n2);
  }
  return radKors(3,4,2,9);   // reserv
}
// Generator blad 2: tre bråk där faktorer återkommer korsvis (förkortning lönar sig). Varje bråk i enklaste
// form, minst två tal förkortas, svaret i enklaste form med nämnare 3–10 och inte ett heltal.
function gStoraTreRad(){
  for(var i=0;i<400;i++){
    var a=gPick([2,3,4,5]), b=gPick([2,3,5,7]), c=gPick([2,3,4,5]), d=gPick([3,5,7]);
    var t1=gPick([1,2,3,4])*b, n1=a*c;
    var t2=a*gPick([1,2,3]), n2=b*d;
    var t3=d*gPick([1,2]), n3=c*gPick([2,3,4]);
    var fr=[t1+'/'+n1, t2+'/'+n2, t3+'/'+n3];
    // alla tre bråk i raden ska vara olika
    if(fr[0]===fr[1] || fr[1]===fr[2] || fr[0]===fr[2]) continue;
    if(gcd(t1,n1)!==1 || gcd(t2,n2)!==1 || gcd(t3,n3)!==1) continue;
    var r = radKorsTre(t1,n1,t2,n2,t3,n3);
    if(r.svar.t === 0 || r.svar.n < 3 || r.svar.n > 10) continue;
    if(r.gT.filter(function(g){ return g > 1; }).length < 2) continue;
    return r;
  }
  return radKorsTre(3,8,4,5,5,6);   // reserv
}
function GEN_STORATAL_N1(){ return { titel:'Stora tal', tabId:'storatal', keypadOps:['/','='], mellanled:true,
  grupper:[{rubrik:'Beräkna – förkorta korsvis innan beräkning', mellanled:'kravt', niva:1, rader: unika(gStoraRad, 4, 1)}] }; }
function GEN_STORATAL_N2(){ return { titel:'Stora tal (tre bråk)', tabId:'storatal', keypadOps:['/','='], mellanled:true,
  grupper:[{rubrik:'Beräkna – ta bort ett mellanled', mellanled:'kravt', niva:3, rader: unika(gStoraTreRad, 4, 1)}] }; }

// E. Blandad form × blandad form
function GRUND_MBLANDAD_N1(){
  return { titel:'Multiplikation med blandad form', tabId:'blandad', keypadOps:['/','='],
    grupper:[
      {rubrik:'Multiplicera tal i blandad form', rader:[
        radBlandGanger(3,4,7,2,4,5), radBlandGanger(1,1,2,2,1,3), radBlandGanger(2,1,4,1,2,3), radBlandGanger(1,3,5,3,1,2)
      ]}
    ]};
}
function GRUND_MBLANDAD_N2(){
  return { titel:'Multiplikation med blandad form – svårare', tabId:'blandad', keypadOps:['/','='],
    grupper:[
      {rubrik:'Multiplicera tal i blandad form', rader:[
        radBlandGanger(2,5,6,3,3,4), radBlandGanger(4,1,3,2,2,5), radBlandGanger(3,2,7,1,3,4), radBlandGanger(2,3,8,4,1,2)
      ]}
    ]};
}
function gMBlandRad(){ return radBlandGanger(gRand(1,4), gRand(1,5), gPick([2,3,4,5,6,7]), gRand(1,3), gRand(1,4), gPick([2,3,4,5])); }
function GEN_MBLANDAD_N1(){ return { titel:'Blandad form × blandad form', tabId:'blandad', keypadOps:['/','='],
  grupper:[{rubrik:'Multiplicera tal i blandad form', rader: unika(gMBlandRad, 4, 1)}] }; }
function GEN_MBLANDAD_N2(){ return GEN_MBLANDAD_N1(); }

// ══ TALBANK — se blad-k2-d5.js. Multiplikationens öva-tal blir testets tal. ════════════════════
window.BLAD_K2_D6 = (function(){
  var bank = {};
  function lagg(nod, post){ (bank[nod] = bank[nod] || []).push(post); }
  [GRUND_HELTAL_N1, GRUND_HELTAL_N2, GRUND_BRAKBRAK_N1, GRUND_BRAKBRAK_N2, GRUND_STORATAL_N1, GRUND_STORATAL_N2, GRUND_MBLANDAD_N1, GRUND_MBLANDAD_N2].forEach(function(bygg){
    var blad; try { blad = bygg(); } catch(e){ return; }
    (blad.grupper || []).forEach(function(g){
      (g.rader || []).forEach(function(r){
        if(r.typ === 'mulHeltal') lagg('brak-mult-rakna:rakna', { slag:'hb', h:r.h, t:r.t, n:r.n });
        else if(r.typ === 'mulAndel') lagg('brak-mult-rakna:rakna', { slag:'andel', t:r.t, n:r.n, N:r.N });
        // Bråk · bråk och "av" loggar sedan 2026-12-23 på brak-mult-rakna:rakna (order Joachim, Bråk d6 i k1-formatet)
        else if(r.typ === 'mulBrak') lagg('brak-mult-rakna:rakna', { slag:'bb', t1:r.t1, n1:r.n1, t2:r.t2, n2:r.n2 });
        else if(r.typ === 'mulKors' && r.br.length === 2) lagg('brak-mult-forkorta:rakna', { slag:'bb', t1:r.t1, n1:r.n1, t2:r.t2, n2:r.n2 });
        else if(r.opnd) lagg('brak-mult-rakna:rakna', r.opnd);
      });
    });
  });
  return { talBank: function(nod){ return (bank[String(nod)] || []).slice(); } };
})();
