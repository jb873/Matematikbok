/* blad-k1-d1-moment.js — MOMENTEN I NYTT FORMAT för k1 Del 1 Positionssystem och talförståelse (åk 7). Kapitel 1 i nytt
   format, d1 som mall (Joachim 2026-12-06; doc/k1-migrering-forslag.md, besluten B1–B6).
   BARA EN FLYTT: uppgifterna är blad-k1-d1.js data, ordagrant (TIO_*, STORLEK_*, POSRAK_*, EGEN_*). Varje dagens blad
   är ett blad; inga grupper flyttas mellan bladen. Bladen har ingen titel (B6): bladets rubrik är momentets namn, och
   momentsidan visar "Blad 1", "Blad 2". Storlek och ordning: Stencil A (lättare) är Blad 1 och Stencil B (svårare) är
   Blad 2, i variant A — det fanns ingen B-variant till någon av dem. Två blad → ingen spärr (§3: nivå 1 och 2 är alltid
   öppna), alltså ingen NivaRad-nyckel; den gamla sidan skrev ingen heller.
   LOGGNINGEN: bladen loggar inte (de gjorde det inte förut). Taggningen grupp → löv (B5) ligger hos Joachim
   (k1-lovtaggning.md); inget loggas förrän den är godkänd.
   METODTRÄNINGEN (B1, tillfälligt undantag, KONVENTIONER METODTRÄNING): trädet är delkapitlets löv ur K1_TAXONOMI
   (visning.utbudslista 'd1', samma löv, grupper och ordning som den gamla sidans Färdighetsträning). Inget löv har en
   författad bank än, så varje löv öppnar dagens generatordrill (ak7-k1-ram.html?ko=…&formaga=…, med maxniva som
   förut) tills banken finns. Drillen loggar som förut, på lövets nod i k1-storen.
   TEST (B2): inga författade test → "Kommer senare". Ingen nätväg. */
(function(){
'use strict';
// ELEVTEXT som fält (elevtext-låset ser fältnamnen): momentens namn = den gamla sidans bladnamn.
var NAMN = {
  tio:     { titel: 'Tiosystemet' }.titel,
  storlek: { titel: 'Storlek och ordning' }.titel,
  posrak:  { titel: 'Räkna i positionssystemet' }.titel,
  egen:    { titel: 'Tals egenskaper' }.titel,
  rot:     { titel: 'Positionssystem och talförståelse' }.titel,
  kapitel: { titel: 'Taluppfattning' }.titel
};

// Ett moment ur befintliga blad: [{ nr, A, B }]. blad(id) ger en kopia med momentets namn som rubrik (B6).
function moment(titel, lista){
  var B = {};
  lista.forEach(function(b){ ['A', 'B'].forEach(function(v){ if(b[v]) B[b.nr + v] = b[v]; }); });
  return {
    MOMENT: { titel: titel, varianter: ['A', 'B'].filter(function(v){ return lista.every(function(b){ return !!b[v]; }); }),
              blad: lista.map(function(b){ return { nr: b.nr, titel: '' }; }) },
    blad: function(id){
      var d = B[String(id || '').toUpperCase()]; if(!d) return null;
      var c = {}; Object.keys(d).forEach(function(k){ c[k] = d[k]; });
      c.titel = titel; c.stegvis = false;     // som den gamla sidan: alla grupper på en gång
      /* TALFÖLJDER UTAN KOMMATECKEN (KONVENTIONER §3; BESLUT Joachim 2026-11-30: "byggs om när sidan uppdateras" —
         flytten är uppdateringen): talföljdsraderna ritas med rad.tabb, ett fast mellanrum och inget ", …". Talen och
         facit är desamma. */
      c.grupper = (d.grupper || []).map(function(g){
        var h = {}; Object.keys(g).forEach(function(k){ h[k] = g[k]; });
        h.rader = (g.rader || []).map(function(r){
          if(r.typ !== 'talfoljd') return r;
          var s = {}; Object.keys(r).forEach(function(k){ s[k] = r[k]; }); s.tabb = true; return s;
        });
        return h;
      });
      return c;
    },
    idn: function(){ return Object.keys(B); }
  };
}
var w = window;
w.BLAD_K1_D1_TIO     = moment(NAMN.tio,     [ { nr: 1, A: w.TIO_A, B: w.TIO_B } ]);
w.BLAD_K1_D1_STORLEK = moment(NAMN.storlek, [ { nr: 1, A: w.STORLEK_A }, { nr: 2, A: w.STORLEK_B } ]);
w.BLAD_K1_D1_POSRAK  = moment(NAMN.posrak,  [ { nr: 1, A: w.POSRAK_A, B: w.POSRAK_B } ]);
w.BLAD_K1_D1_EGEN    = moment(NAMN.egen,    [ { nr: 1, A: w.EGEN_A, B: w.EGEN_B } ]);

/* METODTRÄDET: { rot, kategorier: [{ id, namn, lov: [{ id, namn, nod, drill }] }], prefKey, utfalld }. Lövets id är
   taxonomins nod-id; drill = { sida, ko, formaga, maxniva } — samma adress som den gamla sidans Färdighetsträning
   (ko = id före ':', formaga = visning.formagaKey || visning.etikett, maxniva = visning.niva om under 3). */
function trad(){
  var T = w.K1_TAXONOMI, noder = (T && T.noder) || [];
  var rader = noder.filter(function(n){ return n.niva === 'lovnod' && n.visning && n.visning.utbudslista === 'd1'; });
  var grupper = {};
  rader.forEach(function(n){
    var v = n.visning;
    if(!grupper[v.grupp]) grupper[v.grupp] = { namn: v.grupp, ordning: v.gruppordning, lov: [] };
    grupper[v.grupp].lov.push(n);
  });
  var kat = Object.keys(grupper).map(function(k){ return grupper[k]; })
    .sort(function(a, b){ return a.ordning - b.ordning; })
    .map(function(g, i){
      g.lov.sort(function(a, b){ return a.visning.radordning - b.visning.radordning; });
      return { id: 'nf-k1d1-g' + (i + 1), namn: g.namn, lov: g.lov.map(function(n){
        var v = n.visning, niva = v.niva && v.niva < 3 ? v.niva : null;
        return { id: n.id, namn: v.titel || n.namn, nod: n.id, roll: n.roll, formaga: n.formaga,
                 drill: { sida: 'ak7-k1-ram.html', ko: n.id.split(':')[0], formaga: v.formagaKey || v.etikett, maxniva: niva } };
      }) };
    });
  var rot = { id: 'nf-k1d1', namn: NAMN.rot };
  return { rot: rot, kategorier: kat, arskursRelevans: { ak7: 'mal' }, arskurs: 'ak7', prefKey: 'k1d1.metodtrad.pref.v1',
           utfalld: [rot.id], rotNamn: NAMN.kapitel, orsakFramtid: 'åk 8' };
}
w.BLAD_K1_D1_METOD = { trad: trad };
})();
