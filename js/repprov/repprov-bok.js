/* repprov-bok.js — REPETITIONSPROVET I BOKSKALET (window.RepprovBok), Joachim 2026-12-05.

   Bokskalet (js/bok/bok.js, en kopia av Fysikbokens, fryst 2026-10-31) bär provet: uppslagen, sidbrytningen,
   bläddringen och rälen bredvid boken. bok.js ändras inte. Det provet behöver utöver det byggs här, utanför motorn:
     - blocktyperna (Bok.blocktyp): innehållet med provets moment, uppgiften, resultatets två sidor;
     - startuppslaget: provets namn, upplägget och Starta testet på bokens första sida (innehållssidan, där bokens
       egen förteckning döljs), och provets innehåll på sidan bredvid;
     - Avsluta provet i rälen, med bekräftelsen; rättningen vid avslut (Repprov.avsluta);
     - hubben (läsbokens delkapitelsida) döljs: sidan öppnar boken direkt, och Stäng leder tillbaka till kapitelsidan;
     - keypaden (AK8_UI, samma som provbyggarens), hel och upplåst, nederst på uppslagets andra sida.

   Sidan: RepprovBok.oppna({ prov: '<id>', tillbaka: '<kapitelsidan>' }), och innehall/prov.js bredvid sidan:
   Med vaxel: [{ b: 'A', href, aktiv }, …] (terminsprovets böcker, Joachim 2026-12-10) står växeln Bok A / Bok B i
   rälen under provets namn (och i topplisten på smal skärm): bladens växel i utseendet, en länk per variant (egen
   klass, rp-vaxel-knapp: grindarna klickar .blad-nav-btn för att byta blad på sidan, och en länk lämnar sidan).
   ALGEBRAN (Joachim 2026-12-11): radrutan för deluppgifter med rader (raderDel), figuren (figur), uppgiftens text som
   stycke (introEl) och provets bokstäver på knappsatsen (keypadBokstaver).
   Med start: 'terminsprov' (Joachim 2026-12-11, N20) står terminsprovets egen text på startuppslaget
   (TEXT.startTerminsprov) i stället för repetitionsprovets.
   Med direkt: true (Terminsprovet, Joachim 2026-12-11) startas en bok som inte är gjord när den öppnas (rutor och
   faktorträd öppna utan "Starta testet"), och resultatsidan har "Avsluta och rätta" under ett pågående försök.
   TALUPPFATTNING BOK 1 v2 (Joachim 2026-12-11): ordsvaret (d.ord, textruta med bokstäver), markera (d.markera, bladens
   valruta med flera rätta) och rutor i valfri ordning (d.valfriOrdning); talföljdens tal har rutornas mellanrum.
   Bok.niva('prov', RepprovBok.bokdata()). Se ak7/k3/repetition-taluppfattning/. */
(function(){
'use strict';

var def = null, cfg = null, app = null, startEl = null, resV = null, resH = null;
var uppgiftEl = {};          // blockets id → { el, rutor: [{ del, inps: [input, …] | trad }] }
var postAv = {}, poster = []; // delens nyckel → blockets id; blocken med uppgifter i bokens ordning
var avslutaKnappar = [], railText = null, dialog = null;

function h(tag, attr){
  var el = document.createElement(tag);
  if(attr) Object.keys(attr).forEach(function(k){
    var v = attr[k];
    if(v == null || v === false) return;
    if(k === 'text') el.textContent = v;
    else if(k === 'html') el.innerHTML = v;
    else if(k.slice(0, 2) === 'on') el.addEventListener(k.slice(2), v);
    else el.setAttribute(k, v === true ? '' : v);
  });
  (function lagg(c){
    if(c == null || c === false) return;
    if(Array.isArray(c)) return c.forEach(lagg);
    el.appendChild(typeof c === 'string' || typeof c === 'number' ? document.createTextNode(String(c)) : c);
  })([].slice.call(arguments, 2));
  return el;
}
/* ELEVTEXTEN: allt eleven läser i provets ram står här, i fält som elevtext-låset ser (verktyg/elevtext-grind.js).
   {n}, {p}, {tid} och liknande fylls i. Provets egna uppgifter står i provets data. */
var TEXT = {
  start:      { intro: 'Ett test för att repetera äldre moment. Du räknar själv — det finns ingen kontrollknapp på vägen. Tryck på <strong>Avsluta</strong> när du är klar, då rättas testet.' },
  startTerminsprov: { intro: 'Öva inför terminsprovet. Skriv dina uträkningar i rutorna. Provet rättas när du avslutar.' },
  upplagg:    { etikett: '{n} uppgifter · {p} poäng' },
  raknareAv:  { etikett: 'Miniräknare: <strong>av</strong> — huvudräkning' },
  raknarePa:  { etikett: 'Miniräknare: <strong>på</strong>' },
  sparr:      { intro: 'Du kan göra testet igen <strong>{tid}</strong>.' },
  starta:     { titel: 'Starta testet' },
  fortsatt:   { titel: 'Fortsätt testet' },
  visaRes:    { titel: 'Visa resultatet' },
  innehall:   { rubrik: 'Innehåll' },
  antal:      { etikett: '{n} uppg' },
  rail:       { rubrik: 'Repetition' },
  railUppg:   { etikett: 'Uppgift {upg} av {n}' },
  avsluta:    { titel: 'Avsluta provet' },
  avslutaSist: { titel: 'Avsluta och rätta' },      // sist i boken, i direktläget (Terminsprovet, Joachim 2026-12-11)
  dialog:     { rubrik: 'Är du klar med testet?', intro: 'När du avslutar rättas provet. Du kan inte ändra dina svar efteråt.' },
  nej:        { titel: 'Nej, fortsätt' },
  ja:         { titel: 'Ja, avsluta och rätta' },
  resultat:   { rubrik: 'Resultat · {namn}', titel: 'Klart!' },
  poang:      { etikett: ' / {max} poäng' },
  trana:      { intro: 'Du behöver träna mer på: ' },
  ochOrd:     { etikett: ' och ' },
  allaGrona:  { intro: 'Du har full poäng på alla moment.' },
  ingetRes:   { intro: 'Resultatet visas här när du har avslutat testet.' },
  tranaKnapp: { titel: 'Träna på detta i dagens uppgift →' },
  tillbaka:   { etikett: '← Tillbaka' },             // drillens väg tillbaka till resultatet (retur_txt, som metodträningens)
  perMoment:  { rubrik: 'Poäng per moment' },
  exempelRuta: { rubrik: 'Exempel' },
  nyRad:      { titel: '+ Ny rad' },                 // samma knapp som ekvationssidans (EKV_TEXT.nyRad)
  rad:        { etikett: 'rad i lösningen' },
  // EFTER AVSLUT (A9, Joachim 2026-12-11): ekvationssidans besked under raderna, samma text som där (EKV_TEXT i
  // ekvationer-balans.js, som inte laddas här: den monterar en egen knappsats). Övriga besked: EkvRattare.beskedText.
  figurNr:    { etikett: 'figur {n}' },              // stickfigurens bildtext, som bladens (SvgMonster.treForsta)
  radKlar:    { titel: '✓ Löst!' },                    // EKV_TEXT.klar
  radFel:     { hint: 'Någon rad har inte samma värde på båda sidor – den är rödmarkerad.' },   // EKV_TEXT.fel
  radPagang:  { hint: 'De ifyllda raderna stämmer. Fortsätt tills variabeln står ensam i vänsterledet.' },   // EKV_TEXT.pagang
  radForFa:   { hint: 'Skriv ut varje steg: först operationen i båda leden, sedan resultatet.' }    // EKV_TEXT.forFa (läget utskriven)
};
function fyll(t, v){ return String(t).replace(/\{(\w+)\}/g, function(m, k){ return v && v[k] != null ? v[k] : m; }); }
var ROMERSK = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
// Talen i texten står som i datan (innehållsfilen); tusentalens mellanrum blir hårda, så att "1 000" inte bryts.
// Mellanrummen kring tecknen och de staplade bråken (K-G, K-H) sätter bladens AK8_UI.mattextUt, se mt().
function mattext(s){ return String(s == null ? '' : s).replace(/(\d) (?=\d{3}(?!\d))/g, '$1 '); }
function mt(el){ if(el && window.AK8_UI && AK8_UI.mattextUt) AK8_UI.mattextUt(el); return el; }

/* ---------- Bokens innehåll ---------- */

// Avsnitten: innehållet (sidan bredvid startsidan), ett avsnitt per moment i följd, och resultatet sist.
function bokdata(){
  var avsnitt = [{ id: 'provets-innehall', titel: 'Innehåll', numrerad: false,
    block: [{ typ: 'repprov-innehall', id: 'rp-innehall' }] }];
  var forra = null, k = 0;
  postAv = {}; poster = [];
  def.uppgifter.forEach(function(u){
    // AVSNITTET (åk 8 Procent bok 4, 2026-12-14): en uppgift vars delar har löv i olika moment står under sitt eget
    // avsnitt (innehållsfilens rubrik); poängen räknas ändå per dels moment (Repprov.delMoment)
    var mk = u.avsnitt || Repprov.momentAv(def, u);
    if(!forra || forra.lov !== mk){
      forra = { id: 'moment-' + (++k), titel: u.avsnitt || Repprov.momentRubrik(def, mk), lov: mk, block: [] };
      avsnitt.push(forra);
    }
    // Flera faktorträd står ett per block, så att bokskalet kan vända sida mellan dem (ett träd är högt)
    // Raderna (algebran, 2026-12-11) står också en del per block: varje radruta är hög och kan växa
    // Problemlösningens blad (2026-12-15) likaså: ett problem per block
    var trad = u.delar.filter(function(d){ return d.typ === 'faktortrad'; }).length > 1 || (u.delar.length > 1 && u.delar.some(function(d){ return d.rader || d.prob; }));
    var alla = u.delar.map(function(d, i){ return i; });
    (trad ? alla.map(function(i){ return [i]; }) : [alla]).forEach(function(g, j){
      var id = 'rp-u' + u.nr + (j ? '-' + j : '');
      g.forEach(function(i){ postAv[u.delar[i].nyckel] = id; });
      poster.push({ id: id, nr: u.nr, nycklar: g.map(function(i){ return u.delar[i].nyckel; }) });
      forra.block.push({ typ: 'repprov-uppgift', id: id, nr: u.nr, delar: g });
    });
  });
  avsnitt.push({ id: 'resultat', titel: 'Resultat', numrerad: false, till: 'vanster',
    block: [{ typ: 'repprov-resultat-vanster', id: 'rp-res-v' }, { typ: 'sidbrytning' }, { typ: 'repprov-resultat-hoger', id: 'rp-res-h' }] });
  avsnitt.forEach(function(a){ delete a.lov; });
  return { avsnitt: avsnitt };
}

function innehall(){
  var mom = [], forra = null;
  def.uppgifter.forEach(function(u){
    var mk2 = u.avsnitt || Repprov.momentAv(def, u);
    if(!forra || forra.lov !== mk2){ forra = { lov: mk2, namn: u.avsnitt || Repprov.momentRubrik(def, mk2), antal: 0, forsta: u.nr }; mom.push(forra); }
    forra.antal++;
  });
  return h('div', { class: 'rp-innehall' },
    h('h2', { class: 'rp-innehall-rubrik', text: TEXT.innehall.rubrik }),
    h('ol', { class: 'rp-toc' }, mom.map(function(m, i){
      return h('li', null,
        h('span', { class: 'rp-toc-nr', text: ROMERSK[i + 1] || String(i + 1) }),
        h('span', { class: 'rp-toc-namn', text: m.namn }),
        h('span', { class: 'rp-toc-antal', text: fyll(TEXT.antal.etikett, { n: m.antal }) }));
    })));
}

/* Svarsrutan växer med innehållet (K-E): bladens grow (AK8_UI.vaxMedGolv, CSS-måttet som golv). Provets ruta har
   border-box med inre marginal, och grow räknar med bladens rutor — det som ändå sticker ut läggs till, så att
   inget av svaret klipps. En ruta som inte syns mäts inte (den växer när uppslaget visas). */
function vaxa(inp){
  if(!window.AK8_UI || inp.__brakCell || !inp.getBoundingClientRect().width) return;   // en bråkcells ruta är dold
  AK8_UI.vaxMedGolv(inp);
  for(var i = 0; i < 2 && inp.scrollWidth > inp.clientWidth; i++)
    inp.style.width = Math.ceil(inp.getBoundingClientRect().width + inp.scrollWidth - inp.clientWidth + 2) + 'px';
}

/* BRÅK I RUTAN (format A, Joachim 2026-12-10, nattorder del 4): bråkknappen gör rutan till bladens uttryckscell med
   ett staplat bråk (AK8_UI.brakIRuta, samma som bladens "Divisionsknappen"); fler bråk, och k2 d7:s staplade bråk
   med bråk i täljare och nämnare, byggs med samma knapp i cellen (bladens keypad). Provet sparar cellens text med
   bråken inom hakparentes (serialisera: [3/4] + [1/6], blandad form 2[1/3], [([3/4])/([1/2])]) och bygger cellen
   igen ur den (byggCell), så att ett sparat svar står staplat när eleven kommer tillbaka och efter avslut. Kärnan
   läser formatet (Repprov, BRÅK I RUTAN). */
function brakSida(x){ x = String(x).trim(); return /[+\-−–·*\/:\s\[]/.test(x.replace(/^[−-]\d+(?:[.,]\d+)?$/, '0')) ? '(' + x + ')' : x; }
function serialisera(expr){
  var s = '';
  [].forEach.call(expr.children, function(ch){
    if(ch.classList.contains('ak8-exprtxt')) s += ch.value;
    else if(ch.classList.contains('ovn-brak') && ch.querySelector('.ak8-frt'))
      s += '[' + brakSida(ch.querySelector('.ak8-frt').value) + '/' + brakSida(ch.querySelector('.ak8-frn').value) + ']';
    else if(ch.classList.contains('ak8-pot')){   // POTENSER I RUTAN: basen och exponenten upphöjd (2³, 10⁻³)
      var e = ch.querySelector('.ak8-pexp').value;
      s += ch.querySelector('.ak8-pbase').value + (String(e).trim() ? upphojd(e) : '');
    }
    else if(ch.classList.contains('ovn-kbrak')){
      var topp = ch.querySelector('.ovn-kbrak-topp .ak8-expr'), botten = ch.querySelector('.ovn-kbrak-botten .ak8-expr');
      s += '[(' + (topp ? serialisera(topp) : '') + ')/(' + (botten ? serialisera(botten) : '') + ')]';
    }
  });
  return s;
}
// Rutans svar: cellens text, eller rutans; en cell utan något ifyllt är en tom ruta
function rutansSvar(inp){
  if(!inp.__brakCell) return inp.value.trim();
  var s = serialisera(inp.__brakCell).trim();
  return s.replace(/[\s\[\]\/()]/g, '') ? s : '';
}
// Den sparade texten tolkad: [text, bråk, text, …]; ett bråk är { t: [...], n: [...] } med samma slags lista
function tolka(s){
  var ut = [''], i = 0;
  while(i < s.length){
    if(s.charAt(i) !== '['){ ut[ut.length - 1] += s.charAt(i++); continue; }
    var dj = 0, j = i;
    for(; j < s.length; j++){ if(s.charAt(j) === '[') dj++; else if(s.charAt(j) === ']' && !--dj) break; }
    if(j >= s.length){ ut[ut.length - 1] += s.slice(i).replace(/[\[\]]/g, ''); break; }
    var inre = s.slice(i + 1, j), k = -1, b = 0, p = 0;
    for(var x = 0; x < inre.length && k < 0; x++){
      var c = inre.charAt(x);
      if(c === '[') b++; else if(c === ']') b--; else if(c === '(') p++; else if(c === ')') p--;
      else if(c === '/' && !b && !p) k = x;
    }
    if(k < 0) ut[ut.length - 1] += inre.replace(/[\[\]]/g, '');
    else ut.push({ t: tolkaSida(inre.slice(0, k)), n: tolkaSida(inre.slice(k + 1)) }, '');
    i = j + 1;
  }
  return ut;
}
function tolkaSida(x){ x = x.trim(); var m = /^\((.*)\)$/.exec(x); return tolka(m ? m[1] : x); }
function enkel(lista){ return lista.length === 1; }   // bara text: täljare eller nämnare i ett vanligt bråk
/* POTENSER I RUTAN (Joachim 2026-12-13, Terminsprov åk 8: "Upphöjt tal: en knapp som bråkknappen (åttans potensruta)").
   Potensknappen gör rutan till bladens uttryckscell med åttans potensruta (.ak8-pot: basen och exponenten i <sup>, som
   AK8_UI:s potHTML), som bråkknappen gör med bråket (AK8_UI.brakIRuta). Talet närmast före markören (eller en parentes,
   (−2)) blir basen och markören står i exponenten; står inget tal före står markören i basen. Ett räknetecken i
   exponenten (utom ett minus först, 10⁻³) leder tillbaka till raden efter potensen. Svaret sparas med exponenten
   upphöjd (2³, 10⁻³; ett uttryck i exponenten som ^(…)) och byggs igen ur texten (sattSvar, potDela). Bara i ett prov
   med potenser (def.potenser); i andra prov gör knappen som förut. Kärnan läser formatet (Repprov, POTENSER I RUTAN). */
var UPPHOJ = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻', '−': '⁻' };
var NEDSATT = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '−' };
function upphojd(e){ e = String(e).replace(/\s/g, ''); return /^[−-]?\d+$/.test(e) ? e.split('').map(function(c){ return UPPHOJ[c]; }).join('') : '^(' + e + ')'; }
function potNod(bas, exp){
  var sup = document.createElement('sup'); sup.appendChild(textRuta(exp, 'ak8-in-sm ak8-pexp'));
  var p = cellEl('span', 'pot ak8-pot', [textRuta(bas, 'ak8-in-sm ak8-pbase'), sup]);
  p.setAttribute('data-byggd', '1');
  return p;
}
// En sparad texts potenser som egna delar: "2³ + 6" → ['', { pot: ['2', '3'] }, ' + 6']
function potDela(lista){
  if(!def || !def.potenser) return lista;
  var ut = [];
  lista.forEach(function(x){
    if(typeof x !== 'string'){ ut.push(x); return; }
    var re = /(\([^()]*\)|\d+(?:[,.]\d+)?)(?:([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)|\^\(([^()]*)\))/g, sist = 0, m, bit = '';
    while((m = re.exec(x))){
      bit += x.slice(sist, m.index);
      if(typeof ut[ut.length - 1] === 'string') ut[ut.length - 1] += bit; else ut.push(bit);
      ut.push({ pot: [m[1], m[2] != null ? m[2].split('').map(function(c){ return NEDSATT[c]; }).join('') : m[3]] });
      bit = ''; sist = m.index + m[0].length;
    }
    bit += x.slice(sist);
    if(typeof ut[ut.length - 1] === 'string') ut[ut.length - 1] += bit; else ut.push(bit);
  });
  return ut;
}
// Fokus till en ruta i cellen; knappsatsen följer fokus (bindKeypad lyssnar på focusin), också där webbläsaren inte
// skickar focusin (ett fönster utan fokus)
function fokusera(r){
  var fick = false, l = function(){ fick = true; };
  r.addEventListener('focusin', l); r.focus({ preventScroll: true }); r.removeEventListener('focusin', l);
  if(!fick) r.dispatchEvent(new FocusEvent('focusin', { bubbles: true }));
}
function cellVidd(r){ r.style.width = (Math.max(2, String(r.value).length) + 1.2) + 'ch'; }
// Potensknappen (bindKeypad:s byggare): true när knappen är omhändertagen
function potensKnapp(akt){
  if(!akt || akt.tagName !== 'INPUT' || akt.disabled) return false;
  if(akt.closest('.ak8-pot')) return true;                     // i potensen: ingen potens i potensen
  var txt = akt;
  if(!akt.closest('.ak8-expr')){
    if(!akt.classList.contains('rp-in') || akt.classList.contains('rp-in-ord') || !window.AK8_UI || !AK8_UI.brakIRuta) return false;
    if(!AK8_UI.brakIRuta(akt) || !akt.__brakCell) return false;
    // brakIRuta:s cell (text, bråk, text) blir texten ensam: potensen läggs in nedan
    var cell = akt.__brakCell, br = cell.querySelector('.ovn-brak');
    if(br.nextElementSibling) br.nextElementSibling.remove();
    br.remove();
    txt = cell.firstElementChild;
  }
  if(!txt.classList.contains('ak8-exprtxt')) return false;     // i ett bråk: bladens egen potens (insertWidget)
  var v = txt.value.replace(/\s+$/, ''), m = /(\([^()]*\)|\d+(?:[,.]\d+)?)$/.exec(v);
  var bas = m ? m[1] : '';
  txt.value = m ? v.slice(0, v.length - bas.length) : txt.value;
  var pot = potNod(bas, ''), efter = textRuta('', 'ak8-exprtxt');
  txt.parentNode.insertBefore(pot, txt.nextSibling);
  pot.parentNode.insertBefore(efter, pot.nextSibling);
  [txt, efter, pot.querySelector('.ak8-pbase'), pot.querySelector('.ak8-pexp')].forEach(cellVidd);
  fokusera(bas ? pot.querySelector('.ak8-pexp') : pot.querySelector('.ak8-pbase'));
  txt.dispatchEvent(new Event('input', { bubbles: true }));    // cellen synkar och provet sparar
  return true;
}
function cellEl(tag, klass, barn){ var e = document.createElement(tag); e.className = klass; (barn || []).forEach(function(b){ e.appendChild(b); }); return e; }
function textRuta(v, klass){ var i = cellEl('input', 'ak8-in ' + klass); i.setAttribute('inputmode', 'text'); i.setAttribute('autocomplete', 'off'); i.value = v; return i; }
// bladens bråkmarkup (AK8_UI fracHTML, och brakDar:s komplexa bråk)
function brakNod(b){
  if(enkel(b.t) && enkel(b.n))
    return cellEl('span', 'ovn-brak', [cellEl('span', 'ovn-brak-taljare', [textRuta(b.t[0], 'fr-ruta ak8-frt')]),
      cellEl('span', 'ovn-brak-strecket'), cellEl('span', 'ovn-brak-namnare', [textRuta(b.n[0], 'fr-ruta ak8-frn')])]);
  var sida = function(lista){ var e = cellEl('span', 'ak8-expr ak8-kbsub'); foljd(lista, true).forEach(function(n){ e.appendChild(n); }); return e; };
  var kb = cellEl('span', 'ovn-kbrak', [cellEl('span', 'ovn-kbrak-topp', [sida(b.t)]), cellEl('span', 'ovn-kbrak-streck'), cellEl('span', 'ovn-kbrak-botten', [sida(b.n)])]);
  kb.setAttribute('data-byggd', '1');
  return kb;
}
// En lista som noder: text, bråk, text … (i ett komplext bråks sida: ingen tom text före det första bråket)
function foljd(lista, iSida){
  var ut = [];
  lista.forEach(function(x, i){
    if(typeof x === 'string'){ if(x || !iSida || i > 0 || lista.length === 1) ut.push(textRuta(x, 'ak8-exprtxt')); }
    else if(x.pot) ut.push(potNod(x.pot[0], x.pot[1]));
    else { var n = brakNod(x); if(iSida) n.setAttribute('data-byggd', '1'); ut.push(n); }
  });
  return ut;
}
function cellBort(inp){
  var cell = inp.__brakCell; if(!cell) return;
  inp.setAttribute('style', inp.__stilFore || ''); if(!inp.getAttribute('style')) inp.removeAttribute('style');
  inp.removeAttribute('tabindex'); inp.__brakCell = null; cell.remove();
}
// Rutan med ett sparat svar: en cell med staplade bråk om svaret har bråk, annars rutans text
function sattSvar(inp, v){
  v = v == null ? '' : String(v);
  if(inp.__brakCell && rutansSvar(inp) === v) return;
  cellBort(inp);
  var lista = potDela(v.indexOf('[') < 0 ? [v] : tolka(v));
  if(lista.length < 3 || !window.AK8_UI || !AK8_UI.brakIRuta){ inp.value = lista.length < 3 ? lista[0] : v.replace(/[\[\]]/g, ''); return; }
  inp.value = lista[0];
  inp.__bygger = true;                  // cellen synkar rutan när den byggs: det sparar inget
  try { AK8_UI.brakIRuta(inp); } finally { inp.__bygger = false; }
  var cell = inp.__brakCell; if(!cell) return;
  // cellen är text, bråk, text: det första bråket och texten efter det byts mot det sparade
  var forst = cell.querySelector(':scope > .ovn-brak'), efter = forst.nextElementSibling;
  var noder = foljd(lista.slice(1));
  noder.forEach(function(n, i){ if(i && n.classList.contains('ovn-brak')) n.setAttribute('data-byggd', '1'); cell.insertBefore(n, forst); });
  forst.remove(); efter.remove();
  [].forEach.call(cell.querySelectorAll('.ak8-in'), function(r){ r.style.width = (Math.max(2, String(r.value).length) + 1.2) + 'ch'; });
}

// En svarsruta. Som bladens uttrycksrutor (AK8_UI): mellanrum kring räknetecken och =, och rutan växer med
// innehållet (K-E), med sitt CSS-mått som golv. spara: delens svar (en sträng, eller en lista för flera rutor).
function ruta(d, etikett, spara){
  // ORDSVARET (Joachim 2026-12-11): bladens textruta med bokstäver (inputmode text, som bladens fragaText)
  var inp = h('input', { type: 'text', class: 'rp-in' + (d.ord ? ' rp-in-ord' : ''), inputmode: d.ord ? 'text' : 'decimal',
    autocomplete: 'off', autocapitalize: d.ord ? 'off' : null, spellcheck: d.ord ? 'false' : null, disabled: true,
    'aria-label': etikett, 'data-nyckel': d.nyckel });
  inp.addEventListener('input', function(){
    if(inp.__bygger) return;
    if(inp.__brakCell){ spara(); return; }
    if(window.AK8_UI && !d.ord) AK8_UI.autoSpace(inp);
    if(d.procent) procentLuft(inp);
    vaxa(inp);
    spara();
  });
  return inp;
}

// PROCENT I RUTAN (Joachim 2026-12-14): ≈ får mellanrum som =, och procenttecknet står med ett mellanrum efter talet
// (56 %). Bladens autoSpace ändras inte; markören står kvar efter samma tecken.
function procentLuft(inp){
  var v = inp.value, pos = inp.selectionStart == null ? v.length : inp.selectionStart;
  var out = v.replace(/\s*≈\s*/g, function(m, i){ return i === 0 ? '≈ ' : ' ≈ '; }).replace(/(\d)\s*%/g, '$1 %');
  if(out === v) return;
  var fore = v.slice(0, pos).replace(/\s+/g, '').length, np = 0, sett = 0;
  while(np < out.length && sett < fore){ if(!/\s/.test(out[np])) sett++; np++; }
  inp.value = out; try { inp.setSelectionRange(np, np); } catch(e){}
}

/* LUCKORNA (innehållsfilens ☐): texten med en ruta för varje ☐. Ett bråkstreck med en ruta på ena sidan står
   staplat som bladens bråk (K-H, "65 / ☐" och "☐ / 100"); mattextUt staplar bara tal. */
function lucktext(s, ny){
  // TALFÖLJDEN (Joachim 2026-12-11, "Ge talen samma mellanrum som rutorna har mellan sig"): en rad med bara tal och ☐
  // (innehållsfilens "2,96   2,98   ☐   3,02   ☐") står med varje tal i ett eget fält med rutans marginal, så att
  // mellanrummet mellan talen är detsamma som mellan rutorna.
  if(/^\s*(?:☐|−?\d+(?:[  ]\d{3})*(?:,\d+)?)(?:\s{2,}(?:☐|−?\d+(?:[  ]\d{3})*(?:,\d+)?))+\s*$/.test(s)){
    var f = [];
    s.trim().split(/\s{2,}/).forEach(function(x, i){
      if(i) f.push(document.createTextNode(' '));
      f.push(x === '☐' ? ny() : h('span', { class: 'rp-foljd-tal', text: mattext(x) }));
    });
    return f;
  }
  var DEL = '(☐|\\d+(?:[  ]\\d{3})*(?:,\\d+)?)';
  var re = new RegExp(DEL + '\\s*/\\s*' + DEL, 'g'), ut = [], sist = 0, m;
  // POTENSER I RUTAN (2026-12-13): en ☐ direkt efter en siffra är exponenten ("2 MW = 2 · 10☐ W") och står upphöjd
  var bit = function(t){ var b = t.split('☐'); b.forEach(function(x, i){
    if(i){ var r = ny(); ut.push(def && def.potenser && /\d$/.test(b[i - 1]) ? h('sup', { class: 'rp-exp' }, r) : r); }
    if(x) ut.push(document.createTextNode(mattext(x))); }); };
  var led = function(x){ return x === '☐' ? ny() : document.createTextNode(mattext(x)); };
  while((m = re.exec(s))){
    if(m[1] !== '☐' && m[2] !== '☐') continue;   // två tal: mattextUt staplar det
    bit(s.slice(sist, m.index));
    ut.push(h('span', { class: 'ovn-brak' }, h('span', { class: 'ovn-brak-taljare' }, led(m[1])),
      h('span', { class: 'ovn-brak-strecket' }), h('span', { class: 'ovn-brak-namnare' }, led(m[2]))));
    sist = m.index + m[0].length;
  }
  bit(s.slice(sist));
  return ut;
}

/* DIVISION SOM STAPLAT BRÅK (k2 d7, nattorder del 5): ett bråkprovs kvot "(4/5) / 7", "3 / (2/5)" står som
   k2 d7:s staplade bråk: täljaren över nämnaren, med visningens markup (.ovn-kbrak-visa, som åttans d8), och
   bråken i dem staplas av mattextUt. Annars null: frågan står som text. */
function kvotFraga(d){
  if(!d.brak || !d.fraga) return null;
  var m = /^\s*(\([^()]*\)|[^\s()\/]+)\s*\/\s*(\([^()]*\)|[^\s()\/]+)\s*$/.exec(d.fraga);
  if(!m || !/[()]/.test(d.fraga)) return null;
  var sida = function(x){ return mattext(x.replace(/^\((.*)\)$/, '$1').trim()); };
  return h('span', { class: 'rp-fraga' }, h('span', { class: 'ovn-kbrak ovn-kbrak-visa' },
    h('span', { class: 'ovn-kbrak-topp', text: sida(m[1]) }), h('span', { class: 'ovn-kbrak-streck' }),
    h('span', { class: 'ovn-kbrak-botten', text: sida(m[2]) })));
}

/* TALFÖLJDEN I FRÅGAN (Joachim 2026-12-11, samma fel som bok 1 uppgift 7: "talen står för tätt"): en fråga som börjar
   med en talföljd ("8   13   18   23   …        Uttryck: 8n,  5n + 3,  n + 5", Algebra bok 2) står med varje tal i ett eget
   fält med rutornas mellanrum (.rp-foljd-tal); texten efter följden står efter ett större mellanrum. Annars null. */
function foljdFraga(s){
  var m = /^((?:−?\d+(?:,\d+)?\s{2,}){2,}−?\d+(?:,\d+)?)(\s{2,}…)?(?:\s{2,}(\S.*))?$/.exec(String(s || '').trim());
  if(!m) return null;
  var ut = [];
  m[1].split(/\s{2,}/).concat(m[2] ? ['…'] : []).forEach(function(x, i){
    if(i) ut.push(' ');
    ut.push(h('span', { class: 'rp-foljd-tal', text: mattext(x) }));
  });
  if(m[3]) ut.push(' ', h('span', { class: 'rp-foljd-rest', text: mattext(m[3].replace(/\s{2,}/g, ' ')) }));
  return h('span', { class: 'rp-fraga rp-fraga-foljd' }, ut);
}

/* DELTEXTEN OCH DELENS FIGUR (åk 8 Algebra, 2026-12-13): en del med deltext ("a) Jag tänker på ett tal …", bok 9–10) får
   problemtexten med bokstaven på en egen rad före rutan, och rutan står utan bokstav. En del med figur (bok 4 uppgift
   3 d: rektangeln) får figuren före sig. Utan dem som förut. */
function delEl(d, rutor){
  var inre = delElInre(d, rutor);
  if(!d.deltext && !d.figur) return inre;
  return h('div', { class: 'rp-delgrupp' },
    d.deltext && mt(h('p', { class: 'rp-deltext' }, d.bokstav && h('span', { class: 'rp-bokstav', text: d.bokstav + ')' }), h('span', { text: mattext(d.deltext) }))),
    d.figur && figur(d.figur), inre);
}
function delElInre(d, rutor){
  var bokstav = !d.deltext && d.bokstav && h('span', { class: 'rp-bokstav', text: d.bokstav + ')' });
  if(d.typ === 'faktortrad'){
    var t = Faktortrad.skapa({ tal: d.tal, lasta: true, onAndring: function(v){ Repprov.sparaSvar(def.id, d.nyckel, v); } });
    rutor.push({ del: d, trad: t });
    return h('div', { class: 'rp-del rp-del-trad', 'data-nyckel': d.nyckel }, bokstav,
      d.fraga && mt(h('span', { class: 'rp-fraga', text: mattext(d.fraga) })), t.el);
  }
  if(d.rader) return raderDel(d, rutor, bokstav);
  if(d.prob) return probDel(d, rutor, bokstav);
  var etikett = (d.bokstav ? d.bokstav + ') ' : d.fraga && d.fraga.length < 12 ? d.fraga + ' ' : '') + 'svar';
  // MARKERA (Joachim 2026-12-11): bladens "välj ur ruta" (k1 d4 v2): valrutans knappar, ett tryck markerar talet och
  // ett tryck till tar bort markeringen (valrutan med flera rätta, .valruta-btn.is-vald). Svaret: de markerade talen.
  if(d.markera){
    var knappar = d.markera.map(function(x){
      var b = h('button', { type: 'button', class: 'valruta-btn', 'data-val': String(x), disabled: true, 'aria-pressed': 'false', text: mattext(String(x)) });
      b.addEventListener('click', function(){
        b.classList.toggle('is-vald'); b.setAttribute('aria-pressed', b.classList.contains('is-vald') ? 'true' : 'false');
        Repprov.sparaSvar(def.id, d.nyckel, valda());
      });
      return b;
    });
    var valda = function(){ return knappar.filter(function(b){ return b.classList.contains('is-vald'); }).map(function(b){ return b.getAttribute('data-val'); }); };
    rutor.push({ del: d, markera: {
      satt: function(v){ var l = (Array.isArray(v) ? v : []).map(String); knappar.forEach(function(b){ var p = l.indexOf(b.getAttribute('data-val')) >= 0; b.classList.toggle('is-vald', p); b.setAttribute('aria-pressed', p ? 'true' : 'false'); }); },
      lasa: function(l){ knappar.forEach(function(b){ b.disabled = l; }); } } });
    return h('div', { class: 'rp-del rp-del-markera', 'data-nyckel': d.nyckel }, bokstav,
      d.fraga && mt(h('span', { class: 'rp-fraga', text: mattext(d.fraga) })),
      h('div', { class: 'valruta-grid rp-markera', role: 'group', 'aria-label': d.fraga || null }, knappar));
  }
  // Flera rutor: en per ☐ (luckor), en per tal (ordning), eller en per tal i valfri ordning (valfriOrdning: frågan
  // före rutorna). Svaret sparas som en lista.
  if(d.valfriOrdning){
    var vinps = [];
    var vspara = function(){ Repprov.sparaSvar(def.id, d.nyckel, vinps.map(rutansSvar)); };
    d.valfriOrdning.forEach(function(){ vinps.push(ruta(d, etikett + ' ' + (vinps.length + 1), vspara)); });
    rutor.push({ del: d, inps: vinps, lista: true });
    return h('div', { class: 'rp-del rp-del-mening rp-del-valfri', 'data-nyckel': d.nyckel }, bokstav,
      d.fraga && mt(h('span', { class: 'rp-fraga', text: mattext(d.fraga) })),
      h('span', { class: 'rp-valfri-rutor' }, vinps));
  }
  if(d.luckor || d.ordning){
    var inps = [];
    var spara = function(){ Repprov.sparaSvar(def.id, d.nyckel, inps.map(rutansSvar)); };
    var ny = function(){ var i = ruta(d, etikett + ' ' + (inps.length + 1), spara); inps.push(i); return i; };
    var innehall = d.ordning ? d.ordning.map(function(){ return ny(); }) : lucktext(d.fraga, ny);
    rutor.push({ del: d, inps: inps, lista: true });
    // STORLEKSORDNING I DELEN (Terminsprov åk 8, 2026-12-13): delens tal står före rutorna, med en pil emellan, som i
    // innehållsfilen ("0,5   0,35   0,4   →   ____   ____   ____"); talen med rutornas mellanrum (.rp-foljd-tal)
    var talen = d.ordning && d.fraga ? mt(h('span', { class: 'rp-ordning-tal' }, String(d.fraga).trim().split(/\s{2,}/).map(function(x){
      return h('span', { class: 'rp-foljd-tal', text: mattext(x) }); }), h('span', { class: 'rp-ordning-pil', text: '→' }))) : null;
    return h('div', { class: 'rp-del rp-del-luckor' + (d.ordning ? ' rp-del-ordning' : ''), 'data-nyckel': d.nyckel }, bokstav,
      talen, mt(h('span', { class: 'rp-lucktext' }, innehall)));
  }
  var inp = ruta(d, etikett, function(){ Repprov.sparaSvar(def.id, d.nyckel, rutansSvar(inp)); });
  // beskedet efter avslut när bara svarsformen är fel ("Skriv svaret i blandad form", nattorder del 4)
  var besked = h('p', { class: 'rp-besked', hidden: true });
  rutor.push({ del: d, inps: [inp], besked: besked });
  // Ett uttryck står med = (eller tecken) före rutan; en mening ("Skriv ett tal mellan …") står med rutan efter
  var mening = d.likhet === false || /[.?:]\s*$/.test(d.fraga || '');
  return h('div', { class: 'rp-del' + (mening ? ' rp-del-mening' : ''), 'data-nyckel': d.nyckel }, bokstav,
    d.fraga && mt(kvotFraga(d) || foljdFraga(d.fraga) || h('span', { class: 'rp-fraga', text: mattext(d.fraga) })),
    !mening && h('span', { class: 'rp-lika', text: d.tecken || '=' }),
    inp, d.enhet && h('span', { class: 'rp-enhet', text: d.enhet }), besked);
}

/* RADERNA (Joachim 2026-12-11, order Terminsprov Algebra): ekvationssidans radfunktion från k3 d4 (js/motor/
   ekvationer-balans/ekv-kedja.js, EkvKedja), som den är: raderna i ett rutnät med likhetstecknen under varandra,
   bråkknappen bygger ett staplat bråk i raden, och "+ Ny rad" lägger till en rad. ekvationer-balans.js laddas inte
   (den monterar en egen sida och en egen knappsats). Bok 4: ekvationen står tryckt först i rutnätet, som på
   ekvationssidan. Raderna från början: lika många som facits (utan den tryckta ekvationen), så att uppslaget har
   plats för lösningen; fler rader växer nedåt inom sidan. Svaret sparas som en lista med rader [vl, hl], bråken som
   [t|n] (EkvKedja.las med ra), och läses tillbaka till rader med staplade bråk. Kärnan rättar (Repprov, rader). */
function radSida(sida){ return window.EkvKedja ? EkvKedja.las(sida, { ra: true }) : ''; }
function fyllSida(sida, text, vars){
  var K = window.EkvKedja, delar = String(text || '').split(/\[([^\[\]|]*)\|([^\[\]|]*)\]/), sista = null;
  // rutans namn för skärmläsaren står kvar (problemlösningens rutor: "värdet", "svar med enhet" …)
  var forra = sida.querySelector('.seg-text'), etikett = (forra && forra.getAttribute('aria-label')) || TEXT.rad.etikett;
  sida.replaceChildren();
  for(var i = 0; i < delar.length; i += 3){
    var t = K.textSeg({ vars: vars, etikett: etikett }); t.value = delar[i].trim(); K.autoStorlek(t); sida.appendChild(t); sista = t;
    if(i + 2 < delar.length){
      var b = K.brakSeg({ vars: vars }); b._tIn.value = delar[i + 1]; b._nIn.value = delar[i + 2];
      K.autoStorlek(b._tIn); K.autoStorlek(b._nIn); sida.appendChild(b);
    }
  }
  return sista;
}
function raderDel(d, rutor, bokstav){
  var K = window.EkvKedja, vars = d.variabel || def.keypadBokstaver || 'x';
  var grid = h('div', { class: 'eq-grid' }), rader = [];
  if(d.ekvation) [['eq-uppg-vl', d.ekvation.vl], ['eq-uppg-eq', '='], ['eq-uppg-hl', d.ekvation.hl], ['eq-status', '']].forEach(function(c){
    grid.appendChild(mt(h('div', { class: c[0], text: mattext(c[1]) })));
  });
  var lasa = false;
  var nyRad = function(){ var r = K.rad(grid, { vars: vars, etikett: TEXT.rad.etikett }); rader.push(r); if(lasa) laas(true); return r; };
  var varde = function(){
    var v = rader.map(function(r){ return [radSida(r.vlSida), radSida(r.hlSida)]; });
    return v.some(function(r){ return r[0] || r[1]; }) ? v : '';
  };
  var knapp = h('button', { type: 'button', class: 'rp-ny-rad', onclick: function(){ var r = nyRad(); r.fokus(); } }, TEXT.nyRad.titel);
  var laas = function(pa){
    lasa = pa; knapp.hidden = pa;
    [].forEach.call(grid.querySelectorAll('input'), function(i){ i.disabled = pa; });
  };
  /* EFTER AVSLUT (A9, Joachim 2026-12-11): raderna markeras som på ekvationssidan i k3 d4, med dess egen markering
     (EkvKedja.markera: radens kant och ✓ eller ✗). Kärnans ekvationDom ger domen per rad: raderna fram till den första
     felaktiga, den röd, raderna efter den orörda. Beskedet under raderna som ekvationssidans: rättarens besked
     (EkvRattare.beskedText), annars "Någon rad …", "✓ Löst!" eller "De ifyllda raderna stämmer …". dom null: inga
     markeringar (pågående försök, eller en uträkning). */
  var besked = h('div', { class: 'rp-rad-besked', hidden: true });
  var visa = function(dom){
    rader.forEach(function(r){ K.rensa(r); });
    besked.hidden = true; besked.textContent = ''; besked.className = 'rp-rad-besked';
    if(!dom) return;
    rader.forEach(function(r, i){ var s = dom.status[i]; if(s === 'ok' || s === 'fel') K.markera(r, s === 'ok'); });
    if(dom.status.every(function(s){ return s == null; })) return;
    var text = dom.besked ? (dom.besked === 'forFa' ? TEXT.radForFa.hint : window.EkvRattare.beskedText(dom.besked, vars))
      : dom.fel ? TEXT.radFel.hint : dom.klar ? TEXT.radKlar.titel : TEXT.radPagang.hint;
    besked.textContent = text; besked.hidden = false;
    besked.className = 'rp-rad-besked ' + (dom.klar ? 'ok' : (dom.besked || dom.fel) ? 'fel' : 'ok');
  };
  var forst = Math.max(1, (Array.isArray(d.led) ? d.led.length : 2) - (d.ekvation ? 1 : 0));
  for(var i = 0; i < forst; i++) nyRad();
  grid.addEventListener('input', function(){ Repprov.sparaSvar(def.id, d.nyckel, varde()); });
  rutor.push({ del: d, rader: {
    satt: function(v){
      var lista = Array.isArray(v) ? v : [];
      if(JSON.stringify(varde() || []) === JSON.stringify(lista.length ? lista : [])) return;
      while(rader.length < lista.length) nyRad();
      rader.forEach(function(r, i){ var x = lista[i] || ['', '']; fyllSida(r.vlSida, x[0], vars); fyllSida(r.hlSida, x[1], vars); });
      laas(lasa);
    },
    lasa: laas,
    visa: visa } });
  return h('div', { class: 'rp-del rp-del-rader', 'data-nyckel': d.nyckel }, bokstav,
    d.fraga && !d.ekvation && h('span', { class: 'rp-fraga', text: mattext(d.fraga) }),
    // enheten ("Elsa: … år") står till höger om raderna, vid den sista
    h('div', { class: 'rp-rader' }, h('div', { class: 'rp-rader-rad' }, grid, d.enhet && h('span', { class: 'rp-enhet', text: d.enhet })),
      besked, h('div', { class: 'rp-rader-fot' }, knapp)));
}

/* PROBLEMLÖSNINGEN (order Joachim 2026-12-15, "Problemlösningen i Terminsprovet ska använda problemlösningsmotorn"):
   problemet ritas med motorns eget blad, ingen kopia och ingen ny komponent. Följa instruktion (form 'ekvation'):
   ProbBlad.renderUppgift — Ekvation, Balansmetoden, Svar. Övriga (form 'femsteg'): ProbBlad2.renderUppgift —
   Delarna och Sätt in värdet bredvid varandra (EN rad att börja i, "+ Ny rad"), Ekvation, Balansmetoden, Svar, och
   figuren där bladet har figur. Bladet ritar bara formen (utanFraga: uppgiftens text står i boken), med en balansrad
   från början (startRader: 1) och arbetsytans beräkningsruta (arbetsyta). Ingen Kontrollera-knapp: svaret sparas som
   data (Repprov, prob) och rättas vid Avsluta och rätta av kärnan med bladens rättning. Efter avslut markerar bladens
   egen kontroll (kontrolleraUppgift, utan loggning: provet loggar själv) det första felet, som på bladet. */
function probDel(d, rutor, bokstav){
  var u = d.prob, B = u.form === 'ekvation' ? window.ProbBlad : window.ProbBlad2;
  var kort = h('div', { class: 'prob-kort arbetsyta rp-prob' }), s = null, lasa = false;   // arbetsyta: uppgiftssidans mått
  if(!B || !window.EkvKedja) return h('div', { class: 'rp-del rp-del-prob', 'data-nyckel': d.nyckel }, bokstav);
  var vars = u.variabel || 'x';
  var opt = { utanFraga: true, startRader: 1, arbetsyta: true };
  var radDa = function(r){ return [radSida(r.vlSida), radSida(r.hlSida)]; };
  var varde = function(){
    var v = { rader: [s.ekvRad].concat(s.kedja).map(radDa) };
    if(s.form === 'ekvation') v.svar = radSida(s.svarIn);
    else {
      v.delar = s.delRader.map(function(dr){
        return [dr.namn.value, radSida(dr.uttryckYta), dr.berakningYta && !dr.berakningYta.hidden ? radSida(dr.berakningYta) : null,
          radSida(dr.vardeYta), dr.svarYta ? radSida(dr.svarYta) : ''];
      });
      v.svar = s.svarYta ? radSida(s.svarYta) : '';
      if(s.foljdYta) v.foljd = radSida(s.foljdYta);
    }
    var fylld = function(x){ return Array.isArray(x) ? x.some(fylld) : x != null && String(x).trim() !== ''; };
    return [v.rader, v.delar, v.svar, v.foljd].some(fylld) ? v : '';
  };
  var laas = function(pa){
    lasa = pa;
    [].forEach.call(kort.querySelectorAll('input'), function(i){ i.disabled = pa; });
    [].forEach.call(kort.querySelectorAll('.prob-nydel, .prob-knapprad'), function(k){ k.hidden = pa; });
  };
  var knapp = function(sel){ var k = kort.querySelector(sel); if(k) k.click(); };
  // bladet ritas om från början och fylls med det sparade svaret (raderna läggs till med bladets egna knappar)
  var rita = function(v){
    kort.replaceChildren();
    s = B.renderUppgift(kort, u, 0, opt);
    v = v && typeof v === 'object' && !Array.isArray(v) ? v : {};
    var rader = Array.isArray(v.rader) ? v.rader : [];
    while(s.kedja.length < rader.length - 1) knapp('.prob-knapprad button');
    [s.ekvRad].concat(s.kedja).forEach(function(r, i){ var x = rader[i] || ['', '']; fyllSida(r.vlSida, x[0], vars); fyllSida(r.hlSida, x[1], vars); });
    if(s.form === 'ekvation') fyllSida(s.svarIn, v.svar, '');
    else {
      var delar = Array.isArray(v.delar) ? v.delar : [];
      while(s.delRader.length < delar.length) knapp('.prob-nydel');
      s.delRader.forEach(function(dr, i){
        var x = delar[i] || [];
        dr.namn.value = x[0] || ''; dr.namn.dispatchEvent(new Event('input'));
        fyllSida(dr.uttryckYta, x[1], vars); dr.uttryckYta.dispatchEvent(new Event('input'));
        if(dr.berakningYta) fyllSida(dr.berakningYta, x[2], '');
        fyllSida(dr.vardeYta, x[3], '');
        if(dr.svarYta) fyllSida(dr.svarYta, x[4], '');
      });
      if(s.svarYta) fyllSida(s.svarYta, v.svar, '');
      if(s.foljdYta) fyllSida(s.foljdYta, v.foljd, '');
    }
    var a = document.activeElement; if(a && kort.contains(a) && a.blur) a.blur();
    laas(lasa);
  };
  rita(null);
  kort.addEventListener('input', function(){ if(s) Repprov.sparaSvar(def.id, d.nyckel, varde()); });
  rutor.push({ del: d, prob: {
    satt: function(v){ rita(v); },
    lasa: laas,
    // efter avslut: bladets egen markering och besked, ingen loggning
    visa: function(pa){ if(pa) B.kontrolleraUppgift(s, { utanLogg: true }); } } });
  return h('div', { class: 'rp-del rp-del-prob', 'data-nyckel': d.nyckel }, bokstav, kort);
}

/* FIGUREN (algebran, 2026-12-11): innehållsfilens "(Figur: en triangel med sidorna …)" ritas med plattformens
   figur (js/motor/figur/svg-algebrafigur.js, SvgAlgebraFigur.sidtriangel), som på bladen. */
function figur(f){
  // A1 (Joachim 2026-12-11): stickfiguren (Mönster uppgift 4) ritas med en befintlig familj i svg-monster.js
  // (SvgMonster.figur), figur 1 = familjens steg start, i bladens mönsterrad (.monster-rad, .monster-figur, "figur n",
  // som SvgMonster.treForsta). Antalen räknas ur det ritade; grinden prövar dem mot datans antal och facit.
  if(f.typ === 'stickor'){
    var M = window.SvgMonster;
    if(!M) return null;
    var rad = '';
    for(var n = 1; n <= 3; n++) rad += '<figure class="monster-figur">' + M.figur(f.familj, f.start + n - 1).svg
      + '<figcaption>' + fyll(TEXT.figurNr.etikett, { n: n }) + '</figcaption></figure>';
    return h('div', { class: 'rp-figur monster-rad', html: rad });
  }
  var F = window.SvgAlgebraFigur;
  if(!F || !F[f.typ]) return null;
  return h('div', { class: 'rp-figur', html: F[f.typ](f.typ === 'rektangel' ? { bredd: f.bredd, hojd: f.hojd } : { sidor: f.sidor }) });
}
// Uppgiftens text: en mening (ett lästal, figurens text) står som ett stycke; annars är det en talrad
function introEl(t){
  if(/[.?!)]$/.test(t.trim())) return mt(h('p', { class: 'rp-text', text: mattext(t) }));
  return h('p', { class: 'rp-taltrad' }, t.trim().split(/\s{2,}/).map(function(x){ return h('span', { text: mattext(x) }); }));
}

// Ett block med en uppgift, eller en del av den (data.delar: delarnas index; faktorträden står ett per block).
// Numret, instruktionen, talraden och bilden står i uppgiftens första block.
function uppgift(data){
  var u = def.uppgifter.filter(function(x){ return x.nr === data.nr; })[0];
  var idx = data.delar || u.delar.map(function(d, i){ return i; }), forst = idx[0] === 0;
  var rutor = [];
  // exempelrutan står i uppgiftens första block, så att den aldrig hamnar på en annan sida än uppgiften
  var el = h('div', { class: 'rp-uppgift' + (u.radvis ? ' rp-radvis' : '') + (forst ? '' : ' rp-fortsatt'), 'data-repprov-uppgift': u.nr },
    forst && u.exempel && exempel(u),
    forst && h('div', { class: 'rp-nr', text: String(u.nr) }),
    forst && u.rubrik && mt(h('p', { class: 'rp-instr', text: mattext(u.rubrik) })),
    forst && u.intro && introEl(u.intro),
    forst && u.bild && h('img', { class: 'rp-bild', src: u.bild, alt: '' }),
    forst && u.figur && figur(u.figur),
    h('div', { class: 'rp-delar' }, idx.map(function(i){ return delEl(u.delar[i], rutor); })));
  uppgiftEl[data.id || ('rp-u' + u.nr)] = { el: el, rutor: rutor };
  return el;
}

// Exempelrutan före uppgiften (innehållsfilens "Exempel")
function exempel(u){
  return mt(h('div', { class: 'rp-exempel' }, h('p', { class: 'rp-exempel-rubrik', text: TEXT.exempelRuta.rubrik }),
    (u.exempel || []).map(function(r){ return h('p', { class: 'rp-exempel-rad', text: mattext(r) }); })));
}

/* ---------- Startuppslaget (vänstersidan) och resultatet ---------- */

function antalText(){ return fyll(TEXT.upplagg.etikett, { n: def.uppgifter.length, p: Repprov.maxPoang(def) }); }

function ritaStart(){
  var st = Repprov.status(def.id);
  var knapp, rad = null;
  if(st.sparrad){
    rad = h('p', { class: 'rp-sparr', html: fyll(TEXT.sparr.intro, { tid: Repprov.tidText(st.kanIgen) }) });
    knapp = h('button', { type: 'button', class: 'rp-knapp', onclick: function(){ gaTillPost('rp-res-v'); } }, TEXT.visaRes.titel);
  } else if(!(cfg.direkt && st.pagaende)){
    // DIREKTLÄGET: boken är redan startad, så startuppslaget har ingen knapp; efter avslut startar knappen ett nytt försök
    knapp = h('button', { type: 'button', class: 'rp-knapp', onclick: starta }, st.pagaende ? TEXT.fortsatt.titel : TEXT.starta.titel);
  }
  startEl.replaceChildren.apply(startEl, [
    h('p', { class: 'rp-intro', html: (cfg.start === 'terminsprov' ? TEXT.startTerminsprov : TEXT.start).intro }),
    h('p', { class: 'rp-upplagg', text: antalText() }),
    h('p', { class: 'rp-raknare', html: def.miniraknare ? TEXT.raknarePa.etikett : TEXT.raknareAv.etikett }),
    rad,
    h('div', { class: 'rp-start-fot' }, knapp)].filter(Boolean));
}

function ritaResultat(){
  var st = Repprov.status(def.id), f = st.senaste;
  var namn = Repprov.kortTitel(def);
  // DIREKTLÄGET (Terminsprovet, Joachim 2026-12-11): under ett pågående försök står "Avsluta och rätta" sist i boken,
  // under "Resultatet visas här …"; knappen öppnar samma bekräftelse som rälens "Avsluta provet"
  if(cfg.direkt && st.pagaende){
    resV.replaceChildren(h('p', { class: 'rp-overrad', text: fyll(TEXT.resultat.rubrik, { namn: namn }) }),
      h('p', { class: 'rp-intro', text: TEXT.ingetRes.intro }),
      h('div', { class: 'rp-start-fot' }, h('button', { type: 'button', class: 'rp-knapp rp-avsluta-sist', onclick: function(){ visaDialog(true); } },
        TEXT.avslutaSist.titel)));
    resH.replaceChildren();
    return;
  }
  if(!f){
    resV.replaceChildren(h('p', { class: 'rp-overrad', text: fyll(TEXT.resultat.rubrik, { namn: namn }) }),
      h('p', { class: 'rp-intro', text: TEXT.ingetRes.intro }));
    resH.replaceChildren();
    return;
  }
  /* LÄNKEN EFTER PROVET (Joachim 2026-12-24): en länk per löv med fel, i provets ordning, utan dubbletter
     (Repprov.lovMedFel); målet ur Repprov.tranaAdress (momentet i elevens årskurs, lövets drill utanför året, eller
     Öva-sidan i ett kapitel som inte är migrerat, eller momentet i en annan årskurs), med ?ar= (elevens) och ?retur=
     hit (?visa=resultat öppnar resultatet). Ett löv utan mål (verktyg/lov-mal.js, VÄNTAR) står som text utan länk. Knappen leder dit länken för det första lövet med fel leder; inaktiv bara utan fel. */
  var res = Repprov.ratta(def, f.svar), felLov = Repprov.lovMedFel(def, res), ar = Repprov.elevensAr();
  var hit = new URL(location.href); hit.hash = ''; hit.searchParams.set('visa', 'resultat');
  var mal = felLov.map(function(l){ return { lov: l, namn: Repprov.momentNamn(def, l), adress: Repprov.tranaAdress(l, ar, hit.href, TEXT.tillbaka.etikett) }; });
  var tranaText = mal.length
    ? [h('span', { text: TEXT.trana.intro }), mal.map(function(m, i){
        return [i ? (i === mal.length - 1 ? TEXT.ochOrd.etikett : ', ') : '',
          m.adress ? h('a', { class: 'rp-trana-lank', href: m.adress, 'data-lov': m.lov, text: m.namn })
                   : h('strong', { 'data-lov': m.lov, text: m.namn })];
      }), '.']
    : TEXT.allaGrona.intro;
  var forsta = mal.filter(function(m){ return m.adress; })[0] || null;   // det första lövet med fel (som har ett mål)
  resV.replaceChildren(
    h('p', { class: 'rp-overrad', text: fyll(TEXT.resultat.rubrik, { namn: namn }) }),
    h('h1', { class: 'rp-klart', text: TEXT.resultat.titel }),
    h('p', { class: 'rp-summa' }, h('span', { class: 'rp-summa-tal', text: String(res.poang) }),
      h('span', { class: 'rp-summa-av', text: fyll(TEXT.poang.etikett, { max: res.max }) })),
    h('p', { class: 'rp-trana' }, tranaText),
    h('div', { class: 'rp-start-fot' },
      forsta ? h('a', { class: 'rp-knapp rp-knapp-gron', href: forsta.adress, 'data-lov': forsta.lov }, TEXT.tranaKnapp.titel)
             : h('a', { class: 'rp-knapp rp-knapp-gron', 'aria-disabled': 'true', role: 'link' }, TEXT.tranaKnapp.titel)));
  resH.replaceChildren(
    h('h2', { class: 'rp-innehall-rubrik', text: TEXT.perMoment.rubrik }),
    h('ul', { class: 'rp-staplar' }, res.moment.map(function(m){
      return h('li', { class: 'rp-farg-' + m.farg, 'data-farg': m.farg },
        h('div', { class: 'rp-stapel-rad' }, h('span', { class: 'rp-stapel-namn', text: m.namn }),
          h('span', { class: 'rp-stapel-tal', text: m.poang + '/' + m.max })),
        h('div', { class: 'rp-stapel' }, h('div', { class: 'rp-stapel-fyll', style: 'width:' + (100 * m.andel).toFixed(1) + '%' })));
    })));
}

/* ---------- Läget: rutorna, rälen ---------- */

// Rutorna: öppna under ett pågående försök, annars låsta med det senaste försökets svar
function ritaRutor(){
  var s = Repprov.las(def.id), st = Repprov.status(def.id);
  var svar = s.pagaende ? s.pagaende.svar : (st.senaste ? st.senaste.svar : {});
  var oppen = !!s.pagaende;
  Object.keys(uppgiftEl).forEach(function(k){
    uppgiftEl[k].rutor.forEach(function(r){
      var v = svar[r.del.nyckel];
      if(r.inps){
        var lista = r.lista ? (Array.isArray(v) ? v : []) : [v];
        r.inps.forEach(function(inp, i){
          sattSvar(inp, lista[i]); inp.disabled = !oppen; vaxa(inp);
          if(inp.__brakCell) [].forEach.call(inp.__brakCell.querySelectorAll('input'), function(c){ c.disabled = !oppen; });
        });
        if(r.besked){ var b = !oppen && st.senaste ? Repprov.formBesked(r.del, v) : null; r.besked.textContent = b || ''; r.besked.hidden = !b; }
      }
      else if(r.rader){
        r.rader.lasa(false); r.rader.satt(v); r.rader.lasa(!oppen);
        r.rader.visa(!oppen && st.senaste && r.del.rader === 'ekvation' ? Repprov.ekvationDom(r.del, v) : null);
      }
      else if(r.prob){ r.prob.lasa(false); r.prob.satt(v); r.prob.lasa(!oppen); r.prob.visa(!oppen && !!st.senaste); }
      else if(r.markera){ r.markera.satt(v); r.markera.lasa(!oppen); }
      else { r.trad.satt(v || null); r.trad.lasa(!oppen); }
    });
  });
  avslutaKnappar.forEach(function(k){ k.hidden = !oppen; });
  var kp = app && app.querySelector('.rp-keypad');
  if(kp && !oppen) kp.classList.add('keypad-hidden');
  document.body.classList.toggle('rp-pagaende', oppen);
}

function ritaRail(){
  if(!railText) return;
  var vis = [].slice.call(document.querySelectorAll('.scen > .uppslag [data-repprov-uppgift]'))
    .map(function(e){ return +e.getAttribute('data-repprov-uppgift'); })
    .filter(function(nr, i, a){ return a.indexOf(nr) === i; });   // en uppgift i flera block (faktorträden) räknas en gång
  var n = def.uppgifter.length;
  railText.querySelector('.rp-rail-uppg').textContent = vis.length
    ? fyll(TEXT.railUppg.etikett, { upg: vis.length > 1 ? Math.min.apply(null, vis) + '–' + Math.max.apply(null, vis) : vis[0], n: n }) : '';
}

/* ---------- Handlingarna ---------- */

// Bläddra dit: bokens egen väg för ett hopp (ett element med data-till, som förteckningens rader)
function gaTillSida(n){
  if(!n || !app) return;
  var b = h('button', { type: 'button', hidden: true, 'data-till': n });
  app.appendChild(b); b.click(); b.remove();
}
function gaTillPost(id){ gaTillSida(window.Bok && Bok.sidaFor(id)); }

function starta(){
  if(!Repprov.starta(def.id)) { ritaStart(); return; }
  ritaStart(); ritaRutor(); ritaResultat();
  gaTillPost('rp-u' + def.uppgifter[0].nr);
  setTimeout(function(){
    var f = document.querySelector('.scen > .uppslag .rp-in:not([disabled]), .scen > .uppslag .rp-rader input:not([disabled])');
    if(f) f.focus({ preventScroll: true });
  }, 50);
}

function visaDialog(pa){
  dialog.hidden = !pa;
  var kp = app && app.querySelector('.rp-keypad');
  if(kp && pa) kp.classList.add('keypad-hidden');
  if(pa) dialog.querySelector('.rp-dialog-nej').focus();
}
function avsluta(){
  visaDialog(false);
  if(!Repprov.avsluta(def.id)) return;
  ritaRutor(); ritaStart(); ritaResultat();
  gaTillPost('rp-res-v');
}

/* ---------- Ramen runt boken ---------- */

/* RÄLENS NAMN (Joachim 2026-12-11): bryt aldrig mitt i ett ord. Namnet står ord för ord (ett ord bryts inte), raden
   bryts mellan orden och blir högre; ett ord som ensamt är bredare än rälen krymps på just den raden tills det får plats. */
function railNamn(text){
  var ord = String(text).split(/\s+/).filter(Boolean), el = h('div', { class: 'rp-rail-namn' });
  ord.forEach(function(o, i){ if(i) el.appendChild(document.createTextNode(' ')); el.appendChild(h('span', { class: 'rp-rail-ord', text: o })); });
  return el;
}
function passaRailNamn(){
  if(!railText) return;
  [].forEach.call(railText.querySelectorAll('.rp-rail-ord'), function(o){
    o.style.fontSize = '';
    var bredd = o.parentNode.clientWidth;
    if(!bredd) return;                                           // rälen syns inte (smal skärm)
    for(var f = 1, n = 0; o.getBoundingClientRect().width > bredd && n < 40; n++){ f -= .025; o.style.fontSize = f + 'em'; }
  });
}
function byggRam(){
  app = document.querySelector('.bokapp');
  if(!app) return;
  var namn = Repprov.kortTitel(def);
  // Rälen till vänster (dator): provets namn och uppgifterna på uppslaget under Stäng och Innehåll, Avsluta provet nederst
  railText = h('div', { class: 'rp-rail' }, railNamn(def.rail || TEXT.rail.rubrik), railNamn(namn), h('div', { class: 'rp-rail-uppg' }));
  var topp = app.querySelector('.las-vanster .las-topp'), botten = app.querySelector('.las-vanster .las-botten');
  if(topp) topp.appendChild(railText);
  passaRailNamn();
  window.addEventListener('resize', passaRailNamn);
  if(document.fonts && document.fonts.ready) document.fonts.ready.then(passaRailNamn);
  // VÄXELN (Joachim 2026-12-10, nattorder del 1): varianterna A och B är två prov; växeln byter sida (en länk per variant)
  var vaxel = function(klass){
    return h('nav', { class: 'rp-vaxel ' + klass, 'aria-label': 'Variant' }, (cfg.vaxel || []).map(function(v){
      return h('a', { class: 'rp-vaxel-knapp' + (v.aktiv ? ' is-active' : ''), href: v.href, 'aria-current': v.aktiv ? 'page' : null },
        h('span', { class: 'rp-vaxel-nr', text: v.b }), 'Bok ' + v.b);
    }));
  };
  if(cfg.vaxel && cfg.vaxel.length > 1){
    railText.insertBefore(vaxel('rp-vaxel-rail'), railText.querySelector('.rp-rail-uppg'));
    var tl = app.querySelector('.topplist');
    if(tl) tl.appendChild(vaxel('rp-vaxel-topp'));
  }
  var avslutaKnapp = function(klass){
    return h('button', { type: 'button', class: 'rp-avsluta ' + klass, hidden: true, onclick: function(){ visaDialog(true); } },
      h('span', { class: 'rp-avsluta-ikon', 'aria-hidden': 'true', text: '■' }), ' ' + TEXT.avsluta.titel);
  };
  avslutaKnappar = [avslutaKnapp('rp-avsluta-rail'), avslutaKnapp('rp-avsluta-topp')];
  if(botten) botten.insertBefore(avslutaKnappar[0], botten.firstChild);
  var topplist = app.querySelector('.topplist');
  if(topplist) topplist.appendChild(avslutaKnappar[1]);

  dialog = h('div', { class: 'rp-dialog-bakgrund', hidden: true, onclick: function(e){ if(e.target === dialog) visaDialog(false); } },
    h('div', { class: 'rp-dialog', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'rp-dialog-rubrik' },
      h('p', { class: 'rp-dialog-rubrik', id: 'rp-dialog-rubrik', text: TEXT.dialog.rubrik }),
      h('p', { class: 'rp-dialog-text', text: TEXT.dialog.intro }),
      h('div', { class: 'rp-dialog-knappar' },
        h('button', { type: 'button', class: 'rp-dialog-nej', onclick: function(){ visaDialog(false); } }, TEXT.nej.titel),
        h('button', { type: 'button', class: 'rp-dialog-ja', onclick: avsluta }, TEXT.ja.titel))));
  app.appendChild(dialog);
  // Esc i dialogen stänger dialogen, inte boken
  document.addEventListener('keydown', function(e){
    if(dialog.hidden || e.key !== 'Escape') return;
    e.preventDefault(); e.stopImmediatePropagation(); visaDialog(false);
  }, true);

  // Keypaden: provbyggarens (AK8_UI), hel och upplåst — alla tecken tända (KONVENTIONER §3: keypaden är alltid helt upplåst)
  if(window.AK8_UI && AK8_UI.keypadHTML){
    var w = h('div', { html: AK8_UI.keypadHTML() }), kp = w.firstChild;
    kp.classList.add('rp-keypad', 'keypad-hidden');
    app.appendChild(kp);
    // ALGEBRAN (2026-12-11): provets bokstäver på knappsatsen (keypadBokstaver: 'xyn'), som bladens; rättaren läser dem
    if(def.keypadBokstaver && AK8_UI.keypadBokstaver) AK8_UI.keypadBokstaver(kp, def.keypadBokstaver);
    // PROVETS TANGENTER (keypadOps, Joachim 2026-12-14, åk 8 Procent, beslut 1 och 2): % och ≈ läggs till per bok i
    // bokstavsblocket, efter bokstäverna (blocket får sin fjärde rad, sifferblockets höjd). Den gemensamma knappsatsen
    // och π ändras inte; bindKeypad binder tangenterna som de andra (tangenten skriver sitt tecken i rutan).
    (def.keypadOps || []).forEach(function(op){
      (kp.querySelector('.keypad-vars') || kp).appendChild(h('button', { type: 'button', class: 'kp-key op rp-kp-op', 'data-key': op, text: op }));
    });
    // Radernas rutor bygger sitt eget bråk (ekvationssidans EkvKedja.byggare); utanför raderna som förut. Ett bråk i
    // radens bråk byggs inte (som i kedjan).
    // POTENSER I RUTAN (2026-12-13): ett räknetecken i exponenten (utom ett minus först) leder ut ur potensen, till raden
    // efter den, innan knappsatsen skriver det
    if(def.potenser) kp.addEventListener('mousedown', function(e){
      var b = e.target.closest && e.target.closest('.kp-key'), a = document.activeElement;
      if(!b || !a || !a.classList || !a.classList.contains('ak8-pexp')) return;
      var k = b.dataset.key;
      if(/^[0-9]$/.test(k) || k === 'back' || k === 'pot' || k === 'frac' || (k === '−' && a.value === '')) return;
      var efter = a.closest('.ak8-pot').nextElementSibling;
      if(efter && efter.classList.contains('ak8-exprtxt')) fokusera(efter);
    }, true);
    AK8_UI.bindKeypad(app, { byggare: function(k, akt){
      // Problemlösningens blad (2026-12-15): samma rutor (EkvKedja), samma byggare
      if(akt && akt.closest && (akt.closest('.rp-rader') || akt.closest('.rp-prob')) && window.EkvKedja) return EkvKedja.byggare(k, akt) || k === 'frac';
      if(k === 'pot' && def.potenser) return potensKnapp(akt);
      return false;
    } });
    kp.classList.add('keypad-hidden');        // syns först när en ruta har fokus (som i provbyggaren)
    var uppdatera = function(){
      // namnrutan i problemlösningens Delarna (data-nokeypad) skrivs med tangentbordet, som på bladet
      var af = document.activeElement, skrivbar = !!(af && af.tagName === 'INPUT' && app.contains(af) && !af.disabled && !af.hasAttribute('data-nokeypad'));
      kp.classList.toggle('keypad-hidden', !skrivbar);
      var upp = document.querySelector('.scen > .uppslag');
      if(skrivbar && upp){
        // nederst på uppslagets ANDRA sida, så att den aldrig täcker rutan eller uppgiften eleven skriver i
        var r = af.getBoundingClientRect(), u = upp.getBoundingClientRect(), halv = u.width / 2;
        var vanster = r.left + r.width / 2 > u.left + halv;
        var x = (vanster ? u.left : u.left + halv) + Math.max(0, (halv - kp.offsetWidth) / 2);
        kp.style.left = Math.round(x) + 'px';
        kp.style.bottom = Math.round(Math.max(8, innerHeight - u.bottom + 14)) + 'px';
      }
    };
    app.addEventListener('focusin', uppdatera);
    app.addEventListener('focusout', function(){ setTimeout(uppdatera, 0); });
  }

  // Uppslagen ritas om vid varje bläddring: startinnehållet på innehållssidan, och uppgifterna i rälen
  var scen = app.querySelector('.scen');
  new MutationObserver(function(){
    var sida = scen.querySelector(':scope > .uppslag .innehallssida .sidinnehall');
    if(sida && startEl.parentNode !== sida) sida.appendChild(startEl);
    ritaRail();
    // ett sparat svar på ett uppslag som inte syntes kunde inte mätas: rutorna växer när uppslaget visas
    if(window.AK8_UI) [].forEach.call(scen.querySelectorAll(':scope > .uppslag .rp-in'), function(i){ if(i.value) vaxa(i); });
  }).observe(scen, { childList: true, subtree: true });
}

/* ---------- Sidan ---------- */

function oppna(c){
  cfg = c;
  def = Repprov.hamta(c.prov);
  if(!def) throw new Error('RepprovBok: provet ' + c.prov + ' finns inte');
  document.body.classList.add('repprov-sida');
  startEl = h('div', { class: 'rp-start' });
  resV = h('div', { class: 'rp-resultat rp-resultat-v' });
  resH = h('div', { class: 'rp-resultat rp-resultat-h' });
  Bok.blocktyp('repprov-innehall', innehall);
  Bok.blocktyp('repprov-uppgift', uppgift);
  Bok.blocktyp('repprov-resultat-vanster', function(){ return resV; });
  Bok.blocktyp('repprov-resultat-hoger', function(){ return resH; });
  Bok.delkapitel({ id: 'repprov-' + def.id, amne: 'Matematik', titel: Repprov.kortTitel(def),
    overrad: def.overrad || 'Repetitionstest', smulor: ['Matematik'], flikar: false,
    nivaer: [{ id: 'prov', namn: 'Prov', ikon: '' }], standardniva: 'prov' });
  byggRam();
  // DIREKTLÄGET (cfg.direkt, Terminsprovet, Joachim 2026-12-11: "Öppen direkt + knapp sist"): en bok som inte är gjord
  // startas när den öppnas, så att rutor och faktorträd går att använda utan "Starta testet". En gjord bok visar sitt
  // resultat som förut; startuppslagets "Starta testet" gör den igen. Utan direkt: som förut.
  if(cfg.direkt){ var st0 = Repprov.status(def.id); if(!st0.pagaende && !st0.senaste && !st0.sparrad) Repprov.starta(def.id); }
  ritaStart(); ritaResultat();
  // Boken öppnas direkt (hubben syns inte); Stäng, Esc och bakåt leder tillbaka till kapitelsidan
  var oppnad = false;
  new MutationObserver(function(){
    var b = document.body;
    if(!oppnad && b.dataset.klar === '1'){
      var o = document.querySelector('[data-oppna]');
      // alltid på startuppslaget (bokskalet minns annars läsplatsen); ?visa=resultat (vägen tillbaka från länken efter
      // provet, Joachim 2026-12-24) öppnar resultatet när det finns ett avslutat försök
      var tillRes = new URLSearchParams(location.search).get('visa') === 'resultat' && Repprov.status(def.id).senaste && !(Repprov.status(def.id).pagaende);
      if(o){ oppnad = true; o.click(); if(tillRes) gaTillPost('rp-res-v'); else gaTillSida(1); ritaRutor(); ritaRail(); }
    }
    if(oppnad && !b.classList.contains('bok-oppen') && cfg.tillbaka) location.href = cfg.tillbaka;
  }).observe(document.body, { attributes: true, attributeFilter: ['class', 'data-klar'] });
}

window.RepprovBok = { oppna: oppna, TEXT: TEXT, bokdata: function(){ return bokdata(); }, gaTillPost: gaTillPost,
  // för grinden och röken
  get prov(){ return def; }, gaTillSida: gaTillSida, avslutaNu: avsluta, startaNu: starta,
  postFor: function(nyckel){ return postAv[nyckel]; }, poster: function(){ return poster.slice(); },
  ritaOm: function(){ ritaRutor(); ritaStart(); ritaResultat(); ritaRail(); } };
})();
