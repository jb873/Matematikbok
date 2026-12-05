/* FAMILJ A · ARBETSSIDANS MOTOR — ak7-k1-d6-multiplikation.html
   Byte-identiskt utbrutet (hela scriptet, logik orörd). Egen generation. */
// ---- FLIKVÄXLING ----
var tabRow = document.getElementById('tab-row');
tabRow.querySelectorAll('.tab-btn').forEach(function(btn){
  btn.addEventListener('click', function(){
    var id = btn.dataset.tab;
    tabRow.querySelectorAll('.tab-btn').forEach(function(b){
      b.classList.toggle('is-active', b === btn);
    });
    document.querySelectorAll('.tab-panel').forEach(function(p){
      p.classList.toggle('is-active', p.dataset.panel === id);
    });
    window.scrollTo({top:0, behavior:'smooth'});
  });
});

// ---- FÖRELÄSNINGAR ----
// id = YouTube-videons id. Tumnagel hämtas automatiskt från YouTube.
var FORELASNINGAR = [
  {id:'a1VbnML4Q_M', titel:'Multiplikation med stora tal',         tag:'Föreläsning'},
  {id:'Ahtpc80E_wk', titel:'Multiplikation med små tal',           tag:'Föreläsning'},
  {id:'EocXr32R-jY', titel:'Multiplikation med stora och små tal', tag:'Föreläsning'}
];

var lectureList = document.getElementById('lecture-list');
var player = document.getElementById('lecture-player');
var frame = document.getElementById('lecture-frame');
var ytLink = document.getElementById('lecture-yt-link');
var aktivKort = null;

FORELASNINGAR.forEach(function(f){
  var card = document.createElement('div');
  card.className = 'lecture-card';
  card.innerHTML =
      '<div class="lecture-thumb">'
        + '<div class="lecture-play"><span>▶</span></div>'
      + '</div>'
    + '<div class="lecture-meta">'
      + '<div class="lecture-title">' + f.titel + '</div>'
      + '<div class="lecture-tag">' + f.tag + '</div>'
    + '</div>'
    + '<div class="lecture-state" data-state>Spela film</div>';
  card.addEventListener('click', function(){
    if(aktivKort === card){
      // klick på samma kort igen -> stäng
      stopPlayer();
      return;
    }
    if(aktivKort){
      aktivKort.classList.remove('is-playing');
      aktivKort.querySelector('[data-state]').textContent = 'Spela film';
    }
    aktivKort = card;
    card.classList.add('is-playing');
    card.querySelector('[data-state]').textContent = 'Spelas nu';
    // origin/widget_referrer hjälper YouTube känna igen domänen och
    // undvika "fel 153". location.origin är tomt vid file://-visning –
    // då hoppar vi över parametern så inbäddningen inte bryts.
    var origin = (location.origin && location.origin.indexOf('http') === 0)
      ? '&origin=' + encodeURIComponent(location.origin)
        + '&widget_referrer=' + encodeURIComponent(location.origin)
      : '';
    frame.innerHTML = '<iframe src="https://www.youtube.com/embed/' + f.id
      + '?rel=0&playsinline=1&enablejsapi=1' + origin + '" title="' + f.titel
      + '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>';
    ytLink.href = 'https://youtu.be/' + f.id;
    player.classList.add('is-open');
    // flytta spelaren direkt under det klickade kortet
    card.insertAdjacentElement('afterend', player);
    player.scrollIntoView({behavior:'smooth', block:'center'});
  });
  lectureList.appendChild(card);
});

function stopPlayer(){
  if(aktivKort){
    aktivKort.classList.remove('is-playing');
    aktivKort.querySelector('[data-state]').textContent = 'Spela film';
    aktivKort = null;
  }
  player.classList.remove('is-open');
  frame.innerHTML = '';
}

// ============================================================
// ÖVNINGSMOTOR – ligger i den delade kärnan blad-karna-b.js
// (heltals-släkten; laddas FÖRE denna fil). Här finns bara bladets
// egna generatorer och uppgiftsdata. Radtyper: se kärnan.
// ============================================================
// ============================================================
// UPPGIFTSDATA – stencilerna från Joachim
// ============================================================

// ============================================================
// HJÄLPARE FÖR GENERERING
// ============================================================
function gRand(a, b){ return a + Math.floor(Math.random() * (b - a + 1)); }
function gPick(arr){ return arr[Math.floor(Math.random() * arr.length)]; }
function gShuffle(arr){
  var a = arr.slice();
  for(var i = a.length - 1; i > 0; i--){
    var j = Math.floor(Math.random() * (i + 1));
    var t = a[i]; a[i] = a[j]; a[j] = t;
  }
  return a;
}
// Visa tal med svenskt format: komma, mellanslag som tusentalsavgränsare för stora.
function gNum(n){
  var r = Math.round(n * 1e6) / 1e6;
  var s = String(r).replace('.', ',');
  // tusentalsavgränsare för heltalsdelen om >= 10 000 och inga decimaler
  if(Math.abs(r) >= 10000 && s.indexOf(',') === -1){
    var neg = s.charAt(0) === '−' || s.charAt(0) === '-';
    var bas = neg ? s.slice(1) : s;
    bas = bas.replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0'); // ej-brytande mellanslag
    s = (neg ? '−' : '') + bas;
  }
  return s;
}

// ============================================================
// MÖNSTER (typer av uppgifter)
// ============================================================
// Varje mönster är en funktion som returnerar en eller flera rader.
// Returnerar {typ, vansterText, svar} eller {typ:'lucka', text, svar} osv.

// Tiopotenser: tiopotens · decimaltal (variant A: behåll typ; B: blanda fritt)
function monsterTio_TpotMultDec(){
  // 10 · 5,75 / 100 · 4,32 / 1000 · 4,123
  var pot = gPick([10, 100, 1000]);
  // antal decimaler beror på pot
  var dec = pot === 10 ? gRand(1,2) : (pot === 100 ? gRand(1,2) : gRand(1,3));
  var heltal = gRand(2, 9);
  var decimaldel = gRand(1, Math.pow(10, dec) - 1);
  var t = parseFloat(heltal + '.' + String(decimaldel).padStart(dec, '0'));
  // slumpa ordningen: tiopotens först eller sist
  if(Math.random() < 0.5){
    return {typ:'enkel', vansterText: gNum(pot) + ' · ' + gNum(t) + ' =', svar: pot * t};
  } else {
    return {typ:'enkel', vansterText: gNum(t) + ' · ' + gNum(pot) + ' =', svar: pot * t};
  }
}
function monsterTio_HeltalMul(){
  // 10 · 6 / 100 · 7
  var pot = gPick([10, 100, 1000]);
  var n = gRand(2, 9);
  if(Math.random() < 0.5){
    return {typ:'enkel', vansterText: gNum(pot) + ' · ' + gNum(n) + ' =', svar: pot * n};
  } else {
    return {typ:'enkel', vansterText: gNum(n) + ' · ' + gNum(pot) + ' =', svar: pot * n};
  }
}
function monsterTio_Lucka(){
  // __ · 4,5 = 45  /  543 = __ · 54,3  /  23,5 · __ = 2350
  var pot = gPick([10, 100, 1000]);
  var heltal = gRand(2, 9);
  var dec = pot === 10 ? gRand(1,2) : gRand(2,3);
  var decimaldel = gRand(1, Math.pow(10, dec) - 1);
  var t = parseFloat(heltal + '.' + String(decimaldel).padStart(dec, '0'));
  var produkt = Math.round(pot * t * 1e6) / 1e6;
  var form = gPick(['a','b','c','d']);
  if(form === 'a') return {typ:'lucka', text: '__ · ' + gNum(t) + ' = ' + gNum(produkt), svar: pot};
  if(form === 'b') return {typ:'lucka', text: gNum(t) + ' · __ = ' + gNum(produkt), svar: pot};
  if(form === 'c') return {typ:'lucka', text: gNum(produkt) + ' = __ · ' + gNum(t), svar: pot};
  return            {typ:'lucka', text: gNum(produkt) + ' = ' + gNum(pot) + ' · __', svar: t};
}

// Stora tal
function monsterStora_HelaHundratusen(){
  // 800 · 6 / 23 · 2000 / 700 · 800 / 220 · 5000
  var typer = [
    function(){ var a = gRand(2,9) * 100; var b = gRand(2,9); return [a, b]; },
    function(){ var a = gRand(11,99); var b = gRand(2,9) * 1000; return [a, b]; },
    function(){ var a = gRand(2,9) * 100; var b = gRand(2,9) * 100; return [a, b]; },
    function(){ var a = gRand(11,29) * 10; var b = gRand(2,9) * 1000; return [a, b]; }
  ];
  var p = gPick(typer)();
  if(Math.random() < 0.5) p = [p[1], p[0]];
  return {typ:'enkel', vansterText: gNum(p[0]) + ' · ' + gNum(p[1]) + ' =', svar: p[0] * p[1]};
}
function monsterStora_BlandStora(){
  // 6000 · 900 / 4,5 · 20 000 / 3000 · 7,2
  var typer = [
    function(){ return [gRand(2,9) * 1000, gRand(2,9) * 100]; },
    function(){ var d = parseFloat((gRand(15,95)/10).toFixed(1)); return [d, gRand(2,9) * 10000]; },
    function(){ var d = parseFloat((gRand(15,95)/10).toFixed(1)); return [gRand(2,9) * 1000, d]; }
  ];
  var p = gPick(typer)();
  if(Math.random() < 0.5) p = [p[1], p[0]];
  return {typ:'enkel', vansterText: gNum(p[0]) + ' · ' + gNum(p[1]) + ' =', svar: p[0] * p[1]};
}
function monsterStora_Lucka(){
  // 200 · __ = 60 000  /  __ · 5000 = 150 000  /  4 000 000 = 800 · __
  var a = gPick([2,3,4,5,6,8,9]) * 100;
  var b = gRand(2,9) * 100;
  var produkt = a * b;
  var form = gPick(['a','b','c']);
  if(form === 'a') return {typ:'lucka', text: gNum(a) + ' · __ = ' + gNum(produkt), svar: b};
  if(form === 'b') return {typ:'lucka', text: '__ · ' + gNum(b) + ' = ' + gNum(produkt), svar: a};
  return            {typ:'lucka', text: gNum(produkt) + ' = ' + gNum(a) + ' · __', svar: b};
}

// Små tal
function monsterSma_TiondelHelt(){
  // 0,5 · 12 / 0,1 · 24 / 0,5 · 36 / 0,1 · 72 / 0,5 · 17
  var d = gPick([0.1, 0.2, 0.5]);
  var heltal = gRand(12, 99);
  if(Math.random() < 0.5){
    return {typ:'enkel', vansterText: gNum(d) + ' · ' + gNum(heltal) + ' =', svar: d * heltal};
  }
  return {typ:'enkel', vansterText: gNum(heltal) + ' · ' + gNum(d) + ' =', svar: d * heltal};
}
function monsterSma_DecimalDecimal(){
  // 0,2 · 0,7 / 0,3 · 0,4 / 0,4 · 0,02 / 6 · 0,007
  var typer = [
    function(){ var a = gRand(2,9)/10, b = gRand(2,9)/10; return [a, b]; },
    function(){ var a = gRand(2,9)/10, b = gRand(2,9)/100; return [a, b]; },
    function(){ var a = gRand(2,9), b = gRand(2,9)/1000; return [a, b]; }
  ];
  var p = gPick(typer)();
  // avrunda för att undvika flyttalsfel
  p[0] = Math.round(p[0]*1000)/1000;
  p[1] = Math.round(p[1]*1000)/1000;
  if(Math.random() < 0.5) p = [p[1], p[0]];
  var svar = Math.round(p[0] * p[1] * 1e6) / 1e6;
  return {typ:'enkel', vansterText: gNum(p[0]) + ' · ' + gNum(p[1]) + ' =', svar: svar};
}
function monsterSma_TreFaktorer(){
  // 0,3 · 2 · 0,6 / 7 · 0,4 · 0,2 / 0,3 · 0,5 · 0,4
  var heltal = gRand(2,9);
  var d1 = gRand(2,9)/10, d2 = gRand(2,9)/10;
  d1 = Math.round(d1*100)/100; d2 = Math.round(d2*100)/100;
  var p = gShuffle([gNum(heltal), gNum(d1), gNum(d2)]);
  var svar = Math.round(heltal * d1 * d2 * 1e6) / 1e6;
  return {typ:'enkel', vansterText: p.join(' · ') + ' =', svar: svar};
}

// ============================================================
// GENERATORER PER BLAD (variant A = lugn, B = bred)
// ============================================================
function generera_BLAD_TIOPOTENSER(variant){
  var g1, g2, g3;
  if(variant === 'B'){
    // bred: blanda mönster fritt
    var alla = [monsterTio_HeltalMul, monsterTio_TpotMultDec];
    g1 = []; for(var i=0;i<4;i++) g1.push(gPick(alla)());
    g2 = []; for(var j=0;j<3;j++) g2.push(gPick(alla)());
  } else {
    // lugn: behåll struktur från originalbladet
    g1 = [monsterTio_HeltalMul(), monsterTio_TpotMultDec(),
          monsterTio_TpotMultDec(), monsterTio_TpotMultDec()];
    g2 = [monsterTio_TpotMultDec(), monsterTio_TpotMultDec(),
          monsterTio_TpotMultDec()];
  }
  g3 = []; for(var k=0;k<4;k++) g3.push(monsterTio_Lucka());
  return {
    titel:'Multiplikation med 10, 100 och 1000',
    intro:'Räkna ut talen. När du är klar, tryck på Kontrollera.',
    grupper:[
      {rubrik:'Beräkna', rader: g1},
      {rubrik:'Beräkna', rader: g2},
      {rubrik:'Beräkna – vilket tal saknas?', rader: g3}
    ]
  };
}
function generera_BLAD_STORA(variant){
  var g1, g2, g3;
  if(variant === 'B'){
    var alla = [monsterStora_HelaHundratusen, monsterStora_BlandStora];
    g1 = []; for(var i=0;i<4;i++) g1.push(gPick(alla)());
    g2 = []; for(var j=0;j<3;j++) g2.push(gPick(alla)());
  } else {
    g1 = []; for(var i=0;i<4;i++) g1.push(monsterStora_HelaHundratusen());
    g2 = []; for(var j=0;j<3;j++) g2.push(monsterStora_BlandStora());
  }
  g3 = []; for(var k=0;k<3;k++) g3.push(monsterStora_Lucka());
  return {
    titel:'Multiplikation med stora tal',
    intro:'Räkna ut talen. När du är klar, tryck på Kontrollera.',
    grupper:[
      {rubrik:'Beräkna', rader: g1},
      {rubrik:'Beräkna', rader: g2},
      {rubrik:'Beräkna – vilket tal saknas?', rader: g3}
    ]
  };
}
function generera_BLAD_SMA(variant){
  var g1, g2, g3;
  if(variant === 'B'){
    var alla = [monsterSma_TiondelHelt, monsterSma_DecimalDecimal, monsterSma_TreFaktorer];
    g1 = []; for(var i=0;i<5;i++) g1.push(gPick(alla)());
    g2 = []; for(var j=0;j<4;j++) g2.push(gPick(alla)());
  } else {
    g1 = []; for(var i=0;i<5;i++) g1.push(monsterSma_TiondelHelt());
    g2 = []; for(var j=0;j<4;j++) g2.push(monsterSma_DecimalDecimal());
  }
  g3 = []; for(var k=0;k<3;k++) g3.push(monsterSma_TreFaktorer());
  return {
    titel:'Multiplikation med små tal',
    intro:'Räkna ut talen. När du är klar, tryck på Kontrollera.',
    grupper:[
      {rubrik:'Beräkna', rader: g1},
      {rubrik:'Beräkna', rader: g2},
      {rubrik:'Beräkna', rader: g3}
    ]
  };
}

// ============================================================
// Mellanleds-blad (Stora och små tal)
// ============================================================
function monsterStorasma_Mellan(){
  // typ: tal i tiopotens · decimal med 1 värde-siffra
  // ex: 60 · 0,3 = 6 · 3 = 18 ; 7000 · 0,3 = 7 · 3 = 2100
  var basA = gRand(2, 9);
  var nollor = gPick([1, 2, 3, 4]); // 10, 100, 1000, 10000
  var stort = basA * Math.pow(10, nollor);
  var basB = gRand(2, 9);
  var decNollor = gPick([1, 2, 3]); // 0,X / 0,0X / 0,00X
  var litet = basB * Math.pow(10, -decNollor);
  litet = Math.round(litet * 1e6) / 1e6;
  var mellan = basA + '·' + basB; // mellanled utan komma
  var svar = Math.round(stort * litet * 1e6) / 1e6;
  // slumpa ordningen — stort först eller decimaltal först
  if(Math.random() < 0.5){
    return {typ:'mellan', vansterText: gNum(stort) + ' · ' + gNum(litet) + ' =',
            mellan: mellan, svar: svar};
  } else {
    var mellanFlipp = basB + '·' + basA;
    return {typ:'mellan', vansterText: gNum(litet) + ' · ' + gNum(stort) + ' =',
            mellan: mellanFlipp, svar: svar};
  }
}
function generera_BLAD_STORASMA(variant){
  // variant A och B blir nu samma – samma mönster i båda gruppen
  var g1 = []; for(var i=0;i<4;i++) g1.push(monsterStorasma_Mellan());
  var g2 = []; for(var j=0;j<3;j++) g2.push(monsterStorasma_Mellan());
  return {
    titel:'Multiplikation med stora och små tal',
    intro:'Skriv först ett mellanled (utan kommatecken) och sedan svaret. Exemplet visar hur det ser ut.',
    exempel:'<strong>Exempel:</strong> 60 · 0,3 = 6 · 3 = 18.  '
      + 'Knepet: flytta kommat ur 0,3 så det blir 3, och kompensera genom att flytta ett nolla i 60. Räkna sedan 6 · 3 = 18.',
    grupper:[
      {rubrik:'Beräkna med mellanled', rader: g1},
      {rubrik:'Beräkna med mellanled', rader: g2}
    ]
  };
}

// ============================================================
// "GRUNDBLADET" – det första bladet Joachim skapat
// ============================================================
// Eleven ser detta vid första besöket. Vid återbesök bytas det mot
// en slumpad variant A. Knappen "Nytt blad" ger variant B.
var GRUND_BLAD_TIOPOTENSER = {
  titel:'Multiplikation med 10, 100 och 1000',
  intro:'Räkna ut talen. När du är klar, tryck på Kontrollera.',
  grupper:[
    {rubrik:'Beräkna', rader:[
      {typ:'enkel', vansterText:'10 · 5 =',     svar:50},
      {typ:'enkel', vansterText:'10 · 6,75 =',  svar:67.5},
      {typ:'enkel', vansterText:'100 · 4,5 =',  svar:450},
      {typ:'enkel', vansterText:'100 · 7,75 =', svar:775}
    ]},
    {rubrik:'Beräkna', rader:[
      {typ:'enkel', vansterText:'4,05 · 1000 =',  svar:4050},
      {typ:'enkel', vansterText:'5,75 · 10 =',    svar:57.5},
      {typ:'enkel', vansterText:'1000 · 45,123 =', svar:45123}
    ]},
    {rubrik:'Beräkna – vilket tal saknas?', rader:[
      {typ:'lucka', text:'__ · 4,5 = 45',        svar:10},
      {typ:'lucka', text:'23,5 · __ = 2350',     svar:100},
      {typ:'lucka', text:'543 = __ · 54,3',      svar:10},
      {typ:'lucka', text:'1023 = 100 · __',      svar:10.23}
    ]}
  ]
};

var GRUND_BLAD_STORA = {
  titel:'Multiplikation med stora tal',
  intro:'Räkna ut talen. När du är klar, tryck på Kontrollera.',
  grupper:[
    {rubrik:'Beräkna', rader:[
      {typ:'enkel', vansterText:'800 · 6 =',     svar:4800},
      {typ:'enkel', vansterText:'23 · 2000 =',   svar:46000},
      {typ:'enkel', vansterText:'700 · 800 =',   svar:560000},
      {typ:'enkel', vansterText:'220 · 5000 =',  svar:1100000}
    ]},
    {rubrik:'Beräkna', rader:[
      {typ:'enkel', vansterText:'6000 · 900 =',    svar:5400000},
      {typ:'enkel', vansterText:'4,5 · 20 000 =',  svar:90000},
      {typ:'enkel', vansterText:'3000 · 7,2 =',    svar:21600}
    ]},
    {rubrik:'Beräkna – vilket tal saknas?', rader:[
      {typ:'lucka', text:'200 · __ = 60 000',       svar:300},
      {typ:'lucka', text:'__ · 5000 = 150 000',     svar:30},
      {typ:'lucka', text:'4 000 000 = 800 · __',    svar:5000}
    ]}
  ]
};

var GRUND_BLAD_SMA = {
  titel:'Multiplikation med små tal',
  intro:'Räkna ut talen. När du är klar, tryck på Kontrollera.',
  grupper:[
    {rubrik:'Beräkna', rader:[
      {typ:'enkel', vansterText:'0,5 · 12 =',  svar:6},
      {typ:'enkel', vansterText:'0,1 · 24 =',  svar:2.4},
      {typ:'enkel', vansterText:'0,5 · 36 =',  svar:18},
      {typ:'enkel', vansterText:'0,1 · 72 =',  svar:7.2},
      {typ:'enkel', vansterText:'0,5 · 17 =',  svar:8.5}
    ]},
    {rubrik:'Beräkna', rader:[
      {typ:'enkel', vansterText:'0,2 · 0,7 =',   svar:0.14},
      {typ:'enkel', vansterText:'0,3 · 0,4 =',   svar:0.12},
      {typ:'enkel', vansterText:'0,4 · 0,02 =',  svar:0.008},
      {typ:'enkel', vansterText:'6 · 0,007 =',   svar:0.042}
    ]},
    {rubrik:'Beräkna', rader:[
      {typ:'enkel', vansterText:'0,3 · 2 · 0,6 =',  svar:0.36},
      {typ:'enkel', vansterText:'7 · 0,4 · 0,2 =',  svar:0.56},
      {typ:'enkel', vansterText:'0,3 · 0,5 · 0,4 =', svar:0.06}
    ]}
  ]
};

var GRUND_BLAD_STORASMA = {
  titel:'Multiplikation med stora och små tal',
  intro:'Skriv först ett mellanled (utan kommatecken) och sedan svaret. Exemplet visar hur det ser ut.',
  exempel:'<strong>Exempel:</strong> 60 · 0,3 = 6 · 3 = 18.  '
    + 'Knepet: flytta kommat ur 0,3 så det blir 3, och kompensera genom att flytta ett nolla i 60. Räkna sedan 6 · 3 = 18.',
  grupper:[
    {rubrik:'Beräkna med mellanled', rader:[
      {typ:'mellan', vansterText:'60 · 0,3 =',    mellan:'6·3',     svar:18},
      {typ:'mellan', vansterText:'300 · 0,02 =',  mellan:'3·2',     svar:6},
      {typ:'mellan', vansterText:'500 · 0,07 =',  mellan:'5·7',     svar:35},
      {typ:'mellan', vansterText:'7000 · 0,3 =',  mellan:'7·3',     svar:2100}
    ]},
    {rubrik:'Beräkna med mellanled', rader:[
      {typ:'mellan', vansterText:'11 000 · 0,07 =',    mellan:'11·7',  svar:770},
      {typ:'mellan', vansterText:'9 000 000 · 0,006 =', mellan:'9·6',  svar:54000},
      {typ:'mellan', vansterText:'17 000 · 0,02 =',    mellan:'17·2',  svar:340}
    ]}
  ]
};

var GRUND_BLAD_PROBLEM = {
  titel:'Problemuppgifter',
  intro:'Läs uppgiften, skriv din uträkning i rutan, och fyll sedan i svaret med rätt enhet. När du är klar, tryck på Kontrollera.',
  grupper:[
    {rubrik:'Lös problemet', rader:[
      {typ:'problem',
       fraga:'Hur många sekunder är 200 minuter? <em>Svara i sekunder (s).</em>',
       svar:12000, enhet:'s'},
      {typ:'problem',
       fraga:'Ett kilo potatis kostar 15,95 kr. På en skola gör man av med 30 kg potatis under en vecka. '
         + 'Hur mycket betalar man för potatisen under 10 veckor? <em>Svara i kronor (kr).</em>',
       svar:4785, enhet:'kr'},
      {typ:'problem',
       fraga:'Ett rockband har gjort en hit. Deras låt har spelats 800 miljoner gånger. '
         + 'Bandet tjänar 0,06 kr per gång som låten spelats. '
         + 'Hur mycket pengar tjänar bandet på låten? <em>Svara i kronor (kr).</em>',
       svar:48000000, enhet:'kr'},
      {typ:'problem',
       fraga:'Per gillar att springa. Han springer med en steglängd på 129 cm. '
         + 'Han springer ett löppass med 8000 steg. Hur långt springer han? '
         + '<em>Svara i meter (m).</em>',
       svar:10320, enhet:'m'}
    ]}
  ]
};

// ============================================================
// BLAD 1.1 DECIMALTAL STÖRRE ÄN 1 (Joachim 2026-12-04), variant A och B
// ============================================================
// Källa: doc/innehall/k1-d6-blad-decimaltal-storre-an-1.md, kontrollräknad av ramverkschatten 2026-12-04, ordagrant.
// Hemvist kapitel 1 d6; länkas från procent åk 8, moment 1 (planens BESLUT 2026-11-27: bladet byggs en gång).
// MELLANLEDSRADEN "a · b = ▢ + ▢ = ▢" är stegradens kombinationsrad ensam på raden (kombo.vanster, blad-karna-b.js):
// rättas på värde, delprodukterna i valfri ordning och med valfri uppdelning (KONVENTIONER: mellanled rättas på värde).
// Facit visar klartextens första uppdelning. Sant/falskt och flerval: valrutan (som procentens sant/falskt).
// Uppgift 5: valrutan och en fortsättningsrad "Rätt svar: a · b = ▢" (rad.forts, ingen egen bokstav).
// MASTERY: kapitel 1:s store (js/mastery.js), lövet mult-rakna:sma "Små tal" (d6) — planens BESLUT: kapitel 1 är
// hemvist och evidensen loggas på kapitel 1:s nod. Mellanledsraden loggar en gång (svarsrutan).
var BLAD_K1_D6_DECIMAL = (function(){
  var NOD = 'mult-rakna:sma';
  var TITEL = { titel: 'Decimaltal större än 1' }.titel;
  var R = {
    sorter1: { rubrik: 'Talsorterna var för sig: ett tal större än 1 gånger ett tal mindre än 1' }.rubrik,
    dela:    { text: 'Dela upp talet som är större än 1 i ental och tiondelar. Multiplicera varje del och lägg ihop.' }.text,
    sorter2: { rubrik: 'Talsorterna var för sig: båda talen är större än 1' }.rubrik,
    sant:    { rubrik: 'Räkna inte. Avgör om påståendet är sant eller falskt.' }.rubrik,
    felet:   { rubrik: 'Hitta felet. Vad har eleven gjort? Skriv sedan det rätta svaret.' }.rubrik
  };
  var SF = [{ alt: 'Sant' }.alt, { alt: 'Falskt' }.alt];
  var FEL = [{ alt: 'A Decimaltecknet står på fel plats.' }.alt, { alt: 'B En delprodukt är fel eller saknas.' }.alt, { alt: 'C Inget är fel.' }.alt];
  var RATT = { etikett: 'Rätt svar:' }.etikett;
  // a · b = da + db = produkten
  function m(vanster, da, db){ return { typ: 'stegrad', helheter: [], kombo: { tecken: '+', vanster: vanster, a: da, b: db } }; }
  function sf(fraga, ratt){ return { typ: 'valruta', matte: true, fraga: fraga, alt: SF, ratt: [ratt] }; }
  function val(fraga, alt, ratt){ return { typ: 'valruta', matte: true, fraga: fraga, alt: alt, ratt: [ratt] }; }
  function fel(fraga, ratt, uttryck, svar){
    return [ { typ: 'valruta', matte: true, fraga: fraga, alt: FEL, ratt: [FEL['ABC'.indexOf(ratt)]] },
             { typ: 'enkel', forts: true, vansterText: RATT + ' ' + uttryck + ' =', svar: svar } ];
  }
  function g(rubrik, rader, extra){ var gr = { rubrik: rubrik, rader: rader, logg: NOD }; for(var k in extra) gr[k] = extra[k]; return gr; }
  var A = { titel: TITEL, grupper: [
    g(R.sorter1, [ m('2,1 · 0,4', 0.8, 0.04), m('1,3 · 0,6', 0.6, 0.18), m('1,4 · 0,5', 0.5, 0.2),
                   m('3,2 · 0,3', 0.9, 0.06), m('1,6 · 0,7', 0.7, 0.42), m('2,4 · 0,2', 0.4, 0.08) ], { meningar: [R.dela], mellanled: 'kravt' }),
    g(R.sorter2, [ m('1,5 · 1,3', 1.3, 0.65), m('1,2 · 1,4', 1.4, 0.28), m('2,3 · 1,2', 2.4, 0.36),
                   m('1,6 · 1,1', 1.1, 0.66), m('1,3 · 1,3', 1.3, 0.39), m('1,4 · 1,5', 1.5, 0.6) ], { mellanled: 'kravt' }),
    g('', [ m('0,9 · 1,7', 0.9, 0.63), m('2,5 · 1,2', 2.4, 0.6), m('1,8 · 0,5', 0.5, 0.4), m('1,2 · 2,2', 2.2, 0.44),
            m('0,6 · 2,6', 1.2, 0.36), m('1,7 · 1,1', 1.1, 0.77), m('4,1 · 0,2', 0.8, 0.02), m('1,9 · 1,2', 1.2, 1.08) ], { mellanled: 'kravt' }),
    g(R.sant, [ sf('8 · 0,7 är mindre än 8.', 'Sant'), sf('1,3 · 1,1 är mindre än 1,3.', 'Falskt'), sf('0,9 · 0,6 är större än 0,9.', 'Falskt'),
                sf('1,5 · 0,6 är större än 1.', 'Falskt'), sf('2,4 · 1,0 är lika med 2,4.', 'Sant'), sf('2,5 · 0,4 är lika med 1.', 'Sant'),
                val('Vilken produkt är större än 60?', ['A 60 · 0,9', 'B 60 · 1,1', 'C 60 · 1'], 'B 60 · 1,1'),
                val('Ett positivt tal multipliceras med 0,8. Vad händer med talet?',
                    ['A Svaret blir större än talet.', 'B Svaret blir mindre än talet.', 'C Svaret blir lika med talet.'], 'B Svaret blir mindre än talet.'),
                val('Vilken produkt är mindre än 1?', ['A 1,2 · 0,9', 'B 1,1 · 1,1', 'C 1,4 · 0,7'], 'C 1,4 · 0,7') ]),
    g(R.felet, [].concat(fel('Ali räknar 1,1 · 1,1 = 12,1.', 'A', '1,1 · 1,1', 1.21), fel('Bea räknar 1,2 · 1,2 = 1,4.', 'B', '1,2 · 1,2', 1.44),
                         fel('Cia räknar 0,8 · 1,5 = 12.', 'A', '0,8 · 1,5', 1.2), fel('Dan räknar 2,3 · 0,5 = 0,15.', 'B', '2,3 · 0,5', 1.15),
                         fel('Eva räknar 1,3 · 1,2 = 1,56.', 'C', '1,3 · 1,2', 1.56)))
  ] };
  var B = { titel: TITEL, grupper: [
    g(R.sorter1, [ m('3,1 · 0,4', 1.2, 0.04), m('1,3 · 0,7', 0.7, 0.21), m('2,6 · 0,5', 1, 0.3),
                   m('2,2 · 0,3', 0.6, 0.06), m('1,7 · 0,6', 0.6, 0.42), m('3,4 · 0,2', 0.6, 0.08) ], { meningar: [R.dela], mellanled: 'kravt' }),
    g(R.sorter2, [ m('1,5 · 1,2', 1.2, 0.6), m('1,3 · 1,4', 1.4, 0.42), m('2,1 · 1,3', 2.6, 0.13),
                   m('1,9 · 1,1', 1.1, 0.99), m('1,4 · 1,4', 1.4, 0.56), m('2,2 · 1,1', 2.2, 0.22) ], { mellanled: 'kravt' }),
    g('', [ m('0,8 · 1,6', 0.8, 0.48), m('2,5 · 1,4', 2.8, 0.7), m('1,6 · 0,5', 0.5, 0.3), m('1,3 · 2,2', 2.2, 0.66),
            m('0,7 · 2,3', 1.4, 0.21), m('1,8 · 1,1', 1.1, 0.88), m('3,1 · 0,3', 0.9, 0.03), m('1,9 · 1,3', 1.3, 1.17) ], { mellanled: 'kravt' }),
    g(R.sant, [ sf('6 · 0,8 är mindre än 6.', 'Sant'), sf('1,4 · 1,2 är mindre än 1,4.', 'Falskt'), sf('0,7 · 0,5 är större än 0,7.', 'Falskt'),
                sf('1,6 · 0,5 är större än 1.', 'Falskt'), sf('3,1 · 1,0 är lika med 3,1.', 'Sant'), sf('0,2 · 5,0 är lika med 1.', 'Sant'),
                val('Vilken produkt är större än 40?', ['A 40 · 0,8', 'B 40 · 1', 'C 40 · 1,2'], 'C 40 · 1,2'),
                val('Ett positivt tal multipliceras med 1,3. Vad händer med talet?',
                    ['A Svaret blir större än talet.', 'B Svaret blir mindre än talet.', 'C Svaret blir lika med talet.'], 'A Svaret blir större än talet.'),
                val('Vilken produkt är mindre än 1?', ['A 1,3 · 0,8', 'B 1,1 · 0,9', 'C 1,2 · 1,1'], 'B 1,1 · 0,9') ]),
    g(R.felet, [].concat(fel('Ali räknar 1,3 · 1,1 = 14,3.', 'A', '1,3 · 1,1', 1.43), fel('Bea räknar 1,5 · 1,5 = 2,0.', 'B', '1,5 · 1,5', 2.25),
                         fel('Cia räknar 0,6 · 1,5 = 9.', 'A', '0,6 · 1,5', 0.9), fel('Dan räknar 2,1 · 0,5 = 0,05.', 'B', '2,1 · 0,5', 1.05),
                         fel('Eva räknar 1,6 · 1,2 = 1,92.', 'C', '1,6 · 1,2', 1.92)))
  ] };
  return { A: A, B: B };
})();
window.BLAD_K1_D6_DECIMAL = BLAD_K1_D6_DECIMAL;

// ============================================================
// ORKESTRERING – vilket blad ska visas?
// ============================================================
// Vid första besöket per blad (= sessionen): grundbladet.
// Vid alla besök därefter: slumpat blad (variant A "lugn").
// Knappen "Nytt blad" tvingar fram variant B "bred".
//
// "Besök" sparas i sessionStorage så att det är NY öppning av sidan
// (ny flik / efter stängning), oavsett tid. Inom samma session
// stannar bladet kvar även om eleven växlar flik.

var GENERATORER = {
  stora:       { gen: generera_BLAD_STORA,       grund: GRUND_BLAD_STORA },
  sma:         { gen: generera_BLAD_SMA,         grund: GRUND_BLAD_SMA },
  storasma:    { gen: generera_BLAD_STORASMA,    grund: GRUND_BLAD_STORASMA }
};

function harBesokt(sheetId){
  try{ return sessionStorage.getItem('besokt_' + sheetId) === '1'; }
  catch(e){ return false; }
}
function markeraBesokt(sheetId){
  try{ sessionStorage.setItem('besokt_' + sheetId, '1'); } catch(e){}
}

function byggSheet(sheetId, variant, kanVaraGrundblad){
  var rotEl = document.getElementById('sheet-' + sheetId);
  if(!rotEl) return;
  var def = GENERATORER[sheetId];
  var blad;
  if(def){
    if(kanVaraGrundblad && !harBesokt(sheetId)){
      // Första besöket: visa Joachims original
      blad = Object.assign({}, def.grund, {kanGenerera:true, genId:sheetId});
      markeraBesokt(sheetId);
    } else {
      // Återbesök eller manuellt "Nytt blad"
      blad = def.gen(variant || 'A');
      blad.kanGenerera = true;
      blad.genId = sheetId;
    }
  } else {
    // Problembladet – inget genererat ännu, kör grundet rakt av
    blad = GRUND_BLAD_PROBLEM;
  }
  bygg_blad(rotEl, blad);
}

byggSheet('stora',       'A', true);
byggSheet('sma',         'A', true);
byggSheet('storasma',    'A', true);
bygg_blad(document.getElementById('sheet-problem'), GRUND_BLAD_PROBLEM);

// Blad 1.1 Decimaltal större än 1: variant A och B, var sin yta (sidans blad-nav väljer).
['A', 'B'].forEach(function(v){
  var el = document.getElementById('sheet-decimal-' + v.toLowerCase());
  if(el) bygg_blad(el, BLAD_K1_D6_DECIMAL[v]);
});
