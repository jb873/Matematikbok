/* k4-avsnitt.js — PROCENT ÅK 7 I AVSNITT (Joachims beslut 2026-12-01; window.K4Avsnitt). Delkapitel 1 Procent delades
   upp i fyra avsnitt, en momentsida per område: 1 Grunder (moment Procent och byta form), 2 Andelen, 3 Delen, 4 Det hela.
   BARA OMSTRUKTURERING: bladen, testen, metodträningen och stöddokumentet är desamma som förut och kommer ur samma
   datafiler (blad-k4-d1-*.js, blad-k4-stod.js). Uppgiftssidan är densamma för alla fyra: ak7/k4/d1-procent/uppgift.html
   (?moment=, ?blad=, ?test=, ?stod= som förut), så varje gammal adress till ett blad, ett test eller stöddokumentet
   fungerar som förut. ELEVERNAS RESULTAT FÖLJER MED utan migrering: spärrens nycklar (NivaRad, <prefix>_naddNiva<n>_<id>
   ur bladfilernas MOMENT), mastery-loggen (k4-storen, samma noder) och metodträdets färg (lövens id, samma bank-id) och
   inställning (prefKey) är oförändrade — ingen nyckel bygger på sidans adress.
   AVSNITT: id → { titel, moment (id i uppgiftssidans MOMENTEN), data (bladfilen), gren (metodträdets kategori), test }.
   Varje momentsida: <script>K4Avsnitt.montera('andelen')</script>. Uppgiftssidan läser avsnittAv(momentId) för Tillbaka.
   F-MOMENTET (Joachim 2026-12-05): fMoment { moment (id i uppgiftssidans MOMENTEN), data (bladfilen) } — "Andel, del och
   hela med miniräknare", F i åk 7 och kärna i åk 8 (åttans moment 3 länkar hit). Står efter avsnittets moment, märkt F,
   och visas först när bladfilen finns. Samma uppgiftssida; spärren och bladen ur bladfilens MOMENT.
   AVSNITT 5 FÖRÄNDRING (order Joachim 2026-12-18): F i åk 7 (roll, momentets märke) och kärna i åk 8 — åttans moment 4
   länkar hit (ak8/k3/index.html, ?ar=8 och ?retur=), ingen kopia. Kapitelsidan ak7-k4.html visar kortet när det har sin
   fil. Sedan 2026-12-22 i k1-formatet, som avsnitt 6: tre moment, sidan ritar dem själv
   (blad-k4-forandring-moment.js); här står bara avsnittets id för Tillbaka och brödsmulan, ingen data.
   AVSNITT 6 PROCENTENHETER (order Joachim 2026-12-18, "Procent moment 5 Procentenheter och jämförelser"): som avsnitt 5 —
   F i åk 7, kärna i åk 8 (åttans moment 5 länkar hit). Sedan 2026-12-21 i k1-formatet: tre moment, sidan ritar dem
   själv (blad-k4-procentenheter-moment.js); här står bara avsnittets id för Tillbaka och brödsmulan, ingen data.
   AVSNITT 1 GRUNDER sedan 2026-12-22 i k1-formatet (order Joachim, "Bygg om Grunder i k1-formatet"): sex moment, sidan
   ritar dem själv (blad-k4-grunder-moment.js); momentet "byta" finns inte längre (gamla adresser leder vidare på
   uppgiftssidan). Här står bara avsnittets id, ingen data; montera() används inte längre av någon sida.
   AVSNITT 2 ANDELEN sedan 2026-12-22 i k1-formatet (order Joachim, "Bygg om Andelen i k1-formatet"): sex moment, sidan
   ritar dem själv (blad-k4-andelen-moment.js); moment 6 Andelen med miniräknare (F i åk 7, kärna i åk 8) ersätter
   F-momentet andelen_mr, som åttans moment 3 länkar till. Här står bara avsnittets id, ingen data.
   AVSNITT 3 DELEN OCH 4 DET HELA sedan 2026-12-22 i k1-formatet (order Joachim, "Bygg om Delen och Det hela i
   k1-formatet"): sex moment var, som Andelen (blad-k4-delen-moment.js, blad-k4-hela-moment.js); moment 6 Delen med
   miniräknare och Det hela med miniräknare ersätter F-momenten delen_mr och hela_mr.
   ELEVENS ÅRSKURS FRÅN INGÅNGEN (Joachim 2026-12-19, horisont-märket alternativ B): sidan läser ?ar= (Momentsida.elevensAr,
   utan parametern 7). Avsnitten 5 och 6 bär sitt löv (nod); märket följer lövets arskursRelevans i elevens år: F i åk 7,
   "8" (kärna) när åk 8 öppnar sidan med ?ar=8 (ak8/k3/index.html). Avsnitt utan nod märks som förut (ar 7 + roll).
   Ingen nätväg. */
(function(){
'use strict';
var UPPGIFT = '../d1-procent/uppgift.html';
// ELEVTEXT som fält (elevtext-låset ser fältnamnen).
var AVSNITT = {
  grunder:   { titel: { titel: 'Grunder' }.titel, mappnamn: 'grunder', moment: 'byta', momentTitel: { titel: 'Grunder' }.titel,
               gren: 'nf-k4d1-byta', test: 'test1',
               // K1-FORMATET (Joachim 2026-12-22): sidan ritar sina sex moment själv (ak7/k4/grunder/index.html,
               // blad-k4-grunder-moment.js); här står momentens och testens id för uppgiftssidans Tillbaka.
               momenten: ['gr-treformer', 'gr-standardbrak', 'gr-enklaste', 'gr-hundradelar', 'gr-franprocent', 'gr-hundraprocent'],
               tester: ['treformer1', 'standardbrak1', 'formenklast1', 'hundradelar1', 'franprocent1', 'hundraprocent1'] },
  andelen:   { titel: { titel: 'Andelen' }.titel, mappnamn: 'andelen', moment: 'andelen', momentTitel: { titel: 'Andelen' }.titel,
               gren: 'nf-k4d1-andelen', test: 'andelen1',
               // K1-FORMATET (Joachim 2026-12-22): sidan ritar sina sex moment själv (ak7/k4/andelen/index.html,
               // blad-k4-andelen-moment.js); här står momentens och testens id för uppgiftssidans Tillbaka.
               momenten: ['an-forlanga', 'an-forkorta', 'an-enklast', 'an-lastal', 'an-jamfor', 'an-miniraknare', 'andelen_mr'],
               tester: ['forlanga1', 'forkorta1', 'enklast1', 'andelen1', 'andeljamfor1', 'andelmr1'] },
  delen:     { titel: { titel: 'Delen' }.titel, mappnamn: 'delen', moment: 'delen', momentTitel: { titel: 'Delen' }.titel,
               gren: 'nf-k4d1-delen', test: 'delen1',
               // K1-FORMATET (Joachim 2026-12-22): sidan ritar sina sex moment själv (ak7/k4/delen/index.html,
               // blad-k4-delen-moment.js); här står momentens och testens id för uppgiftssidans Tillbaka.
               momenten: ['de-enprocent', 'de-tioprocent', 'de-brak', 'de-lastal', 'de-jamfor', 'de-miniraknare', 'delen_mr'],
               tester: ['delenenprocent1', 'delentioprocent1', 'delenbrak1', 'delen1', 'delenjamfor1', 'delenmr1'] },
  hela:      { titel: { titel: 'Det hela' }.titel, mappnamn: 'det-hela', moment: 'hela', momentTitel: { titel: 'Det hela' }.titel,
               gren: 'nf-k4d1-hela', test: 'hela1',
               // K1-FORMATET (Joachim 2026-12-22): som Delen (ak7/k4/det-hela/index.html, blad-k4-hela-moment.js).
               momenten: ['he-enprocent', 'he-tioprocent', 'he-brak', 'he-lastal', 'he-jamfor', 'he-miniraknare', 'hela_mr'],
               tester: ['helaenprocent1', 'helatioprocent1', 'helabrak1', 'hela1', 'helajamfor1', 'helamr1'] },
  forandring: { titel: { titel: 'Förändring' }.titel, mappnamn: 'forandring', moment: 'forandring', momentTitel: { titel: 'Förändring' }.titel,
               gren: 'nf-k4d1-forandring', test: 'forandring1', roll: 'fordjupning', nod: 'proc-forandring:rakna',
               // K1-FORMATET (Joachim 2026-12-22): sidan ritar sina tre moment själv (ak7/k4/forandring/index.html,
               // blad-k4-forandring-moment.js); här står momentens och testens id för uppgiftssidans Tillbaka.
               momenten: ['fo-forandring', 'fo-nyttvarde', 'fo-overhundra'], tester: ['forandring1', 'nyttvarde1', 'overhundra1'] },
  procentenheter: { titel: { titel: 'Procentenheter' }.titel, mappnamn: 'procentenheter', moment: 'procentenheter', momentTitel: { titel: 'Procentenheter' }.titel,
               gren: 'nf-k4d1-procentenheter', test: 'procentenheter1', roll: 'fordjupning',
               nod: 'proc-procentenheter:rakna',
               // K1-FORMATET (Joachim 2026-12-21): sidan ritar sina tre moment själv (ak7/k4/procentenheter/index.html,
               // blad-k4-procentenheter-moment.js); här står momentens och testens id för uppgiftssidans Tillbaka.
               momenten: ['pe-jamfor', 'pe-procentenheter', 'pe-jamforandelar'], tester: ['jamfor1', 'procentenheter1', 'jamforandelar1'] }
};
var STOD_TEXT = { nr: { etikett: 'Stöd:' }, namn: { etikett: 'Byta form' } };

// Avsnittet för ett moment, ett test eller ett metodlöv (B1 … H7, A1 … A7d, F1 … F6c, E1 … E6) — uppgiftssidans och drillens Tillbaka.
function avsnittAv(o){
  o = o || {};
  var id = null;
  Object.keys(AVSNITT).forEach(function(k){
    var a = AVSNITT[k];
    if((o.moment && (a.moment === o.moment || (a.fMoment && a.fMoment.moment === o.moment) || (a.momenten && a.momenten.indexOf(o.moment) >= 0)))
       || (o.test && (a.test === o.test || (a.tester && a.tester.indexOf(o.test) >= 0)))) id = k;
  });
  if(!id && o.lov){ var f = { B: 'grunder', A: 'andelen', D: 'delen', H: 'hela', F: 'forandring', E: 'procentenheter' }[String(o.lov).charAt(0)]; if(f) id = f; }
  return id ? AVSNITT[id] : null;
}
// Adressen till avsnittets momentsida, relativt en sida i ak7/k4/<mapp>/ (prefix = '../') eller roten ('ak7/k4/').
function adress(a, prefix){ return (prefix == null ? '../' : prefix) + a.mappnamn + '/index.html'; }

/* BRÖDSMULORNA FRÅN ÅK 8 (KO "Åttans elev på sjuans F-sida", rättat i ombyggnaden av Procentenheter, Joachim
   2026-12-21): en sida i ak7/k4 som åttan öppnar (?ar=8, åttans kapitel 3 länkar Förändring och Procentenheter hit) visar
   åttans väg: Matematikbok › Årskurs 8 › Kapitel 3 › …, och "Åk 8" i märket, som åttans kapitelsida. rot: vägen till
   roten ('../../../'). Utan ?ar=8 som förut. Ger true när åttans väg ritades. */
var ATTA = { ar: { titel: 'Årskurs 8' }.titel, arHref: 'ak8/index.html', kap: { titel: 'Kapitel 3' }.titel, kapHref: 'ak8/k3/index.html', brand: { titel: 'Åk 8' }.titel };
function arAtta(){ try { return new URLSearchParams(location.search).get('ar') === '8'; } catch(e){ return false; } }
function smulor(rot){
  if(!arAtta()) return false;
  rot = rot == null ? '../../../' : rot;
  var l = document.querySelectorAll('.nav-crumbs a');
  if(l[1]){ l[1].href = rot + ATTA.arHref; l[1].textContent = ATTA.ar; }
  if(l[2]){ l[2].href = rot + ATTA.kapHref; l[2].textContent = ATTA.kap; }
  var b = document.querySelector('.nav-brand span:last-child'); if(b) b.textContent = ATTA.brand;
  return true;
}

function montera(id){
  var A = AVSNITT[id], M = window.Momentsida, el = M.el;
  var TAX = (window.K4_TAXONOMI && window.K4_TAXONOMI.noder) || [];
  var DATA = window[A.data];
  if(window.Arbetsyta) window.Arbetsyta.retur();
  smulor('../../../');
  /* METODTRÄNINGEN: avsnittets gren ur samma träd (blad-k4-d1-metod.js) — samma löv, bank-id och prefKey. */
  var hela = window.BLAD_K4_D1_METOD ? window.BLAD_K4_D1_METOD.trad() : null, METOD = null;
  if(hela){
    METOD = {}; Object.keys(hela).forEach(function(k){ METOD[k] = hela[k]; });
    METOD.kategorier = hela.kategorier.filter(function(k){ return k.id === A.gren; });
    METOD.utfalld = [hela.rot.id, A.gren];
  }
  var TESTER = (window.BLAD_K4_D1_TEST ? window.BLAD_K4_D1_TEST.TESTER : []).filter(function(t){ return t.id === A.test; });
  var AR = M.elevensAr(7);   // elevens årskurs från ingången (?ar=8 från åk 8), annars 7
  var m = { titel: A.momentTitel, ar: 7, roll: A.roll || 'karna', nod: A.nod, id: A.moment, bladen: DATA ? DATA.MOMENT.blad : [],
            niva: DATA ? { prefix: DATA.MOMENT.nivaPrefix, id: DATA.MOMENT.nivaId } : null };
  // F-MOMENTET: efter avsnittets moment, märkt F (roll ur bladfilen), när bladfilen finns.
  var FD = A.fMoment ? window[A.fMoment.data] : null;
  var mf = FD ? { titel: FD.MOMENT.titel, ar: 7, roll: FD.MOMENT.roll || 'fordjupning', id: A.fMoment.moment, bladen: FD.MOMENT.blad, f: true,
                  niva: { prefix: FD.MOMENT.nivaPrefix, id: FD.MOMENT.nivaId } } : null;
  var scen = document.getElementById('scen-moment');
  function lank(q){ return UPPGIFT + '?' + q; }
  function visaMoment(m){
    scen.innerHTML = '';
    // Som förut: Uppgifter ÖPPEN, Föreläsningar "Kommer senare", Metodträning ihopfälld. F-momentet har ingen
    // metodträning än ("Kommer senare").
    var S1 = M.sektion(scen, 'Uppgifter');
    M.sektionKommer(scen, 'Föreläsningar');
    var S3 = M.metodtraning(scen, m.f ? null : METOD);
    var l1 = el('div', 'nf-lista');
    // STÖDDOKUMENTET "Byta form" (Joachim 2026-11-28): första raden i alla fyra områdena, aldrig låst (avsnittets moment).
    if(!m.f){
      var stod = el('a', 'nf-blad nf-stod-lank');
      stod.href = lank('stod=byta-form' + (m.id !== 'byta' ? '&moment=' + m.id : ''));
      stod.appendChild(el('span', 'nf-nr', STOD_TEXT.nr.etikett)); stod.appendChild(el('span', null, STOD_TEXT.namn.etikett));
      l1.appendChild(stod);
    }
    // UPPGIFTER — ett blad per rad. SPÄRREN (NivaRad, §3): ett blad som inte är nått står med 🔒, utan länk.
    m.bladen.forEach(function(b){
      var oppet = !window.NivaRad || !m.niva || window.NivaRad.nadd(m.niva.prefix, m.niva.id, b.nr);
      var a = el(oppet && !b.kommer ? 'a' : 'span', 'nf-blad' + (b.kommer ? ' is-kommer' : oppet ? '' : ' is-locked'));
      if(oppet && !b.kommer) a.href = lank((m.id !== 'byta' ? 'moment=' + m.id + '&' : '') + 'blad=' + b.nr + 'A');
      else a.setAttribute('aria-disabled', 'true');
      a.appendChild(el('span', 'nf-nr', 'Blad ' + b.nr)); a.appendChild(el('span', null, b.titel + (oppet || b.kommer ? '' : ' 🔒')));
      l1.appendChild(a);
    });
    S1.body.appendChild(l1);
    S1.satt(true); if(S3) S3.satt(false);
  }
  M.montera({ vard: document.getElementById('navram'), rubrik: A.titel,
    moment: [m].concat(mf ? [mf] : []).map(function(x){
      return { titel: M.horisont(x, TAX, AR) + x.titel, id: x.id, kommer: false, valj: function(){ visaMoment(x); } }; }),
    tester: TESTER, testAdress: UPPGIFT + '?test=',
    mina: [ { titel: 'Kunskapsläge', sub: '', vy: 'mv-kunskapslage' },
            { titel: 'Självskattning', sub: '', vy: 'mv-sjalvskattning' } ] });
}

window.K4Avsnitt = { AVSNITT: AVSNITT, avsnittAv: avsnittAv, adress: adress, montera: montera, smulor: smulor, ATTA: ATTA };
})();
