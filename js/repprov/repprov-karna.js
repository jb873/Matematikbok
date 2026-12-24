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
   PROCENT I RUTAN (Joachim 2026-12-14, åk 8 Procent): procent: true på provet; se PROCENT I RUTAN nedan. keypadOps:
   tangenter som provet lägger till på knappsatsen (['%', '≈']), repprov-bok.js.
   Uppgiften kan ha forsokPerRuta: true (lästal i två led, Joachim 2026-12-14): varje del loggar ett eget försök, på
   sitt löv; och avsnitt: '<rubrik>' när delarnas löv står i olika moment (bokens avsnitt; poängen räknas per dels löv).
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
      // DELENS BOKSTAV UR DATAN (åk 8 Algebra bok 9–10, 2026-12-13): "a) problemtext" med flera etikettrutor under;
      // första rutan bär bokstaven och problemtexten (deltext), de följande ingen bokstav
      if(d.delBokstav != null) d.bokstav = d.delBokstav;
      if(d.brak == null) d.brak = !!def.brak;    // bråkprovet: delarna läser bråk (BRÅK I RUTAN)
      if(d.potenser == null && def.potenser) d.potenser = true;   // åttans terminsprov: rutorna läser potenser och √
      if(d.procent == null && def.procent) d.procent = true;      // åttans Procent: "p %" i rutan (PROCENT I RUTAN)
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
// En dels moment: uppgiftens, utom i en uppgift med avsnitt (delarnas löv i olika moment, åk 8 Procent bok 4,
// 2026-12-14): där räknas delen i momentet med dess löv
function delMoment(def, u, d){
  if(def.moment && u.avsnitt && d && d.lov)
    for(var i = 0; i < def.moment.length; i++) if((def.moment[i].lov || []).indexOf(d.lov) >= 0) return def.moment[i].namn;
  return momentAv(def, u);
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
    (u.delar && u.delar.length ? u.delar : [null]).forEach(function(d){
      var k = delMoment(def, u, d);
      if(!per[k]) per[k] = { nod: k, namn: momentRubrik(def, k), lov: [u.lov], uppgifter: [], max: 0 };
      if(per[k].uppgifter.indexOf(u.nr) < 0) per[k].uppgifter.push(u.nr);
      per[k].max += d ? delPoang(d) : 0;
    });
  });
  // listans ordning, sedan det som står utanför den; ett moment utan uppgift visas inte
  var ordning = (def.moment || []).map(function(m){ return m.namn; });
  def.uppgifter.forEach(function(u){ (u.delar || []).forEach(function(d){ var k = delMoment(def, u, d); if(ordning.indexOf(k) < 0) ordning.push(k); }); });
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

/* POTENSER I RUTAN (Joachim 2026-12-13, ordrarna Terminsprov åk 8, ramen, och Taluppfattning, åtta böcker): upphöjt
   tal (2³, 10⁻³, (−2)³), grundpotensform (4,7 · 10⁵) och kvadratrot (√49, √(5² + 12²)). INMATNINGEN är rutans
   potensknapp (repprov-bok.js, åttans potensruta: bas och upphöjd exponent, som bråkknappen) och knappsatsens √;
   ett fysiskt tangentbord ger 2^3. Rutans text har exponenten upphöjd (2³, 10⁻³) eller med ^ (2^3, 10^(-3)).
   RÄKNINGEN (raknaLed): + − · / ( ), potenser (exponenten binder hårdast: −3⁴ = −81, (−2)³ = −8) och √ (roten ur
   det som står närmast efter: ett tal, en parentes eller en potens). Exponenten är inget räknetecken.
   FORMERNA (d.form, innehållsfilens "form:"): potens = en bas och en exponent, och rätt bas och exponent (skrivpot i
   blad-ak8-d4.js: 4³ är inte 2⁶); grundpotensform = koefficient · 10^exponent med 1 ≤ koefficienten < 10 (gps);
   primtalsfaktorer i potensform = primtal som baser, varje bas en gång, exponenten 1 skrivs inte (2² · 3, baserna i
   valfri ordning); tal = ett tal utan potens och bråkstreck. Rätt värde i fel form är fel, med besked (formBesked).
   GODTAS OCKSÅ (d.ocksa, innehållsfilens "godtas också"): ett annat svar som också är rätt (9⁰: 1; x² = 64: −8;
   1 000 000: 10⁶), i sin egen form. Facit skrivs som eleven ser det ('2⁶', '4,7 · 10⁵'). Delar med d.potenser
   (provets potenser: true) eller en potensform läser potenser; andra delar som förut. */
var POTFORMER = { 'potens': true, 'grundpotensform': true, 'primtalsfaktorer i potensform': true };
function potLas(d){ return !!(d && (d.potenser || POTFORMER[d.form] || d._potens)); }   // _potens: formBesked prövar värdet utan formen
var UPPHOJDA = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '-' };
function utanUpphojt(s){ return String(s).replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+/g, function(m){ return '^(' + m.split('').map(function(c){ return UPPHOJDA[c]; }).join('') + ')'; }); }
// Texten för räkning och läsning: utan mellanrum, - för minus, · för gånger, / för division, . för decimalkomma,
// exponenten efter ^ (en enkel exponent utan parentes)
function potText(s){
  return utanUpphojt(s).replace(/[\s   ]/g, '').replace(/[−–—]/g, '-').replace(/[×*]/g, '·')
    .replace(/[:÷]/g, '/').replace(/,/g, '.').replace(/\^\((-?\d+)\)/g, '^$1');
}
// Ett leds värde med potenser och √ (rekursiv nedstigning); null om något inte går att läsa
function potRakna(s){
  var t = potText(s), i = 0;
  if(!t || !/\d/.test(t) || !/^[\d.+\-·/()^√]+$/.test(t)) return null;
  function tal(){ var m = /^\d+(?:\.\d+)?|^\.\d+/.exec(t.slice(i)); if(!m) return null; i += m[0].length; return parseFloat(m[0]); }
  function atom(){
    var c = t.charAt(i);
    if(c === '('){ i++; var v = summa(); if(v == null || t.charAt(i) !== ')') return null; i++; return v; }
    if(c === '√'){ i++; var r = potens(); return r == null || r < 0 ? null : Math.sqrt(r); }
    return tal();
  }
  function potens(){ var b = atom(); if(b == null) return null; if(t.charAt(i) !== '^') return b; i++; var e = tecken(); return e == null ? null : Math.pow(b, e); }
  function tecken(){ var c = t.charAt(i); if(c === '-'){ i++; var v = tecken(); return v == null ? null : -v; } if(c === '+'){ i++; return tecken(); } return potens(); }
  function produkt(){ var v = tecken(); while(v != null && (t.charAt(i) === '·' || t.charAt(i) === '/')){ var op = t.charAt(i++), w = tecken(); if(w == null) return null; v = op === '·' ? v * w : v / w; } return v; }
  function summa(){ var v = produkt(); while(v != null && (t.charAt(i) === '+' || t.charAt(i) === '-')){ var op = t.charAt(i++), w = produkt(); if(w == null) return null; v = op === '+' ? v + w : v - w; } return v; }
  var v = summa();
  return v != null && i === t.length && isFinite(v) ? v : null;
}
// Slutsvaret som potens: { varde, form: 'potens', bas, exp } (bas inom parentes: (−2)³; −2³ är minus en potens:
// form 'minuspotens'), { varde, form: 'grundpotens', k, exp } eller en produkt av faktorer { varde, form: 'produkt' };
// heltalsfaktorer står i faktorer: [[bas, exp, upphöjd]]. Ett ensamt tal: null (lasTal läser det).
function lasPotens(s){
  if(s == null) return null;
  var t = potText(s), delar = t.split('·'), F = /^(\((-?\d+(?:\.\d+)?)\)|(-?\d+(?:\.\d+)?))(?:\^(-?\d+))?$/, fl = [];
  for(var i = 0; i < delar.length; i++){
    var m = F.exec(delar[i]); if(!m) return null;
    var parentes = m[2] != null, b = +(parentes ? m[2] : m[3]), e = m[4] != null ? +m[4] : null;
    fl.push({ b: b, e: e, parentes: parentes, minus: !parentes && b < 0 });
  }
  var varde = fl.reduce(function(v, f){ return v * (f.e == null ? f.b : f.minus ? -Math.pow(-f.b, f.e) : Math.pow(f.b, f.e)); }, 1);
  var faktorer = fl.every(function(f){ return !f.parentes && !f.minus && f.b === Math.floor(f.b); })
    ? fl.map(function(f){ return [f.b, f.e == null ? 1 : f.e, f.e != null]; }) : null;
  if(fl.length === 1){
    if(fl[0].e == null) return null;
    return { varde: varde, form: fl[0].minus ? 'minuspotens' : 'potens', bas: fl[0].b, exp: fl[0].e, faktorer: faktorer };
  }
  if(fl.length === 2 && fl[0].e == null && !fl[0].parentes && fl[1].b === 10 && !fl[1].parentes && fl[1].e != null)
    return { varde: varde, form: 'grundpotens', k: fl[0].b, exp: fl[1].e, faktorer: faktorer };
  if(!fl.some(function(f){ return f.e != null; }) && !faktorer) return null;
  return { varde: varde, form: 'produkt', faktorer: faktorer };
}
function primtal(n){ if(n < 2 || n !== Math.floor(n)) return false; for(var p = 2; p * p <= n; p++) if(n % p === 0) return false; return true; }
// Ett facit som är en potens ('2⁶', '4,7 · 10⁵') läses; ett tal står kvar
function facitAv(f){ return typeof f === 'string' && lasPotens(f) || f; }
function facitVarde(f){ f = facitAv(f); return f && typeof f === 'object' ? f.varde : f; }
// Ett "godtas också"-svar: samma form och samma värde (en potens: samma bas och exponent)
function ocksaLika(a, t){
  if(!a || !t) return false;
  if(a.form === 'potens') return t.form === 'potens' && lika(t.bas, a.bas) && lika(t.exp, a.exp);
  if(a.form === 'grundpotens') return t.form === 'grundpotens' && lika(t.varde, a.varde);
  return (t.form === 'heltal' || t.form === 'decimal') && lika(t.varde, a.varde);
}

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
/* PROCENT I RUTAN (Joachim 2026-12-14, order Terminsprov åk 8, del Procent; analysens beslut 1 och 2). Delar med
   d.procent (provets procent: true):
   - "p %" är p/100 i kedjans led, så att 51/75 = 68/100 = 68 % prövas på värde; "p % av" är gånger (8 % av 200).
   - Slutsvaret "p %" har formen procent: { varde: p/100, decimaler: p:s decimaler, form: 'procent' }. Formen procent
     (d.form, innehållsfilens "form: procent") kräver procenttecknet: rätt värde i en annan form (0,28, 28/100, eller 28
     utan tecknet) är fel, med beskedet "Skriv svaret i procentform" (FORMBESKED). decimaler räknas på p (56 %: 0).
   - ≈ I KEDJAN MED AVRUNDNINGSREGELN (KONVENTIONER, AVRUNDADE SVAR och procentraden "≈ ▢ = ▢ %"): ledet efter ≈
     är värdet före det, rätt avrundat till ledets egna decimaler (ett procentled: p:s decimaler + 2), och kedjan går
     vidare med det avrundade värdet. 23/41 ≈ 0,56 = 56 % är rätt; 23/41 ≈ 0,57 och 17/58 ≈ 0,29 = 29,3 % är fel. Ett
     led efter ≈ som inte är ett tal (ett uttryck) prövas inte. Utan procent är ≈ fritt som förut (överslaget).
   - "…" (eller "...") sist i ett led är miniräknarens visning, avkortad (194/0,23 = 843,478… ≈ 843): ledet står för
     värdet avkortat (eller avrundat) till ledets decimaler, och kedjan går vidare med det exakta värdet. Slutsvaret
     har aldrig "…".
   - METODLEDEN: frågans uttryck (d.fragaUttryck, "42 av 75" som 42/75) är inget metodled, och ett formbyte utan
     räknetecken (0,8 = 80 %) är ett led när det är något annat än slutsvaret. Med avrundningsregeln (d.decimaler,
     "Skriv uträkningen" med ≈-led tillåtet, efterarbetet 2026-12-14 punkt 1) har leden inte slutsvarets värde: där
     gäller kedjan, = mellan lika värden och ≈ med avrundningsregeln (procentKedja), och ett ensamt slutsvar är fel.
   - PROCENTFORMEN EFTER EN KEDJA (efterarbetet punkt 2): en kedja som är rätt men slutar utan procenttecknet
     (42/75 = 56/100 = 56) är fel med beskedet "Skriv svaret i procentform", som ett ensamt 56.
   - PROCENTENHETER (efterarbetet punkt 3): d.procentenheter (facits enhet procentenheter). Skillnaden mellan två
     procenttal får skrivas med % på talen, 5 % − 3 % = 2 läses som 5 − 3 = 2; slutsvaret står utan % (2 % är fel). */
var AVKORT = /(?:…|\.\.\.)[\s   ]*$/;
// PROCENTENHETER: kedjan utan procenttecknen på talen; null när slutsvaret har procenttecknet
function procentenhetText(s){
  var str = String(s), led = str.split(/[=≈]/);
  if(/%/.test(led[led.length - 1])) return null;
  return str.replace(/(\d)[\s\u00a0\u202f\u2009]*%/g, '$1');
}
function avkortat(s){ return AVKORT.test(String(s)); }
function procentText(s){
  return String(s).replace(AVKORT, '').replace(/(\d)[\s   ]+(?=\d)/g, '$1')
    .replace(/%[\s   ]*av(?![a-zåäö])/gi, '%·')
    .replace(/(\d+(?:[.,]\d+)?)[\s   ]*%/g, '($1/100)');
}
// Ett leds decimaler när ledet är ett tal eller ett procenttal (p:s decimaler + 2); annars null
function ledDecimaler(l){
  var m = /^-?\d+(?:\.(\d+))?(%?)$/.exec(String(l).replace(AVKORT, '').replace(/[\s   ]/g, '').replace(/[−–—]/g, '-').replace(',', '.'));
  return m ? (m[1] ? m[1].length : 0) + (m[2] ? 2 : 0) : null;
}
function avrunda(x, r){ var f = Math.pow(10, r), y = x * f; return Math.round(y + Math.abs(y) * 1e-12) / f; }
function avkorta(x, r){ var f = Math.pow(10, r), y = x * f; return Math.trunc(y + Math.abs(y) * 1e-12) / f; }
// Ett avkortat led (…) med r decimaler visar x: x avkortat eller avrundat till r decimaler
function visarAvkortat(vis, r, x){ return r != null && (lika(vis, avkorta(x, r)) || lika(vis, avrunda(x, r))); }
// Kedjan i en procentdel: = mellan lika värden (ett avkortat led: visningen), ≈ med avrundningsregeln
function procentKedja(led, varden){
  var nu = avkortat(led[0]) ? null : varden[0];   // värdet kedjan bär (null: okänt, kedjan började med en visning)
  for(var k = 1; k < led.length; k += 2){
    var j = (k + 1) / 2, h = led[k + 1], v = varden[j], r = ledDecimaler(h);
    if(led[k] === '='){
      if(avkortat(h)){ if(r == null || (nu != null && !visarAvkortat(v, r, nu))) return false; continue; }
      if(nu != null){ if(!lika(nu, v)) return false; }
      else if(!visarAvkortat(varden[j - 1], ledDecimaler(led[k - 1]), v)) return false;
      nu = v;
    } else {
      if(nu != null && r != null && !(avkortat(h) ? visarAvkortat(v, r, nu) : lika(v, avrunda(nu, r)))) return false;
      nu = avkortat(h) ? (nu == null ? null : nu) : v;
    }
  }
  return true;
}
// Slutsvaret i procentform ("56 %", "29,3 %"): { varde: p/100, decimaler, form: 'procent', p } eller null
function lasProcent(s){
  var m = /^(-?\d+(?:[.,]\d+)?)%$/.exec(String(s).replace(/[\s   ]/g, '').replace(/[−–—]/g, '-'));
  if(!m) return null;
  var t = m[1].replace(',', '.');
  return { varde: parseFloat(t) / 100, decimaler: t.indexOf('.') < 0 ? 0 : t.length - t.indexOf('.') - 1, form: 'procent', p: parseFloat(t) };
}

// Slutsvaret och dess form: { varde, decimaler?, form: 'heltal'|'decimal'|'brak'|'blandad'|'procent', t, n } eller null.
// Utan brak: bara tal (som lasTal). proc: också procentform (PROCENT I RUTAN).
function lasSlut(s, brak, pot, proc){
  if(s == null) return null;
  if(proc){ var pr = lasProcent(s); if(pr) return pr; }
  var tal = lasTal(s);
  if(tal) return { varde: tal.varde, decimaler: tal.decimaler, form: tal.decimaler ? 'decimal' : 'heltal' };
  if(pot){
    var p = lasPotens(s); if(p) return p;   // POTENSER I RUTAN (null: ett uttryck, inget svar)
    if(/√/.test(s)){ var r = potRakna(s); if(r != null) return { varde: r, form: 'rot' }; }   // √49: en rot, inget tal
  }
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
  'procent':       function(x){ return x.form === 'procent'; },   // PROCENT I RUTAN (2026-12-14): talet med procenttecken
  // POTENSER I RUTAN (2026-12-13): potens = en bas och en exponent (basen och exponenten prövas i rattaDel);
  // grundpotensform = koefficient · 10^exponent med 1 ≤ koefficienten < 10; primtalsfaktorer i potensform = primtal
  // som baser, varje bas en gång, en exponent som skrivs är minst 2
  'potens':          function(x){ return x.form === 'potens'; },
  'grundpotensform': function(x){ return x.form === 'grundpotens' && x.k >= 1 && x.k < 10; },
  'primtalsfaktorer i potensform': function(x){
    var f = x.faktorer; if(!f || !f.length) return false;
    return f.every(function(p, i){ return primtal(p[0]) && (!p[2] || p[1] >= 2) && p[1] >= 1
      && f.every(function(q, j){ return j === i || q[0] !== p[0]; }); });
  }
};
function formOk(d, slut){ var f = FORMER[d.form]; return !f || !!(slut && f(slut)); }

// Ett leds värde: tal, · × * : / + − och parenteser. Allt annat (en bokstav, en mening) är inget värde: null.
// Bråken läses först (brakText).
function raknaLed(s, brak, pot, proc){
  if(proc) s = procentText(s);   // PROCENT I RUTAN: "p %" är p/100, "…" är en avkortad visning
  if(pot) return potRakna(brakText(s, brak));   // POTENSER I RUTAN: potenser och √
  var t = brakText(s, brak).replace(/[\s   ]/g, '').replace(/[−–—]/g, '-').replace(/[·×*]/g, '*').replace(/[:÷]/g, '/').replace(/,/g, '.');
  if(!t || !/^[\d.+\-*/()]+$/.test(t) || !/\d/.test(t)) return null;
  try { var v = Function('"use strict";return (' + t + ')')(); return typeof v === 'number' && isFinite(v) ? v : null; }
  catch(e){ return null; }
}
/* ELEVENS SVAR, OCKSÅ SOM EN KEDJA (Joachim 2026-12-05: "50 · 20 = 1000" på överslaget rättades fel). Ett svar
   får visa vägen: "50 · 20 = 1000", "= 1000", "50 · 20 ≈ 1000". Slutsvaret är det sista ledet och rättas som förut.
   Varje led före det ska gå att räkna, och ett = ska stå mellan lika värden (≈ får stå mellan olika). En kedja
   som inte håller ("50 · 20 = 900") är fel, också om slutsvaret ligger rätt. Utan = eller ≈: bara talet. */
// brak: slutsvaret får vara ett bråk eller i blandad form (lasSlut); ett staplat bråk läses alltid
function lasSvar(s, brak, pot, proc){
  var str = String(s);
  if(!/[=≈]/.test(str)) return lasSlut(str, brak, pot, proc);
  var led = str.split(/([=≈])/);
  if(led[0].replace(/[\s   ]/g, '') === '') led = led.slice(2);   // "= 1000": ett inledande tecken utan led
  var sista = lasSlut(led[led.length - 1], brak, pot, proc);
  if(!sista) return null;
  var varden = [];
  for(var i = 0; i < led.length; i += 2){ var v = raknaLed(led[i], brak, pot, proc); if(v == null) return null; varden.push(v); }
  if(proc) return procentKedja(led, varden) ? sista : null;   // PROCENT I RUTAN: ≈ med avrundningsregeln, avkortade led
  for(var k = 1; k < led.length; k += 2) if(led[k] === '=' && !lika(varden[(k - 1) / 2], varden[(k + 1) / 2])) return null;
  return sista;
}

// Räknetecknen i ett led (förtecknet först räknas inte). I ett bråkprov är bråkstrecket inget räknetecken, varken
// staplat eller skrivet med /, och "av" är ett gångertecken (BRÅK I RUTAN).
function antalTecken(s, brak){
  var t = String(s).replace(/[\[\]]/g, '');
  if(brak) t = t.replace(/\//g, ' ').replace(/(^|[^a-zåäö])av(?![a-zåäö])/gi, '$1·');
  t = t.replace(/[\s   ]/g, '').replace(/[−–—]/g, '-').replace(/^-/, '');
  return (t.match(/[+\-·×*:÷/]/g) || []).length;
}
// MELLANLEDEN: något led före slutsvaret har fler räknetecken än frågan
function harMellanled(d, svar){
  var led = String(svar).split(/[=≈]/);
  if(led[0].replace(/[\s   ]/g, '') === '') led = led.slice(1);
  var fore = led.slice(0, -1), n = antalTecken(d.insatt ? algText(d.insatt.uttryck) : (d.fraga || ''), d.brak);
  return fore.some(function(l){ return antalTecken(l, d.brak) > n; });
}
/* ÖVERSLAGET (Joachim 2026-12-05): ett led före slutsvaret med avrundade tal. Ett tal är avrundat om det slutar på
   0 eller 5, eller har färre värdesiffror än uppgiftens tal på samma plats (har ledet inte lika många tal som
   uppgiften: färre än uppgiftens tal med minst värdesiffror). Ledet ska ha ett räknetecken. */
function talen(s){ return String(s).replace(/(\d)[\s   ]+(?=\d)/g, '$1').match(/\d+(?:[.,]\d+)?/g) || []; }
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
  // PROCENT I RUTAN med avrundningsregeln: kedjan (= lika, ≈ avrundat) i stället för slutsvarets värde i varje led;
  // slutsvarets värde prövar rattaDel
  if(d.procent && (d.decimaler != null || d._avrundning)) return !!lasSvar(svar, d.brak, potLas(d), true);
  var led = String(svar).split(/[=≈]/), facit = facitVarde([].concat(d.svar)[0]);
  if(led[0].replace(/[\s   ]/g, '') === '') led = led.slice(1);
  return led.every(function(l){
    var v = raknaLed(l, d.brak, potLas(d), d.procent);
    if(v != null && d.procent && avkortat(l)) return visarAvkortat(v, ledDecimaler(l), facit);   // miniräknarens visning
    return v != null && lika(v, facit);
  });
}
function harMetodled(d, svar){
  var led = String(svar).split(/[=≈]/);
  if(led[0].replace(/[\s   ]/g, '') === '') led = led.slice(1);
  if(led.length < 2 || !ledenHarVardet(d, svar)) return false;
  // potenser: 2³ och 2^3 är samma led (frågan skriven med ^ är fortfarande frågan)
  var norm = function(x){ var t = potLas(d) ? utanMellanrum(potText(x)) : utanMellanrum(x); return d.procent ? t.replace(/%av(?![a-zåäö])/gi, '%·') : t; };
  // PROCENT I RUTAN: frågans uttryck (fragaUttryck, "42 av 75" som 42/75) i stället för frågans text
  var fraga = norm(d.fragaUttryck || d.fraga || ''), slut = norm(led[led.length - 1]);
  // I ett bråkprov är också ett bråk före slutsvaret ett led (5/12 + 1/12 = 6/12 = 1/2), fast bråkstrecket inte
  // är ett räknetecken: ledet är varken frågan eller slutsvaret (beslut N27, nattorder del 5)
  return led.slice(0, -1).some(function(l){
    var u = norm(l);
    // PROCENT I RUTAN: ett formbyte (0,8 = 80 %) är också ett led, när det inte är slutsvaret
    return u !== fraga && (antalTecken(l, d.brak) > 0 || ((d.brak || d.procent) && u !== slut));
  });
}
function harOverslag(d, svar){
  var led = String(svar).split(/[=≈]/);
  if(led[0].replace(/[\s   ]/g, '') === '') led = led.slice(1);
  return led.slice(0, -1).some(function(l){ return avrundatLed(d, l); });
}

// Flera rutor (luckor, ordning): svaret är en lista, en sträng per ruta. I ett bråkprov får rutan bära ett bråk;
// med d.form har varje ruta den formen.
function rattaRutor(facit, svar, d){
  d = d || {};
  var lista = Array.isArray(svar) ? svar : [];
  if(!lista.some(function(v){ return v != null && String(v).trim() !== ''; })) return 'tom';
  for(var i = 0; i < facit.length; i++){
    var t = lasSlut(lista[i], d.brak, potLas(d), d.procent);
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
    var t = lasSlut(lista[i], d && d.brak, potLas(d), d && d.procent);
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
     { …, svarEnhet: 'år' }    facit har en enhet som rutan inte visar ("7 år"): svaret godtas med och utan den.
     { …, prob: { … } }        PROBLEMLÖSNINGEN (order Joachim 2026-12-15, "Problemlösningen i Terminsprovet ska använda
                               problemlösningsmotorn"): ett problem är en del, prob är problemlösningsmotorns modell
                               (ProbModell: delar, relationer, villkor, enhet, typ, form). Boken ritar formen med
                               motorns blad (form 'ekvation': ProbBlad; 'femsteg': ProbBlad2) och sparar svaret som data:
                               { rader: [[vl, hl]], svar } och för femstegsformen dessutom delar: [[namn, uttryck,
                               beräkning (null när rutan inte syns), värde, svar]] (och foljd); bråk som [t|n]. Rättas
                               av bladens egen rättning (ProbBlad.ratta, ProbBlad2.ratta: ProbRattare med dess regler —
                               eleven väljer själv vilken del som är x, namnen rättas inte, första felet i metodordningen).
                               Ett löst problem är en poäng (poäng per uppgift, KONVENTIONER Problemlösning). */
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
/* FÖRENKLA I ÅK 8 (order Joachim 2026-12-13, "Terminsprov åk 8, del Algebra", beslut 1–3):
     kedja: true      facit är en kedja (uttrycket = mellanledet = svaret) och eleven får skriva den. Varje led har uttryckets
                      värde, det sista ledet rättas som förut (gradePoly). Utan kedja: bara svaret, som i åk 7.
     parentesled: u   ledet utan parentes krävs: något led före svaret rättas av åttans mellanledsrättare från k2 d3
                      (MellanledRattare.grade, "kravt": samma termer, tecknen inuti bytta, ingen hopslagning, ordningen
                      fri) mot uttrycket u. Ett mellansteg med parentesen kvar krävs inte (beslut 3) men får stå.
     ocksa            ett annat svar som facit godtar ("godtas också −x + 14").
   POTENSER (beslut 2): ett svar med potenser skrivs med högsta graden först (x² + 5x), sedan bokstavsordning och
   siffertermen sist. 5x + x² är rätt värde i fel form: beskedet "Skriv svaret i enklaste form" (FORMBESKED). */
function gradeForenkla(d, svar){
  var A = window.AlgBrak;
  if(!A) return { status: 'fel' };
  var t = algText(svar), facit = String(d.svar);
  if(potLas(d)) t = medUpphojt(t);
  var led = t.split('=').map(function(x){ return x.trim(); });
  if(led.length > 1 && led[0] === '') led.shift();
  if(led.length > 1 && !(d.kedja || d.parentesled)) return { status: 'fel' };
  var slut = led[led.length - 1];
  var g = A.gradePoly(slut, facit);
  if(g.status !== 'ratt' && d.ocksa && d.ocksa.some(function(o){ return normUttr(o) === normUttr(slut); })) g = { status: 'ratt' };
  if(g.status === 'fel') return g;
  for(var i = 0; i < led.length - 1; i++){
    try { if(!A.pointEqual(A.parse(led[i]), A.parse(facit))) return { status: 'fel' }; } catch(e){ return { status: 'fel' }; }
  }
  if(d.parentesled){
    var M = window.MellanledRattare;
    if(!M || !led.slice(0, -1).some(function(l){ return M.grade(l, d.parentesled, 'kravt').status === 'ratt'; })) return { status: 'fel' };
  }
  if(g.status === 'ratt' && !gradOrdningOk(slut)) return { status: 'form', form: 'grad', besked: FORMBESKED['enklaste form'].hint };
  return g;
}
function normUttr(s){ return String(s).replace(/[\s   ]/g, '').replace(/[−–—]/g, '-'); }
// ^2 och ^(2) från tangentbordet som upphöjt (potenser: true; potensknappen skriver x²)
function medUpphojt(t){
  var UPP = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  return String(t).replace(/\^\(?(\d+)\)?/g, function(x, n){ return n.split('').map(function(c){ return UPP[c]; }).join(''); });
}
// Högsta graden först (beslut 2): termernas grad avtar. Undantaget som i bokstavsordningen: är termen med högst grad
// negativ får en positiv term stå först.
function gradOrdningOk(str){
  var A = window.AlgBrak, NED = { '⁰': 0, '¹': 1, '²': 2, '³': 3, '⁴': 4, '⁵': 5, '⁶': 6, '⁷': 7, '⁸': 8, '⁹': 9 };
  if(!/[²³⁴⁵⁶⁷⁸⁹^]/.test(str) || !A || !A.termerAv) return true;
  var termer = A.termerAv(medUpphojt(str)), grad = termer.map(function(t){
    var g = 0, re = /([a-zåäö])([⁰¹²³⁴⁵⁶⁷⁸⁹]*)/g, m;
    while((m = re.exec(t))) g += m[2] ? +m[2].split('').map(function(c){ return NED[c]; }).join('') : 1;
    return g;
  });
  var avtar = function(l){ for(var i = 1; i < l.length; i++) if(l[i] > l[i - 1]) return false; return true; };
  if(avtar(grad)) return true;
  var max = Math.max.apply(null, grad), forstaMax = grad.indexOf(max);
  return termer[forstaMax].charAt(0) === '-' && termer[0].charAt(0) !== '-' && avtar(grad.slice(1));
}
function utanSvarEnhet(d, s){
  if(!d.svarEnhet) return s;
  var e = String(d.svarEnhet).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return String(s).replace(new RegExp('[\\s   ]*' + e + '\\s*$'), '');
}
function insattOk(d, svar){
  var led = String(svar).split(/[=≈]/);
  if(led[0].replace(/[\s   ]/g, '') === '') led = led.slice(1);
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
  /* RADKRAVET UR FACIT (åk 8 Algebra, 2026-12-13): facits "minst n rader" (minRader) är kravet, i stället för ekvationssidans
     räkning (som ger en parentes två rader i läget utskriven). Raderna räknas som där: ekvationen och varje ifylld rad,
     utom en rad där bara leden bytt plats (vändning). */
  if(d.radkravFacit && d.minRader){
    var ingaFel = dom.status.indexOf('fel') < 0, nadde = dom.klar || dom.forFa, antal = 1, fore = { vl: uppg.vl, hl: uppg.hl };
    rest.forEach(function(r){ if(r.vl === '' && r.hl === '') return; if(!EP.vandning(fore, r)) antal++; fore = r; });
    var nogFa = antal >= d.minRader;
    dom.forFa = ingaFel && nadde && !nogFa;
    dom.klar = ingaFel && nadde && nogFa;
    dom.besked = dom.forFa ? 'forFa' : (dom.besked === 'forFa' ? null : dom.besked);
  }
  dom.status.forEach(function(s, j){ if(s === 'ok' || s === 'fel') status[plats[forst + j]] = s; });
  if(dom.forFa && dom.sistIfylld >= 0) status[plats[forst + dom.sistIfylld]] = 'fel';
  ut.besked = dom.besked; ut.klar = dom.klar; ut.fel = status.indexOf('fel') >= 0;
  /* PARENTESRADEN (åk 8 Algebra bok 7–8, beslut 1, 2026-12-13): står det minus framför en parentes ska raden utan
     parentes stå med: någon rad där båda leden rättas av åttans mellanledsrättare (MellanledRattare.grade, "kravt") mot
     ekvationens led. Saknas den är delen inte klar, och raden efter ekvationen är röd. */
  if(ut.klar && d.parentesrad && d.ekvation){
    var MR = window.MellanledRattare;
    var finns = !!MR && rader.some(function(r){
      return MR.grade(r.vl, d.ekvation.vl, 'kravt').status === 'ratt' && MR.grade(r.hl, d.ekvation.hl, 'kravt').status === 'ratt';
    });
    if(!finns){ ut.klar = false; ut.fel = true; var pi = plats[forst] != null ? plats[forst] : plats[0]; status[pi] = 'fel'; }
  }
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

// PROBLEMLÖSNINGEN: det sparade svaret i bladens form, rättat av bladens rättning. 'tom' när inget är ifyllt.
function probInmatning(svar){
  svar = svar && typeof svar === 'object' && !Array.isArray(svar) ? svar : {};
  var t = function(x){ return x == null ? '' : radText(x); };
  return {
    rader: raderAv(svar.rader),
    delrader: (Array.isArray(svar.delar) ? svar.delar : []).map(function(r){
      r = Array.isArray(r) ? r : [];
      return { namn: String(r[0] == null ? '' : r[0]).trim(), uttryck: t(r[1]), berakning: r[2] == null ? null : t(r[2]), varde: t(r[3]), svar: t(r[4]) };
    }),
    svar: t(svar.svar),
    foljd: svar.foljd == null ? undefined : t(svar.foljd)
  };
}
function rattaProb(d, svar){
  var B = d.prob.form === 'ekvation' ? window.ProbBlad : window.ProbBlad2;
  if(!B || !B.ratta) return svar ? 'fel' : 'tom';
  var r = B.ratta(d.prob, probInmatning(svar));
  if(!r) return 'tom';
  return (r.res || r).status === 'ratt' ? 'ratt' : 'fel';
}

// En dels status: 'ratt', 'fel' eller 'tom' (inte besvarad).
function rattaDel(d, svar){
  if(d.prob) return rattaProb(d, svar);
  if(d.typ === 'faktortrad') return window.Faktortrad ? window.Faktortrad.ratta(d.tal, svar) : 'tom';
  if(d.rader) return rattaRader(d, svar);
  if(d.ord) return rattaOrd(d, svar);
  if(d.markera) return rattaMarkera(d, svar);
  if(d.valfriOrdning) return rattaValfri(d.valfriOrdning, svar, d);
  if(d.luckor) return rattaRutor(d.luckor, svar, d);
  if(d.ordning) return rattaRutor(d.ordning, svar, d);
  if(svar == null || Array.isArray(svar) || String(svar).trim() === '') return Array.isArray(svar) ? 'fel' : 'tom';
  if(d.uttryck){
    var us = potLas(d) ? medUpphojt(svar) : svar, ur = rattaUttryck(d.svar, us);
    // TECKNA OCH FÖRENKLA (beslut 5, 2026-12-13): ett redan förenklat uttryck godtas inte. Mellanledsregeln: uttrycket
    // har fler räknetecken än det förenklade (inteForenklat)
    if(ur === 'ratt' && d.inteForenklat && antalTecken(algText(us)) <= antalTecken(d.inteForenklat)) return 'fel';
    return ur;
  }
  if(d.forenkla) return gradeForenkla(d, svar).status === 'ratt' ? 'ratt' : 'fel';
  svar = utanSvarEnhet(d, svar);
  if(d.procentenheter){ svar = procentenhetText(svar); if(svar == null) return 'fel'; }   // PROCENT I RUTAN: 5 % − 3 % = 2
  var tal = lasSvar(svar, d.brak, potLas(d), d.procent);
  if(!tal) return 'fel';
  if(d.insatt && !insattOk(d, svar)) return 'fel';
  // MELLANLEDEN: också här har varje led uttryckets värde (terminsprovets rök, Joachim 2026-12-10)
  if(d.mellanled && (!harMellanled(d, svar) || (d.svar != null && !ledenHarVardet(d, svar)))) return 'fel';
  if(d.metodled && !harMetodled(d, svar)) return 'fel';
  if(d.overslag && !harOverslag(d, svar)) return 'fel';
  if(d.intervall) return tal.varde >= d.intervall[0] - 1e-9 && tal.varde <= d.intervall[1] + 1e-9 ? 'ratt' : 'fel';
  if(d.mellan) return tal.varde > d.mellan[0] + 1e-9 && tal.varde < d.mellan[1] - 1e-9 ? 'ratt' : 'fel';
  // GODTAS OCKSÅ: ett annat svar i sin egen form
  if(d.ocksa && d.ocksa.some(function(a){ return ocksaLika(lasSlut(a, false, true), tal); })) return 'ratt';
  var facit = [].concat(d.svar).map(facitAv);
  // POTENS (potenssidornas skrivpot): rätt bas och rätt exponent, inte bara rätt värde
  if(d.form === 'potens')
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
// Beskedet efter avslut (Joachim 2026-12-10, nattorder del 4): formens besked ur FORMBESKED när delen bara är fel för att
// slutsvaret står i fel form; annars null
function formBesked(d, svar){
  // FÖRENKLA: förenklingsrättningens besked när värdet är rätt men formen inte (ordningen, lika termer …)
  if(d && d.forenkla){
    if(svar == null || Array.isArray(svar) || String(svar).trim() === '') return null;
    var g = gradeForenkla(d, svar);
    return g.status === 'form' && g.besked ? g.besked : null;
  }
  if(!d || d.prob || !d.form || !FORMER[d.form] || d.luckor || d.ordning || d.valfriOrdning || d.markera || d.ord || rattaDel(d, svar) !== 'fel') return null;
  if(d.form === 'potens'){ var p = lasSvar(utanSvarEnhet(d, svar), d.brak, true); if(p && p.form === 'potens') return null; }
  var utan = {}; for(var k in d) utan[k] = d[k]; utan._potens = potLas(d); utan.form = null;
  // PROCENT I RUTAN (2026-12-14): 28/100 läses som ett bråk; 0,56 har inga procentdecimaler att pröva; 56 utan
  // procenttecknet är rätt tal i fel form när svaret med tecknet är rätt
  if(d.form === 'procent'){
    // efter en kedja (efterarbetet punkt 2): slutledet avgör formen, så att 42/75 = 56/100 = 56 får beskedet
    var ps = String(utanSvarEnhet(d, svar)), pl = ps.split(/[=≈]/), px = lasSlut(pl[pl.length - 1], true, potLas(d), true);
    if(px && px.form !== 'procent' && rattaDel(d, ps.replace(/[\s   ]+$/, '') + ' %') === 'ratt') return FORMBESKED.procent.hint;
    utan.brak = true;
    // formen prövas utan decimalerna, men kedjan är fortfarande en kedja med avrundningsregeln (ledenHarVardet)
    if(d.decimaler != null && px && px.form !== 'procent'){ utan.decimaler = null; utan._avrundning = true; }
  }
  // åk 8 (potenser): ett avrundat svar i fel form (7,36 · 10⁴ för 73 600) har inga decimaler att pröva; värdet avgör
  if(potLas(d) && d.decimaler != null){ var x = lasSvar(utanSvarEnhet(d, svar), d.brak, true); if(x && x.form !== 'heltal' && x.form !== 'decimal') utan.decimaler = null; }
  if(rattaDel(utan, svar) !== 'ratt') return null;
  return FORMBESKED[d.form] ? FORMBESKED[d.form].hint : null;
}
/* FORMBESKEDEN (Joachim 2026-12-13, efterarbetet punkt 3): ett besked per form i FORMER, som { hint: '…' } så att
   elevtextlåset ser texterna (fältet hint) och de står i granskningslistan. Alla besked som kärnan visar står här; inget
   besked byggs ihop av formens namn. repprov-grind.js larmar om en form i FORMER saknar besked här. */
var FORMBESKED = {
  'enklaste form':                 { hint: 'Skriv svaret i enklaste form' },
  'blandad form':                  { hint: 'Skriv svaret i blandad form' },
  'bråkform':                      { hint: 'Skriv svaret i bråkform' },
  'decimalform':                   { hint: 'Skriv svaret i decimalform' },
  'tal':                           { hint: 'Skriv svaret som ett tal' },
  'procent':                       { hint: 'Skriv svaret i procentform' },
  'potens':                        { hint: 'Skriv svaret som en potens' },
  'grundpotensform':               { hint: 'Skriv svaret i grundpotensform' },
  'primtalsfaktorer i potensform': { hint: 'Skriv svaret som primtalsfaktorer i potensform' }
};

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
    // per del: delens moment (uppgiftens, utom i en uppgift med avsnitt)
    u.delar.forEach(function(d){ var mk = perMoment[delMoment(def, u, d)]; mk.max += delPoang(d); if(res.delar[d.nyckel] === 'ratt') mk.poang += delPoang(d); });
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

/* LÄNKEN EFTER PROVET (Joachim 2026-12-24): "Du behöver träna mer på …" utgår från uppgiften. Varje löv med fel
   (lövets delar i uppgiften inte alla rätta: fel eller obesvarade) står en gång, i provets ordning (uppgifterna, och i en
   uppgift lövens ordning). Provets moment är bara rubrik. */
function lovMedFel(def, res){
  var ut = [];
  def.uppgifter.forEach(function(u){
    var up = res.uppgifter[u.nr];
    uppgiftLov(u).forEach(function(l){ if(up && up.lov[l] !== 'ratt' && ut.indexOf(l) < 0) ut.push(l); });
  });
  return ut;
}
// Elevens årskurs: ?ar= (ingången), annars sidans årskurs (ak<N>/ i adressen), annars 7
function elevensAr(){
  var a = parseInt(new URLSearchParams(location.search).get('ar'), 10);
  if(a >= 7 && a <= 9) return a;
  var m = /\/ak([789])\//.exec(location.pathname);
  return m ? parseInt(m[1], 10) : 7;
}
// Relativ adress från sidan fran till adressen till (båda absoluta, samma ursprung)
function relativ(fran, till){
  var a = new URL(fran), b = new URL(till);
  if(a.origin !== b.origin) return b.href;
  var fa = a.pathname.split('/').slice(0, -1), fb = b.pathname.split('/'), i = 0;
  while(i < fa.length && i < fb.length - 1 && fa[i] === fb[i]) i++;
  return new Array(fa.length - i + 1).join('../') + fb.slice(i).join('/') + b.search + b.hash;
}
/* MÅLET (EN funktion, samma för länkarna och knappen): js/data/lov-mal.js, genererad av verktyg/lov-mal.js ur
   momentsidorna, kapitelsidorna och taxonomin — a. momentet i elevens årskurs (?moment=), b. lövets drill utanför
   året, c. Öva-sidan i ett kapitel som inte är migrerat. Alla får ?ar= och ?retur= (resultatet): momentsidan och
   Öva-sidan tar en relativ adress (Arbetsyta.retur, NavRam, DelkapitelSkal), ramens drill den absoluta (som kartan);
   drillen och Öva-sidan får retur_txt (utan den skriver ramen "← Till kunskapsläget" och skalet "← Alla delkapitel").
   Ger adressen (relativ till sidan) eller null när lövet inte har något mål. */
function tranaMal(lov, ar){ var t = window.LOV_MAL && window.LOV_MAL[ar]; return (t && t[lov]) || null; }
function tranaAdress(lov, ar, retur, returTxt){
  var m = tranaMal(lov, ar), s = document.querySelector('script[src*="js/data/lov-mal.js"]');
  if(!m || !s) return null;
  var mal = s.src.replace(/js\/data\/lov-mal\.js[^]*$/, '') + m.sida, p = [];
  var lagg = function(k, v){ p.push(k + '=' + encodeURIComponent(v)); };
  if(m.moment) lagg('moment', m.moment);
  if(m.ko){ lagg('ko', m.ko); lagg('formaga', m.formaga); }
  if(m.bank) lagg('bank', m.bank);
  lagg('ar', String(ar));
  lagg('retur', m.typ === 'drill' ? retur : relativ(mal, retur));
  if(returTxt && m.typ !== 'moment') lagg('retur_txt', returTxt);
  return relativ(location.href, mal + '?' + p.join('&'));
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
      // LÄSTAL I TVÅ LED (Joachim 2026-12-14, beslut 7): forsokPerRuta, ett försök per ruta på rutans löv
      var poster = u.forsokPerRuta ? u.delar.map(function(d){ return [lovAv(u, d), res.delar[d.nyckel]]; })
        : uppgiftLov(u).map(function(l){ return [l, up.lov[l]]; });
      poster.forEach(function(pst){
        var l = pst[0], st = pst[1], n = nod(def, l), store = storeFor(def, l);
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
  moment: moment, momentAv: momentAv, delMoment: delMoment, lasProcent: lasProcent, momentRubrik: momentRubrik, maxPoang: maxPoang, uppgiftPoang: uppgiftPoang, nod: nod, momentNamn: momentNamn,
  lasTal: lasTal, lasPotens: lasPotens, rattaDel: rattaDel, lovAv: lovAv, uppgiftLov: uppgiftLov, antalRutor: antalRutor, harMellanled: harMellanled, harMetodled: harMetodled, lasSlut: lasSlut, formBesked: formBesked, FORMER: FORMER, FORMBESKED: FORMBESKED, storeFor: storeFor, brakText: brakText, harOverslag: harOverslag, raderAv: raderAv, ekvationDom: ekvationDom, probInmatning: probInmatning, ratta: ratta, farg: farg, tranaMer: tranaMer,
  las: las, spara: spara, status: status, starta: starta, sparaSvar: sparaSvar, avsluta: avsluta, tidText: tidText, tidKort: tidKort, namn: namn,
  nyckel: nyckel, lovMedFel: lovMedFel, elevensAr: elevensAr, relativ: relativ, tranaMal: tranaMal, tranaAdress: tranaAdress
};
})();
