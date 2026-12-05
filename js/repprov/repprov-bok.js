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
   Bok.niva('prov', RepprovBok.bokdata()). Se ak7/k3/repetition-taluppfattning/. */
(function(){
'use strict';

var def = null, cfg = null, app = null, startEl = null, resV = null, resH = null;
var uppgiftEl = {};          // nr → { el, rutor: [{ del, inp | trad }] }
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
  perMoment:  { rubrik: 'Poäng per moment' }
};
function fyll(t, v){ return String(t).replace(/\{(\w+)\}/g, function(m, k){ return v && v[k] != null ? v[k] : m; }); }
var ROMERSK = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
// Talen i texten med tunt mellanrum i tusental och · för multiplikation står som i datan (innehållsfilen)
function mattext(s){ return String(s == null ? '' : s); }

/* ---------- Bokens innehåll ---------- */

// Avsnitten: innehållet (sidan bredvid startsidan), ett avsnitt per moment i följd, och resultatet sist.
function bokdata(){
  var avsnitt = [{ id: 'provets-innehall', titel: 'Innehåll', numrerad: false,
    block: [{ typ: 'repprov-innehall', id: 'rp-innehall' }] }];
  var forra = null, k = 0;
  def.uppgifter.forEach(function(u){
    var mk = Repprov.momentAv(def, u);
    if(!forra || forra.lov !== mk){
      forra = { id: 'moment-' + (++k), titel: Repprov.momentRubrik(def, mk), lov: mk, block: [] };
      avsnitt.push(forra);
    }
    forra.block.push({ typ: 'repprov-uppgift', id: 'rp-u' + u.nr, nr: u.nr });
  });
  avsnitt.push({ id: 'resultat', titel: 'Resultat', numrerad: false, till: 'vanster',
    block: [{ typ: 'repprov-resultat-vanster', id: 'rp-res-v' }, { typ: 'sidbrytning' }, { typ: 'repprov-resultat-hoger', id: 'rp-res-h' }] });
  avsnitt.forEach(function(a){ delete a.lov; });
  return { avsnitt: avsnitt };
}

function innehall(){
  var mom = [], forra = null;
  def.uppgifter.forEach(function(u){
    var mk2 = Repprov.momentAv(def, u);
    if(!forra || forra.lov !== mk2){ forra = { lov: mk2, namn: Repprov.momentRubrik(def, mk2), antal: 0, forsta: u.nr }; mom.push(forra); }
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

function uppgift(data){
  var u = def.uppgifter.filter(function(x){ return x.nr === data.nr; })[0];
  var rutor = [];
  var el = h('div', { class: 'rp-uppgift', 'data-repprov-uppgift': u.nr },
    h('div', { class: 'rp-nr', text: String(u.nr) }),
    u.rubrik && h('p', { class: 'rp-instr', text: u.rubrik }),
    u.delar.map(function(d){
      if(d.typ === 'faktortrad'){
        var t = Faktortrad.skapa({ tal: d.tal, lasta: true, onAndring: function(v){ Repprov.sparaSvar(def.id, d.nyckel, v); } });
        rutor.push({ del: d, trad: t });
        return h('div', { class: 'rp-del rp-del-trad' },
          d.bokstav && h('span', { class: 'rp-bokstav', text: d.bokstav + ')' }),
          d.fraga && h('span', { class: 'rp-fraga', text: mattext(d.fraga) }),
          t.el);
      }
      var inp = h('input', { type: 'text', class: 'rp-in', inputmode: 'decimal', autocomplete: 'off', disabled: true,
        'aria-label': (d.bokstav ? d.bokstav + ') ' : '') + 'svar', 'data-nyckel': d.nyckel });
      inp.addEventListener('input', function(){ Repprov.sparaSvar(def.id, d.nyckel, inp.value.trim()); });
      rutor.push({ del: d, inp: inp });
      // Ett uttryck står med = före rutan; en mening ("Skriv ett tal mellan …") står med rutan efter
      var mening = d.likhet === false || /[.?:]\s*$/.test(d.fraga || '');
      return h('div', { class: 'rp-del' + (mening ? ' rp-del-mening' : '') },
        d.bokstav && h('span', { class: 'rp-bokstav', text: d.bokstav + ')' }),
        d.fraga && h('span', { class: 'rp-fraga', text: mattext(d.fraga) }),
        !mening && h('span', { class: 'rp-lika', text: d.tecken || '=' }),
        inp, d.enhet && h('span', { class: 'rp-enhet', text: d.enhet }));
    }));
  uppgiftEl[u.nr] = { el: el, rutor: rutor };
  return el;
}

/* ---------- Startuppslaget (vänstersidan) och resultatet ---------- */

function antalText(){ return fyll(TEXT.upplagg.etikett, { n: def.uppgifter.length, p: Repprov.maxPoang(def) }); }

function ritaStart(){
  var st = Repprov.status(def.id);
  var knapp, rad = null;
  if(st.sparrad){
    rad = h('p', { class: 'rp-sparr', html: fyll(TEXT.sparr.intro, { tid: Repprov.tidText(st.kanIgen) }) });
    knapp = h('button', { type: 'button', class: 'rp-knapp', onclick: function(){ gaTillPost('rp-res-v'); } }, TEXT.visaRes.titel);
  } else {
    knapp = h('button', { type: 'button', class: 'rp-knapp', onclick: starta }, st.pagaende ? TEXT.fortsatt.titel : TEXT.starta.titel);
  }
  startEl.replaceChildren.apply(startEl, [
    h('p', { class: 'rp-intro', html: TEXT.start.intro }),
    h('p', { class: 'rp-upplagg', text: antalText() }),
    h('p', { class: 'rp-raknare', html: def.miniraknare ? TEXT.raknarePa.etikett : TEXT.raknareAv.etikett }),
    rad,
    h('div', { class: 'rp-start-fot' }, knapp)].filter(Boolean));
}

function ritaResultat(){
  var st = Repprov.status(def.id), f = st.senaste;
  var namn = Repprov.kortTitel(def);
  if(!f){
    resV.replaceChildren(h('p', { class: 'rp-overrad', text: fyll(TEXT.resultat.rubrik, { namn: namn }) }),
      h('p', { class: 'rp-intro', text: TEXT.ingetRes.intro }));
    resH.replaceChildren();
    return;
  }
  var res = Repprov.ratta(def, f.svar), mer = Repprov.tranaMer(res);
  var tranaText = mer.length
    ? [h('span', { text: TEXT.trana.intro }), mer.map(function(m, i){
        return [i ? (i === mer.length - 1 ? TEXT.ochOrd.etikett : ', ') : '', h('strong', { class: 'rp-farg-' + m.farg, text: m.namn })];
      }), '.']
    : TEXT.allaGrona.intro;
  resV.replaceChildren(
    h('p', { class: 'rp-overrad', text: fyll(TEXT.resultat.rubrik, { namn: namn }) }),
    h('h1', { class: 'rp-klart', text: TEXT.resultat.titel }),
    h('p', { class: 'rp-summa' }, h('span', { class: 'rp-summa-tal', text: String(res.poang) }),
      h('span', { class: 'rp-summa-av', text: fyll(TEXT.poang.etikett, { max: res.max }) })),
    h('p', { class: 'rp-trana' }, tranaText),
    h('div', { class: 'rp-start-fot' },
      // PLATSHÅLLARE (ordern 2026-12-05): kopplingen till dagens uppgift byggs senare
      h('button', { type: 'button', class: 'rp-knapp rp-knapp-gron', 'aria-disabled': 'true', 'data-platshallare': '' }, TEXT.tranaKnapp.titel)));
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
  Object.keys(uppgiftEl).forEach(function(nr){
    uppgiftEl[nr].rutor.forEach(function(r){
      var v = svar[r.del.nyckel];
      if(r.inp){ r.inp.value = v == null ? '' : v; r.inp.disabled = !oppen; }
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
    .map(function(e){ return +e.getAttribute('data-repprov-uppgift'); });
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
  ritaStart(); ritaRutor();
  gaTillPost('rp-u' + def.uppgifter[0].nr);
  setTimeout(function(){
    var f = document.querySelector('.scen > .uppslag .rp-in:not([disabled])');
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

function byggRam(){
  app = document.querySelector('.bokapp');
  if(!app) return;
  var namn = Repprov.kortTitel(def);
  // Rälen till vänster (dator): provets namn och uppgifterna på uppslaget under Stäng och Innehåll, Avsluta provet nederst
  railText = h('div', { class: 'rp-rail' }, h('div', { class: 'rp-rail-namn', text: TEXT.rail.rubrik }),
    h('div', { class: 'rp-rail-namn', text: namn }), h('div', { class: 'rp-rail-uppg' }));
  var topp = app.querySelector('.las-vanster .las-topp'), botten = app.querySelector('.las-vanster .las-botten');
  if(topp) topp.appendChild(railText);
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
    AK8_UI.bindKeypad(app);
    kp.classList.add('keypad-hidden');        // syns först när en ruta har fokus (som i provbyggaren)
    var uppdatera = function(){
      var af = document.activeElement, skrivbar = !!(af && af.tagName === 'INPUT' && app.contains(af) && !af.disabled);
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
  ritaStart(); ritaResultat();
  // Boken öppnas direkt (hubben syns inte); Stäng, Esc och bakåt leder tillbaka till kapitelsidan
  var oppnad = false;
  new MutationObserver(function(){
    var b = document.body;
    if(!oppnad && b.dataset.klar === '1'){
      var o = document.querySelector('[data-oppna]');
      // alltid på startuppslaget (bokskalet minns annars läsplatsen)
      if(o){ oppnad = true; o.click(); gaTillSida(1); ritaRutor(); ritaRail(); }
    }
    if(oppnad && !b.classList.contains('bok-oppen') && cfg.tillbaka) location.href = cfg.tillbaka;
  }).observe(document.body, { attributes: true, attributeFilter: ['class', 'data-klar'] });
}

window.RepprovBok = { oppna: oppna, TEXT: TEXT, bokdata: function(){ return bokdata(); }, gaTillPost: gaTillPost,
  // för grinden och röken
  get prov(){ return def; }, gaTillSida: gaTillSida, avslutaNu: avsluta, startaNu: starta,
  ritaOm: function(){ ritaRutor(); ritaStart(); ritaResultat(); ritaRail(); } };
})();
