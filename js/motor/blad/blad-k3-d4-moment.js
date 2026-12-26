/* blad-k3-d4-moment.js — EKVATIONER D4 I K1-FORMATET (åk 7, kapitel 3 Algebra, delkapitel 4). Order Joachim 2026-12-26,
   "Bygg om k3 d4 Ekvationer i k1-formatet", som bråkets d1–d7: tre moment, ett per löv, Blad 1–3 i A och B och
   "<Moment>, Test 1" i varje.
     Lösa ekvationer med balansmetoden  (moment-id ekv-bal)   lövet alg-ekv-ensidig:rakna     kärna i åk 7
     Variabel i båda leden              (moment-id ekv-bada)  lövet alg-ekv-badaled:rakna     kärna i åk 7
     Parentes i ekvation                (moment-id ekv-par)   lövet alg-ekv-parentes:resonera F i åk 7
   Märket ur taxonomin (Momentsida.horisontLov). Variabel i nämnaren (alg-ekv-namnare:rakna) ingår inte: lövet är mål
   först i åk 8 och står kvar orört (inte i sjuans utbud). Metodträning: ingen drill finns ("Kommer senare").
   INNEHÅLLET: doc/innehall/k3-d4-ekvationer-k1.md (innehållschatten, kontrollräknad av ramverkschatten 2026-12-26),
   ordagrant: uppgifterna, facit, lästalens text och pröva-raderna. Ekvationssidans Steg 1–3 (ekvationer-balans.js, STEG)
   står där filen placerar dem, märkta "Steg 1a ordagrant" osv. i kommentaren. Ändra innehållsfilen först, sedan här.
   BALANSKEDJAN: bladen ritas av ekvationer-balans.js via datavägen som finns (EkvBlad.stegUrData och renderSteg, som
   åttans Ekvationer steg 1, js/data/ak8-ekv1.js): uppgifterna i datans skrivsätt 'VL = HL', staplade bråk som [t|n],
   läget 'utskriven' (först operationen i båda leden, sedan resultatet). ekvationer-balans.js och ekv-parser.js ändras inte.
   SIDANS REGLER (bladets regler, flaggor i den delade rättaren ekv-rattare.js):
     radkrav      per uppgift: kedjan kräver aldrig fler rader än facit har (facits rader utom vändningar). Sjuans räkning
                  ger en parentes två rader och x i högerledet en extra; facit skriver parentesen på en rad.
     parentesrad  Moment 3 Blad 3A och 3B uppg 1b (minus framför parentes): raden utan parentes krävs och rättas strikt,
                  samma regel som Terminsprov åk 8 bok 7 (ak8-tp-alg-7.js, fältet parentesrad).
   PRÖVA (sist i Blad 1 i Moment 1 och 2): knappraden Ja / Nej (valrutan), ritad och rättad av sidans tillägg
   (js/motor/ekvationer-balans/ekv-moment.js). LÄSTALEN (Blad 2): ekvationen står tryckt i texten och är kedjans första
   rad; ingen svarsruta, svaret står i facit (fältet svar).
   LOGGNINGEN: varje uppgift loggar på momentets löv i kapitel 3:s store (MasteryK3), första försöket (som åttans sida).
   Dagens sida loggade Steg 1 och 2 på alg-ekv-ensidig:rakna och Steg 3 på alg-ekv-badaled:rakna — samma löv som Moment 1
   och 2: evidensen står redan där uppgiften står nu, ingen att flytta.
   SPÄRREN: NivaRad (k3d4_naddNiva<n>_<moment-id>), Blad 1 och 2 alltid öppna, Blad 3 vid 80 % rätta uppgifter på Blad 2.
   Dagens sida hade ingen spärr (ingen NivaRad, ingen ram): inga gamla nycklar.
   DE GAMLA ADRESSERNA (den gamla sidans index.html?ko=<löv>&formaga=rakna, k3-balans-wiring.js, nu borttagen): alg-ekv-ensidig (Steg 1) →
   Lösa ekvationer med balansmetoden Blad 1A, där 4 av Steg 1:s 6 och 4 av Steg 2:s 6 uppgifter står; alg-ekv-badaled
   (Steg 3) → Variabel i båda leden Blad 1A (4 av 6). Steg 2 hade ingen egen adress.
   Node + webbläsare. Ingen nätväg. */
(function(){
'use strict';
var W = typeof window !== 'undefined' ? window : global;

/* ── ELEVTEXT som fält (elevtext-låset ser fältnamnen) ── */
var NAMN = { bal: { titel: 'Lösa ekvationer med balansmetoden' }.titel, bada: { titel: 'Variabel i båda leden' }.titel,
             par: { titel: 'Parentes i ekvation' }.titel };
var BLADNAMN = { 1: { titel: 'Metod (A och B)' }.titel, 2: { titel: 'Lästal' }.titel, 3: { titel: 'Svårare' }.titel };
var TESTNAMN = { test: { titel: 'Test 1' }.titel };
var JA = { alt: 'Ja' }.alt, NEJ = { alt: 'Nej' }.alt;

var MID = ['bal', 'bada', 'par'];
var LOV = { bal: 'alg-ekv-ensidig:rakna', bada: 'alg-ekv-badaled:rakna', par: 'alg-ekv-parentes:resonera' };
var ROLL = { bal: 'karna', bada: 'karna', par: 'fordjupning' };
var ID = { bal: 'ekv-bal', bada: 'ekv-bada', par: 'ekv-par' };
var TESTID = { bal: 'bal1', bada: 'bada1', par: 'par1' };

/* ── SKRIVSÄTTET: som ekvationer-balans.js (delaUppg, tillParser): [t|n] → (t)/(n). Nyckeln är uppgiftens led i parserns
   skrivsätt, 'VL = HL' — samma sträng som rättaren får (uppg.vl + ' = ' + uppg.hl). ── */
var BRAK_RE = /\[([^\[\]|]*)\|([^\[\]|]*)\]/g;
function tillParser(s){ return String(s).replace(BRAK_RE, '($1)/($2)').trim(); }
function nyckel(uppg){ var d = String(uppg).split('='); return tillParser(d[0]) + ' = ' + tillParser(d[1]); }
// Facits rader ('… | … | x = [5|2] (2,5)': decimalformen inom parentes är facits anteckning, ingen rad).
function facitRader(facit){ return String(facit).replace(/ \([\d,]+\)$/, '').split(' | '); }
// Facits radantal som rättaren räknar dem: uppgiften och varje rad, utom en rad där bara leden bytt plats (vändning).
function facitAntal(facit){
  var r = facitRader(facit), n = 1, rent = function(s){ return String(s).replace(/\s+/g, ''); };
  for(var i = 1; i < r.length; i++){
    var a = r[i].split('='), f = r[i - 1].split('=');
    if(!(rent(a[0]) === rent(f[1]) && rent(a[1]) === rent(f[0]))) n++;
  }
  return n;
}

/* ── BYGGSTENAR ── */
// En ekvation i kedjan: uppgiften är facits första rad. parentesrad: raden utan parentes som krävs ('VL = HL').
function e(facit, parentesrad){
  var u = facitRader(facit)[0];
  return { uppg: u, facit: facit, variabel: /y/.test(u) ? 'y' : 'x', parentesrad: parentesrad || null };
}
// Pröva-raden: frågan och knappraden Ja / Nej; ratt är det rätta valet, facit insättningen.
function jn(fraga, ratt, facit){ return { fraga: fraga, alt: [JA, NEJ], ratt: ratt, facit: facit }; }
function g(rubrik, uppgifter){ return { rubrik: rubrik, uppgifter: uppgifter }; }
function gp(rubrik, prova){ return { rubrik: rubrik, uppgifter: [], prova: prova }; }
// Lästal: texten är gruppens rubrik, ekvationen (facits första rad) kedjans uppgift, svaret med enhet står i facit.
function gl(rubrik, facit, svar){ return { rubrik: rubrik, uppgifter: [e(facit)], lastal: true, svar: svar }; }

function dok(mid, blad){
  return { del: 'Del 4 Ekvationer', moment: NAMN[mid], blad: blad, arskurs: 7, roll: ROLL[mid] === 'karna' ? 'kärna' : 'fördjupning',
           kalla: 'doc/innehall/k3-d4-ekvationer-k1.md' };
}
/* Bladet: grupperna i datans form (ekvationer-balans.js, stegUrData: data.nivaer[1].grupper och data.regler), varje
   uppgift och pröva-rad på momentets löv, och sidans regler (radkrav, parentesrad). */
function sheet(mid, id, grupper){
  var regler = { radkrav: {}, parentesrad: {} }, harParentes = false;
  grupper.forEach(function(gr, gi){
    gr.uppgifter.forEach(function(u, ui){
      u.id = ID[mid] + '-' + String(id).replace(/\s+/g, '') + '-' + (gi + 1) + String.fromCharCode(97 + ui);
      u.nod = LOV[mid];
      regler.radkrav[nyckel(u.uppg)] = facitAntal(u.facit);
      if(u.parentesrad){ regler.parentesrad[nyckel(u.uppg)] = u.parentesrad.split(' = '); harParentes = true; }
    });
    (gr.prova || []).forEach(function(p){ p.nod = LOV[mid]; });
  });
  if(!harParentes) delete regler.parentesrad;
  return { titel: NAMN[mid], dokument: dok(mid, id), grupper: grupper,
           data: { regler: regler, nivaer: { 1: { lage: 'utskriven', grupper: grupper } } } };
}

/* ── INNEHÅLLET: rubrikerna (R), lästalens text (L), bladen och testen, ordagrant ur innehållsfilen. Kommentaren efter
   varje deluppgift är förlagan i filens hakparentes. ── */
var R = {
  r1: { rubrik: 'Lös ekvationen med balansmetoden. Gör samma sak i båda leden.' }.rubrik,
  r2: { rubrik: 'Lös ekvationen med balansmetoden. Ta först bort talet som läggs till eller dras bort.' }.rubrik,
  r3: { rubrik: 'Pröva lösningen: byt ut x mot talet. Har vänster led och höger led samma värde?' }.rubrik,
  r4: { rubrik: 'Lös ekvationen med balansmetoden.' }.rubrik,
  r5: { rubrik: 'Lös ekvationen med balansmetoden. Samla x i ett led först.' }.rubrik,
  r6: { rubrik: 'Lös ekvationen med balansmetoden. Multiplicera först in talet framför parentesen.' }.rubrik,
  r7: { rubrik: 'Lös ekvationen med balansmetoden. Multiplicera först båda leden med nämnaren.' }.rubrik,
  r8: { rubrik: 'Lös ekvationen med balansmetoden. Står det minus framför parentesen byter talen i parentesen tecken. Skriv raden utan parentes.' }.rubrik
};
var L = {
  bal2a1: { rubrik: 'Ett snöre är 90 cm långt. Lisa klipper av en bit. Kvar är 62 cm. Ekvationen x + 62 = 90 beskriver snöret, där x är bitens längd i cm. Lös den med balansmetoden. Hur lång är biten?' }.rubrik,
  bal2a2: { rubrik: 'Ett tal multipliceras med 4. Sedan adderas 9. Resultatet blir 45. Ekvationen 4x + 9 = 45 beskriver talgåtan. Lös den med balansmetoden. Vilket är talet?' }.rubrik,
  bal2a3: { rubrik: 'Mira köper en tröja för 240 kr och några par strumpor för 35 kr paret. Hon betalar 380 kr. Ekvationen 240 + 35x = 380 beskriver köpet, där x är antalet par. Lös den med balansmetoden. Hur många par strumpor köper hon?' }.rubrik,
  bal2a4: { rubrik: 'En ugn håller 20 °C. När den sätts på blir den 15 °C varmare varje minut. Ekvationen 20 + 15x = 200 beskriver ugnen, där x är antalet minuter. Lös den med balansmetoden. Efter hur många minuter är ugnen 200 °C?' }.rubrik,
  bal2b1: { rubrik: 'En planka är 120 cm lång. Elin sågar av en bit. Kvar är 85 cm. Ekvationen x + 85 = 120 beskriver plankan, där x är bitens längd i cm. Lös den med balansmetoden. Hur lång är biten?' }.rubrik,
  bal2b2: { rubrik: 'Ett tal divideras med 3. Sedan subtraheras 5. Resultatet blir 7. Ekvationen [x|3] − 5 = 7 beskriver talgåtan. Lös den med balansmetoden. Vilket är talet?' }.rubrik,
  bal2b3: { rubrik: 'Omar köper en keps för 180 kr och några vattenflaskor för 25 kr styck. Han betalar 330 kr. Ekvationen 180 + 25x = 330 beskriver köpet, där x är antalet flaskor. Lös den med balansmetoden. Hur många vattenflaskor köper han?' }.rubrik,
  bal2b4: { rubrik: 'Ett badkar innehåller 30 liter vatten. Kranen fyller på 12 liter varje minut. Ekvationen 30 + 12x = 150 beskriver badkaret, där x är antalet minuter. Lös den med balansmetoden. Efter hur många minuter innehåller badkaret 150 liter?' }.rubrik,
  bada2a1: { rubrik: 'På en balansvåg ligger 3 likadana påsar och en vikt på 20 g i den vänstra skålen. I den högra skålen ligger 1 påse av samma sort och en vikt på 60 g. Vågen väger jämnt. Ekvationen 3x + 20 = x + 60 beskriver vågen, där x är en påses vikt i gram. Lös den med balansmetoden. Hur mycket väger en påse?' }.rubrik,
  bada2a2: { rubrik: 'Ett stort paket innehåller 4 gånger så många kex som ett litet paket. Det stora paketet innehåller 36 kex fler än det lilla. Ekvationen 4x = x + 36 beskriver paketen, där x är antalet kex i det lilla paketet. Lös den med balansmetoden. Hur många kex finns i det lilla paketet?' }.rubrik,
  bada2a3: { rubrik: 'Ali köper 3 lådor skruvar och 40 lösa skruvar. Bea köper 5 lådor skruvar och 8 lösa skruvar. Alla lådor innehåller lika många skruvar, och Ali och Bea får lika många skruvar. Ekvationen 3x + 40 = 5x + 8 beskriver skruvarna, där x är antalet skruvar i en låda. Lös den med balansmetoden. Hur många skruvar finns i en låda?' }.rubrik,
  bada2b1: { rubrik: 'På en balansvåg ligger 4 likadana påsar och en vikt på 15 g i den vänstra skålen. I den högra skålen ligger 2 påsar av samma sort och en vikt på 65 g. Vågen väger jämnt. Ekvationen 4x + 15 = 2x + 65 beskriver vågen, där x är en påses vikt i gram. Lös den med balansmetoden. Hur mycket väger en påse?' }.rubrik,
  bada2b2: { rubrik: 'En stor burk innehåller 3 gånger så många knappar som en liten burk. Den stora burken innehåller 28 knappar fler än den lilla. Ekvationen 3x = x + 28 beskriver burkarna, där x är antalet knappar i den lilla burken. Lös den med balansmetoden. Hur många knappar finns i den lilla burken?' }.rubrik,
  bada2b3: { rubrik: 'Cleo köper 2 lådor spikar och 45 lösa spikar. Dan köper 5 lådor spikar och 9 lösa spikar. Alla lådor innehåller lika många spikar, och Cleo och Dan får lika många spikar. Ekvationen 2x + 45 = 5x + 9 beskriver spikarna, där x är antalet spikar i en låda. Lös den med balansmetoden. Hur många spikar finns i en låda?' }.rubrik,
  par2a1: { rubrik: 'Tre kompisar köper var sin biobiljett och var sin dryck för 25 kr. Tillsammans betalar de 330 kr. Ekvationen 3(x + 25) = 330 beskriver köpet, där x är priset för en biljett i kr. Lös den med balansmetoden. Vad kostar en biljett?' }.rubrik,
  par2a2: { rubrik: 'En kvadrat har sidan x + 3 cm. Omkretsen är 36 cm. Ekvationen 4(x + 3) = 36 beskriver omkretsen. Lös den med balansmetoden. Vilket värde har x? Hur lång är sidan?' }.rubrik,
  par2b1: { rubrik: 'Fyra vänner köper var sin konsertbiljett och var sitt program för 15 kr. Tillsammans betalar de 540 kr. Ekvationen 4(x + 15) = 540 beskriver köpet, där x är priset för en biljett i kr. Lös den med balansmetoden. Vad kostar en biljett?' }.rubrik,
  par2b2: { rubrik: 'En kvadrat har sidan x + 5 cm. Omkretsen är 52 cm. Ekvationen 4(x + 5) = 52 beskriver omkretsen. Lös den med balansmetoden. Vilket värde har x? Hur lång är sidan?' }.rubrik
};

var BLAD_BAL = {
  '1A': function(){ return sheet('bal', '1A', [
    g(R.r1, [
      e('x + 5 = 12 | x + 5 − 5 = 12 − 5 | x = 7'),   // a [Steg 1a ordagrant; MM 18a, II G5a, PP 5304a]
      e('x − 5 = 12 | x − 5 + 5 = 12 + 5 | x = 17'),   // b [Steg 1b ordagrant; MM 18e, KK 94b]
      e('4x = 32 | [4x|4] = [32|4] | x = 8'),   // c [Steg 1f ordagrant; MM 19a, II G6a]
      e('[x|2] = 12 | [x|2] · 2 = 12 · 2 | x = 24')   // d [Steg 1d ordagrant; MM 20a, II G8a, KK 98]
    ]),
    g(R.r2, [
      e('2x + 4 = 12 | 2x + 4 − 4 = 12 − 4 | 2x = 8 | [2x|2] = [8|2] | x = 4'),   // a [Steg 2a ordagrant; MM 27a, II G11a]
      e('2x − 4 = 12 | 2x − 4 + 4 = 12 + 4 | 2x = 16 | [2x|2] = [16|2] | x = 8'),   // b [Steg 2b ordagrant; MM 27b, II G13a]
      e('[y|2] − 3 = 12 | [y|2] − 3 + 3 = 12 + 3 | [y|2] = 15 | [y|2] · 2 = 15 · 2 | y = 30'),   // c [Steg 2c ordagrant; MM 28b, II G19, HH 91b]
      e('5x + 3 = 18 | 5x + 3 − 3 = 18 − 3 | 5x = 15 | [5x|5] = [15|5] | x = 3')   // d [Steg 2e ordagrant; KK 108, GG 6110]
    ]),
    gp(R.r3, [
      jn('Är x = 4 en lösning till 3x + 2 = 14?', JA, '3x + 2 = 14, x = 4: VL = 3 · 4 + 2 = 14, HL = 14. VL = HL. Ja.'),   // a [PP 5308, 5312; HH 93, 111; II G9; KK 100; JJ 113]
      jn('Är x = 6 en lösning till 5x − 3 = 25?', NEJ, '5x − 3 = 25, x = 6: VL = 5 · 6 − 3 = 27, HL = 25. VL ≠ HL. Nej.')   // b [PP 5308, 5312; HH 93, 111; II G9; KK 100; JJ 113]
    ])
  ]); },
  '1B': function(){ return sheet('bal', '1B', [
    g(R.r1, [
      e('x + 8 = 27 | x + 8 − 8 = 27 − 8 | x = 19'),   // a [MM 18a, II G5b, PP 5304a]
      e('x − 12 = 5 | x − 12 + 12 = 5 + 12 | x = 17'),   // b [Steg 1e ordagrant; MM 18f, II G7c]
      e('9x = 63 | [9x|9] = [63|9] | x = 7'),   // c [MM 19b, II G6b, JJ 126]
      e('[x|3] = 9 | [x|3] · 3 = 9 · 3 | x = 27')   // d [MM 20b, II G8b, JJ 127]
    ]),
    g(R.r2, [
      e('3x + 2 = 23 | 3x + 2 − 2 = 23 − 2 | 3x = 21 | [3x|3] = [21|3] | x = 7'),   // a [MM 27a, II G11b, GG 6132]
      e('6x − 4 = 32 | 6x − 4 + 4 = 32 + 4 | 6x = 36 | [6x|6] = [36|6] | x = 6'),   // b [Steg 2f ordagrant; MM 27b, II G13a]
      e('[y|3] + 4 = 12 | [y|3] + 4 − 4 = 12 − 4 | [y|3] = 8 | [y|3] · 3 = 8 · 3 | y = 24'),   // c [Steg 2d ordagrant; MM 28a, II G17, JJ 134]
      e('4x + 5 = 37 | 4x + 5 − 5 = 37 − 5 | 4x = 32 | [4x|4] = [32|4] | x = 8')   // d [KK 108, GG 6110, HH 88a]
    ]),
    gp(R.r3, [
      jn('Är x = 7 en lösning till 4x − 5 = 23?', JA, '4x − 5 = 23, x = 7: VL = 4 · 7 − 5 = 23, HL = 23. VL = HL. Ja.'),   // a [PP 5308, 5312; HH 93, 111; II G9; KK 100; JJ 113]
      jn('Är x = 20 en lösning till [x|5] + 3 = 9?', NEJ, '[x|5] + 3 = 9, x = 20: VL = [20|5] + 3 = 7, HL = 9. VL ≠ HL. Nej.')   // b [PP 5308, 5312; HH 93, 111; II G9; KK 100; JJ 113]
    ])
  ]); },
  '2A': function(){ return sheet('bal', '2A', [
    gl(L.bal2a1, 'x + 62 = 90 | x + 62 − 62 = 90 − 62 | x = 28', 'Biten är 28 cm.'),   // 1 [GG 6106, JJ 109, MM 43]
    gl(L.bal2a2, '4x + 9 = 45 | 4x + 9 − 9 = 45 − 9 | 4x = 36 | [4x|4] = [36|4] | x = 9', 'Talet är 9.'),   // 2 [GG 6107, QQ B33, MM 37]
    gl(L.bal2a3, '240 + 35x = 380 | 240 + 35x − 240 = 380 − 240 | 35x = 140 | [35x|35] = [140|35] | x = 4', 'Hon köper 4 par.'),   // 3 [MM 29, MM 34]
    gl(L.bal2a4, '20 + 15x = 200 | 20 + 15x − 20 = 200 − 20 | 15x = 180 | [15x|15] = [180|15] | x = 12', 'Efter 12 minuter.')   // 4 [MM 36]
  ]); },
  '2B': function(){ return sheet('bal', '2B', [
    gl(L.bal2b1, 'x + 85 = 120 | x + 85 − 85 = 120 − 85 | x = 35', 'Biten är 35 cm.'),   // 1 [GG 6106, JJ 109, MM 43]
    gl(L.bal2b2, '[x|3] − 5 = 7 | [x|3] − 5 + 5 = 7 + 5 | [x|3] = 12 | [x|3] · 3 = 12 · 3 | x = 36', 'Talet är 36.'),   // 2 [GG 6107, QQ B33, MM 37]
    gl(L.bal2b3, '180 + 25x = 330 | 180 + 25x − 180 = 330 − 180 | 25x = 150 | [25x|25] = [150|25] | x = 6', 'Han köper 6 flaskor.'),   // 3 [MM 29, MM 34]
    gl(L.bal2b4, '30 + 12x = 150 | 30 + 12x − 30 = 150 − 30 | 12x = 120 | [12x|12] = [120|12] | x = 10', 'Efter 10 minuter.')   // 4 [MM 36]
  ]); },
  '3A': function(){ return sheet('bal', '3A', [
    g(R.r4, [
      e('27 = 5x − 8 | 27 + 8 = 5x − 8 + 8 | 35 = 5x | [35|5] = [5x|5] | 7 = x | x = 7'),   // a [II G13c, KK 110a]
      e('2x = 5 | [2x|2] = [5|2] | x = [5|2] (2,5)'),   // b [Steg 1c ordagrant; MM 19d, KK 97b]
      e('3x + 2,5 = 10,6 | 3x + 2,5 − 2,5 = 10,6 − 2,5 | 3x = 8,1 | [3x|3] = [8,1|3] | x = 2,7'),   // c [MM 32a, KK 102b]
      e('2x + 3x + 4 = 29 | 5x + 4 = 29 | 5x + 4 − 4 = 29 − 4 | 5x = 25 | [5x|5] = [25|5] | x = 5'),   // d [MM 40, GG 6113, HH 106a]
      e('[3x|4] = 9 | [3x|4] · 4 = 9 · 4 | 3x = 36 | [3x|3] = [36|3] | x = 12'),   // e [MM 31, II G21, JJ 137d]
      e('20 − 3x = 8 | 20 − 3x + 3x = 8 + 3x | 20 = 8 + 3x | 20 − 8 = 8 + 3x − 8 | 12 = 3x | [12|3] = [3x|3] | 4 = x | x = 4')   // f [II G14b, PP 5319a, HH 114b]
    ])
  ]); },
  '3B': function(){ return sheet('bal', '3B', [
    g(R.r4, [
      e('39 = 6x − 9 | 39 + 9 = 6x − 9 + 9 | 48 = 6x | [48|6] = [6x|6] | 8 = x | x = 8'),   // a [II G13c, KK 110a]
      e('4x = 6 | [4x|4] = [6|4] | x = [3|2] (1,5)'),   // b [MM 19d, KK 97b]
      e('5x + 1,5 = 9,5 | 5x + 1,5 − 1,5 = 9,5 − 1,5 | 5x = 8 | [5x|5] = [8|5] | x = 1,6'),   // c [MM 32a, KK 102b]
      e('3x + x + 7 = 31 | 4x + 7 = 31 | 4x + 7 − 7 = 31 − 7 | 4x = 24 | [4x|4] = [24|4] | x = 6'),   // d [MM 40, GG 6113, HH 106a]
      e('[2x|5] = 6 | [2x|5] · 5 = 6 · 5 | 2x = 30 | [2x|2] = [30|2] | x = 15'),   // e [MM 31, II G21, JJ 137d]
      e('25 − 2x = 9 | 25 − 2x + 2x = 9 + 2x | 25 = 9 + 2x | 25 − 9 = 9 + 2x − 9 | 16 = 2x | [16|2] = [2x|2] | 8 = x | x = 8')   // f [II G14b, PP 5319a, HH 114b]
    ])
  ]); }
};
var BLAD_BADA = {
  '1A': function(){ return sheet('bada', '1A', [
    g(R.r5, [
      e('4x = x + 12 | 4x − x = x + 12 − x | 3x = 12 | [3x|3] = [12|3] | x = 4'),   // a [PP 5314, KK 124]
      e('3x + 5 = x + 11 | 3x + 5 − x = x + 11 − x | 2x + 5 = 11 | 2x + 5 − 5 = 11 − 5 | 2x = 6 | [2x|2] = [6|2] | x = 3'),   // b [Steg 3b ordagrant; KK 123a, PP 5303]
      e('5x − 3 = 3x + 11 | 5x − 3 − 3x = 3x + 11 − 3x | 2x − 3 = 11 | 2x − 3 + 3 = 11 + 3 | 2x = 14 | [2x|2] = [14|2] | x = 7'),   // c [Steg 3c ordagrant; KK 122b, JJ 139a]
      e('5x + 4 = 7x − 8 | 5x + 4 − 5x = 7x − 8 − 5x | 4 = 2x − 8 | 4 + 8 = 2x − 8 + 8 | 12 = 2x | [12|2] = [2x|2] | 6 = x | x = 6'),   // d [Steg 3a ordagrant; KK 123b, JJ 139b]
      e('5 + x = 17 − 3x | 5 + x + 3x = 17 − 3x + 3x | 5 + 4x = 17 | 5 + 4x − 5 = 17 − 5 | 4x = 12 | [4x|4] = [12|4] | x = 3')   // e [Steg 3e ordagrant; KK 127a, PP 5315b]
    ]),
    gp(R.r3, [
      jn('Är x = 3 en lösning till 5x + 2 = 2x + 11?', JA, '5x + 2 = 2x + 11, x = 3: VL = 5 · 3 + 2 = 17, HL = 2 · 3 + 11 = 17. VL = HL. Ja.'),   // a [PP 5308, 5312; KK 107, 133; JJ 116]
      jn('Är x = 4 en lösning till 6x − 5 = 3x + 9?', NEJ, '6x − 5 = 3x + 9, x = 4: VL = 6 · 4 − 5 = 19, HL = 3 · 4 + 9 = 21. VL ≠ HL. Nej.')   // b [PP 5308, 5312; KK 107, 133; JJ 116]
    ])
  ]); },
  '1B': function(){ return sheet('bada', '1B', [
    g(R.r5, [
      e('6x = 2x + 20 | 6x − 2x = 2x + 20 − 2x | 4x = 20 | [4x|4] = [20|4] | x = 5'),   // a [PP 5314, KK 124]
      e('7x + 12 = 3x + 24 | 7x + 12 − 3x = 3x + 24 − 3x | 4x + 12 = 24 | 4x + 12 − 12 = 24 − 12 | 4x = 12 | [4x|4] = [12|4] | x = 3'),   // b [Steg 3d ordagrant; KK 123a, PP 5303]
      e('8x − 5 = 3x + 25 | 8x − 5 − 3x = 3x + 25 − 3x | 5x − 5 = 25 | 5x − 5 + 5 = 25 + 5 | 5x = 30 | [5x|5] = [30|5] | x = 6'),   // c [KK 122b, JJ 139a]
      e('4x + 3 = 7x − 9 | 4x + 3 − 4x = 7x − 9 − 4x | 3 = 3x − 9 | 3 + 9 = 3x − 9 + 9 | 12 = 3x | [12|3] = [3x|3] | 4 = x | x = 4'),   // d [KK 123b, JJ 139b]
      e('30 − 4x = 15 − x | 30 − 4x + 4x = 15 − x + 4x | 30 = 15 + 3x | 30 − 15 = 15 + 3x − 15 | 15 = 3x | [15|3] = [3x|3] | 5 = x | x = 5')   // e [Steg 3f ordagrant; KK 127a, PP 5315b]
    ]),
    gp(R.r3, [
      jn('Är x = 2 en lösning till 7x + 1 = 3x + 9?', JA, '7x + 1 = 3x + 9, x = 2: VL = 7 · 2 + 1 = 15, HL = 3 · 2 + 9 = 15. VL = HL. Ja.'),   // a [PP 5308, 5312; KK 107, 133; JJ 116]
      jn('Är x = 5 en lösning till 4x + 6 = x + 20?', NEJ, '4x + 6 = x + 20, x = 5: VL = 4 · 5 + 6 = 26, HL = 5 + 20 = 25. VL ≠ HL. Nej.')   // b [PP 5308, 5312; KK 107, 133; JJ 116]
    ])
  ]); },
  '2A': function(){ return sheet('bada', '2A', [
    gl(L.bada2a1, '3x + 20 = x + 60 | 3x + 20 − x = x + 60 − x | 2x + 20 = 60 | 2x + 20 − 20 = 60 − 20 | 2x = 40 | [2x|2] = [40|2] | x = 20', 'En påse väger 20 g.'),   // 1 [JJ 120, JJ 141]
    gl(L.bada2a2, '4x = x + 36 | 4x − x = x + 36 − x | 3x = 36 | [3x|3] = [36|3] | x = 12', 'Det lilla paketet innehåller 12 kex.'),   // 2 [PP 5323]
    gl(L.bada2a3, '3x + 40 = 5x + 8 | 3x + 40 − 3x = 5x + 8 − 3x | 40 = 2x + 8 | 40 − 8 = 2x + 8 − 8 | 32 = 2x | [32|2] = [2x|2] | 16 = x | x = 16', 'En låda innehåller 16 skruvar.')   // 3 [PP 5322]
  ]); },
  '2B': function(){ return sheet('bada', '2B', [
    gl(L.bada2b1, '4x + 15 = 2x + 65 | 4x + 15 − 2x = 2x + 65 − 2x | 2x + 15 = 65 | 2x + 15 − 15 = 65 − 15 | 2x = 50 | [2x|2] = [50|2] | x = 25', 'En påse väger 25 g.'),   // 1 [JJ 120, JJ 141]
    gl(L.bada2b2, '3x = x + 28 | 3x − x = x + 28 − x | 2x = 28 | [2x|2] = [28|2] | x = 14', 'Den lilla burken innehåller 14 knappar.'),   // 2 [PP 5323]
    gl(L.bada2b3, '2x + 45 = 5x + 9 | 2x + 45 − 2x = 5x + 9 − 2x | 45 = 3x + 9 | 45 − 9 = 3x + 9 − 9 | 36 = 3x | [36|3] = [3x|3] | 12 = x | x = 12', 'En låda innehåller 12 spikar.')   // 3 [PP 5322]
  ]); },
  '3A': function(){ return sheet('bada', '3A', [
    g(R.r4, [
      e('9x − 7 = 4x + 18 | 9x − 7 − 4x = 4x + 18 − 4x | 5x − 7 = 18 | 5x − 7 + 7 = 18 + 7 | 5x = 25 | [5x|5] = [25|5] | x = 5'),   // a [KK 126a, PP 5315a]
      e('5x + 3,2 = 2x + 8,9 | 5x + 3,2 − 2x = 2x + 8,9 − 2x | 3x + 3,2 = 8,9 | 3x + 3,2 − 3,2 = 8,9 − 3,2 | 3x = 5,7 | [3x|3] = [5,7|3] | x = 1,9'),   // b [KK 130b, PP 5320d]
      e('2x + 9 + 3x = 2x + 30 | 5x + 9 = 2x + 30 | 5x + 9 − 2x = 2x + 30 − 2x | 3x + 9 = 30 | 3x + 9 − 9 = 30 − 9 | 3x = 21 | [3x|3] = [21|3] | x = 7'),   // c [PP 5315d, KK 128b, JJ 143b]
      e('18 − 2x = 3 + x | 18 − 2x + 2x = 3 + x + 2x | 18 = 3 + 3x | 18 − 3 = 3 + 3x − 3 | 15 = 3x | [15|3] = [3x|3] | 5 = x | x = 5'),   // d [PP 5315b, KK 127b]
      e('7x − 3 = 4x + 6 + x | 7x − 3 = 5x + 6 | 7x − 3 − 5x = 5x + 6 − 5x | 2x − 3 = 6 | 2x − 3 + 3 = 6 + 3 | 2x = 9 | [2x|2] = [9|2] | x = [9|2] (4,5)')   // e [KK 131b, JJ 143b]
    ])
  ]); },
  '3B': function(){ return sheet('bada', '3B', [
    g(R.r4, [
      e('8x − 6 = 3x + 24 | 8x − 6 − 3x = 3x + 24 − 3x | 5x − 6 = 24 | 5x − 6 + 6 = 24 + 6 | 5x = 30 | [5x|5] = [30|5] | x = 6'),   // a [KK 126a, PP 5315a]
      e('4x + 2,6 = x + 7,1 | 4x + 2,6 − x = x + 7,1 − x | 3x + 2,6 = 7,1 | 3x + 2,6 − 2,6 = 7,1 − 2,6 | 3x = 4,5 | [3x|3] = [4,5|3] | x = 1,5'),   // b [KK 130b, PP 5320d]
      e('3x + 7 + x = x + 28 | 4x + 7 = x + 28 | 4x + 7 − x = x + 28 − x | 3x + 7 = 28 | 3x + 7 − 7 = 28 − 7 | 3x = 21 | [3x|3] = [21|3] | x = 7'),   // c [PP 5315d, KK 128b, JJ 143b]
      e('22 − 3x = 2 + 2x | 22 − 3x + 3x = 2 + 2x + 3x | 22 = 2 + 5x | 22 − 2 = 2 + 5x − 2 | 20 = 5x | [20|5] = [5x|5] | 4 = x | x = 4'),   // d [PP 5315b, KK 127b]
      e('6x − 2 = 2x + 9 + 2x | 6x − 2 = 4x + 9 | 6x − 2 − 4x = 4x + 9 − 4x | 2x − 2 = 9 | 2x − 2 + 2 = 9 + 2 | 2x = 11 | [2x|2] = [11|2] | x = [11|2] (5,5)')   // e [KK 131b, JJ 143b]
    ])
  ]); }
};
var BLAD_PAR = {
  '1A': function(){ return sheet('par', '1A', [
    g(R.r6, [
      e('3(x + 4) = 21 | 3x + 12 = 21 | 3x + 12 − 12 = 21 − 12 | 3x = 9 | [3x|3] = [9|3] | x = 3'),   // a [PP 5319d]
      e('2(5 + x) = 18 | 10 + 2x = 18 | 10 + 2x − 10 = 18 − 10 | 2x = 8 | [2x|2] = [8|2] | x = 4'),   // b [PP 5319d]
      e('5(x − 1) = 30 | 5x − 5 = 30 | 5x − 5 + 5 = 30 + 5 | 5x = 35 | [5x|5] = [35|5] | x = 7')   // c [PP 5319d]
    ]),
    g(R.r7, [
      e('[18 − x|2] = 6 | [18 − x|2] · 2 = 6 · 2 | 18 − x = 12 | 18 − x + x = 12 + x | 18 = 12 + x | 18 − 12 = 12 + x − 12 | 6 = x | x = 6')   // a [PP 5319c]
    ])
  ]); },
  '1B': function(){ return sheet('par', '1B', [
    g(R.r6, [
      e('4(x + 2) = 28 | 4x + 8 = 28 | 4x + 8 − 8 = 28 − 8 | 4x = 20 | [4x|4] = [20|4] | x = 5'),   // a [PP 5319d]
      e('3(6 + x) = 27 | 18 + 3x = 27 | 18 + 3x − 18 = 27 − 18 | 3x = 9 | [3x|3] = [9|3] | x = 3'),   // b [PP 5319d]
      e('2(x − 3) = 14 | 2x − 6 = 14 | 2x − 6 + 6 = 14 + 6 | 2x = 20 | [2x|2] = [20|2] | x = 10')   // c [PP 5319d]
    ]),
    g(R.r7, [
      e('[24 − x|4] = 5 | [24 − x|4] · 4 = 5 · 4 | 24 − x = 20 | 24 − x + x = 20 + x | 24 = 20 + x | 24 − 20 = 20 + x − 20 | 4 = x | x = 4')   // a [PP 5319c]
    ])
  ]); },
  '2A': function(){ return sheet('par', '2A', [
    gl(L.par2a1, '3(x + 25) = 330 | 3x + 75 = 330 | 3x + 75 − 75 = 330 − 75 | 3x = 255 | [3x|3] = [255|3] | x = 85', 'En biljett kostar 85 kr.'),   // 1 [åk8: R 64–74, U 4301–4364; åk8 rad K1: U 4310, 4315, V 1022]
    gl(L.par2a2, '4(x + 3) = 36 | 4x + 12 = 36 | 4x + 12 − 12 = 36 − 12 | 4x = 24 | [4x|4] = [24|4] | x = 6', 'Sidan är 6 + 3 = 9 cm.')   // 2 [åk8: R 64–74, U 4301–4364; GG 6135, 6136]
  ]); },
  '2B': function(){ return sheet('par', '2B', [
    gl(L.par2b1, '4(x + 15) = 540 | 4x + 60 = 540 | 4x + 60 − 60 = 540 − 60 | 4x = 480 | [4x|4] = [480|4] | x = 120', 'En biljett kostar 120 kr.'),   // 1 [åk8: R 64–74, U 4301–4364; åk8 rad K1: U 4310, 4315, V 1022]
    gl(L.par2b2, '4(x + 5) = 52 | 4x + 20 = 52 | 4x + 20 − 20 = 52 − 20 | 4x = 32 | [4x|4] = [32|4] | x = 8', 'Sidan är 8 + 5 = 13 cm.')   // 2 [åk8: R 64–74, U 4301–4364; GG 6135, 6136]
  ]); },
  '3A': function(){ return sheet('par', '3A', [
    g(R.r8, [
      e('2(x + 3) = x + 11 | 2x + 6 = x + 11 | 2x + 6 − x = x + 11 − x | x + 6 = 11 | x + 6 − 6 = 11 − 6 | x = 5'),   // a [åk8: R 64–74, U 4301–4364; åk8 rad 25]
      e('25 − (x + 6) = 12 | 25 − x − 6 = 12 | 19 − x = 12 | 19 − x + x = 12 + x | 19 = 12 + x | 19 − 12 = 12 + x − 12 | 7 = x | x = 7', '25 − x − 6 = 12'),   // b [åk8: R 64–74, U 4301–4364; åk8 rad 24. parentesraden: 25 − x − 6 = 12]
      e('3(x + 2) = 2(x + 5) | 3x + 6 = 2x + 10 | 3x + 6 − 2x = 2x + 10 − 2x | x + 6 = 10 | x + 6 − 6 = 10 − 6 | x = 4'),   // c [åk8: R 64–74, U 4301–4364; åk8 rad 25–26]
      e('5(x − 2) = 2(x + 4) + 3 | 5x − 10 = 2x + 8 + 3 | 5x − 10 = 2x + 11 | 5x − 10 − 2x = 2x + 11 − 2x | 3x − 10 = 11 | 3x − 10 + 10 = 11 + 10 | 3x = 21 | [3x|3] = [21|3] | x = 7')   // d [åk8: R 64–74, U 4301–4364; åk8 rad 26]
    ])
  ]); },
  '3B': function(){ return sheet('par', '3B', [
    g(R.r8, [
      e('3(x + 2) = x + 16 | 3x + 6 = x + 16 | 3x + 6 − x = x + 16 − x | 2x + 6 = 16 | 2x + 6 − 6 = 16 − 6 | 2x = 10 | [2x|2] = [10|2] | x = 5'),   // a [åk8: R 64–74, U 4301–4364; åk8 rad 25]
      e('30 − (x + 8) = 13 | 30 − x − 8 = 13 | 22 − x = 13 | 22 − x + x = 13 + x | 22 = 13 + x | 22 − 13 = 13 + x − 13 | 9 = x | x = 9', '30 − x − 8 = 13'),   // b [åk8: R 64–74, U 4301–4364; åk8 rad 24. parentesraden: 30 − x − 8 = 13]
      e('4(x + 1) = 3(x + 3) | 4x + 4 = 3x + 9 | 4x + 4 − 3x = 3x + 9 − 3x | x + 4 = 9 | x + 4 − 4 = 9 − 4 | x = 5'),   // c [åk8: R 64–74, U 4301–4364; åk8 rad 25–26]
      e('6(x − 1) = 3(x + 2) + 6 | 6x − 6 = 3x + 6 + 6 | 6x − 6 = 3x + 12 | 6x − 6 − 3x = 3x + 12 − 3x | 3x − 6 = 12 | 3x − 6 + 6 = 12 + 6 | 3x = 18 | [3x|3] = [18|3] | x = 6')   // d [åk8: R 64–74, U 4301–4364; åk8 rad 26]
    ])
  ]); }
};
var BLAD = { bal: BLAD_BAL, bada: BLAD_BADA, par: BLAD_PAR };

/* ── TESTEN ("## <Moment>, Test 1") ── */
var TEST = {
  bal1: function(){ return sheet('bal', 'Test 1', [
    g(R.r4, [
      e('x − 7 = 18 | x − 7 + 7 = 18 + 7 | x = 25'),   // a [MM 18e, II G5c]
      e('3x + 8 = 29 | 3x + 8 − 8 = 29 − 8 | 3x = 21 | [3x|3] = [21|3] | x = 7'),   // b [MM 27a, II G11]
      e('[x|5] − 2 = 6 | [x|5] − 2 + 2 = 6 + 2 | [x|5] = 8 | [x|5] · 5 = 8 · 5 | x = 40')   // c [MM 28b, II G19, KK 111]
    ])
  ]); },
  bada1: function(){ return sheet('bada', 'Test 1', [
    g(R.r5, [
      e('5x = 2x + 18 | 5x − 2x = 2x + 18 − 2x | 3x = 18 | [3x|3] = [18|3] | x = 6'),   // a [PP 5314, KK 124]
      e('6x + 4 = 2x + 32 | 6x + 4 − 2x = 2x + 32 − 2x | 4x + 4 = 32 | 4x + 4 − 4 = 32 − 4 | 4x = 28 | [4x|4] = [28|4] | x = 7'),   // b [KK 123a, PP 5303]
      e('7x − 5 = 3x + 31 | 7x − 5 − 3x = 3x + 31 − 3x | 4x − 5 = 31 | 4x − 5 + 5 = 31 + 5 | 4x = 36 | [4x|4] = [36|4] | x = 9')   // c [KK 122b, JJ 139a]
    ])
  ]); },
  par1: function(){ return sheet('par', 'Test 1', [
    g(R.r4, [
      e('6(x + 1) = 42 | 6x + 6 = 42 | 6x + 6 − 6 = 42 − 6 | 6x = 36 | [6x|6] = [36|6] | x = 6'),   // a [PP 5319d]
      e('[15 − x|2] = 4 | [15 − x|2] · 2 = 4 · 2 | 15 − x = 8 | 15 − x + x = 8 + x | 15 = 8 + x | 15 − 8 = 8 + x − 8 | 7 = x | x = 7')   // b [PP 5319c]
    ])
  ]); }
};

/* ── KONTROLL NÄR FILEN LADDAS: uppgiften står först i facit, sista raden är variabeln ensam i vänsterledet, pröva-raden
   har Ja eller Nej och facit slutar med samma val, högst 10 deluppgifter per blad. (Räkningen — varje rad samma lösning,
   radkravet — prövas mot ekvationsrättaren av verktyg/spec-fuzz-k3-d4.js.) ── */
function kolla(mid, namn, bl0){
  function fel(s){ throw new Error('blad-k3-d4-moment: ' + NAMN[mid] + ' ' + namn + ': ' + s); }
  var n = 0;
  bl0.grupper.forEach(function(gr){
    gr.uppgifter.forEach(function(u){
      n++;
      var r = facitRader(u.facit), sist = r[r.length - 1].split(' = ');
      if(sist[0] !== u.variabel || !/^[\d,\[\]|]+$/.test(sist[1])) fel(u.uppg + ': sista raden ' + r[r.length - 1]);
      if(u.nod !== LOV[mid]) fel(u.uppg + ': fel löv');
    });
    (gr.prova || []).forEach(function(p){
      n++;
      if(p.ratt !== JA && p.ratt !== NEJ) fel(p.fraga + ': varken Ja eller Nej');
      if(!new RegExp(' ' + p.ratt + '\\.$').test(p.facit)) fel(p.fraga + ': facit säger inte ' + p.ratt);
    });
  });
  if(n > 10) fel(n + ' deluppgifter');
}
MID.forEach(function(mid){ Object.keys(BLAD[mid]).forEach(function(k){ kolla(mid, k, BLAD[mid][k]()); }); });
MID.forEach(function(mid){ kolla(mid, 'Test 1', TEST[TESTID[mid]]()); });

/* ── DE GAMLA ADRESSERNA: den gamla sidans index.html?ko=<löv>[&formaga=rakna] (k3-balans-wiring.js öppnade Steg 1 eller Steg 3).
   Steg 1 och Steg 2 → Lösa ekvationer med balansmetoden Blad 1A (4 av 6 uppgifter vardera står där), Steg 3 → Variabel
   i båda leden Blad 1A (4 av 6). Annat → null (sidan visas som vanligt). ── */
function gammalAdress(ko){
  var lov = String(ko || '').replace(/:.*$/, '');
  if(lov === 'alg-ekv-ensidig') return { moment: ID.bal, blad: '1A' };
  if(lov === 'alg-ekv-badaled') return { moment: ID.bada, blad: '1A' };
  return null;
}
function oversattSparren(){}   // dagens sida hade ingen spärr: inga gamla nycklar

function moment(mid){
  var B = BLAD[mid];
  /* Märket ur taxonomin (Momentsida.horisontLov på lövet): kärna i åk 7 för Moment 1 och 2, fördjupning för Moment 3. */
  var MO = { titel: NAMN[mid], varianter: ['A', 'B'], roll: ROLL[mid], nod: LOV[mid],
             nivaPrefix: 'k3d4', nivaId: ID[mid], nivaKrav: { andel: 0.8 },
             blad: [1, 2, 3].map(function(n){ return { nr: n, titel: BLADNAMN[n] }; }) };
  return {
    MOMENT: MO,
    blad: function(bid){ var f = B[String(bid || '').toUpperCase()]; return f ? f() : null; },
    idn: function(){ return Object.keys(B); },
    drill: null
  };
}
// Testets titel och dokument följer testet, inte bladen.
Object.keys(TEST).forEach(function(id){
  var f = TEST[id], mid = MID.filter(function(m){ return TESTID[m] === id; })[0];
  TEST[id] = function(){ var b = f(); b.titel = NAMN[mid] + ', ' + TESTNAMN.test; b.dokument.blad = TESTNAMN.test; return b; };
});
var TESTER = MID.map(function(mid){ return { id: TESTID[mid], titel: NAMN[mid] + ', ' + TESTNAMN.test, moment: ID[mid] }; });

W.BLAD_K3_D4_BAL = moment('bal');
W.BLAD_K3_D4_BADA = moment('bada');
W.BLAD_K3_D4_PAR = moment('par');
W.BLAD_K3_D4 = {
  ID: ID, LOV: LOV, NAMN: NAMN,
  momenten: function(){ return [W.BLAD_K3_D4_BAL, W.BLAD_K3_D4_BADA, W.BLAD_K3_D4_PAR]; },
  TESTER: TESTER,
  test: function(id){ var fn = TEST[String(id || '')]; return fn ? fn() : null; },
  idn: function(){ return Object.keys(TEST); },
  gammalAdress: gammalAdress, oversattSparren: oversattSparren, nyckel: nyckel, facitRader: facitRader, facitAntal: facitAntal
};
})();
