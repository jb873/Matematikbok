/* FAMILJ A · ARBETSSIDANS MOTOR — ak7-k1-d5-tiopotenser.html
   Byte-identiskt utbrutet (hela scriptet, logik orörd). Egen generation.
   UTFASAD 2026-12-08 (Joachim): d5 står i nytt format (blad-k1-d5-moment.js, blad-k1-d5-metod.js); ingen sida laddar
   filen längre. Kopiorna av d6:s blad (Stora tal, Små tal, Stora och små tal, Problemuppgifter) och deras oanvända
   generatorer är borttagna; originalen står i d6. */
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
  {id:'EDaUvrAVXy4', titel:'Multiplikation med 10, 100 och 1000', tag:'Föreläsning'}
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


// ===== DIVISION MED 10,100,1000 (flyttat från delkapitel 7) =====
function monsterDivTio_HelaPoten(){
  // 40/10, 750/100, 83/100 -> heltal / tiopotens
  var pot = gPick([10, 100, 1000]);
  // Välj täljare så att resultatet blir antingen heltal eller decimaltal med
  // 1-3 decimaler – aldrig orimligt
  var taljare;
  if(pot === 10) taljare = gRand(20, 99) + (Math.random() < 0.4 ? 0 : gRand(1,9)/10);
  else if(pot === 100) taljare = gRand(50, 990);
  else taljare = gRand(60, 9900);
  taljare = Math.round(taljare * 10) / 10;
  return {typ:'enkel', vansterText: gNum(taljare) + ' / ' + gNum(pot) + ' =',
          svar: Math.round((taljare/pot) * 1e6) / 1e6};
}
function monsterDivTio_DecimalPoten(){
  // 0,5/10, 5,5/100, 703,8/1000, 67/1000
  var pot = gPick([10, 100, 1000]);
  // täljare är decimaltal
  var heltal = gRand(0, 999);
  var dec = gRand(1, 99);
  var taljare = parseFloat(heltal + '.' + (dec < 10 ? '0'+dec : dec));
  taljare = Math.round(taljare * 100) / 100;
  return {typ:'enkel', vansterText: gNum(taljare) + ' / ' + gNum(pot) + ' =',
          svar: Math.round((taljare/pot) * 1e6) / 1e6};
}
function monsterDivTio_Lucka(){
  // 450/__ = 45  /  __ /10 = 55  /  25/__ = 0,25  /  ___ /100 = 2,5
  // Form: täljare/pot = svar – välj vilken som saknas
  var pot = gPick([10, 100, 1000]);
  var svar = gRand(2, 99);
  if(Math.random() < 0.4) svar = svar / 10; // decimalsvar ibland
  svar = Math.round(svar * 100) / 100;
  var taljare = Math.round(svar * pot * 100) / 100;
  var form = gPick(['taljare','namnare']);
  if(form === 'taljare'){
    // täljaren saknas
    return {typ:'lucka', text: '__ / ' + gNum(pot) + ' = ' + gNum(svar), svar: taljare};
  } else {
    // nämnaren saknas
    return {typ:'lucka', text: gNum(taljare) + ' / __ = ' + gNum(svar), svar: pot};
  }
}
function generera_BLAD_DIV10(variant){
  var g1, g2, g3;
  if(variant === 'B'){
    var alla = [monsterDivTio_HelaPoten, monsterDivTio_DecimalPoten];
    g1 = []; for(var i=0;i<4;i++) g1.push(gPick(alla)());
    g2 = []; for(var j=0;j<4;j++) g2.push(gPick(alla)());
  } else {
    g1 = [monsterDivTio_HelaPoten(), monsterDivTio_HelaPoten(),
          monsterDivTio_HelaPoten(), monsterDivTio_HelaPoten()];
    g2 = [monsterDivTio_DecimalPoten(), monsterDivTio_DecimalPoten(),
          monsterDivTio_DecimalPoten(), monsterDivTio_DecimalPoten()];
  }
  g3 = []; for(var k=0;k<4;k++) g3.push(monsterDivTio_Lucka());
  return {
    titel:'Division med 10, 100 och 1000',
    intro:'Räkna ut talen. När du är klar, tryck på Kontrollera.',
    grupper:[
      {rubrik:'Beräkna', rader: g1},
      {rubrik:'Beräkna', rader: g2},
      {rubrik:'Beräkna – vilket tal saknas?', rader: g3}
    ]
  };
}
var GRUND_BLAD_DIV10 = {
  titel:'Division med 10, 100 och 1000',
  intro:'Räkna ut talen. När du är klar, tryck på Kontrollera.',
  grupper:[
    {rubrik:'Beräkna', rader:[
      {typ:'enkel', vansterText:'40 / 10 =',  svar:4},
      {typ:'enkel', vansterText:'45 / 10 =',  svar:4.5},
      {typ:'enkel', vansterText:'750 / 100 =', svar:7.5},
      {typ:'enkel', vansterText:'83 / 100 =',  svar:0.83}
    ]},
    {rubrik:'Beräkna', rader:[
      {typ:'enkel', vansterText:'0,5 / 10 =',     svar:0.05},
      {typ:'enkel', vansterText:'5,5 / 100 =',    svar:0.055},
      {typ:'enkel', vansterText:'703,8 / 1000 =', svar:0.7038},
      {typ:'enkel', vansterText:'67 / 1000 =',    svar:0.067}
    ]},
    {rubrik:'Beräkna – vilket tal saknas?', rader:[
      {typ:'lucka', text:'450 / __ = 45',    svar:10},
      {typ:'lucka', text:'550 / __ = 55',    svar:10},
      {typ:'lucka', text:'25 / __ = 0,25',   svar:100},
      {typ:'lucka', text:'250 / __ = 2,5',   svar:100}
    ]},
    {rubrik:'Beräkna', rader:[
      {typ:'brak', taljare:'2,7 · 10', namnare:'1000', svar:0.027},
      {typ:'brak', taljare:'0,607 · 100', namnare:'10', svar:6.07},
      {typ:'brakLucka', taljare:'706 · __', namnare:'100 000', luckaPos:'taljare', hoger:'0,0706', svar:10},
      {typ:'brakLucka', taljare:'78 · 100', namnare:'__', luckaPos:'namnare', hoger:'7,8', svar:1000}
    ]}
  ]
};

// ===== TEST – blandat mult och div med 10, 100, 1000 =====
var GRUND_BLAD_TEST = {
  titel:'Test',
  intro:'Visa vad du kan. Här blandas multiplikation och division med 10, 100 och 1000.',
  grupper:[
    {rubrik:'Multiplikation', rader:[
      {typ:'enkel', vansterText:'100 · 4,5 =',  svar:450},
      {typ:'enkel', vansterText:'7,2 · 1000 =', svar:7200},
      {typ:'enkel', vansterText:'10 · 6,38 =',  svar:63.8},
      {typ:'enkel', vansterText:'0,25 · 100 =', svar:25}
    ]},
    {rubrik:'Division', rader:[
      {typ:'enkel', vansterText:'450 / 10 =',   svar:45},
      {typ:'enkel', vansterText:'6,7 / 100 =',  svar:0.067},
      {typ:'enkel', vansterText:'1200 / 1000 =',svar:1.2},
      {typ:'enkel', vansterText:'83 / 100 =',   svar:0.83}
    ]},
    {rubrik:'Vilket tal saknas?', rader:[
      {typ:'lucka', text:'__ · 3,4 = 340',  svar:100},
      {typ:'lucka', text:'56 / __ = 0,56',  svar:100},
      {typ:'lucka', text:'8,1 · __ = 8100', svar:1000},
      {typ:'lucka', text:'250 / __ = 25',   svar:10}
    ]}
  ]
};


var GENERATORER = {
  mult10: { gen: generera_BLAD_TIOPOTENSER, grund: GRUND_BLAD_TIOPOTENSER },
  div10:  { gen: generera_BLAD_DIV10,       grund: GRUND_BLAD_DIV10 }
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
  } else return;
  bygg_blad(rotEl, blad);
}

byggSheet('mult10', 'A', true);
byggSheet('div10',  'A', true);
bygg_blad(document.getElementById('sheet-test'), GRUND_BLAD_TEST);