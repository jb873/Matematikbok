/* yt-kontrakt.js — VAD VARJE YTA MED INMATNING SKA HA (order 2026-09-28).

   MÖNSTRET som gav ordern: funktionen finns, kopplingen saknas på en yta ingen svepte. Det har
   hänt med pNum, grow(), autoSpace, keypaden, bråkknappen, visning.titel och elevtext-låset — och
   varje gång har det upptäckts av att Joachim klickat, inte av ett verktyg.

   Kontraktet körs mot VARJE yta med inmatning i alla tre årskurserna, i riktig webbläsare, och
   rapporterar vad som saknas per yta.

   KONTROLLERAS MEKANISKT
     KEYPAD      en yta med rutor har en keypad monterad
     TECKEN      de tecken och bokstäver en uttrycksrutas facit KRÄVER är tända på keypaden.
                 Benet prövar bara att det nödvändiga är tänt — att inget är SLÄCKT vaktas av
                 verktyg/keypad-grind.js, som kräver att allt är tänt (keypaden är alltid helt
                 upplåst). Det omvända benet, "räknetecken tända i talrutan", vaktade den
                 avskaffade gråningsregeln och togs bort 2026-10-03.
     AUTOSPACE   "3+4" skrivet tecken för tecken blir "3 + 4" i en uttrycksruta
     FACITLÄCKA  uttrycket eleven ska ställa upp (data-skriv) står inte i uppgiftstexten.
                 Är uppställningen uppgiften, skriver eleven den själv (Joachims R2)
     GROW        rutan växer med innehållet
     TAK         en UTTRYCKSRUTA som ska växa slutar inte växa medan raden har plats kvar. Taket var
                 en konstant (340 px) och klippte ett riktigt svar mitt i; GROW-benet nådde
                 aldrig dit, för dess provsträng slutar vid rutans tomma mått
     BRÅK        bråkknappen finns när en ruta ska kunna bära bråk, och bygger i den
     MINUS       keypadens − och tangentbordets - ger samma värde (pNum)
     TUSENTAL    "1 400" och "1400" är samma tal. Tusentalsmellanslag får inte ändra värdet,
                 i varken pNum eller pInt — och kommatecknet och mellanslagen runt ett
                 räknetecken måste stå kvar: bara mellanslag MELLAN TVÅ SIFFROR tas bort.
     PLATSHÅLLARE  inga placeholder-texter i svarsrutor
     DIVISION    ingen ÷ i uppgiftstexten — division skrivs som staplat bråk
     BREDD       inget dokument blir bredare än vyporten (mätt på 360 px, egen körning)

   VAD DEN HÄR GRINDEN INTE TÄCKER
     · Gränsen mellan etikett och hjälptext är språklig ("Area:" namnger, "Skriv ett mellanled
       först" instruerar) och avgörs inte här. Elevtext-låset kräver att varje elevtext ligger i
       ett FALT-fält och godkänns per fil.
     · Angränsande grindar: exempel-svep.js (exemplet ≠ uppgift i samma grupp), namnare-grind.js
       och flerruts-grind.js (att rutorna går att MÄTA).
     · Plattformsreglerna i stort — inklusive de som ingen grind vaktar ännu, och vad som skulle
       krävas för att mäta dem — står i doc/KONVENTIONER.md. Den listan bor på ETT ställe; skriv inte
       av den hit.

   KÖR:  node verktyg/yt-kontrakt.js [--sida <delsträng>] [--sabba div]   (div: ett ÷ i uppgiftstexten, DIVISION ska fälla)
         --ram   bara k2-ramens Del 7 (Sidor.ramDel7: de tre drillarna och testet, uppgift och svarsvisning),
                 Joachim 2026-12-26. Ytan är #app; drillens rutor (.brak-in) och testets (.test-sub-input) räknas.
   Exit 1 vid brott. Ingen nätväg, ingen fil ändras. */
'use strict';
const path = require('path'), fs = require('fs'), os = require('os'), { spawnSync } = require('child_process');
const ROOT = path.resolve(__dirname, '..');
const Sidor = require('./sidor');
const LAS_UPP = require('./niva-las-upp').snutt;   // nivåstegen upplåsta innan mätning
const NYTT = require('./niva-las-upp').nyttSnutt;  // och varje steg också efter "Nytt blad" (k = 3)
const MP = require('./matpunkt').skapa('yt-kontrakt.js');   // V14
const args = process.argv.slice(2);
/* UPPGIFTSSIDORNA I NYTT FORMAT (sidlist-grind, Joachim 2026-12-24): varje moment, blad, variant och test
   (verktyg/uppgiftssidor.js, samma lista som keypad- och uppgift-grinden), spärren upplåst, elevens skärm 1366 × 768;
   bredden mäts som på de andra sidorna, på telefonbredd. */
const US = require('./uppgiftssidor'), UPPG = US.sidor();
if(Sidor.lista(args, sidor().concat(US.filer()))) process.exit(0);
const BARA = (i => i >= 0 ? args[i + 1] : null)(args.indexOf('--sida'));
const RAM = args.includes('--ram');
// --lasupp: låser upp keypaden i sidan före mätningen. För negativ verifiering av att det
// borttagna gråningsbenet verkligen är borta: med allt tänt ska kontraktet vara GRÖNT, precis
// som keypad-grinden. Samma sorts krok som keypad-grind --lasupp och slump-fuzz --sabba.
const LASUPP = args.includes('--lasupp');
// --las: omvändningen. Låser ALLA tecken i sidan, så att TECKEN-benet måste fälla. Finns för
// att kunna visa att kontraktets övriga ben fortfarande fäller efter att gråningsbenet togs
// bort — ett prov som bara visar grönt visar inte att grinden kan bli röd.
const LAS = args.includes('--las');
// --sabba tusental: bryter sanitiseringen I SIDAN så att "1 400" avvisas igen. Negativ
// verifiering av TUSENTAL-benet — samma yta, samma läge, en gång med felet och en gång utan.
// Ett prov som bara visar grönt visar inte att grinden kan bli röd.
const SABBA = (i => i >= 0 ? args[i + 1] : null)(args.indexOf('--sabba'));
const fileUrl = p => 'file:///' + p.replace(/\\/g, '/').replace(/ /g, '%20');

const PROBE = `(function(){
  var LASUPP = ${LASUPP}, LAS = ${LAS}, SABBA = ${JSON.stringify(SABBA)}, RAM = ${RAM};
  if(RAM){ ${Sidor.RAM_FACIT} }
  // SABBA div: ett ÷ i den första uppgiftstexten (bladets, drillens, testets eller resultatets) → DIVISION måste fälla.
  if(SABBA === 'div'){ var _d0 = document.querySelector('.ovn-text, .brak-fraga, .test-sub-q, .test-review-sub-q'); if(_d0) _d0.appendChild(document.createTextNode(' 3 \u00f7 4')); }
  // Saboteringen läggs FÖRE all mätning, på den delade modulen själv — där felet satt.
  // SABBA tak: lägg tillbaka det gamla taket (340 px) i sidan, så TAK-benet måste fälla.
  // Växten går via AK8_UI.vaxMedGolv i sjuans kärnor och via AK8_UI.grow för åttans blad; båda
  // kläms här. Åttans bladmotor kallar sin INTERNA grow och nås inte av den här kroken — TAK-benet
  // negativt verifieras därför på en yta som växer via namnrymden (d3).
  // SABBA r2: skriv in uppställningens uttryck i uppgiftstexten — exakt det fel benet finns för.
  if(SABBA === 'r2'){
    var _s0 = document.querySelector('[data-skriv]:not([data-sidor])');
    if(_s0){
      var _rad = _s0.closest('.ovn-rad') || _s0.parentElement;
      var _txt = _rad && _rad.querySelector('.ovn-text');
      if(_txt) _txt.textContent += ' ' + decodeURIComponent(_s0.dataset.skriv);
    }
  }
  if(SABBA === 'tak' && window.AK8_UI){
    ['grow', 'vaxMedGolv'].forEach(function(namn){
      var f = AK8_UI[namn];
      if(typeof f !== 'function') return;
      AK8_UI[namn] = function(inp, opts){
        f(inp, opts);
        if(inp && parseFloat(inp.style.width) > 340) inp.style.width = '340px';
      };
    });
  }
  if(SABBA === 'tusental' && window.AK8_UI && AK8_UI.pNum){
    var _oN = AK8_UI.pNum, _oI = AK8_UI.pInt, _tu = /\\d[\\s\\u00a0\\u202f]\\d/;
    AK8_UI.pNum = function(x){ return _tu.test(String(x)) ? NaN : _oN(x); };
    AK8_UI.pInt = function(x){ return _tu.test(String(x)) ? NaN : _oI(x); };
  }
  // SABBA uppst-tryck / uppst-form / uppst-bredd: negativ verifiering av UPPSTÄLLNING-benen.
  // tryck: keypadens knapptryck stoppas innan det når rutan · form: svarsrutan för smal för en
  // siffra · bredd: kolumnerna så breda att uppställningen inte ryms i telefonspalten.
  if(SABBA === 'uppst-tryck') document.addEventListener('mousedown', function(e){
    if(e.target.closest && e.target.closest('.kp-key') && document.activeElement && document.activeElement.classList.contains('mult-upp-ans')) e.stopImmediatePropagation();
  }, true);
  if(SABBA === 'uppst-form'){ var _sf = document.createElement('style'); _sf.textContent = '.ovn-uppst .mult-upp-ans{width:8px !important}'; document.head.appendChild(_sf); }
  var ut = { onerr: window.__onerr || null, ytor: [] };
  function ev(el, t){ el.dispatchEvent(new Event(t, { bubbles: true })); }
  function synlig(el){ return !!el.offsetParent; }

  // en YTA = ett blad/flik med rutor. Flikarna klickas fram; utan flikar är sidan en yta.
  function rutor(root){
    return Array.prototype.filter.call(
      root.querySelectorAll('input.ovn-in, input.ak8-in, input.seg-text, input.ak8-exprtxt, input.rp-in'
        + (RAM ? ', input.brak-in, input.test-sub-input' : '')), synlig);
  }
  // Samma lista som AK8_UI:s UTTRYCKSRUTOR, plus sjuans data-attribut och kedjans segment.
  function uttrycksruta(i){
    return i.matches('[data-uttryck],[data-forenkla],[data-omkrets],[data-oppet],[data-sida],[data-vars],[data-mellan],'
                   + '.ak8-mel,.ak8-exprtxt,.ak8-in-oms,.ak8-pexp,.ak8-gpe,.seg-text');
  }
  // (Hjälparen talruta togs bort 2026-10-03 med det ben som vaktade den avskaffade
  //  gråningsregeln — den hade ingen annan användare. uttrycksruta används av TECKEN-benet.)

  // Den keypad eleven ser: den som ritas (höjd > 0) och inte är undanställd. En sida kan ha flera
  // (widget-keypads inuti uppställningar) — den första i DOM-ordning är inte nödvändigtvis rätt.
  function synligKeypad(){
    var alla = Array.prototype.slice.call(document.querySelectorAll('.keypad'));
    var ritad = alla.filter(function(k){
      return !k.classList.contains('keypad-hidden') && k.getBoundingClientRect().height > 0;
    });
    return ritad[ritad.length - 1] || alla[alla.length - 1] || null;
  }

  function mat(namn, root){
    var alla = rutor(root);
    var uppstYta = Array.prototype.filter.call(root.querySelectorAll('.ovn-uppst'), synlig);
    // RAMLÄGET: svarsvisningen (testets resultat) har inga rutor men mäts ändå (DIVISION och texten).
    if(!alla.length && !uppstYta.length && !RAM) return;
    var y = { yta: namn, rutor: alla.length, brott: [] };

    // KEYPAD
    var kpEl = synligKeypad();
    var kp = kpEl && kpEl.querySelector('.kp-key');
    if(!kp && (alla.length || uppstYta.length)) y.brott.push('KEYPAD saknas');

    // TECKEN — mätt som EFFEKT, inte som attribut: data-kp/data-vars är ett sätt att säga det,
    // åttans celler graderas ur rättar-typen. Det som gäller är vad eleven ser tänt.
    var uttr = alla.filter(uttrycksruta);
    y.uttrycksrutor = uttr.length;
    function tand(k){
      var b = kpEl && kpEl.querySelector('.kp-key[data-key="' + k + '"]');
      return !!b && !b.classList.contains('kp-inactive') && b.getAttribute('aria-disabled') !== 'true';
    }
    function adress(inp){
      return (inp.className || '') + '[' + Array.prototype.map.call(inp.attributes, function(x){ return x.name; })
        .filter(function(n){ return n.indexOf('data-') === 0; }).join(',') + ']';
    }
    function lage(inp){
      inp.focus(); ev(inp, 'focusin');
      // Upplåsningen MÅSTE ske efter fokus: bindKeypad gråar om vid varje focusin, så en
      // upplåsning före detta anrop hade varit utsuddad när tecknen lästes. Kontrollförsöket
      // (benet tillfälligt återinfört) avslöjade det genom att inte fälla.
      if(LAS){ var kL = synligKeypad(); if(kL) Array.prototype.forEach.call(kL.querySelectorAll('.kp-key'), function(b){ b.classList.add('kp-inactive'); b.setAttribute('aria-disabled', 'true'); }); }
      if(LASUPP){ var k0 = synligKeypad(); if(k0) Array.prototype.forEach.call(k0.querySelectorAll('.kp-key'), function(b){ b.classList.remove('kp-inactive'); b.removeAttribute('aria-disabled'); b.disabled = false; }); }
      return { plus: tand('+'), minus: tand('\u2212'), gang: tand('\u00b7'), del: tand('/') };
    }
    // TECKEN — VARJE uttrycksruta, inte bara ytans första. En ruta längre ned kan bära ett annat
    // teckenbehov, och den som bara mäter ruta ett ser aldrig det.
    if(uttr.length && kp){
      y.tecken = lage(uttr[0]);
      var settT = {};
      uttr.forEach(function(inp){
        var typ = adress(inp);
        if(settT[typ]) return;                 // en per ruttyp räcker — rapporten är per typ
        settT[typ] = 1;
        var L = lage(inp);
        var slackta = Object.keys(L).filter(function(k){ return !L[k]; });
        if(slackta.length) y.brott.push('TECKEN: ' + slackta.join(', ') + ' släckta i ' + typ);
      });
    }

    // BOKSTÄVER — rutans facit säger vilka bokstäver svaret behöver; de ska vara tända.
    // Granskades inte alls förr: TECKEN läste bara räknetecknen.
    if(kp){
      var settB = {};
      alla.forEach(function(inp){
        var facit = inp.getAttribute('data-visa') || '';
        if(!facit) return;
        var typ = adress(inp);
        if(settB[typ]) return;
        settB[typ] = 1;
        inp.focus(); ev(inp, 'focusin');
        ['x','y','a','b','c','n'].forEach(function(v){
          // bokstaven ska stå fristående i facit, inte inuti ett ord
          if(!new RegExp('(^|[^a-zåäöA-ZÅÄÖ])' + v + '([^a-zåäöA-ZÅÄÖ]|$)').test(facit)) return;
          if(!tand(v)) y.brott.push('BOKSTAV: facit "' + facit.slice(0, 32) + '" behöver ' + v + ', som är släckt i ' + typ);
        });
        // TECKEN I FACIT: ett tecken som facit kräver måste finnas på keypaden alls.
        ['=', '(', ')', '/'].forEach(function(t){
          if(facit.indexOf(t) < 0) return;
          var b = kpEl && kpEl.querySelector('.kp-key[data-key="' + t + '"]');
          if(!b) y.brott.push('TECKEN SAKNAS: facit "' + facit.slice(0, 32) + '" behöver ' + t + ', som inte finns på keypaden');
          else if(b.classList.contains('kp-inactive')) y.brott.push('TECKEN: facit "' + facit.slice(0, 32) + '" behöver ' + t + ', som är släckt i ' + typ);
        });
      });
    }

    // TRYCK — når ett knapptryck fram till rutan? Keypaden kan vara monterad och ändå obunden.
    // Eleven trycker med mousedown; det är den vägen som ska mätas.
    if(uttr.length && kp){
      var p0 = uttr[0], fore0 = p0.value;
      p0.focus(); ev(p0, 'focusin');
      var kn = kpEl && kpEl.querySelector('.kp-key[data-key="5"]:not(.kp-inactive)');
      if(kn){
        kn.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, cancelable: true }));
        if(p0.value === fore0) y.brott.push('TRYCK: keypadens 5 når inte fram till ' + adress(p0));
        p0.value = fore0; ev(p0, 'input');
      }
    }
    /* HÄR LÅG BENET "räknetecken tända i talrutan", borttaget 2026-10-03.
       Det vaktade regeln "bara det rättaren accepterar är tänt", som är AVSKAFFAD: keypaden är
       numera alltid helt upplåst (doc/KONVENTIONER.md §3), och att välja räknesätt är elevens
       ansvar. Benet var inte bara dött utan FIENTLIGT — mätt i sidan: med keypaden låst som i
       dag föll det inte, men med keypaden upplåst som den nya regeln kräver blev villkoret sant
       på en talruta med 43 rutor. Alltså hade varje sida blivit röd i samma stund regeln
       följdes, och ingen sida kunnat vara grön hos både det här kontraktet och keypad-grinden.
       Keypadens tändning vaktas nu av verktyg/keypad-grind.js, som kräver det MOTSATTA: att
       varje tecken är tänt. Återinför inte det här benet. */

    /* TUSENTAL står UTANFÖR if(p) med flit: det prövar den delade PARSERN, inte en ruta, och
       ska därför mätas på varje yta med inmatning — även de som bara har talrutor. Ett parser-
       prov bakom villkoret "ytan har en uttrycksruta" hade tigit där, och tystnad läses som
       godkänt (V14). FYND att besluta om: MINUS-benet nedan är också ett rent parser-prov men
       står kvar inuti if(p) — alltså omätt på ytor utan uttrycksruta. Inte flyttat här, för
       det skulle ändra ett befintligt bens täckning i samma steg som ett nytt ben läggs in. */
    /* TUSENTAL: tusentalsavgränsaren är ett SKRIVSÄTT, inte ett annat tal. Rått parseInt läste
       "1 400" som 1 — alltså inte ett avvisat svar utan ett tyst felläst. Båda delade läsarna
       prövas, och motprovet står med: kommat och mellanslagen runt ett räknetecken ska stå kvar. */
    if(window.AK8_UI && AK8_UI.pNum && !AK8_UI.pInt){
      y.brott.push('TUSENTAL: AK8_UI.pInt saknas \\u2014 sidan laddar en \\u00e4ldre kopia av den delade parsern');
    } else if(window.AK8_UI && AK8_UI.pNum){
      [['1 400', 1400], ['1400', 1400], ['12 000', 12000], ['1 400 000', 1400000]].forEach(function(c){
        var vN = AK8_UI.pNum(c[0]), vI = AK8_UI.pInt(c[0]);
        if(vN !== c[1]) y.brott.push('TUSENTAL: pNum("' + c[0] + '") ger ' + vN + ', ska ge ' + c[1]);
        if(vI !== c[1]) y.brott.push('TUSENTAL: pInt("' + c[0] + '") ger ' + vI + ', ska ge ' + c[1]);
      });
      // tusental OCH decimal i samma tal: kommat får inte strykas med mellanslaget
      if(AK8_UI.pNum('1 400,5') !== 1400.5)
        y.brott.push('TUSENTAL: pNum("1 400,5") ger ' + AK8_UI.pNum('1 400,5') + ', ska ge 1400.5');
      if(AK8_UI.pNum('6,8') !== 6.8)
        y.brott.push('TUSENTAL: decimalkommat trasigt \\u2014 pNum("6,8") ger ' + AK8_UI.pNum('6,8'));
      // mellanslagen runt ett räknetecken rörs inte: uttrycket ska fortfarande räknas
      if(AK8_UI.avTusental && AK8_UI.avTusental('3 \\u00b7 4') !== '3 \\u00b7 4')
        y.brott.push('TUSENTAL: avTusental tömde mellanrummet runt räknetecknet \\u2014 "3 \\u00b7 4" blev "' + AK8_UI.avTusental('3 \\u00b7 4') + '"');
      if(AK8_UI.evalArith && AK8_UI.evalArith('3 \\u00b7 4') !== 12)
        y.brott.push('TUSENTAL: evalArith("3 \\u00b7 4") ger ' + AK8_UI.evalArith('3 \\u00b7 4') + ', ska ge 12');
    }

    // AUTOSPACE + GROW på den första uttrycksrutan
    var p = uttr[0];
    if(p){
      var f0 = p.getBoundingClientRect().width;
      p.value = ''; p.focus();
      '3+4'.split('').forEach(function(c){ p.value += c; ev(p, 'input'); });
      y.autoSpace = p.value;
      // vilken ruta som provades — ett brott utan adress går inte att åtgärda
      var vem = (p.className || '') + '[' + Array.prototype.map.call(p.attributes, function(x){ return x.name; }).filter(function(n){ return n.indexOf('data-') === 0; }).join(',') + ']';
      if(p.value.indexOf('3 + 4') < 0 && p.value.indexOf('3 \\u002b 4') < 0) y.brott.push('AUTOSPACE: "3+4" blev "' + p.value + '" i ' + vem);
      p.value = '123456789012345'; ev(p, 'input');
      if(Math.round(p.getBoundingClientRect().width) <= Math.round(f0)) y.brott.push('GROW: rutan växer inte — ' + vem);
      p.value = ''; ev(p, 'input');
      // MINUS: keypadens − (U+2212) och tangentbordets - ska ge samma värde
      if(window.AK8_UI && AK8_UI.pNum){
        var a = AK8_UI.pNum('\\u22125'), b = AK8_UI.pNum('-5');
        if(!(a === b && a === -5)) y.brott.push('MINUS: \\u22125 ger ' + a + ', -5 ger ' + b);
      }
      p.value = ''; ev(p, 'input');
    }

    // GROW PER RUTTYP (order 2026-09-29): måttet är en FORM, inte ett tak. En smal exponentruta ska
    // se ut som en exponent när den är tom — men mellanledet i 3⁴ · 3⁵ skrivs 4 + 5, och då måste
    // rutan följa med. Exponentrutan öppnade som 26 px fast .pot sup .ak8-pexp bett om 44: grow()s
    // rollkonstant skrev över CSS-regeln, och bara ett tecken fick plats.
    //
    // MÄTT SOM EFFEKT: texten mäts med canvas i rutans EGET typsnitt och jämförs med rutans inre
    // bredd. scrollWidth duger inte — en <input> rapporterar samma scrollWidth som clientWidth så
    // fort texten scrollats, och döljer därmed precis det som ska hittas.
    //
    // Provsträngen är densamma som smalrute-svepets: ett fyrsiffrigt tal i en talruta, ett uttryck
    // i en uttrycksruta. Två verktyg som provar olika innehåll säger olika saker om samma ruta, och
    // då går ingen av dem att lita på. En längre sträng skulle dessutom fälla varje avsiktligt
    // kompakt ruta — samma lärdom som de tjugosex falska brotten när kontraktet mätte formen.
    //
    // ÖPPET (rapporterat, inte avgjort): sjuans uppställnings- och följdrutor (data-svar, undantagna
    // från VAXER för att hålla formen i rutnät) klipper ett SEXsiffrigt tal. Om det ska växa är en
    // formfråga för uppställningen, inte något svepet ska avgöra.
    (function(){
      var settTyp = {};
      alla.forEach(function(inp){
        var typ = (inp.className || '').replace(/\s+/g, '.');
        if(settTyp[typ]) return;                       // en per ruttyp räcker — rapporten är per typ
        settTyp[typ] = 1;
        var cs = getComputedStyle(inp);
        var c = document.createElement('canvas').getContext('2d');
        c.font = cs.fontStyle + ' ' + cs.fontWeight + ' ' + cs.fontSize + ' ' + cs.fontFamily;
        var gammalt = inp.value;
        // Rutor som SKA växa fylls tills texten är bredare än det tomma måttet — en sträng som får
        // plats ändå prövar ingenting ("12 + 15" rymdes i en 124 px-ruta som aldrig växte).
        // Rutor som medvetet hålls fasta (uppställningens data-svar, rutnäten) prövas med ett
        // rimligt innehåll i stället. Vilka som är vilka står i kärnans egen lista, inte här.
        inp.value = ''; ev(inp, 'input');
        var csT = getComputedStyle(inp);
        var tomInre = Math.round(inp.getBoundingClientRect().width
          - parseFloat(csT.paddingLeft || 0) - parseFloat(csT.paddingRight || 0)
          - parseFloat(csT.borderLeftWidth || 0) - parseFloat(csT.borderRightWidth || 0));
        var vaxSel = window.BLAD_VAXER || null;
        var skaVaxa = (vaxSel && inp.matches(vaxSel))
                   || !!(window.AK8_UI && AK8_UI.EGET_MATT && inp.matches(AK8_UI.EGET_MATT));
        var enhet = uttrycksruta(inp) ? '12x + 15y + ' : '1234';
        var txt = enhet;
        if(skaVaxa){ while(c.measureText(txt).width <= tomInre && txt.length < 60) txt += enhet; }
        txt.split('').forEach(function(ch){ inp.value += ch; ev(inp, 'input'); });
        var inre = inp.getBoundingClientRect().width
                 - parseFloat(cs.paddingLeft || 0) - parseFloat(cs.paddingRight || 0)
                 - parseFloat(cs.borderLeftWidth || 0) - parseFloat(cs.borderRightWidth || 0);
        var behovs = Math.ceil(c.measureText(inp.value).width);
        if(behovs > Math.round(inre) + 1)
          y.brott.push('GROW: "' + inp.value + '" behöver ' + behovs + ' px men rutan ger '
                     + Math.round(inre) + ' — ' + adress(inp));

        // TAK — en ruta som ska växa måste växa så länge RADEN har plats.
        // Strängen ovan slutar vid rutans TOMMA mått (~156 px för en svarsruta), alltså långt under
        // ett tak på 340 px. Därför såg benet aldrig gränsen det skulle vakta, och ett riktigt svar
        // klipptes mitt i med 246 px kvar på raden. Här fylls rutan vidare, förbi varje rimligt tak.
        //
        // HÅLLAREN SÖKS FRÅN FÖRÄLDERN: closest() matchar elementet självt, och svarsrutan bär
        // .ovn-kedja — en sökning från rutan ger rutan tillbaka och "platsen kvar" blir alltid noll.
        // BARA UTTRYCKSRUTOR: en talruta, en ordna-ruta eller en tabellcell har en FORM, och
        // en 520 px-sträng i den prövar ingenting som står där. Ett uttryck kan bli långt av
        // legitima skäl — fyra sidor i en omkrets, en mellanledskedja — och där gäller taket.
        // EN RUTA I ETT STAPLAT BRÅK har en FORM, inte en radbredd: täljaren och nämnaren står i
        // bråkets kolumn, och att dra ut dem till radens kant skulle bryta stapeln. Samma slag av
        // undantag som talrutorna — måttet är formgivet, inte ett tak som glömts.
        if(skaVaxa && uttrycksruta(inp) && !inp.closest('.ovn-brak')){
          var langt = txt;
          while(c.measureText(langt).width < 520 && langt.length < 170) langt += enhet;
          inp.value = ''; ev(inp, 'input');
          langt.split('').forEach(function(ch){ inp.value += ch; ev(inp, 'input'); });
          var cs2 = getComputedStyle(inp);
          var inre2 = Math.round(inp.getBoundingClientRect().width
                    - parseFloat(cs2.paddingLeft || 0) - parseFloat(cs2.paddingRight || 0)
                    - parseFloat(cs2.borderLeftWidth || 0) - parseFloat(cs2.borderRightWidth || 0));
          var behov2 = Math.ceil(c.measureText(inp.value).width);
          var par = inp.parentElement;
          var holl = par && (par.closest('.ovn-rad, .ak8-rad, .ovn-grupp') || par);
          var kvar = holl ? Math.round(holl.getBoundingClientRect().right
                    - (parseFloat(getComputedStyle(holl).paddingRight) || 0)
                    - inp.getBoundingClientRect().right) : 0;
          if(behov2 > inre2 + 1 && kvar > 24)
            y.brott.push('TAK: rutan slutade växa vid ' + inre2 + ' px fast raden hade ' + kvar
                       + ' px kvar (texten behöver ' + behov2 + ' px) — ' + adress(inp));
        }
        inp.value = gammalt; ev(inp, 'input');
      });
    })();

    // FACITLÄCKA (R2) — uttrycket eleven ska ställa upp får inte stå på sidan.
    // Är uppställningen uppgiften, skriver eleven den själv; står uttrycket i texten är uppgiften
    // redan gjord åt henne. Hittat två gånger för hand (Vilgots b, triangeln AC) innan det blev
    // ett ben — en regel som upptäcks för hand upptäcks inte alls nästa gång.
    (function(){
      function norm(x){ return String(x).replace(/[\u2212\u2013]/g, '-').replace(/\s+/g, '').toLowerCase(); }
      var rot = root || document.body, txt = '';
      var g = document.createTreeWalker(rot, NodeFilter.SHOW_TEXT, {
        acceptNode: function(n){
          var p = n.parentElement;
          // facitraden visas först efter ett fel svar; keypaden är inte uppgiftstext
          if(!p || p.closest('.ovn-fasit, .ak8-fasit, .keypad')) return NodeFilter.FILTER_REJECT;
          return NodeFilter.FILTER_ACCEPT;
        }
      });
      var n; while((n = g.nextNode())) txt += ' ' + n.nodeValue;
      var nt = norm(txt);
      rot.querySelectorAll('[data-skriv]').forEach(function(i){
        // med figurens sidor i datan står sidorna i figuren med flit — det är deras uppgift
        if(i.dataset.sidor) return;
        var u = decodeURIComponent(i.dataset.skriv);
        if(nt.indexOf(norm(u)) >= 0)
          y.brott.push('FACITLÄCKA: uppställningen "' + u + '" står i uppgiftstexten \u2014 '
                     + 'eleven ska skriva den själv');
      });
    })();

    // BRÅK: en ruta som ska bära bråk kräver en byggarknapp som fungerar
    // Bara rutor som SÄGER att de bär bråk: en kedjeruta för ett tal ska inte erbjuda bråkknappen.
    var brakruta = alla.filter(function(i){ return i.hasAttribute('data-bygg') || (i.getAttribute('data-kp') || '').match(/fri|bygg/); })[0];
    if(brakruta){
      var fk = kpEl && kpEl.querySelector('.kp-key[data-key="frac"]');
      if(!fk) y.brott.push('BRÅK: ingen bråkknapp fast rutorna ska bära bråk');
      else if(fk.classList.contains('kp-inactive') || fk.getAttribute('aria-disabled') === 'true') y.brott.push('BRÅK: bråkknappen är grå');
      else {
        // Bråket byggs olika på olika ytor: .ovn-brak i åttans celler, .seg-brak i kedjans sidor.
        var cell = brakruta.closest('.ak8-cell, .sida, .prob-uttryck, .prob-svar') || brakruta.parentElement;
        brakruta.focus(); ev(brakruta, 'focusin');
        fk.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, cancelable: true }));
        if(cell && !cell.querySelector('.ovn-brak, .ovn-kbrak, .seg-brak')) y.brott.push('BRÅK: knappen bygger inget bråk i rutan');
      }
    }

    /* UPPSTÄLLNING (radtyp 'uppstallning', order 2026-10-07). Svarsrutorna bär inte .ovn-in och
       står utanför benen ovan: de har en FORM — en siffra per ruta — och ska inte växa. GROW-benets
       fyrsiffriga provsträng hade fällt varje ruta för något den aldrig ska bära. Tre egna ben:
         TRYCK  keypadens 5 når fram till svarsrutan (bladets delade keypad, inte motorns egen)
         FORM   en siffra ryms i rutan, mätt med canvas i rutans eget typsnitt
         RYMS   uppställningen (Range över innehållet) sticker inte ut ur spalten — vid 360 px
                mäts samma sak i BREDD-körningen nedan */
    y.uppst = uppstYta.length;
    uppstYta.forEach(function(u, ui){
      var namnU = 'UPPSTÄLLNING ' + (ui + 1);
      var cell = u.querySelector('.mult-upp-ans');
      if(!cell){ y.brott.push(namnU + ': inga svarsrutor'); return; }
      cell.focus(); ev(cell, 'focusin');
      var kU = synligKeypad(), k5 = kU && kU.querySelector('.kp-key[data-key="5"]');
      var fore = cell.value;
      cell.value = '';
      if(!k5) y.brott.push(namnU + ' TRYCK: ingen keypad för svarsrutan');
      else {
        k5.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, cancelable: true }));
        if(cell.value !== '5') y.brott.push(namnU + ' TRYCK: keypadens 5 når inte fram till svarsrutan (' + JSON.stringify(cell.value) + ')');
      }
      cell.value = fore; ev(cell, 'input');
      var csU = getComputedStyle(cell), cU = document.createElement('canvas').getContext('2d');
      cU.font = csU.fontStyle + ' ' + csU.fontWeight + ' ' + csU.fontSize + ' ' + csU.fontFamily;
      var inreU = cell.getBoundingClientRect().width - parseFloat(csU.paddingLeft || 0) - parseFloat(csU.paddingRight || 0)
                - parseFloat(csU.borderLeftWidth || 0) - parseFloat(csU.borderRightWidth || 0);
      var siffra = Math.ceil(cU.measureText('8').width);
      if(siffra > Math.round(inreU) + 1) y.brott.push(namnU + ' FORM: en siffra behöver ' + siffra + ' px men rutan ger ' + Math.round(inreU));
      var gU = (u.closest('.ovn-grupp') || u.parentElement).getBoundingClientRect();
      var rU = document.createRange(); rU.selectNodeContents(u.querySelector('.mult-upp-box') || u);
      var rrU = rU.getBoundingClientRect();
      var utanfor = Math.max(0, Math.round(rrU.right - gU.right)) + Math.max(0, Math.round(gU.left - rrU.left));
      if(utanfor > 1) y.brott.push(namnU + ' RYMS: sticker ut ' + utanfor + ' px ur spalten (' + Math.round(rrU.width) + ' px i ' + Math.round(gU.width) + ')');
    });

    // PLATSHÅLLARE i svarsrutor
    var ph = alla.filter(function(i){ return (i.placeholder || '').trim() !== ''; });
    if(ph.length) y.brott.push('PLATSHÅLLARE: ' + ph.length + ' rutor med text (' + ph.slice(0, 2).map(function(i){ return i.placeholder; }).join(' ; ') + ')');

    // DIVISION med ÷
    if(/÷/.test(root.textContent || '')) y.brott.push('DIVISION: ÷ i texten — division skrivs som staplat bråk');

    ut.ytor.push(y);
  }

  /* Plattformens bladnavigering är TVÅ nivåer: flik (.blad-nav-btn) och underflik
     (.blad-subnav-btn). Här läses bara den första, och därför mäter yt-kontraktet inte de
     sidor vars blad ligger bakom en underflik — plugg-sidorna ger noll ytor.
     PRÖVAT OCH ÅTERSTÄLLT 2026-10-02: att bara lägga .blad-subnav-btn i samma PLATTA lista
     kostade mer än det gav. Plugg-sidorna kom in (6 rader), men fem sjuan-sidor föll ur och
     gav noll — d3-negativa-tal, d6-multiplikation, d7-division, d8-avrundning,
     d4-jamfora-brak — och summan gick från 97 ytor på 56 sidor till 88 på 55. På en sida med
     BÅDA nivåerna hamnar proben i en annan vy när underflikarna ligger i samma svep.
     Rätt lösning är en NÄSTLAD genomgång: klicka flik, läs om underflikarna, klicka var och en.
     Det är en egen ändring, inte en selektor-rad. Kontroll-svepet mäter plugg-sidorna redan. */
  ${LAS_UPP}
  ${NYTT}
  /* NIVÅSTEGEN är egna ytor: bara det aktiva steget finns i DOM:en, så ett ostett steg har
     inga rutor att mäta. Knapparna läses om per varv — bladet byggs om vid klick. */
  function synligMount(){
    return Array.prototype.filter.call(document.querySelectorAll('.blad-mount'), function(e){ return !e.hidden && e.offsetParent; })[0]
        || document.querySelector('.ovn-wrap') || document.body;
  }
  function stegKnappar(m){ return m.querySelectorAll('.niva-rad .niva-btn'); }
  /* NYTT BLAD (2026-11-10): varje steg är en yta också efter "Nytt blad" (k = 3). */
  function medNytt(namn){ nyttVarv(synligMount(), function(i){ mat(namn.slice(0, 20) + ' nytt ' + i, synligMount()); }); }
  var nav = Array.prototype.slice.call(document.querySelectorAll('#blad-nav .blad-nav-btn, .blad-nav-btn, .nr-rad'));
  if(RAM){
    mat(location.hash === '#facit' ? '(svarsvisningen)' : '(uppgiften)', document.getElementById('app') || document.body);
  } else if(nav.length){
    nav.forEach(function(k){
      if(k.disabled) return;                      // tom plats — inget innehåll att mäta
      k.click();
      var namn = k.textContent.trim().slice(0, 26);
      var m = synligMount();
      var steg = stegKnappar(m).length;
      if(steg < 2){ mat(namn, m); medNytt(namn); return; }
      for(var n = 0; n < steg; n++){
        var m2 = synligMount();
        var nb = stegKnappar(m2)[n]; if(!nb || nb.disabled) continue;
        nb.click();
        mat(namn.slice(0, 20) + ' niva ' + (n + 1), synligMount());
        medNytt(namn.slice(0, 14) + ' niva ' + (n + 1));
      }
    });
  } else {
    mat('(enda)', document.body);
    medNytt('(enda)');
  }
  ut.onerr = window.__onerr || null;
  return ut;
})()`;

// Ytorna: alla delkapitelsidor och åttans blad-sidor (ram-filerna är drillar → läslistan).
// Bredd-proben: vad som sticker ut, och vad som gör det. Utan adressen går brottet inte att
// åtgärda — "sidan är för bred" säger inte vilket element som är för brett.
const BREDD_PROBE = `(function(){
  if(${RAM}){ ${Sidor.RAM_FACIT} }
  if(${JSON.stringify(SABBA)} === 'uppst-bredd'){ var _sb = document.createElement('style'); _sb.textContent = '.ovn-uppst .mult-upp-row .cell,.ovn-uppst .mult-upp-ans{width:60px !important}'; document.head.appendChild(_sb); }
  var d = document.documentElement, over = [];
  // Dokumentets bredd läses VID LADDNING, före uppställningsbenets flikvandring nedan. Läses den i
  // return mäter BREDD-benet plötsligt alla flikar — en tyst utökning av ett befintligt ben i samma
  // steg som ett nytt läggs in (fångat 2026-10-08: k3/d5 blev röd av det).
  var dokVidLaddning = d.scrollWidth;
  if(d.scrollWidth > window.innerWidth + 1){
    Array.prototype.forEach.call(document.querySelectorAll('*'), function(el){
      var r = el.getBoundingClientRect();
      if(r.width > 0 && Math.round(r.right) > window.innerWidth + 1){
        var a = el.tagName.toLowerCase()
              + (el.className && typeof el.className === 'string' && el.className
                 ? '.' + el.className.split(/\\s+/).slice(0, 2).join('.') : '');
        if(over.length < 5 && over.indexOf(a) < 0) over.push(a + ' →' + Math.round(r.right) + 'px');
      }
    });
  }
  /* UPPSTÄLLNINGAR PÅ TELEFON: flikarna klickas fram — ett blad i en dold flik har ingen bredd,
     och då hade en uppställning som sticker ut aldrig mätts här. Range över innehållet mot spalten,
     och dokumentets bredd medan bladet syns. */
  /* CHROMEBOOK FÖRST (Joachim 2026-10-08): skärmen som räknas är en 13" Chromebook, 1366 × 768 och
     1536 × 864. Där ska uppställningens rutor ha FULL storlek — samma 40 px som i Metodträningen.
     Krympningen får bara slå till i en smal spalt (telefonen). En krympt ruta på Chromebook är ett brott. */
  var FULL = 40, chromebook = window.innerWidth >= 1200;
  if(${JSON.stringify(SABBA)} === 'uppst-krymp'){ var _sk = document.createElement('style'); _sk.textContent = '.ovn-uppst .mult-upp-ans{width:26px !important}'; document.head.appendChild(_sk); }
  var uppstOver = [], uppstMatta = 0;
  /* .nr-rad: navramens varianter når ALLA dokument — även Plugg till provs, som inte har blad-nav
     utan en dokumentlista per område. Utan den mättes d10:s uppställning (Metoder grupp 5) aldrig. */
  var navB = Array.prototype.slice.call(document.querySelectorAll('.blad-nav-btn, .blad-subnav-btn, .nr-rad'));
  (navB.length ? navB : [null]).forEach(function(b){
    if(b){ if(b.disabled) return; b.click(); }
    Array.prototype.forEach.call(document.querySelectorAll('.ovn-uppst'), function(u){
      if(!u.getClientRects().length) return;
      uppstMatta++;
      var g = (u.closest('.ovn-grupp') || u.parentElement).getBoundingClientRect();
      var r = document.createRange(); r.selectNodeContents(u.querySelector('.mult-upp-box') || u);
      var rr = r.getBoundingClientRect();
      var ut = Math.max(0, Math.round(rr.right - g.right)) + Math.max(0, Math.round(g.left - rr.left));
      var tal = Array.prototype.map.call(u.querySelectorAll('.mult-upp-row'), function(x){ return x.textContent.replace(/\\s+/g, ''); }).slice(0, 2).join(' ');
      if(ut > 1 || d.scrollWidth > window.innerWidth + 1)
        uppstOver.push(tal + ': ' + Math.round(rr.width) + ' px i spalt ' + Math.round(g.width) + ', ' + ut + ' px utanför, dokument ' + d.scrollWidth + ' px');
      var cw = Math.round(u.querySelector('.mult-upp-ans').getBoundingClientRect().width);
      if(chromebook && cw < FULL)
        uppstOver.push(tal + ': KRYMPT — svarsrutan är ' + cw + ' px, full storlek är ' + FULL + ' px');
    });
  });
  return { onerr: window.__onerr || null, vyport: window.innerWidth, dok: dokVidLaddning, over: over, uppstOver: uppstOver, uppstMatta: uppstMatta };
})()`;
const BREDD = 360;
// Skärmen som räknas (Joachim 2026-10-08): 13" Chromebook. Uppställningarna mäts här i första hand.
const CHROMEBOOK = ['1366x768', '1536x864'];

// Sidmängden bor i verktyg/sidor.js — EN upptäckare för alla svep (V9). Här låg förut en
// ordagrann kopia av samma readdir-funktion; fyra verktyg bar var sin.
function sidor(){ return Sidor.blad(); }

const TMP = path.join(os.tmpdir(), 'ytkontrakt-' + process.pid + '.js');
fs.writeFileSync(TMP, PROBE);
/* REPETITIONSPROVET (2026-12-05): rutorna (input.rp-in) är låsta tills eleven trycker Starta testet och syns ett
   uppslag i taget — samma prob körs efter Starta på varje uppslag (verktyg/repprov-sidprob.js, omslut). */
const RP = require('./repprov-sidprob');
const TMP_RP = path.join(os.tmpdir(), 'ytkontrakt-rp-' + process.pid + '.js');
fs.writeFileSync(TMP_RP, RP.omslut(PROBE));
const TMPB = path.join(os.tmpdir(), 'ytbredd-' + process.pid + '.js');
fs.writeFileSync(TMPB, BREDD_PROBE);
const PRE_LAS = US.preLas('');
let fel = 0, ytor = 0, sidorMatta = 0;
/* UPPSTÄLLNING PER SIDFIL (sidlist-grind, 2026-12-25): uppgiftssidans adresser delar sidfil, och filen laddar ytan för de
   blad som har uppställningar. Ett blad utan uppställning fäller inte; sidfilen fäller om INGEN av dess adresser gav en. */
const uppstPerFil = {};
console.log('YT-KONTRAKT — keypad · tecken · autospace · grow · bråk · minus · tusental · platshållare · division'
  + (SABBA ? '  [SABBA: ' + SABBA + ']' : '') + '\n');
(RAM ? Sidor.ramDel7() : sidor().concat(UPPG)).forEach(sida => {
  if(BARA && sida.indexOf(BARA) < 0) return;
  // Ramläget mäts strikt som uppgiftssidorna (inget svar, ingen yta fäller), utan förlåsning och utan V14-listan.
  const ny = RAM || UPPG.indexOf(sida) >= 0, fil = sida.split('?')[0], url = fileUrl(path.join(ROOT, fil)) + sida.slice(fil.length);
  const pre = ny && !RAM ? ['--pre', PRE_LAS] : [];
  if(!ny) MP.forsok(sida);
  const r = spawnSync('node', [path.join(__dirname, 'cdp-kor.js'), url, RP.ar(ROOT, fil) ? TMP_RP : TMP,
                               '--vanta-pa', RAM ? 'laddad' : 'blad', '--timeout', '60000'].concat(pre, ny ? ['--viewport', '1366x768'] : []), { encoding: 'utf8', timeout: 120000 });
  let u = null;
  try { u = JSON.parse((r.stdout || '').trim().split('\n').pop()); } catch(e){}
  if(!u){ if(ny) fel++; console.log((ny ? '✗ ' : '? ') + sida + ': inget svar'); return; }
  sidorMatta++;
  if(u.onerr && u.onerr.length){ fel++; console.log('✗ ' + sida + ': JS-fel ' + u.onerr.join(' | ')); }
  // BREDD — egen körning på telefonbredd. Ett dokument bredare än vyporten betyder att eleven
  // kan scrolla sidled på hela sidan; på telefon glider uppgiften ur bild medan hon skriver.
  const rb = spawnSync('node', [path.join(__dirname, 'cdp-kor.js'), url, TMPB,
                                '--vanta-pa', 'laddad', '--timeout', '40000', '--viewport', BREDD + 'x800'].concat(pre),
                       { encoding: 'utf8', timeout: 90000 });
  let ub = null;
  try { ub = JSON.parse((rb.stdout || '').trim().split('\n').pop()); } catch(e){}
  if(ub && ub.dok > ub.vyport + 1){
    fel++;
    console.log('✗ ' + sida.replace(/\/index\.html$/, '') + ' · BREDD: dokumentet blir ' + ub.dok
      + ' px på en ' + ub.vyport + ' px skärm — eleven kan scrolla sidled\n     '
      + (ub.over.length ? ub.over.join('\n     ') : '(hittade inget enskilt element)'));
  }
  // UPPSTÄLLNINGAR: Chromebook-bredderna FÖRST (full storlek, ryms), sedan telefonen (ryms).
  // Bara sidor som laddar uppställningens yta får de extra körningarna — en läsning av filen.
  const harUppst = fs.readFileSync(path.join(ROOT, fil), 'utf8').indexOf('uppstallning-yta.js') >= 0;
  const uppstKor = harUppst ? CHROMEBOOK.map(vp => {
    const rc = spawnSync('node', [path.join(__dirname, 'cdp-kor.js'), url, TMPB,
                                  '--vanta-pa', 'laddad', '--timeout', '40000', '--viewport', vp].concat(pre), { encoding: 'utf8', timeout: 90000 });
    let uc = null; try { uc = JSON.parse((rc.stdout || '').trim().split('\n').pop()); } catch(e){}
    return { vp, u: uc };
  }).concat([{ vp: BREDD + 'x800', u: ub }]) : [];
  uppstKor.forEach(k => {
    if(!k.u){ fel++; console.log('✗ ' + sida.replace(/\/index\.html$/, '') + ' · UPPSTÄLLNING ' + k.vp + ': inget svar'); return; }
    if(k.u.uppstOver && k.u.uppstOver.length){
      fel += k.u.uppstOver.length;
      console.log('✗ ' + sida.replace(/\/index\.html$/, '') + ' · UPPSTÄLLNING ' + k.vp + ':\n     ' + k.u.uppstOver.join('\n     '));
    } else if(k.u.uppstMatta){
      console.log('✓ ' + sida.replace(/\/index\.html$/, '') + ' · UPPSTÄLLNING ' + k.vp + ': ' + k.u.uppstMatta + ' uppställningar ryms'
        + (parseInt(k.vp, 10) >= 1200 ? ', full storlek' : ''));
    } else if(sida.indexOf('?') >= 0){ console.log('· ' + sida + ' · UPPSTÄLLNING ' + k.vp + ': inga uppställningar på bladet'); }
    else { fel++; console.log('✗ ' + sida.replace(/\/index\.html$/, '') + ' · UPPSTÄLLNING ' + k.vp + ': sidan laddar ytan men ingen uppställning mättes'); }
    if(sida.indexOf('?') >= 0){ const f0 = sida.split('?')[0]; uppstPerFil[f0] = (uppstPerFil[f0] || 0) + ((k.u.uppstMatta || (k.u.uppstOver || []).length) ? 1 : 0); }
  });

  if(!ny) MP.rakna(sida, (u.ytor || []).length);
  // En uppgiftsadress utan yta: rutor men ingen yta fäller; inga rutor alls (bara valrutor) noteras (som keypad-grinden).
  else if(!(u.ytor || []).length) console.log('· ' + sida + ' (ingen yta med rutor — kontraktet mäts inte här)');
  (u.ytor || []).forEach(y => {
    ytor++;
    if(!ny) MP.varde(sida, y.yta, { rutor: y.rutor, uttrycksrutor: y.uttrycksrutor });
    if(!y.brott.length){ console.log('✓ ' + sida.replace(/\/index\.html$/, '') + ' · ' + y.yta + ' (' + y.rutor + ' rutor, ' + y.uttrycksrutor + ' uttryck' + (y.uppst ? ', ' + y.uppst + ' uppställningar' : '') + ')'); return; }
    fel += y.brott.length;
    console.log('✗ ' + sida.replace(/\/index\.html$/, '') + ' · ' + y.yta + '\n     ' + y.brott.join('\n     '));
  });
});
try { fs.unlinkSync(TMP); } catch(e){}
try { fs.unlinkSync(TMPB); } catch(e){}
try { fs.unlinkSync(TMP_RP); } catch(e){}
try { fs.unlinkSync(PRE_LAS); } catch(e){}
Object.keys(uppstPerFil).filter(f => !uppstPerFil[f]).forEach(f => { fel++;
  console.log('✗ ' + f + ' · UPPSTÄLLNING: sidan laddar ytan men ingen uppställning mättes på någon av dess adresser'); });
if(!RAM) fel += MP.granska();   // V14: en sida i listan måste ge minst en mätpunkt
console.log('\n' + (fel ? '✗ YT-KONTRAKT RÖTT (' + fel + ')' : '✓ YT-KONTRAKT GRÖNT') + ' · ' + ytor + ' ytor på ' + sidorMatta + ' sidor');
process.exit(fel ? 1 : 0);
