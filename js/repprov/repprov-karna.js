/* repprov-karna.js — REPETITIONSPROVETS KÄRNA (window.Repprov), Joachim 2026-12-05.

   Ett repetitionsprov är ett test på kapitelsidan, i bokskalet (js/bok/), som rättas när eleven avslutar det.
   Den här filen har ingen DOM: provens data, rättningen, spärren, försöksloggen och loggningen till Mastery.
   Bokens uppslag ritas av js/repprov/repprov-bok.js, och kapitelsidans kort av js/kapitel/kapitel-lista.js.
   Båda läser härifrån. Se KONVENTIONER, REPETITIONSPROV.

   PROVETS DATA (Repprov.registrera):
     { id, titel, sub, taxonomi: 'K1_TAXONOMI', store: 'Mastery',          // sub: kortets beskrivning
       miniraknare: false, sparrTimmar: 24, keypadOps: ['−'],
       moment: [ { namn, lov: [löv, …] }, … ],              // provets moment: namnet och en grupp befintliga löv
       momentnamn: { '<nod>': '<namn i provet>' },          // utan moment: valfritt namn per löv (annars taxonomins)
       uppgifter: [ { nr, lov: '<nod i taxonomin>', rubrik, delar: [del, …] }, … ] }   // rubrik: uppgiftens instruktion
   Fälten för elevtext heter som elevtext-låsets fält (titel, sub, rubrik, fraga), så att låset ser dem.
   Bokens titel är titeln utan "Repetition · " ("Taluppfattning åk 7"); kortTitel sätter en annan.
   En del är en fri ruta för slutsvaret (inga mellanled, ingen kontrollknapp):
     { fraga, svar }                   talet; likvärdiga skrivsätt godtas (42,5 = 42,50, 1 000 = 1000)
     { fraga, svar, decimaler: n }     avrundat svar: exakt värde med n decimaler (BESLUT 2026-11-27)
     { fraga, intervall: [a, b] }      ett tal från a till och med b (överslag)
     { fraga, mellan: [a, b] }         ett tal strängt mellan a och b ("skriv ett tal mellan")
     { typ: 'faktortrad', tal }        faktorträdet (js/repprov/faktortrad.js)
   poang per del, standard 1.
   MOMENTEN (Joachim 2026-12-05): med `moment` är ett moment en grupp av befintliga löv, i listans ordning, och varje
   uppgifts löv står i exakt ett moment. Poängen summeras per moment; varje uppgift loggar på sitt eget löv. Ett
   moment utan uppgift visas inte. Utan `moment` är momenten uppgifternas löv, i den ordning de först står.

   LAGRING (bara localStorage, lämnar aldrig enheten): 'repprov.<id>.v1' = { pagaende, forsok: [...] }.
   pagaende = { start, svar: { '<nr>-<del>': värde } }. Varje avslut läggs sist i forsok och sparas för alltid. */
(function(){
'use strict';

var PROV = {};
var TIMME = 3600 * 1000;

function registrera(def){
  if(!def || !def.id) throw new Error('Repprov.registrera: provet saknar id');
  def.sparrTimmar = def.sparrTimmar == null ? 24 : def.sparrTimmar;
  def.miniraknare = !!def.miniraknare;
  (def.uppgifter || []).forEach(function(u){
    (u.delar || []).forEach(function(d, i){ d.nyckel = u.nr + '-' + i; d.bokstav = u.delar.length > 1 ? 'abcdefghijklmnop'.charAt(i) : ''; });
  });
  PROV[def.id] = def;
  return def;
}
function hamta(id){ return PROV[id] || null; }
function kortTitel(def){ return def.kortTitel || String(def.titel || '').replace(/^Repetition\s*·\s*/, ''); }

/* ---------- Taxonomin: momentens namn ---------- */

function taxonomi(def){ var t = window[def.taxonomi || 'K1_TAXONOMI']; return (t && t.noder) || []; }
function nod(def, id){ var n = taxonomi(def); for(var i = 0; i < n.length; i++) if(n[i].id === id) return n[i]; return null; }
function momentNamn(def, id){
  if(def.momentnamn && def.momentnamn[id]) return def.momentnamn[id];
  var n = nod(def, id);
  return n ? ((n.visning && n.visning.titel) || n.namn) : id;
}
function delPoang(d){ return d.poang == null ? 1 : d.poang; }
function uppgiftPoang(u){ return (u.delar || []).reduce(function(s, d){ return s + delPoang(d); }, 0); }

// Uppgiftens moment: med def.moment gruppens namn (nyckeln), annars uppgiftens löv
function momentAv(def, u){
  if(def.moment){
    for(var i = 0; i < def.moment.length; i++) if((def.moment[i].lov || []).indexOf(u.lov) >= 0) return def.moment[i].namn;
    return u.lov;   // ett löv utan moment — repprov-grind fäller det
  }
  return u.lov;
}
function momentRubrik(def, nyckel){
  if(def.moment) for(var i = 0; i < def.moment.length; i++) if(def.moment[i].namn === nyckel) return def.moment[i].namn;
  return momentNamn(def, nyckel);
}
// Momenten i provets ordning: [{ nod, namn, lov: [...], uppgifter: [nr], max }] (nod = momentets nyckel)
function moment(def){
  var ut = [], per = {};
  if(def.moment) def.moment.forEach(function(m){ per[m.namn] = { nod: m.namn, namn: m.namn, lov: (m.lov || []).slice(), uppgifter: [], max: 0 }; });
  def.uppgifter.forEach(function(u){
    var k = momentAv(def, u);
    if(!per[k]) per[k] = { nod: k, namn: momentRubrik(def, k), lov: [u.lov], uppgifter: [], max: 0 };
    per[k].uppgifter.push(u.nr);
    per[k].max += uppgiftPoang(u);
  });
  // listans ordning, sedan det som står utanför den; ett moment utan uppgift visas inte
  var ordning = (def.moment || []).map(function(m){ return m.namn; });
  def.uppgifter.forEach(function(u){ var k = momentAv(def, u); if(ordning.indexOf(k) < 0) ordning.push(k); });
  ordning.forEach(function(k){ if(per[k] && per[k].uppgifter.length) ut.push(per[k]); });
  return ut;
}
function maxPoang(def){ return def.uppgifter.reduce(function(s, u){ return s + uppgiftPoang(u); }, 0); }

/* ---------- Rättningen ---------- */

// Elevens tal: siffror med decimalkomma (eller punkt), minus före, mellanslag som tusentalsavgränsare.
// Allt annat (ett uttryck, en bokstav) är inte ett tal och rättas som fel.
function lasTal(s){
  if(s == null) return null;
  var t = String(s).replace(/[\s   ]/g, '').replace(/[−–—]/g, '-').replace(',', '.');
  if(!/^-?(\d+(\.\d+)?|\.\d+)$/.test(t)) return null;
  return { varde: parseFloat(t), decimaler: t.indexOf('.') < 0 ? 0 : t.length - t.indexOf('.') - 1 };
}
var lika = function(a, b){ return Math.abs(a - b) < 1e-9 * Math.max(1, Math.abs(a), Math.abs(b)); };

// En dels status: 'ratt', 'fel' eller 'tom' (inte besvarad).
function rattaDel(d, svar){
  if(d.typ === 'faktortrad') return window.Faktortrad ? window.Faktortrad.ratta(d.tal, svar) : 'tom';
  if(svar == null || String(svar).trim() === '') return 'tom';
  var tal = lasTal(svar);
  if(!tal) return 'fel';
  if(d.intervall) return tal.varde >= d.intervall[0] - 1e-9 && tal.varde <= d.intervall[1] + 1e-9 ? 'ratt' : 'fel';
  if(d.mellan) return tal.varde > d.mellan[0] + 1e-9 && tal.varde < d.mellan[1] - 1e-9 ? 'ratt' : 'fel';
  var facit = [].concat(d.svar);
  var vardeOk = facit.some(function(f){
    // provbyggarens rättning (gradeSub, typ numeric) där den finns; samma jämförelse annars
    var PM = window.ProvbyggarMotor;
    if(PM && PM.gradeSub) return PM.gradeSub({ type: 'numeric', answer: f }, String(tal.varde)).status === 'correct' && lika(tal.varde, f);
    return lika(tal.varde, f);
  });
  if(!vardeOk) return 'fel';
  // AVRUNDADE SVAR (BESLUT 2026-11-27): exakt det antal decimaler uppgiften anger, avslutande nolla inräknad
  if(d.decimaler != null && tal.decimaler !== d.decimaler) return 'fel';
  return 'ratt';
}

// Hela provet: { poang, max, delar: {nyckel: status}, uppgifter: {nr: {poang, max, status}}, moment: [{nod, namn, poang, max, andel, farg}] }
function ratta(def, svar){
  svar = svar || {};
  var res = { poang: 0, max: 0, delar: {}, uppgifter: {}, moment: [] };
  var perMoment = {};
  moment(def).forEach(function(m){ perMoment[m.nod] = { nod: m.nod, namn: m.namn, poang: 0, max: 0 }; res.moment.push(perMoment[m.nod]); });
  def.uppgifter.forEach(function(u){
    var up = { poang: 0, max: 0, ratt: 0, besvarade: 0, antal: u.delar.length };
    u.delar.forEach(function(d){
      var st = rattaDel(d, svar[d.nyckel]);
      res.delar[d.nyckel] = st;
      up.max += delPoang(d);
      if(st === 'ratt'){ up.poang += delPoang(d); up.ratt++; }
      if(st !== 'tom') up.besvarade++;
    });
    // uppgiftens försök: rätt om alla delar är rätta; tom om ingen del är besvarad (då loggas inget)
    up.status = !up.besvarade ? 'tom' : (up.ratt === up.antal ? 'ratt' : 'fel');
    res.uppgifter[u.nr] = up;
    res.poang += up.poang; res.max += up.max;
    var mk = momentAv(def, u);
    perMoment[mk].poang += up.poang; perMoment[mk].max += up.max;
  });
  res.moment.forEach(function(m){ m.andel = m.max ? m.poang / m.max : 0; m.farg = farg(m.andel); });
  return res;
}

/* FYRFÄRGSSKALAN (gäller bara repetitionsprov): trädets fyra färger, gränserna Joachims 2026-12-05.
   grön = 100 %, gul ≥ 60 %, orange 34–59 %, röd < 34 %. */
function farg(andel){
  var p = andel * 100;
  if(p >= 100 - 1e-9) return 'gron';
  if(p >= 60 - 1e-9) return 'gul';
  if(p >= 34 - 1e-9) return 'orange';
  return 'rod';
}
// Momenten under grönt, lägst först (lika andel: provets ordning)
function tranaMer(res){
  return res.moment.map(function(m, i){ return { m: m, i: i }; })
    .filter(function(x){ return x.m.farg !== 'gron'; })
    .sort(function(a, b){ return (a.m.andel - b.m.andel) || (a.i - b.i); })
    .map(function(x){ return x.m; });
}

/* ---------- Lagringen, spärren och försöken ---------- */

function nyckel(id){ return 'repprov.' + id + '.v1'; }
function las(id){
  try { var s = JSON.parse(localStorage.getItem(nyckel(id))); if(s && Array.isArray(s.forsok)) return s; } catch(e){}
  return { pagaende: null, forsok: [] };
}
function spara(id, s){ try { localStorage.setItem(nyckel(id), JSON.stringify(s)); } catch(e){} }

// Status för kortet och startuppslaget. nu: tiden (för grinden), annars Date.now().
function status(id, nu){
  var def = hamta(id), s = las(id), senaste = s.forsok.length ? s.forsok[s.forsok.length - 1] : null;
  nu = nu == null ? Date.now() : nu;
  var kanIgen = senaste ? senaste.slut + def.sparrTimmar * TIMME : null;
  return { pagaende: !!s.pagaende, senaste: senaste, sparrad: !!(kanIgen && nu < kanIgen), kanIgen: kanIgen, antalForsok: s.forsok.length };
}

function starta(id, nu){
  var st = status(id, nu);
  if(st.sparrad) return null;
  var s = las(id);
  if(!s.pagaende){ s.pagaende = { start: nu == null ? Date.now() : nu, svar: {} }; spara(id, s); }
  return s.pagaende;
}
function sparaSvar(id, key, varde){
  var s = las(id);
  if(!s.pagaende) return;
  if(varde == null || varde === '') delete s.pagaende.svar[key]; else s.pagaende.svar[key] = varde;
  spara(id, s);
}

/* AVSLUT: rättas, loggas och sparas. Ett försök per uppgift på uppgiftens löv, som momentens test: samma post
   (Mastery.loggaForsok, 'ratt'/'fel') i samma store. En uppgift utan svar loggas inte (som en tom ruta i testen).
   Lövfältet sätts inte: provet färgar inte metodträningens träd (window.__aktuellLov är tomt under loggningen).
   En nod som inte är ett löv loggas inte; grinden säger till om en sådan tagg. */
function avsluta(id, nu){
  var def = hamta(id), s = las(id);
  if(!s.pagaende) return null;
  nu = nu == null ? Date.now() : nu;
  var res = ratta(def, s.pagaende.svar);
  var store = window[def.store || 'Mastery'], loggade = [];
  var lov = window.__aktuellLov; window.__aktuellLov = null;
  try {
    def.uppgifter.forEach(function(u){
      var up = res.uppgifter[u.nr], n = nod(def, u.lov);
      if(up.status === 'tom' || !n || n.niva !== 'lovnod' || !store || !store.loggaForsok) return;
      store.loggaForsok(u.lov, up.status);
      loggade.push([u.lov, up.status]);
    });
  } finally { window.__aktuellLov = lov; }
  var forsok = { start: s.pagaende.start, slut: nu, svar: s.pagaende.svar, poang: res.poang, max: res.max,
    moment: res.moment.map(function(m){ return { nod: m.nod, poang: m.poang, max: m.max }; }), loggat: loggade };
  s.forsok.push(forsok);
  s.pagaende = null;
  spara(id, s);
  return forsok;
}

// Tiden då provet kan göras igen, i ord: "lördag 6 december kl. 11.42"
function tidText(ts){
  var d = new Date(ts), p = function(n){ return (n < 10 ? '0' : '') + n; };
  var dag = d.toLocaleDateString('sv-SE', { weekday: 'long', day: 'numeric', month: 'long' });
  return dag + ' kl. ' + p(d.getHours()) + '.' + p(d.getMinutes());
}

window.Repprov = {
  registrera: registrera, hamta: hamta, kortTitel: kortTitel, alla: function(){ return Object.keys(PROV).map(hamta); },
  moment: moment, momentAv: momentAv, momentRubrik: momentRubrik, maxPoang: maxPoang, uppgiftPoang: uppgiftPoang, nod: nod, momentNamn: momentNamn,
  lasTal: lasTal, rattaDel: rattaDel, ratta: ratta, farg: farg, tranaMer: tranaMer,
  las: las, spara: spara, status: status, starta: starta, sparaSvar: sparaSvar, avsluta: avsluta, tidText: tidText,
  nyckel: nyckel
};
})();
