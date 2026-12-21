/* momentsida.js — MOMENTSIDANS SKAL (doc/KONVENTIONER.md "Arbetssidan — moment-sida, horisont och uppgiftssida"),
   delat av delkapitlens momentsidor i det nya formatet. Utbrutet ur ak7/k3/d5-problemlosning-nyformat/index.html
   (Joachim 2026-11-21: "bara en flytt" — problemlösningen ser ut och fungerar som förut). Formgivningen:
   momentsida.css. Ramen (vänsterspalt, flikarna "Arbeta med området" / "Mina kunskaper") är NavRam (navram.js).

   Skalet äger det som är lika på varje momentsida: horisont-märket, de fällbara sektionerna, bladlistan och
   monteringen i ramen (momenten, UNDER dem Dagens träning + Test). Sidan äger VAD som visas: momenten, bladen,
   testen, och vad varje sektion innehåller.

   API:
     Momentsida.horisont(m, taxonomi, elevensAr)     märket för ett moment: m.ff → FF; m.nod → lövets relevans i
                                                     elevens årskurs (mal → årskursen, fordjupning → F; ett moment i
                                                     två årskurser), annars som utan; m.blad → härleds ur bladens
                                                     noder (lägsta årskurs; kärna om någon nod är kärna); annars
                                                     m.ar + m.roll.
     Momentsida.elevensAr(standard)                  elevens årskurs från ingången: ?ar=7|8|9 (t.ex. ?ar=8 från åk 8),
                                                     annars standard (sidans egen årskurs). Skalet minns den: bladens,
                                                     testens och metodträningens länkar får den som ?ar=.
     Momentsida.horisontLov(lov, elevensAr)          märket för ett löv på kartan och i metodträdet: samma regel som
                                                     för ett moment (lövets relevans i elevens år; annars lövets
                                                     årskurs och roll).
     Momentsida.horisontGrupp(löv, elevensAr)        märket för en grupp löv (en gren, ett moment med flera blad):
                                                     lägsta årskurs i elevens år; kärna om ett av de löven är kärna.
     Momentsida.horisontGren(löv, elevensAr)         märket för en gren på kartan och i metodträdet: elevens årskurs
                                                     om något löv är kärna i elevens år; R bara om alla löv är
                                                     repetition; annars F/FF efter löven som inte är repetition.
                                                     Grå löv (bara senare år) räknas inte; bara grå → FF.
     Momentsida.medRetur(href)                       länken med ?ar= och ?retur= (momentsidan med samma moment, samma
                                                     årskurs och sidans egen ?retur=, relativ från länkens sida); länken
                                                     själv relativ från momentsidan, som sidan skrev den.
     Momentsida.sektion(scen, rubrik, vidForstaOppning)   en fällbar sektion sist i scenen → { body, satt(öppen) }.
     Momentsida.sektionKommer(scen, rubrik)          en sektion som inte finns än: rubriken + "Kommer senare", inte klickbar.
     Momentsida.el(tagg, klass, text)                ett element.
     Momentsida.metodtraning(scen, data)             Metodträningens sektion med trädet (data: rot, kategorier, löv
                                                     med bankernas id). Utan löv: rubriken med "Kommer senare".
     Momentsida.montera({ vard, rubrik, moment, tester, testAdress, mina, utanTraning })
                                                     ramen: moment = [{ titel (html), kommer, valj }], tester =
                                                     [{ id, titel }] (författade; Test listar dem, inga → "Kommer
                                                     senare"), mina = ramens Mina kunskaper-vyer. utanTraning: true
                                                     → ingen rad för Dagens träning och Test (Plugg till prov,
                                                     Joachim 2026-11-30). Ger { scen, ram }.
   Ingen nätväg. */
(function(){
'use strict';

// Taxonomin bär ingen årskurs per nod, bara arskursRelevans {ak7:'mal', …}. Årskursen = första år med 'mal'.
function nod(tax, id){ return (tax || []).filter(function(n){ return n.id === id; })[0] || null; }
function arUrNod(n){
  var r = (n && n.arskursRelevans) || {};
  for(var a = 7; a <= 9; a++) if(r['ak' + a] === 'mal') return a;
  for(var b = 7; b <= 9; b++) if(r['ak' + b]) return b;
  return null;
}
/* ELEVENS ÅRSKURS FRÅN INGÅNGEN (Joachim 2026-12-19, horisont-märket alternativ B, punkt 1): en sida som delas av två
   årskurser (sjuans Förändring och Procentenheter, länkade från åk 8 med ?ar=8) märker momenten efter elevens år,
   inte efter ett fast satt år. Utan ?ar= gäller sidans egen årskurs. */
var AR_SIDA = null;   // elevens årskurs som sidan räknat fram (elevensAr), för länkarnas ?ar=
function elevensAr(standard){
  var a = parseInt(new URLSearchParams(location.search).get('ar'), 10);
  AR_SIDA = a >= 7 && a <= 9 ? a : standard;
  return AR_SIDA;
}
function horisont(m, tax, elevensAr){
  if(m.ff) return '<span class="hz hz-ff">FF</span>';
  var ar = m.ar, roll = m.roll;
  /* ETT MOMENT I TVÅ ÅRSKURSER (KONVENTIONER, HORISONT-BADGES): m.nod → lövets arskursRelevans i elevens år. 'mal' →
     kärna (elevens år), 'fordjupning' → F. Är lövet inte relevant det året: m.ar + m.roll som förut. */
  if(m.nod){
    var ln = nod(tax, m.nod), rel = ln && ln.arskursRelevans ? ln.arskursRelevans['ak' + elevensAr] : null;
    if(rel === 'mal') return badge(elevensAr, 'karna', elevensAr);
    if(rel === 'fordjupning') return badge(elevensAr, 'fordjupning', elevensAr);
  }
  if(m.blad) return horisontGrupp(m.blad.map(function(b){ return nod(tax, b.nod); }).filter(Boolean), elevensAr);
  return badge(ar, roll, elevensAr);
}
/* LÖVETS ÅRSKURS OCH ROLL I ELEVENS ÅR (en regel överallt, Joachim 2026-12-20): relevansen i elevens år först (mal →
   elevens år och kärna, fordjupning → elevens år och fördjupning), annars lövets årskurs (första år med mal, annars
   första relevanta år) och roll. */
function iElevensAr(n, elevensAr){
  var r = n && n.arskursRelevans ? n.arskursRelevans['ak' + elevensAr] : null;
  if(r === 'mal') return { ar: elevensAr, roll: 'karna' };
  if(r === 'fordjupning') return { ar: elevensAr, roll: 'fordjupning' };
  return { ar: arUrNod(n), roll: n && n.roll };
}
/* EN GRUPP LÖV (ett moment med flera blad, en gren på kartan eller i metodträdet): lägsta årskurs bland löven, i
   elevens år; bland löven med den årskursen kärna om något är kärna, annars det förstas roll. */
function horisontGrupp(lov, elevensAr){
  var e = (lov || []).filter(Boolean).map(function(n){ return iElevensAr(n, elevensAr); }).filter(function(x){ return x.ar; });
  if(!e.length) return '';
  var ar = Math.min.apply(null, e.map(function(x){ return x.ar; }));
  var lagsta = e.filter(function(x){ return x.ar === ar; });
  var roll = lagsta.some(function(x){ return x.roll === 'karna'; }) ? 'karna' : lagsta[0].roll;
  return badge(ar, roll, elevensAr);
}
/* GRENENS MÄRKE (Joachim 2026-12-21), kartan och metodträdet: ett löv som är kärna i elevens årskurs → elevens årskurs.
   R bara när alla löv är repetition. F och FF som förut: utan kärna i elevens år gäller gruppregeln på löven som inte
   är repetition (lägsta årskurs; elevens år → F, senare → FF).
   GRÅ LÖV (Joachim 2026-12-21): ett löv som inte gäller i elevens år (bara senare årskurser, grått "ej åk N" på kartan)
   räknas inte. Har grenen bara grå löv: FF. Annars regeln ovan på löven som gäller i elevens år. */
function graLov(n, elevensAr){
  var k = Object.keys((n && n.arskursRelevans) || {});
  return k.length > 0 && k.every(function(a){ return (parseInt(a.slice(2), 10) || 99) > elevensAr; });
}
function horisontGren(lov, elevensAr){
  var alla = (lov || []).filter(Boolean), galler = alla.filter(function(n){ return !graLov(n, elevensAr); });
  if(alla.length && !galler.length) return '<span class="hz hz-ff">FF</span>';
  var e = galler.map(function(n){ return iElevensAr(n, elevensAr); }).filter(function(x){ return x.ar; });
  if(!e.length) return '';
  if(e.some(function(x){ return x.ar === elevensAr && x.roll === 'karna'; })) return badge(elevensAr, 'karna', elevensAr);
  var ejR = e.filter(function(x){ return x.ar >= elevensAr; });
  if(!ejR.length) return badge(Math.min.apply(null, e.map(function(x){ return x.ar; })), 'karna', elevensAr);
  var ar = Math.min.apply(null, ejR.map(function(x){ return x.ar; }));
  var lagsta = ejR.filter(function(x){ return x.ar === ar; });
  return badge(ar, lagsta[0].roll, elevensAr);
}
/* KARTANS LÖV (Joachim 2026-12-20): samma regel som momentsidans, ingen egen för kartan. Lövet är momentets nod (m.nod:
   relevansen i elevens år); annars lövets årskurs (första år med 'mal', annars första relevanta år) och roll. */
function horisontLov(lov, elevensAr){
  if(!lov) return '';
  var e = iElevensAr(lov, elevensAr);
  return badge(e.ar, e.roll, elevensAr);
}
/* HORISONT-BADGEN (KONVENTIONER, nov 2026): doc-år = elevens + kärna → 7/8/9 (Nu); doc-år = elevens +
   fördjupning → F; doc-år > elevens → FF; doc-år < elevens → R. */
function badge(ar, roll, elevensAr){
  if(!ar) return '';
  if(ar > elevensAr) return '<span class="hz hz-ff">FF</span>';
  if(ar < elevensAr) return '<span class="hz hz-r">R</span>';
  if(roll === 'fordjupning') return '<span class="hz hz-f">F</span>';
  return '<span class="hz hz-nu">' + ar + '</span>';
}

function el(tagg, klass, text){ var e = document.createElement(tagg); if(klass) e.className = klass; if(text != null) e.textContent = text; return e; }

/* FÄLLBAR SEKTION (order 2026-11-21): rubriken fäller ut/in sektionens innehåll. Läget sparas INTE — vid
   inträde gäller öppen-värdet sidan sätter med satt(). vidForstaOppning körs första gången sektionen öppnas. */
function sektion(scen, rubrik, vidForstaOppning){
  var s = el('section', 'nf-sek'), h = el('h2', 'nf-sek-h'), kn = el('button', 'nf-fall');
  kn.type = 'button';
  var chev = el('span', 'nr-chev'); chev.setAttribute('aria-hidden', 'true');
  kn.appendChild(chev); kn.appendChild(document.createTextNode(rubrik)); h.appendChild(kn); s.appendChild(h);
  var body = el('div', 'nf-sek-body'); s.appendChild(body);
  var oppnad = false;
  function satt(o){
    kn.setAttribute('aria-expanded', o ? 'true' : 'false'); chev.textContent = o ? '▾' : '▸';
    body.hidden = !o; s.classList.toggle('is-stangd', !o);
    if(o && !oppnad){ oppnad = true; if(vidForstaOppning) vidForstaOppning(body); }
  }
  kn.addEventListener('click', function(){ satt(kn.getAttribute('aria-expanded') !== 'true'); });
  scen.appendChild(s);
  return { body: body, satt: satt };
}

/* SEKTION SOM INTE FINNS ÄN (Joachim 2026-11-21): rubriken med märket "Kommer senare" — ingen knapp, inget
   innehåll, inte klickbar. Samma märke som Dagens träning i ramen. SAMMA RUBRIK som de fällbara (Joachim 2026-11-24):
   samma utseende och samma linje — pilens plats står kvar (osynlig), och rubriken är bara inte klickbar. */
function sektionKommer(scen, rubrik){
  var s = el('section', 'nf-sek is-stangd is-kommer'), h = el('h2', 'nf-sek-h'), f = el('span', 'nf-fall is-av');
  var chev = el('span', 'nr-chev', '▸'); chev.setAttribute('aria-hidden', 'true');
  f.appendChild(chev); f.appendChild(document.createTextNode(rubrik)); f.appendChild(el('span', 'nf-chip soon', 'Kommer senare'));
  h.appendChild(f); s.appendChild(h); scen.appendChild(s);
  return s;
}

/* METODTRÄNING (KONVENTIONER "Arbetssidan", METODTRÄNING — Joachim 2026-11-24; flyttad ur d5:s momentsida och
   metodtraning.html). Rubriken fäller ut trädet: kartans komponent (KartaMotor) i en iframe med den delade sidan
   metodtrad.html bredvid den här filen. Sidan lämnar bara datan: { rot, kategorier: [{ id, namn, lov: [{ id, namn,
   bank, nod }] }], prefKey, … }. Ett löv med bank är klickbart och öppnar drillen som en EGEN SIDA (drill.html, hela
   fönstret, uppgiftssidans upplägg; Tillbaka = returAdress(): momentsidan med samma moment och Metodträning utfälld);
   ett löv utan bank står utan länk. Trädet visas i full höjd utan egen scroll: metodtrad.html sätter ramens höjd
   efter innehållet (Joachim 2026-11-24). Har inget löv en bank står Metodträning med "Kommer senare", på samma sätt
   som Test (Joachim 2026-11-24). Ger sektionen eller null. */
var TRAD_SIDA = (function(){
  var s = document.currentScript && document.currentScript.src;
  return s ? s.replace(/momentsida\.js(\?[^#]*)?(#.*)?$/, 'metodtrad.html') : 'metodtrad.html';
})();
var AKTUELLT = null, METOD_SEK = null;   // momentet som visas och dess Metodträning-sektion
function metodtraning(scen, data){
  // Ett löv med drill (generatordrillen, tillfälligt undantag B1 för kapitel 1, Joachim 2026-12-06) räknas som klickbart.
  var harBank = !!(data && (data.kategorier || []).some(function(k){ return (k.lov || []).some(function(l){ return !!(l.bank || l.drill); }); }));
  if(!harBank){ sektionKommer(scen, 'Metodträning'); METOD_SEK = null; return null; }
  var sek = sektion(scen, 'Metodträning', function(body){
    var trad = el('iframe', 'nf-trad'); trad.title = 'Metodträning';
    trad.setAttribute('scrolling', 'no');   // ingen egen scroll: höjden följer trädet (metodtrad.html)
    trad.__metod = data;            // läses av metodtrad.html (frameElement.__metod), också efter en retur
    trad.src = TRAD_SIDA; body.appendChild(trad);
  });
  METOD_SEK = sek;
  return sek;
}
/* TILLBAKA FRÅN DRILLEN: momentsidan med samma moment (?moment=<id>) och Metodträning utfälld (?metod=1); sidans
   egen ?retur= (vart momentsidans Tillbaka leder) följer med. Läses av metodtrad.html när ett löv öppnas. */
function returAdress(){
  var u = new URL(location.href), p = new URLSearchParams(), r = u.searchParams.get('retur');
  if(AKTUELLT) p.set('moment', AKTUELLT);
  p.set('metod', '1');
  if(AR_SIDA) p.set('ar', String(AR_SIDA));   // samma årskurs tillbaka (Joachim 2026-12-20)
  if(r) p.set('retur', r);
  u.hash = ''; u.search = '?' + p.toString();
  return u.href;
}

/* ÅRSKURS OCH RETUR I LÄNKARNA (Joachim 2026-12-20, efter 99ff0ce, punkt 2): blad, test och metodträning som öppnas
   från en momentsida får ?ar= (elevens årskurs) och ?retur= med i länken. Retur = momentsidan med samma moment, samma
   årskurs och sidans egen ?retur= (vart momentsidans Tillbaka leder), relativ från länkens sida — uppgiftssidan,
   bokens och drillens Tillbaka godtar bara relativa adresser (Arbetsyta.retur). En retur länken redan bar (t.ex.
   terminsprovets index.html?moment=…) ersätts av den här, som säger samma sak och dessutom bär årskursen. */
function egenAdress(){
  var u = new URL(location.href), p = new URLSearchParams(), r = u.searchParams.get('retur');
  if(AKTUELLT) p.set('moment', AKTUELLT);
  if(AR_SIDA) p.set('ar', String(AR_SIDA));
  if(r) p.set('retur', r);
  u.hash = ''; u.search = p.toString() ? '?' + p.toString() : '';
  return u;
}
function relativ(fran, till){   // till relativt fran:s mapp (samma ursprung)
  var a = fran.pathname.split('/'), b = till.pathname.split('/');
  a.pop();   // fran:s fil
  var i = 0; while(i < a.length && i < b.length - 1 && a[i] === b[i]) i++;
  var upp = []; for(var j = i; j < a.length; j++) upp.push('..');
  return upp.concat(b.slice(i)).join('/') + till.search;
}
function medRetur(href){
  var u; try { u = new URL(href, location.href); } catch(e){ return href; }
  if(u.origin !== location.origin) return href;
  if(AR_SIDA) u.searchParams.set('ar', String(AR_SIDA));
  u.searchParams.set('retur', relativ(u, egenAdress()));
  return relativ(new URL(location.href), u);   // relativ som sidans egen länk (grindarna läser länkens form)
}
/* Länkarna (a.nf-blad: bladen, stöddokumentet, böckerna och testen) rättas när sidan ritar in dem i scenen — sidorna
   bygger sina länkar själva, skalet lägger till årskursen och returen. */
function rattaLankar(rot){
  var a = rot.matches && rot.matches('a.nf-blad[href]') ? [rot] : [];
  if(rot.querySelectorAll) a = a.concat([].slice.call(rot.querySelectorAll('a.nf-blad[href]')));
  a.forEach(function(x){ var h = x.getAttribute('href'), n = medRetur(h); if(n !== h) x.setAttribute('href', n); });
}

/* TEST (KONVENTIONER "Arbetssidan", TEST — Joachim 2026-11-24; flyttad ur d5:s momentsida). Joachims författade
   test, listade här och öppnade på uppgiftssidan (?test=<id>). Aldrig länkar till gamla test eller provbyggaren.
   tester = [{ id, titel }]. */
function visaTester(scen, tester, adress){
  scen.innerHTML = '';
  var s = el('section', 'nf-sek'); s.appendChild(el('h2', 'nf-sek-h', 'Test'));
  var l = el('div', 'nf-lista');
  tester.forEach(function(t){
    var a = el('a', 'nf-blad'); a.href = (adress || 'uppgift.html?test=') + encodeURIComponent(t.id);
    // Märket FRAMFÖR namnet, som på momenten (t.marke = sidans horisont-märke, t.ex. F för ett fördjupningstest).
    if(t.marke) a.insertAdjacentHTML('beforeend', t.marke);
    a.appendChild(el('span', null, t.titel)); l.appendChild(a);
  });
  s.appendChild(l); scen.appendChild(s);
}

/* VÄNSTERSPALTEN, moment-först: momenten, och UNDER dem Dagens träning + Test. Dagens träning är inte byggd
   för något delkapitel ännu — den står utan länk, med "Kommer senare". Vyerna byggs i #scener och flyttas in i
   ramens ytor (samma mönster som piloten ak7/k1/d1). */
function montera(o){
  var scen = document.getElementById('scen-moment');
  // TEST: sidans författade test (o.tester), listade av skalet. Inga test → "Kommer senare".
  var tester = (o.tester || []).filter(function(t){ return t && t.id; });
  var visaTest = tester.length ? function(){ AKTUELLT = null; METOD_SEK = null; visaTester(scen, tester, o.testAdress); } : null;
  // MOMENTEN: skalet minns vilket som visas (m.id, annars m<nr>) — för ?moment= och drillens Tillbaka.
  var momentId = (o.moment || []).map(function(m, i){ return m.id || ('m' + (i + 1)); });
  var varianter = (o.moment || []).map(function(m, i){
    var c = {}; Object.keys(m).forEach(function(k){ c[k] = m[k]; });
    if(m.valj) c.valj = function(){ AKTUELLT = momentId[i]; METOD_SEK = null; return m.valj.apply(this, arguments); };
    return c;
  });
  rattaLankar(scen);
  if(window.MutationObserver) new MutationObserver(function(lista){
    lista.forEach(function(m){ [].forEach.call(m.addedNodes, function(n){ if(n.nodeType === 1) rattaLankar(n); }); });
  }).observe(scen, { childList: true, subtree: true });
  var ram = window.NavRam && window.NavRam.montera({
    vard: o.vard,
    arbeta: [ { rubrik: o.rubrik, grupper: [
      { rubrik: null, varianter: varianter }
    ].concat(o.utanTraning ? [] : [
      /* Test utan författade test (Joachim 2026-11-24): samma rad som Dagens träning — märket, ingen länk.
         Med o.utanTraning (Joachim 2026-11-30: "inget Kommer senare för sådant som inte är planerat") finns raden inte. */
      { rubrik: null, varianter: [ { titel: 'Dagens träning<span class="nf-chip soon">Kommer senare</span>', kommer: true },
                                   visaTest ? { titel: 'Test', valj: visaTest }
                                            : { titel: 'Test<span class="nf-chip soon">Kommer senare</span>', kommer: true } ] }
    ]) } ],
    mina: o.mina,
    niva: null
  });
  if(ram){
    scen.classList.add('is-on'); ram.ytaArbeta.appendChild(scen);
    (o.mina || []).forEach(function(v){ var e = document.getElementById(v.vy); if(e) ram.ytaMina.appendChild(e); });
    var hall = document.getElementById('scener'); if(hall) hall.remove();
  }
  /* ?moment=<id> öppnar det momentet (uppgiftssidans och drillens Tillbaka leder dit); ?metod=1 fäller ut dess
     Metodträning och visar den. Utan parametrarna som förut. */
  try {
    var q = new URLSearchParams(location.search), mid = q.get('moment'), ix = momentId.indexOf(mid);
    if(ix >= 0 && o.moment[ix].valj && !o.moment[ix].kommer && AKTUELLT !== mid){
      var rader = document.querySelectorAll('.nr-rad'); if(rader[ix] && !rader[ix].disabled) rader[ix].click();
    }
    if(q.get('metod') === '1' && METOD_SEK){
      METOD_SEK.satt(true);
      var sekEl = METOD_SEK.body.parentNode;
      setTimeout(function(){ var r = document.documentElement, sb = r.style.scrollBehavior; r.style.scrollBehavior = 'auto';
        sekEl.scrollIntoView({ block: 'start' }); r.style.scrollBehavior = sb; }, 0);
    }
  } catch(e){}
  return { scen: scen, ram: ram };
}

window.Momentsida = { horisont: horisont, horisontLov: horisontLov, horisontGrupp: horisontGrupp, horisontGren: horisontGren, badge: badge, elevensAr: elevensAr, sektion: sektion,
                      sektionKommer: sektionKommer, el: el, montera: montera, metodtraning: metodtraning,
                      returAdress: returAdress, medRetur: medRetur, ar: function(){ return AR_SIDA; } };
})();
