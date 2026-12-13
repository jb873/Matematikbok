/* repprov-karna.js — REPETITIONSPROVETS KÄRNA (window.Repprov), Joachim 2026-12-05.

   Ett repetitionsprov är ett test på kapitelsidan, i bokskalet (js/bok/), som rättas när eleven avslutar det.
   Den här filen har ingen DOM: provens data, rättningen, spärren, försöksloggen och loggningen till Mastery.
   Bokens uppslag ritas av js/repprov/repprov-bok.js, och samlingssidans rader av js/repprov/repprov-samling.js.
   Båda läser härifrån. Se KONVENTIONER, REPETITIONSPROV.

   PROVETS DATA (Repprov.registrera):
     { id, namn, titel, sub, taxonomi: 'K1_TAXONOMI', store: 'Mastery',    // namn: raden på samlingssidan ("Taluppfattning")
       miniraknare: false, sparrTimmar: 24, keypadOps: ['−'],
       moment: [ { namn, lov: [löv, …] }, … ],              // provets moment: namnet och en grupp befintliga löv
       momentnamn: { '<nod>': '<namn i provet>' },          // utan moment: valfritt namn per löv (annars taxonomins)
       uppgifter: [ { nr, lov: '<nod i taxonomin>', rubrik, delar: [del, …] }, … ] }   // rubrik: uppgiftens instruktion
   Uppgiften kan också ha (innehållsfilen 2026-12-05):
     intro (en rad)                    en rad under instruktionen (talen som ska ordnas); talen står med luft emellan
     bild (en fil)                     en bild under instruktionen, sökväg från provets sida (tallinjen)
     exempel (en lista med rader)      en exempelruta före uppgiften (som innehållsfilens "Exempel")
     utanBokstav: true                 delarna har inga a) b) (A, B, C på tallinjen; Minsta och Största)
     radvis: true                      delarna står på en rad
   Fälten för elevtext heter som elevtext-låsets fält (titel, sub, rubrik, fraga), så att låset ser dem.
   Bokens titel är titeln utan "Repetition · " ("Taluppfattning åk 7"); kortTitel sätter en annan.
   overrad: raden ovanför bokens titel (standard "Repetitionstest"); rail: rälens rubrik (standard "Repetition").
   En del är en fri ruta för slutsvaret (inga mellanled, ingen kontrollknapp):
     { fraga, svar }                   talet; likvärdiga skrivsätt godtas (42,5 = 42,50, 1 000 = 1000)
     { fraga, svar, decimaler: n }     avrundat svar: exakt värde med n decimaler (BESLUT 2026-11-27)
     { fraga, intervall: [a, b] }      ett tal från a till och med b (överslag)
     { fraga, mellan: [a, b] }         ett tal strängt mellan a och b ("skriv ett tal mellan")
     { typ: 'faktortrad', tal }        faktorträdet (js/repprov/faktortrad.js)
     { fraga: '… ☐ …', luckor: [a, …] } en ruta i stället för varje ☐; alla luckor rätt = delen rätt (talen, utan kedja)
     { ordning: [a, …] }               lika många rutor som tal: talen i den ordningen (storleksordning)
     { fraga, valfriOrdning: [a, …] }  lika många rutor som tal, i valfri ordning ("de tre första primtalen"; Joachim
                                       2026-12-11, bok 1 v2): rätt när rutorna har exakt facits tal
     { fraga, ord: ['4 hundratal', 'fyra hundratal'] }   ORDSVAR (Joachim 2026-12-11): bladens textruta med bokstäver,
                                       rättad med bladens jamforFritext mot de godtagna svaren (versaler och mellanslag
                                       spelar ingen roll); visa: facit som det står
     { fraga, markera: [tal, …], ratt: [tal, …] }   MARKERA (Joachim 2026-12-11): bladens "välj ur ruta" (valruta med
                                       flera rätta, k1 d4 v2): eleven trycker på talen, rätt är exakt de markerade i facit
     { …, mellanled: true }            "Skriv mellanleden": svaret är en kedja där något led före slutsvaret har fler
                                       räknetecken än frågan (47 + 38 = 40 + 30 + 7 + 8 = 70 + 15 = 85). Bara 85, eller
                                       47 + 38 = 85, är fel. led: innehållsfilens facitkedja, som grinden rättar.
     { …, metodled: true }             METODLEDSREGELN (Joachim 2026-12-10, nattorder del 3): minst ett led före
                                       slutsvaret, och varje led har uttryckets värde (296 + 147 = 300 + 143 = 443).
                                       Ledet ska ha ett räknetecken och vara något annat än frågan: bara 443, eller
                                       296 + 147 = 443, är fel, liksom ett led med ett annat värde. led: facitkedjan.
     { …, intervall, overslag: true }  "Gör en överslagsräkning" (Joachim 2026-12-05): ett ensamt svar räcker inte. Före
                                       svaret står ett led med avrundade tal (20 · 30 = 600): ledet har ett räknetecken,
                                       och varje tal i det slutar på 0 eller 5 eller har färre värdesiffror än uppgiftens
                                       tal på samma plats. "576" och "18 · 32 = 576" är fel. led: facits överslag.
     { …, lov: '<löv>' }               delens eget löv (Mult/div: a–d multiplikation, e–h division). Delen loggar där;
                                       ett försök per löv och uppgift. Uppgiftens alla löv står i samma moment.
     likhet: false                     rutan står efter frågan, utan =; tecken: '≈' i stället för =
     uttryck, forenkla, insatt, rader  ALGEBRA I RUTAN (Joachim 2026-12-11), se rattaDel nedan
     { …, form: '<form>' }             SVARSFORMEN (Joachim 2026-12-10, nattorder del 4): enklaste form, blandad form,
                                       bråkform, decimalform eller tal. Rätt värde i fel form är fel (formBesked).
   BRÅK I RUTAN (nattorder del 4): brak: true på provet gör det till ett bråkprov (se BRÅK I RUTAN nedan).
   Uppgiften kan ha moment: '<namn>' (Joachim 2026-12-10, nattorder del 3): uppgiften står i det momentet. Behövs
   när samma löv står i flera av provets moment (terminsprovets böcker: momenttabellen i innehållsfilen).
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
  // Provsidan laddar den här filen med ?v=<filens märke> (verktyg/versionsmarkera.js): en ändrad fil får en ny adress,
  // så att en vanlig omladdning aldrig kör ny HTML med en gammal kärna ur cachen (Joachim 2026-12-05)
  def.sparrTimmar = def.sparrTimmar == null ? 24 : def.sparrTimmar;
  def.miniraknare = !!def.miniraknare;
  (def.uppgifter || []).forEach(function(u){
    (u.delar || []).forEach(function(d, i){
      d.nyckel = u.nr + '-' + i; d.bokstav = u.delar.length > 1 && !u.utanBokstav ? 'abcdefghijklmnop'.charAt(i) : '';
      if(d.brak == null) d.brak = !!def.brak;    // bråkprovet: delarna läser bråk (BRÅK I RUTAN)
    });
  });
  PROV[def.id] = def;
  return def;
}
function hamta(id){ return PROV[id] || null; }
function kortTitel(def){ return def.kortTitel || String(def.titel || '').replace(/^Repetition\s*·\s*/, ''); }

/* ---------- Taxonomin: momentens namn ---------- */

/* Provets taxonomi, med de delade noderna (delatMed, Joachim 2026-12-10, nattorder del 5): K2 delar bråk↔decimal
   (bd-*) med K1, som noder i K1 ("single-source, dubblas ej"). De står i provet som i taxonomins egen lista, och
   loggas i sin hemvist (STORE-REGELN, storeFor). */
function taxonomi(def){
  var t = window[def.taxonomi || 'K1_TAXONOMI'], ut = (t && t.noder) || [];
  var delade = [];
  ut.forEach(function(n){
    var dm = n.delatMed, kalla = dm && dm.kalla && window[String(dm.kalla).toUpperCase().replace(/-/g, '_')];
    if(!kalla || !kalla.noder || !dm.noder) return;
    kalla.noder.forEach(function(k){ if(dm.noder.indexOf(k.id) >= 0) delade.push(k); });
  });
  return delade.length ? ut.concat(delade) : ut;
}
// STORE-REGELN (k2-taxonomi.js): en delad nod loggas i exakt en store, sin hemvist. Bråk↔decimal (bd-*) loggas i
// k1-storen (window.Mastery), via bd-prefixet som provbyggarens logg-hook; allt annat i provets store.
function storeFor(def, lov){ return /^bd-/.test(lov) ? window.Mastery : window[def.store || 'Mastery']; }
function nod(def, id){ var n = taxonomi(def); for(var i = 0; i < n.length; i++) if(n[i].id === id) return n[i]; return null; }
function momentNamn(def, id){
  if(def.momentnamn && def.momentnamn[id]) return def.momentnamn[id];
  var n = nod(def, id);
  return n ? ((n.visning && n.visning.titel) || n.namn) : id;
}
function delPoang(d){ return d.poang == null ? 1 : d.poang; }
function lovAv(u, d){ return (d && d.lov) || u.lov; }
// Uppgiftens löv i den ordning de först står (en uppgift med löv per del har flera)
function uppgiftLov(u){ var ut = []; (u.delar || []).forEach(function(d){ var l = lovAv(u, d); if(ut.indexOf(l) < 0) ut.push(l); }); if(!ut.length) ut.push(u.lov); return ut; }
// Antalet rutor i en del (luckor och ordning har flera; faktorträdet räknas som en)
function antalRutor(d){ return d.luckor ? d.luckor.length : d.ordning ? d.ordning.length : d.valfriOrdning ? d.valfriOrdning.length : 1; }
function uppgiftPoang(u){ return (u.delar || []).reduce(function(s, d){ return s + delPoang(d); }, 0); }

// Uppgiftens moment: med def.moment gruppens namn (nyckeln), annars uppgiftens löv
function momentAv(def, u){
  if(def.moment){
    if(u.moment) return u.moment;   // uppgiftens eget moment (samma löv i flera moment)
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

/* POTENSER I RUTAN (Joachim 2026-12-13, order Terminsprov åk 8): upphöjt tal (2³) och grundpotensform (4,7 · 10⁵).
   INMATNINGEN är knappsatsens potensknapp i en vanlig ruta (AK8_UI byggarKnapp: ² direkt, siffror efter blir upphöjda),
   samma knappsats som åttans potens- och grundpotenssidor (ak8/k1); ett fysiskt tangentbord ger 2^3. De upphöjda
   siffrorna läses som i algebran (AlgBrak.utanUpphojt). RÄTTNINGEN följer potenssidornas regler (blad-ak8-d4.js):
   potensform = rätt bas och rätt exponent (skrivpot: 4³ är inte 2⁶ fast värdet är detsamma), grundpotensform = rätt
   värde och 1 ≤ koefficienten < 10 (gps: 47 · 10⁴ är inte grundpotensform). Facit skrivs som eleven ser det ('2⁶',
   '4,7 · 10⁵'). Bara en del med form 'potensform' eller 'grundpotensform' läser potenser; andra delar som förut. */
var POTFORMER = { 'potensform': true, 'grundpotensform': true };
function potForm(d){ return !!(d && (POTFORMER[d.form] || d._potens)); }   // _potens: formBesked prövar värdet utan formen
function utanUpphojt(s){ return window.AlgBrak && AlgBrak.utanUpphojt ? AlgBrak.utanUpphojt(s) : String(s); }
// "2³", "2^3", "4,7 · 10⁵", "4,7×10^5": { varde, form: 'potens', bas, exp } eller { varde, form: 'grundpotens', k, exp }
function lasPotens(s){
  if(s == null) return null;
  var t = utanUpphojt(s).replace(/[\s\u00a0\u202f\u2009]/g, '').replace(/[\u2212\u2013\u2014]/g, '-').replace(/[×*]/g, '·').replace(/,/g, '.'), m;
  if((m = /^(\d+(?:\.\d+)?)·10\^\(?(-?\d+)\)?$/.exec(t))) return { varde: +m[1] * Math.pow(10, +m[2]), form: 'grundpotens', k: +m[1], exp: +m[2] };
  if((m = /^(\d+(?:\.\d+)?)\^\(?(-?\d+)\)?$/.exec(t))) return { varde: Math.pow(+m[1], +m[2]), form: 'potens', bas: +m[1], exp: +m[2] };
  return null;
}
// Ett facit som är en potens ('2⁶', '4,7 · 10⁵') läses; ett tal står kvar
function facitAv(f){ return typeof f === 'string' && lasPotens(f) || f; }
function facitVarde(f){ f = facitAv(f); return f && typeof f === 'object' ? f.varde : f; }

/* BRÅK I RUTAN (format A, Joachim 2026-12-10, nattorder del 4). Den fria rutan tar bråk: bråkknappen lägger ett
   staplat bråk i rutan (AK8_UI.brakIRuta, KONVENTIONER "Divisionsknappen"), och blandad form skrivs som ett heltal
   tätt intill bråket (K-I). Rutans text sparas med det staplade bråket inom hakparentes: [3/4], [9/12] + [2/12],
   2[1/3] (blandad form), [(3 · 5)/(4 · 5)] (ett bråk med uttryck, k2 d7:s staplade bråk). I ett bråkprov (d.brak)
   läses också handskrivet 3/4 som ett bråk och 2 1/3 som blandad form (bråkdelen mindre än 1), och "av" som
   multiplikation (3/4 av 28). Bråkstrecket räknas inte som räknetecken i mellanledsregeln (antalTecken). */
var MR = '[\\s   ]';
function brakText(s, brak){
  var t = String(s).replace(/[−–—]/g, '-');
  t = t.replace(new RegExp('(\\d+)' + MR + '*\\[' + MR + '*(\\d+)' + MR + '*/' + MR + '*(\\d+)' + MR + '*\\]', 'g'), '($1+$2/$3)');
  for(var i = 0; i < 8 && /\[[^\[\]]*\]/.test(t); i++) t = t.replace(/\[([^\[\]]*)\]/g, '($1)');
  if(brak){
    t = t.replace(new RegExp('(^|[^\\d.,\\s   ])(' + MR + '*)(\\d+)' + MR + '+(\\d+)' + MR + '*/' + MR + '*(\\d+)', 'g'),
      function(m, f, mr, h, a, b){ return +a < +b ? f + mr + '(' + h + '+' + a + '/' + b + ')' : m; });
    t = t.replace(/(^|[^a-zåäö])av(?![a-zåäö])/gi, '$1·');
  }
  return t;
}
// Slutsvaret och dess form: { varde, decimaler?, form: 'heltal'|'decimal'|'brak'|'blandad', t, n } eller null.
// Utan brak: bara tal (som lasTal).
function lasSlut(s, brak, pot){
  if(s == null) return null;
  var tal = lasTal(s);
  if(tal) return { varde: tal.varde, decimaler: tal.decimaler, form: tal.decimaler ? 'decimal' : 'heltal' };
  if(pot){ var p = lasPotens(s); if(p) return p; }   // POTENSER I RUTAN
  var t = String(s).replace(/[\s   ]+/g, ' ').replace(/[−–—]/g, '-').trim(), m;
  var stapl = /\[/.test(t);
  if(!brak && !stapl) return null;
  var tecken = function(x){ return x ? -1 : 1; };
  if((m = /^(-?) ?(\d+) ?\[ ?(\d+) ?\/ ?(\d+) ?\]$/.exec(t)) || (brak && (m = /^(-?) ?(\d+) (\d+) ?\/ ?(\d+)$/.exec(t)) && +m[3] < +m[4])){
    if(!+m[4]) return null;
    return { varde: tecken(m[1]) * (+m[2] + m[3] / m[4]), form: 'blandad', hel: +m[2], t: +m[3], n: +m[4] };
  }
  if((m = /^(-?) ?\[ ?(\d[\d ]*?) ?\/ ?(\d[\d ]*?) ?\]$/.exec(t)) || (brak && (m = /^(-?) ?(\d[\d ]*?) ?\/ ?(\d[\d ]*?)$/.exec(t)))){
    var p = +m[2].replace(/ /g, ''), q = +m[3].replace(/ /g, '');
    if(!q) return null;
    return { varde: tecken(m[1]) * p / q, form: 'brak', t: p, n: q };
  }
  return null;
}
function sgd(a, b){ a = Math.abs(a); b = Math.abs(b); while(b){ var r = a % b; a = b; b = r; } return a; }
/* SVARSFORMEN (Joachim 2026-12-10, nattorder del 4): d.form per deluppgift. enklaste form: ett bråk vars täljare och
   nämnare saknar gemensam faktor, och blandad form när värdet är större än 1 (Joachim 2026-12-11: "svaret ska vid
   beräkning alltid vara i enklaste form och då ska svaret vara i blandad form om bråket är större än 1"; ett heltal
   när värdet är helt); blandad form: ett heltal och ett bråk mindre än 1
   i enklaste form (ett heltal när värdet är helt); bråkform: ett bråk; decimalform: ett decimaltal (eller heltal);
   tal: ett tal utan bråkstreck. Rätt värde i fel form är fel. */
var FORMER = {
  'enklaste form': function(x){ return (x.form === 'brak' && x.n > 1 && Math.abs(x.t) < x.n && sgd(x.t, x.n) === 1) || FORMER['blandad form'](x); },
  'blandad form':  function(x){ return (x.form === 'blandad' && x.t > 0 && x.t < x.n && sgd(x.t, x.n) === 1) || x.form === 'heltal'; },
  'bråkform':      function(x){ return x.form === 'brak'; },
  'decimalform':   function(x){ return x.form === 'decimal' || x.form === 'heltal'; },
  'tal':           function(x){ return x.form === 'decimal' || x.form === 'heltal'; },
  // POTENSER I RUTAN (2026-12-13): potensform = en potens (basen och exponenten prövas i rattaDel); grundpotensform =
  // koefficient · 10^exponent med 1 ≤ koefficienten < 10
  'potensform':      function(x){ return x.form === 'potens'; },
  'grundpotensform': function(x){ return x.form === 'grundpotens' && x.k >= 1 && x.k < 10; }
};
function formOk(d, slut){ var f = FORMER[d.form]; return !f || !!(slut && f(slut)); }

// Ett leds värde: tal, · × * : / + − och parenteser. Allt annat (en bokstav, en mening) är inget värde: null.
// Bråken läses först (brakText).
function raknaLed(s, brak, pot){
  var t = (pot ? utanUpphojt(brakText(s, brak)).replace(/\^/g, '**') : brakText(s, brak)).replace(/[\s   ]/g, '').replace(/[−–—]/g, '-').replace(/[·×*]/g, '*').replace(/[:÷]/g, '/').replace(/,/g, '.');
  if(!t || !/^[\d.+\-*/()]+$/.test(t) || !/\d/.test(t)) return null;
  try { var v = Function('"use strict";return (' + t + ')')(); return typeof v === 'number' && isFinite(v) ? v : null; }
  catch(e){ return null; }
}
/* ELEVENS SVAR, OCKSÅ SOM EN KEDJA (Joachim 2026-12-05: "50 · 20 = 1000" på överslaget rättades fel). Ett svar
   får visa vägen: "50 · 20 = 1000", "= 1000", "50 · 20 ≈ 1000". Slutsvaret är det sista ledet och rättas som förut.
   Varje led före det ska gå att räkna, och ett = ska stå mellan lika värden (≈ får stå mellan olika). En kedja
   som inte håller ("50 · 20 = 900") är fel, också om slutsvaret ligger rätt. Utan = eller ≈: bara talet. */
// brak: slutsvaret får vara ett bråk eller i blandad form (lasSlut); ett staplat bråk läses alltid
function lasSvar(s, brak, pot){
  var str = String(s);
  if(!/[=≈]/.test(str)) return lasSlut(str, brak, pot);
  var led = str.split(/([=≈])/);
  if(led[0].replace(/[\s   ]/g, '') === '') led = led.slice(2);   // "= 1000": ett inledande tecken utan led
  var sista = lasSlut(led[led.length - 1], brak, pot);
  if(!sista) return null;
  var varden = [];
  for(var i = 0; i < led.length; i += 2){ var v = raknaLed(led[i], brak, pot); if(v == null) return null; varden.push(v); }
  for(var k = 1; k < led.length; k += 2) if(led[k] === '=' && !lika(varden[(k - 1) / 2], varden[(k + 1) / 2])) return null;
  return sista;
}

// Räknetecknen i ett led (förtecknet först räknas inte). I ett bråkprov är bråkstrecket inget räknetecken, varken
// staplat eller skrivet med /, och "av" är ett gångertecken (BRÅK I RUTAN).
function antalTecken(s, brak){
  var t = String(s).replace(/[\[\]]/g, '');
  if(brak) t = t.replace(/\//g, ' ').replace(/(^|[^a-zåäö])av(?![a-zåäö])/gi, '$1·');
  t = t.replace(/[\s   ]/g, '').replace(/[−–—]/g, '-').replace(/^-/, '');
  return (t.match(/[+\-·×*:÷/]/g) || []).length;
}
// MELLANLEDEN: något led före slutsvaret har fler räknetecken än frågan
function harMellanled(d, svar){
  var led = String(svar).split(/[=≈]/);
  if(led[0].replace(/[\s   ]/g, '') === '') led = led.slice(1);
  var fore = led.slice(0, -1), n = antalTecken(d.insatt ? algText(d.insatt.uttryck) : (d.fraga || ''), d.brak);
  return fore.some(function(l){ return antalTecken(l, d.brak) > n; });
}
/* ÖVERSLAGET (Joachim 2026-12-05): ett led före slutsvaret med avrundade tal. Ett tal är avrundat om det slutar på
   0 eller 5, eller har färre värdesiffror än uppgiftens tal på samma plats (har ledet inte lika många tal som
   uppgiften: färre än uppgiftens tal med minst värdesiffror). Ledet ska ha ett räknetecken. */
function talen(s){ return String(s).replace(/(\d)[\s   ]+(?=\d)/g, '$1').match(/\d+(?:[.,]\d+)?/g) || []; }
function vardesiffror(t){
  var d = t.replace(/[.,]/g, '').replace(/^0+/, '');
  if(!/[.,]/.test(t)) d = d.replace(/0+$/, '');
  return Math.max(1, d.length);
}
function avrundatLed(d, led){
  if(!antalTecken(led)) return false;
  var upp = talen(d.fraga || ''), mina = talen(led);
  if(!mina.length) return false;
  var minst = upp.length ? Math.min.apply(null, upp.map(vardesiffror)) : Infinity;
  return mina.every(function(t, i){
    if(/[05]$/.test(t.replace(/[.,]/g, ''))) return true;
    var jamfor = upp.length === mina.length ? vardesiffror(upp[i]) : minst;
    return vardesiffror(t) < jamfor;
  });
}
/* METODLEDEN (Joachim 2026-12-10): minst ett led före slutsvaret som har ett räknetecken och inte är frågan
   själv, och varje led har uttryckets värde (facit). Kedjans likheter prövas redan av lasSvar. */
function utanMellanrum(s){ return String(s).replace(/[\s   \[\]]/g, '').replace(/[−–—]/g, '-').replace(/[×*]/g, '·').replace(/[:÷]/g, '/'); }
// Varje led har uttryckets värde (facit): också med ≈ mellan leden, där kedjan annars får byta värde
function ledenHarVardet(d, svar){
  var led = String(svar).split(/[=≈]/), facit = facitVarde([].concat(d.svar)[0]);
  if(led[0].replace(/[\s   ]/g, '') === '') led = led.slice(1);
  return led.every(function(l){ var v = raknaLed(l, d.brak, potForm(d)); return v != null && lika(v, facit); });
}
function harMetodled(d, svar){
  var led = String(svar).split(/[=≈]/);
  if(led[0].replace(/[\s   ]/g, '') === '') led = led.slice(1);
  if(led.length < 2 || !ledenHarVardet(d, svar)) return false;
  var fraga = utanMellanrum(d.fraga || ''), slut = utanMellanrum(led[led.length - 1]);
  // I ett bråkprov är också ett bråk före slutsvaret ett led (5/12 + 1/12 = 6/12 = 1/2), fast bråkstrecket inte
  // är ett räknetecken: ledet är varken frågan eller slutsvaret (beslut N27, nattorder del 5)
  return led.slice(0, -1).some(function(l){
    var u = utanMellanrum(l);
    return u !== fraga && (antalTecken(l, d.brak) > 0 || (d.brak && u !== slut));
  });
}
function harOverslag(d, svar){
  var led = String(svar).split(/[=≈]/);
  if(led[0].replace(/[\s   ]/g, '') === '') led = led.slice(1);
  return led.slice(0, -1).some(function(l){ return avrundatLed(d, l); });
}

// Flera rutor (luckor, ordning): svaret är en lista, en sträng per ruta. I ett bråkprov får rutan bära ett bråk;
// med d.form har varje ruta den formen.
function rattaRutor(facit, svar, d){
  d = d || {};
  var lista = Array.isArray(svar) ? svar : [];
  if(!lista.some(function(v){ return v != null && String(v).trim() !== ''; })) return 'tom';
  for(var i = 0; i < facit.length; i++){
    var t = lasSlut(lista[i], d.brak);
    if(!t || !lika(t.varde, facit[i]) || !formOk(d, t)) return 'fel';
  }
  return 'ratt';
}

/* VALFRI ORDNING, ORDSVAR OCH MARKERA (Joachim 2026-12-11, Terminsprov Taluppfattning bok 1 v2: "kopplas med befintliga
   komponenter"). Rutorna i valfri ordning: varje facittal i exakt en ruta. Ordsvaret: bladens jamforFritext (blad-karna-b.js,
   gemener, utan mellanslag) mot de godtagna svaren. Markera: bladens valruta med flera rätta, rätt när de markerade talen
   är exakt facits. */
function rattaValfri(facit, svar, d){
  var lista = Array.isArray(svar) ? svar : [];
  if(!lista.some(function(v){ return v != null && String(v).trim() !== ''; })) return 'tom';
  if(lista.length !== facit.length) return 'fel';
  var kvar = facit.slice();
  for(var i = 0; i < lista.length; i++){
    var t = lasSlut(lista[i], d && d.brak);
    var j = t ? kvar.findIndex(function(f){ return lika(t.varde, f); }) : -1;
    if(j < 0) return 'fel';
    kvar.splice(j, 1);
  }
  return 'ratt';
}
function rattaOrd(d, svar){
  if(svar == null || Array.isArray(svar) || String(svar).trim() === '') return Array.isArray(svar) ? 'fel' : 'tom';
  return window.jamforFritext && window.jamforFritext(String(svar), d.ord) ? 'ratt' : 'fel';
}
function rattaMarkera(d, svar){
  var lista = Array.isArray(svar) ? svar.map(String) : [];
  if(!lista.length) return 'tom';
  var ratt = d.ratt.map(String);
  return lista.length === ratt.length && ratt.every(function(r){ return lista.indexOf(r) >= 0; }) ? 'ratt' : 'fel';
}

/* ALGEBRA I RUTAN (Joachim 2026-12-11, order Terminsprov Algebra: "ingen ny komponent, koppla det som redan finns").
   Rättarna är plattformens egna; här kopplas de in, ingen av dem ändras:
     { …, uttryck: true }      UTTRYCK SOM SVAR: bladens rättning av data-uttryck (blad-karna-b.js: jamforUttryck,
                               jamforForenkla, jamforFler; ensamtTal, trivialFaktorisering, utraknat). svar: facits
                               uttryck. Likvärdiga uttryck godtas, ett ensamt tal underkänns.
     { …, forenkla: true }     FÖRENKLA: AlgBrak.gradePoly mot facit (svar), med bokstavsordningen och undantaget för
                               negativ första term. Rätt värde i fel form är fel, med förenklingsrättningens besked
                               (formBesked: "Rätt värde – skriv svaret i bokstavsordning.").
     { …, insatt: { uttryck, varden } }   INSÄTTNING: som bladens (BLAD_INSATT.godkand): det första ledet är uttrycket
                               med talet insatt, leden rättas på värde (mellanled/metodled som förut). Mellanledsregeln
                               räknar uttryckets räknetecken, inte frågans text ("4x + 11 när x = 7").
     { …, rader: 'ekvation' }  RADERNA (ekvationssidans radfunktion, k3 d4): svaret är en lista med rader [vl, hl], bråk
                               som [t|n]. Rättas av EkvRattare.domKedja i läget utskriven med sistaRaden: varje rad har
                               samma lösning, sista raden är variabel = lösningen, och raderna är minst balansmetodens
                               1 + 2n. Med ekvation: { vl, hl } står ekvationen tryckt först (bok 4); en elev som
                               skriver av den som första rad får det (facit står så). Utan den är elevens första rad
                               ekvationen, och den ska ha facits lösning (svar). variabel: bokstaven (standard x).
     { …, rader: 'utrakning' } varje led (radernas vänster- och högerled i ordning) har samma värde, svar, och det
                               sista är talet. Något led före svaret har ett räknetecken: ett ensamt svar är fel. Det
                               första ledet får vara uttrycket (radUttryck, likvärdiga godtas: bok 2 uppgift 7).
     { …, svarEnhet: 'år' }    facit har en enhet som rutan inte visar ("7 år"): svaret godtas med och utan den. */
function algText(s){
  var t = String(s == null ? '' : s);
  for(var i = 0; i < 8 && /\[[^\[\]]*\]/.test(t); i++) t = t.replace(/\[([^\[\]]*)\]/g, '($1)');   // staplat bråk: [x/3]
  return t.trim();
}
function rattaUttryck(godk, svar){
  var W = window, u = algText(svar);
  godk = [].concat(godk).map(String);
  if(!u || !W.jamforUttryck) return 'fel';
  var ok = W.jamforUttryck(u, godk) || godk.some(function(g){ return W.jamforForenkla(u, g); }) || godk.some(function(g){ return W.jamforFler(u, g); });
  if(ok && W.ensamtTal(u) && !godk.some(W.ensamtTal)) ok = false;
  if(ok && W.trivialFaktorisering(u, godk)) ok = false;
  if(ok && W.utraknat(u, godk)) ok = false;
  return ok ? 'ratt' : 'fel';
}
function gradeForenkla(d, svar){
  var A = window.AlgBrak;
  return A ? A.gradePoly(algText(svar), String(d.svar)) : { status: 'fel' };
}
function utanSvarEnhet(d, s){
  if(!d.svarEnhet) return s;
  var e = String(d.svarEnhet).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return String(s).replace(new RegExp('[\\s   ]*' + e + '\\s*$'), '');
}
function insattOk(d, svar){
  var led = String(svar).split(/[=≈]/);
  if(led[0].replace(/[\s   ]/g, '') === '') led = led.slice(1);
  var BI = window.BLAD_INSATT;
  return led.length > 1 && !!BI && BI.godkand(algText(led[0]), d.insatt.uttryck, d.insatt.varden);
}
// Radernas text: [t|n] är ett staplat bråk (EkvKedja.las med ra), som rättarna läser som (t)/(n)
function radText(s){ return String(s == null ? '' : s).replace(/\[([^\[\]|]*)\|([^\[\]|]*)\]/g, '($1)/($2)').trim(); }
function raderAv(svar){
  return (Array.isArray(svar) ? svar : []).map(function(r){ r = Array.isArray(r) ? r : []; return { vl: radText(r[0]), hl: radText(r[1]) }; })
    .filter(function(r){ return r.vl !== '' || r.hl !== ''; });
}
/* EKVATIONENS DOM PER RAD (A9, Joachim 2026-12-11): samma dom som rättningen, med raden den gäller, så att sidan efter
   avslut kan markera raderna som ekvationssidan i k3 d4 (EkvKedja.markera). svar: elevens rader [vl, hl] som de står,
   tomma rader med. Ut: { status: per rad 'ok' | 'fel' | null (tom, eller inte nådd efter första felaktiga raden),
   besked: EkvRattare-nyckel eller null, klar, fel }. klar är rättningen (rattaRader). En avskriven tryckt ekvation (A4)
   är godkänd och får 'ok'. Utan tryckt ekvation är första raden elevens ekvation: fel lösning gör den till den felaktiga
   raden. Raderna för få: sista ifyllda raden är röd, som på ekvationssidan. */
function ekvationDom(d, svar){
  var alla = (Array.isArray(svar) ? svar : []).map(function(r){ r = Array.isArray(r) ? r : []; return { vl: radText(r[0]), hl: radText(r[1]) }; });
  var plats = [], status = alla.map(function(){ return null; }), ut = { status: status, besked: null, klar: false, fel: false };
  alla.forEach(function(r, i){ if(r.vl !== '' || r.hl !== '') plats.push(i); });
  var rader = plats.map(function(i){ return alla[i]; });
  var EP = window.EkvParser, ER = window.EkvRattare, v = d.variabel || 'x', uppg, forst = 0;
  if(!rader.length) return ut;
  if(!EP || !ER){ ut.fel = true; return ut; }
  if(d.ekvation){
    uppg = { vl: d.ekvation.vl, hl: d.ekvation.hl };
    if(EP.upprepar(uppg, rader[0])){ status[plats[0]] = 'ok'; forst = 1; }
  } else {
    uppg = rader[0]; forst = 1;
    var e = EP.parseEkvation(uppg.vl, uppg.hl, { variabel: v });
    if(!EP.harUnikLosning(e) || !lika(EP.losningAv(e), +[].concat(d.svar)[0])){ status[plats[0]] = 'fel'; ut.fel = true; return ut; }
    status[plats[0]] = 'ok';
  }
  var rest = rader.slice(forst);
  // Bara svaret (x = 21) som enda rad, utan tryckt ekvation: för få rader, som ekvationssidans forFa (sista raden röd)
  if(!rest.length && !d.ekvation && EP.arLost(uppg.vl, uppg.hl, { variabel: v })){ status[plats[0]] = 'fel'; ut.besked = 'forFa'; ut.fel = true; }
  if(!rest.length) return ut;
  var dom = ER.domKedja({ vl: uppg.vl, hl: uppg.hl, variabel: v }, rest, { lage: 'utskriven', regler: { sistaRaden: true } });
  dom.status.forEach(function(s, j){ if(s === 'ok' || s === 'fel') status[plats[forst + j]] = s; });
  if(dom.forFa && dom.sistIfylld >= 0) status[plats[forst + dom.sistIfylld]] = 'fel';
  ut.besked = dom.besked; ut.klar = dom.klar; ut.fel = status.indexOf('fel') >= 0;
  return ut;
}
function rattaUtrakning(d, rader){
  var led = [], facit = +[].concat(d.svar)[0];
  rader.forEach(function(r){ [r.vl, r.hl].forEach(function(c){ c.split('=').forEach(function(x){ x = x.trim(); if(x) led.push(x); }); }); });
  if(led.length) led[led.length - 1] = utanSvarEnhet(d, led[led.length - 1]);
  if(led.length && /[a-zåäö]/i.test(led[0])){
    if(!d.radUttryck || rattaUttryck(d.radUttryck, led[0]) !== 'ratt') return 'fel';
    led = led.slice(1);
  }
  if(led.length < 2) return 'fel';
  if(!led.every(function(l){ var x = raknaLed(l, false); return x != null && lika(x, facit); })) return 'fel';
  var slut = lasSlut(led[led.length - 1], false);
  if(!slut || !lika(slut.varde, facit)) return 'fel';
  return led.slice(0, -1).some(function(l){ return antalTecken(l) > 0; }) ? 'ratt' : 'fel';
}
function rattaRader(d, svar){
  if(!Array.isArray(svar)) return svar == null || String(svar).trim() === '' ? 'tom' : 'fel';
  var rader = raderAv(svar);
  if(!rader.length) return 'tom';
  return d.rader === 'ekvation' ? (ekvationDom(d, svar).klar ? 'ratt' : 'fel') : rattaUtrakning(d, rader);
}

// En dels status: 'ratt', 'fel' eller 'tom' (inte besvarad).
function rattaDel(d, svar){
  if(d.typ === 'faktortrad') return window.Faktortrad ? window.Faktortrad.ratta(d.tal, svar) : 'tom';
  if(d.rader) return rattaRader(d, svar);
  if(d.ord) return rattaOrd(d, svar);
  if(d.markera) return rattaMarkera(d, svar);
  if(d.valfriOrdning) return rattaValfri(d.valfriOrdning, svar, d);
  if(d.luckor) return rattaRutor(d.luckor, svar, d);
  if(d.ordning) return rattaRutor(d.ordning, svar, d);
  if(svar == null || Array.isArray(svar) || String(svar).trim() === '') return Array.isArray(svar) ? 'fel' : 'tom';
  if(d.uttryck) return rattaUttryck(d.svar, svar);
  if(d.forenkla) return gradeForenkla(d, svar).status === 'ratt' ? 'ratt' : 'fel';
  svar = utanSvarEnhet(d, svar);
  var tal = lasSvar(svar, d.brak, potForm(d));
  if(!tal) return 'fel';
  if(d.insatt && !insattOk(d, svar)) return 'fel';
  // MELLANLEDEN: också här har varje led uttryckets värde (terminsprovets rök, Joachim 2026-12-10)
  if(d.mellanled && (!harMellanled(d, svar) || (d.svar != null && !ledenHarVardet(d, svar)))) return 'fel';
  if(d.metodled && !harMetodled(d, svar)) return 'fel';
  if(d.overslag && !harOverslag(d, svar)) return 'fel';
  if(d.intervall) return tal.varde >= d.intervall[0] - 1e-9 && tal.varde <= d.intervall[1] + 1e-9 ? 'ratt' : 'fel';
  if(d.mellan) return tal.varde > d.mellan[0] + 1e-9 && tal.varde < d.mellan[1] - 1e-9 ? 'ratt' : 'fel';
  var facit = [].concat(d.svar).map(facitAv);
  // POTENSFORM (potenssidornas skrivpot): rätt bas och rätt exponent, inte bara rätt värde
  if(d.form === 'potensform')
    return facit.some(function(f){ return tal.form === 'potens' && f && f.form === 'potens' && lika(tal.bas, f.bas) && lika(tal.exp, f.exp); }) ? 'ratt' : 'fel';
  var vardeOk = facit.some(function(f){
    if(f && typeof f === 'object') return lika(tal.varde, f.varde);   // ett facit som är en potens: värdet
    // provbyggarens rättning (gradeSub, typ numeric) där den finns; samma jämförelse annars
    var PM = window.ProvbyggarMotor;
    if(PM && PM.gradeSub && (tal.form === 'heltal' || tal.form === 'decimal')) return PM.gradeSub({ type: 'numeric', answer: f }, String(tal.varde)).status === 'correct' && lika(tal.varde, f);
    return lika(tal.varde, f);
  });
  if(!vardeOk) return 'fel';
  // AVRUNDADE SVAR (BESLUT 2026-11-27): exakt det antal decimaler uppgiften anger, avslutande nolla inräknad
  if(d.decimaler != null && tal.decimaler !== d.decimaler) return 'fel';
  // SVARSFORMEN: rätt värde i fel form är fel
  if(!formOk(d, tal)) return 'fel';
  return 'ratt';
}
// Beskedet efter avslut (Joachim 2026-12-10, nattorder del 4): "Skriv svaret i <form>" när delen bara är fel för att
// slutsvaret står i fel form; annars null
function formBesked(d, svar){
  // FÖRENKLA: förenklingsrättningens besked när värdet är rätt men formen inte (ordningen, lika termer …)
  if(d && d.forenkla){
    if(svar == null || Array.isArray(svar) || String(svar).trim() === '') return null;
    var g = gradeForenkla(d, svar);
    return g.status === 'form' && g.besked ? g.besked : null;
  }
  if(!d || !d.form || !FORMER[d.form] || d.luckor || d.ordning || d.valfriOrdning || d.markera || d.ord || rattaDel(d, svar) !== 'fel') return null;
  if(d.form === 'potensform'){ var p = lasSvar(utanSvarEnhet(d, svar), d.brak, true); if(p && p.form === 'potens') return null; }
  var utan = {}; for(var k in d) utan[k] = d[k]; utan._potens = potForm(d); utan.form = null;
  if(rattaDel(utan, svar) !== 'ratt') return null;
  return d.form === 'tal' ? 'Skriv svaret som ett tal' : 'Skriv svaret i ' + d.form;
}

// Hela provet: { poang, max, delar: {nyckel: status}, uppgifter: {nr: {poang, max, status}}, moment: [{nod, namn, poang, max, andel, farg}] }
function ratta(def, svar){
  svar = svar || {};
  var res = { poang: 0, max: 0, delar: {}, uppgifter: {}, moment: [] };
  var perMoment = {};
  moment(def).forEach(function(m){ perMoment[m.nod] = { nod: m.nod, namn: m.namn, poang: 0, max: 0 }; res.moment.push(perMoment[m.nod]); });
  def.uppgifter.forEach(function(u){
    var up = { poang: 0, max: 0, ratt: 0, besvarade: 0, antal: u.delar.length, lov: {} };
    uppgiftLov(u).forEach(function(l){ up.lov[l] = { ratt: 0, besvarade: 0, antal: 0 }; });
    u.delar.forEach(function(d){
      var st = rattaDel(d, svar[d.nyckel]), pl = up.lov[lovAv(u, d)];
      res.delar[d.nyckel] = st;
      up.max += delPoang(d);
      pl.antal++;
      if(st === 'ratt'){ up.poang += delPoang(d); up.ratt++; pl.ratt++; }
      if(st !== 'tom'){ up.besvarade++; pl.besvarade++; }
    });
    // uppgiftens försök: rätt om alla delar är rätta; tom om ingen del är besvarad (då loggas inget).
    // Med löv per del: samma sak för varje löv (delarna på lövet)
    var status = function(x){ return !x.besvarade ? 'tom' : (x.ratt === x.antal ? 'ratt' : 'fel'); };
    up.status = status(up);
    Object.keys(up.lov).forEach(function(l){ up.lov[l] = status(up.lov[l]); });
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
  var tom = varde == null || varde === '' || (Array.isArray(varde) && !varde.some(function(v){ return v; }));
  if(tom) delete s.pagaende.svar[key]; else s.pagaende.svar[key] = varde;
  spara(id, s);
}

/* AVSLUT: rättas, loggas och sparas. Ett försök per uppgift och löv (löv per del: ett försök per löv), som momentens test: samma post
   (Mastery.loggaForsok, 'ratt'/'fel') i samma store. En uppgift utan svar loggas inte (som en tom ruta i testen).
   Lövfältet sätts inte: provet färgar inte metodträningens träd (window.__aktuellLov är tomt under loggningen).
   En nod som inte är ett löv loggas inte; grinden säger till om en sådan tagg. */
function avsluta(id, nu){
  var def = hamta(id), s = las(id);
  if(!s.pagaende) return null;
  nu = nu == null ? Date.now() : nu;
  var res = ratta(def, s.pagaende.svar);
  var loggade = [];
  var lov = window.__aktuellLov; window.__aktuellLov = null;
  try {
    def.uppgifter.forEach(function(u){
      var up = res.uppgifter[u.nr];
      uppgiftLov(u).forEach(function(l){
        var st = up.lov[l], n = nod(def, l), store = storeFor(def, l);
        if(st === 'tom' || !n || n.niva !== 'lovnod' || !store || !store.loggaForsok) return;
        store.loggaForsok(l, st);
        loggade.push([l, st]);
      });
    });
  } finally { window.__aktuellLov = lov; }
  var forsok = { start: s.pagaende.start, slut: nu, svar: s.pagaende.svar, poang: res.poang, max: res.max,
    moment: res.moment.map(function(m){ return { nod: m.nod, poang: m.poang, max: m.max }; }), loggat: loggade };
  s.forsok.push(forsok);
  s.pagaende = null;
  spara(id, s);
  return forsok;
}

// Samma tid kort, för samlingssidans rad (Joachim 2026-12-06): "sön 6 dec 14.32"
var DAG_KORT = ['sön', 'mån', 'tis', 'ons', 'tors', 'fre', 'lör'];
var MANAD_KORT = ['jan', 'feb', 'mars', 'apr', 'maj', 'juni', 'juli', 'aug', 'sep', 'okt', 'nov', 'dec'];
function tidKort(ts){
  var d = new Date(ts), p = function(n){ return (n < 10 ? '0' : '') + n; };
  return DAG_KORT[d.getDay()] + ' ' + d.getDate() + ' ' + MANAD_KORT[d.getMonth()] + ' ' + p(d.getHours()) + '.' + p(d.getMinutes());
}
// Repetitionens namn på samlingssidan ("Taluppfattning"): fältet namn, annars bokens titel
function namn(def){ return def.namn || kortTitel(def); }

// Tiden då provet kan göras igen, i ord: "lördag 6 december kl. 11.42"
function tidText(ts){
  var d = new Date(ts), p = function(n){ return (n < 10 ? '0' : '') + n; };
  var dag = d.toLocaleDateString('sv-SE', { weekday: 'long', day: 'numeric', month: 'long' });
  return dag + ' kl. ' + p(d.getHours()) + '.' + p(d.getMinutes());
}

window.Repprov = {
  registrera: registrera, hamta: hamta, kortTitel: kortTitel, alla: function(){ return Object.keys(PROV).map(hamta); },
  moment: moment, momentAv: momentAv, momentRubrik: momentRubrik, maxPoang: maxPoang, uppgiftPoang: uppgiftPoang, nod: nod, momentNamn: momentNamn,
  lasTal: lasTal, lasPotens: lasPotens, rattaDel: rattaDel, lovAv: lovAv, uppgiftLov: uppgiftLov, antalRutor: antalRutor, harMellanled: harMellanled, harMetodled: harMetodled, lasSlut: lasSlut, formBesked: formBesked, storeFor: storeFor, brakText: brakText, harOverslag: harOverslag, raderAv: raderAv, ekvationDom: ekvationDom, ratta: ratta, farg: farg, tranaMer: tranaMer,
  las: las, spara: spara, status: status, starta: starta, sparaSvar: sparaSvar, avsluta: avsluta, tidText: tidText, tidKort: tidKort, namn: namn,
  nyckel: nyckel
};
})();
