/* matpunkt.js — V14: en sida i grindens lista måste ge minst en mätpunkt.
 *
 * SKÄLET. V9 ser till att en sida ligger i grindens lista. Det räcker inte. En sida kan ligga i
 * listan, öppnas, mätas med noll blad — och grinden blir grön. Belagt 2026-10-01:
 * `ak7/k3/d4-ekvationer` kom in i nämnar-grindens lista och gav NOLL blad; grinden skrev inte ens
 * ut en rad om den, och slutade med "GRÖN · 107 blad mätta". Nians fyra öva-blad gav samma
 * tysta noll. Det är samma lögn som startade hela tråden — grön medan noll mäts — ett lager in.
 *
 * V9 garanterar MEDLEMSKAP. V14 garanterar MÄTNING. V11 garanterar att mätningen BLEV ETT
 * VÄRDE.
 *
 * V11 (en grind får inte ha en väg ut som hoppar mätningen) mäts här på utfallet i stället för
 * på kodvägen: varje grind anmäler de värden den sedan skriver ut, och ett värde som är
 * undefined, null, NaN eller tom sträng fäller. Skälet är belagt: namnar-grinden skrev
 * "✓ … 2Tallinjer: undefined/undefined" — den nådde bladet, mätte ingenting, och kallade det
 * grönt. Att leta tidiga returer i källtexten hade mätt kodens FORM; det här mäter vad
 * mätningen blev.
 *
 * SÅ HÄR ANVÄNDS DEN i en grind:
 *     const MP = require('./matpunkt').skapa('namnare-grind.js');
 *     ... per sida:  MP.forsok(sida);           // sidan öppnades
 *     ... per mätning: MP.rakna(sida, antal);   // blad/rader/ytor som faktiskt mättes
 *     ... sist:      fel += MP.granska();       // fäller och NAMNGER sidan
 *
 * Bara försökta sidor granskas, så `--sida x` fungerar som förut: en körning som bara öppnade
 * en sida döms inte för de andra.
 *
 * SKÄL, inte tyst noll. Ett undantag gäller bara om det står i SKAL med ett **bevis grinden kan
 * pröva** — samma mönster som `EJ_MOTOR` i sidor.js. Beviset är ett uttryck som måste finnas i
 * sidans källa; håller det inte är skälet gammalt och grinden faller. Ett undantag för en sida
 * som BÖRJAT ge mätpunkter faller också: då döljer det nästa riktiga nolla.
 *
 * NEGATIVT VERIFIERAD 2026-10-01 i samma läge som grinden körs (V12), se grindens rapport.
 */
'use strict';
const fs = require('fs'), path = require('path');
const Sidor = require('./sidor');
const ROOT = Sidor.ROOT;

/* Sidor som får ge noll mätpunkter, med skäl och BEVIS — ett uttryck som måste finnas i sidans
 * källa. Håller beviset inte är skälet gammalt och grinden faller.
 *
 * Här får INTE en sida föras in bara för att den är tom. En AVSIKTLIG nolla (grinden mäter en
 * sorts rad som sidan med flit inte har) är ett skäl. En OAVSIKTLIG nolla är ett fynd att
 * utreda — innehåll eller generator saknas. Skillnaden är hela poängen med listan, och den
 * får inte avgöras av vilket av de två som är bekvämast. */
const SKAL = [
  /* d4 EKVATIONER — balansmetoden. Enda bevisade avvikelsen i systemet, och skälen är mätta
   * 2026-10-03 efter att per-rad-domen ytlagts.
   *
   * RÄTTELSE av de tidigare skälen: de sade att motorn saknar status per rad. Det var fel.
   * `kontrolleraUppg` har alltid graderat PER RAD — varje rad tolkas som en ekvation och prövas
   * med `sammaLosning`, alltså på värde — och `K.markera` sätter `rad-ok`/`rad-fel` plus ✓/✗.
   * Jag sökte på seg-ok/ak8-ok/correct/ovn-mark, och inget av dem var motorns ordförråd. Mitt
   * grep avgjorde slutsatsen. Rutorna bär nu ÄVEN plattformens `correct`/`wrong` (mätt inert),
   * så domen är läsbar för ett svep.
   *
   * Och ändå mäter dessa två grindar noll blad på sidan — därför att deras ENHET inte finns i
   * en fri kedja, inte därför att markupen skiljer:
   *
   *   namnare  kräver en "X av Y"-summering där Y = antalet synliga svarsenheter. I kedjan är
   *            antalet rader ELEVENS VAL (avtagande scaffolding: fler led för nybörjaren, färre
   *            för den skicklige, ner till miniminivån i `minstaAntalRader`). En fast nämnare
   *            motsäger metoden.
   *   flerruts fyller varje ruta med 0 och jämför mot ett FACIT PER RAD. En balansrad har inget
   *            facit — eleven hittar själv ett giltigt likhetsled, och 0 = 0 är giltigt men inte
   *            uppgiftens ekvation. Grinden skulle mäta något som inte finns.
   *
   * kontroll-svep mäter d4 utan undantag sedan 2026-10-02 (tre blad, grönt).
   *
   * ÖPPEN FRÅGA, Joachims: noll undantag kräver ett REGELBESLUT, inte mer markup — antingen att
   * nämnarregeln inte gäller en fri kedja (och grinden får veta det), eller att varje kedjerad
   * ska ha ett facit, vilket motsäger den fria kedjan. Jag väljer inte åt dig.
   *
   * MOTOR I STÄLLET FÖR SIDA (2026-10-21). Kedjan finns nu på två sidor — sjuans d4 och åttans
   * Ekvationer steg 1 — och skälet är detsamma, för det hör till MOTORN, inte till sidan. Raden bär
   * därför `motor` (en sträng som måste stå i sidans källa, och som också är beviset) i stället för
   * `sida`. Nästa sida med kedjan får skälet utan att en sökväg skrivs för hand. En sida som laddar
   * motorn men ändå ger mätpunkter fäller som förut ("står kvar i SKAL"). */
  { verktyg: 'namnare-grind.js',  motor: 'ekvationer-balans/ekvationer-balans.js', bevis: 'ekvationer-balans/ekvationer-balans.js', skal: 'fri kedja: antalet rader är elevens val, så nämnaren "synliga svarsenheter" är rörlig med flit' },
  { verktyg: 'flerruts-grind.js', motor: 'ekvationer-balans/ekvationer-balans.js', bevis: 'ekvationer-balans/ekvationer-balans.js', skal: 'fri kedja: ingen facit per rad att fylla ur — grinden fyller 0 och jämför mot ett facit som inte finns' },
  /* MOMENTSIDORNA I NYTT FORMAT (Joachim 2026-11-26): momentsidan listar momenten, bladen och testen men har inga
   * uppgifter själv — uppgifterna står på uppgiftssidan och i drillen, som mäts var för sig. Brytningens och
   * notationens enhet (rad, ruta, uttryck) finns därför inte på sidan. Sidan i nytt format heter "<fil> @<vy>"
   * (niva-las-upp.js), så raden träffar med `monster`; beviset är skalet, som måste stå i sidans källa.
   * 2026-11-26: mönstret gäller varje index.html i nytt format, inte bara <x>-nyformat — en momentsida utan gammal
   * sida bredvid (ak7/k4/d1-procent) upptäcks på skalet (niva-las-upp.js), och beviset prövar samma sak här. */
  { verktyg: 'brytning-grind.js', monster: /\/index\.html @\d+x\d+$/, bevis: 'js/motor/arbetsyta/momentsida.js', skal: 'inga uppgifter på momentsidan' },
  { verktyg: 'notation-grind.js', monster: /\/index\.html @\d+x\d+$/, bevis: 'js/motor/arbetsyta/momentsida.js', skal: 'inga uppgifter på momentsidan' },
  /* Keypad-grinden (Joachim 2026-11-30): samma undantag. Grinden namnger momentsidan utan vyn ("…/index.html"), så
   * mönstret saknar " @<vy>"; beviset är detsamma. Mönstret träffar också gamla sidor (d4, d7 i k3) som heter index.html
   * och har rutor — `kalla` begränsar raden till sidor som laddar skalet. Uppgiftssidorna (uppgift.html) mäts som förut. */
  { verktyg: 'keypad-grind.js', monster: /\/index\.html$/, kalla: 'js/motor/arbetsyta/momentsida.js', bevis: 'js/motor/arbetsyta/momentsida.js', skal: 'inga rutor på momentsidan' },
  /* Kontroll-, flerruts-, nämnare- och navram-beteende-grinden (Joachim 2026-12-07, nattens order 1a): samma undantag
   * som keypad-grinden, samma form (sidan namnges utan vyn; `kalla` begränsar raden till sidor som laddar skalet). */
  { verktyg: 'kontroll-svep.js', monster: /\/index\.html$/, kalla: 'js/motor/arbetsyta/momentsida.js', bevis: 'js/motor/arbetsyta/momentsida.js', skal: 'inga uppgifter på momentsidan' },
  { verktyg: 'flerruts-grind.js', monster: /\/index\.html$/, kalla: 'js/motor/arbetsyta/momentsida.js', bevis: 'js/motor/arbetsyta/momentsida.js', skal: 'inga rutor på momentsidan' },
  { verktyg: 'namnare-grind.js', monster: /\/index\.html$/, kalla: 'js/motor/arbetsyta/momentsida.js', bevis: 'js/motor/arbetsyta/momentsida.js', skal: 'inga uppgifter på momentsidan' },
  { verktyg: 'navram-beteende.js', monster: /\/index\.html$/, kalla: 'js/motor/arbetsyta/momentsida.js', bevis: 'js/motor/arbetsyta/momentsida.js', skal: 'inga uppgifter på momentsidan (uppgifterna står på uppgiftssidan)' },
  /* Yt-kontraktet (Joachim 2026-12-25, svar efter d9ff360): samma undantag, samma form. */
  { verktyg: 'yt-kontrakt.js', monster: /\/index\.html$/, kalla: 'js/motor/arbetsyta/momentsida.js', bevis: 'js/motor/arbetsyta/momentsida.js', skal: 'inga rutor på momentsidan (uppgifterna står på uppgiftssidan)' },
  /* REPETITIONSPROVET (nattens order 1b, 2026-12-07): sidan står i Sidor.alla() därför att den laddar ak8-blad-ui.js,
   * men den är ett prov i bokskalet. Uppgifterna ritas av provets kärna (rp-*) först efter "Starta testet", och
   * det finns inga blad, rader eller .ovn-rutor för notationens och brytningens enhet. Grinden kände inte igen
   * formatet; sidan saknar inget. Provets facit och innehåll mäts av repprov-grind.js. Att notationen och
   * brytningen inte mäter provets egen rendering står i KO. */
  { verktyg: 'notation-grind.js', motor: 'js/repprov/repprov-karna.js', bevis: 'js/repprov/repprov-karna.js', skal: 'repetitionsprov i bokskalet: inga blad på sidan, uppgifterna ritas av provets kärna efter Starta (facit: repprov-grind.js)' },
  { verktyg: 'brytning-grind.js', motor: 'js/repprov/repprov-karna.js', bevis: 'js/repprov/repprov-karna.js', skal: 'repetitionsprov i bokskalet: inga blad på sidan, uppgifterna ritas av provets kärna efter Starta (facit: repprov-grind.js)' }
];

/* Träffar en SKAL- eller ETIKETT-rad sidan? Med `sida`: samma sökväg. Med `motor`: sidans källa
   laddar motorn. Källan läses en gång per sida. */
const KALLA = {};
// Filen bakom en sida: utan vyn (" @1366x768") och utan frågan ("?moment=…") — sidorna i nytt format.
function filAv(sida){ return String(sida).replace(/ @\d+x\d+$/, '').split('?')[0]; }
function kallaFor(sida){
  const fil = filAv(sida);
  if(!(fil in KALLA)) KALLA[fil] = fs.existsSync(path.join(ROOT, fil)) ? fs.readFileSync(path.join(ROOT, fil), 'utf8') : '';
  return KALLA[fil];
}
/* `monster` (sidor i nytt format, där adressen bär frågan och vyn) prövas mot hela sidans namn; med `kalla` dessutom
   bara sidor vars källa har strängen (som `motor`) — keypad-grindens rad, där mönstret också träffar gamla index.html. */
function traffar(rad, sida){
  if(rad.monster) return rad.monster.test(sida) && (!rad.kalla || kallaFor(sida).indexOf(rad.kalla) >= 0);
  return rad.sida ? rad.sida === sida : !!(rad.motor && kallaFor(sida).indexOf(rad.motor) >= 0);
}

/* KÄNDA RÖDA MED ORSAK. En rad här gör INGENTING grönt — sidan räknas som brott precis som
   förut. Den enda skillnaden är att utskriften säger varför den är röd, och att granska() kan
   skilja en känd röd från en NY. Utan den skillnaden blir fyra eviga röda ett brus som döljer
   den femte, och då är grinden lika tyst som när den var grön.

   Nians fyra öva-sidor: strukturen är annorlunda uppbyggd och ännu inte genomtänkt. Att städa
   dem nu vore att låsa en struktur innan den är bestämd, och att skriva ett skäl vore att
   påstå att nollan är avsiktlig. Ingetdera är sant. De tas när nian arbetas igenom. */
const ETIKETT = [
  /* Sidorna känns igen på FUNKTIONEN, inte på en handskriven sökväg (sidlist-grind, Joachim 2026-12-24: mängden hör i
     verktyg/sidor.js): nians sidor som kör öva-sekvensen (tre) och fördjupningssidan som bygger sin bladyta inline med
     AK8_UI.keypadHTML (en) — samma fyra sidor som förut stod utskrivna här. */
  { monster: /^ak9\//, kalla: 'ova-sekvens',       etikett: 'väntar genomgång', skal: 'nians struktur inte genomtänkt än — städas när nian arbetas igenom' },
  { monster: /^ak9\//, kalla: 'AK8_UI.keypadHTML', etikett: 'väntar genomgång', skal: 'nians struktur inte genomtänkt än — städas när nian arbetas igenom' },
  /* d4 och d5 bygger uppgiftsytan som rutnät (eq-grid, prob-uppg). BESLUTAT för balansmetodens kedja (Joachim
     2026-10-21): K-F gäller, och kedjans rad är borta. BESLUTAT för problemlösningen (Joachim 2026-11-26): stegformen
     (KONVENTIONER, Problemlösning) är ett godkänt undantag från K-F och K-K, strecket mellan uppgifterna följer K-F,
     och brytningsgrinden mäter problemlösningens ark (.prob-kort). Etiketterna "väntar beslut" för d5 och d5:s
     drillbanker togs bort då. */
];

/* Räckvidden, utskriven i stället för tyst utelämnad. V14 gäller grindar vars mätenhet är
 * blad/rader/ytor på en bladsida. Två svep står utanför, och det är ett beslut med skäl:
 *   smalruta-svep — enheten är RUTTYP, och en bladsida utan smala rutor har inga att mäta;
 *   tonad-svep    — enheten är CSS-regel på repots alla sidor, och noll döda regler är
 *                   det önskade utfallet, inte en utebliven mätning.
 * Får något av dem en per-blad-enhet hör det hit. */
const UTANFOR = {
  'smalruta-svep.js': 'enheten är ruttyp; en bladsida utan smala rutor har inget att mäta',
  'tonad-svep.js': 'enheten är CSS-regel på repots alla sidor; noll döda regler är rätt utfall',
  // Enheten är "grupp med mellanledssignal". De flesta bladsidor har ingen, helt riktigt — att
  // kräva en mätpunkt per sida hade gjort varje sida utan mellanledsuppgift röd. Grinden mäter
  // ändå: den rapporterar antalet grupper med signal, och V11 vaktar att värdena blev värden.
  'mellanled-grind.js': 'enheten är grupp med mellanledssignal; de flesta sidor har ingen sådan grupp'
};

function skapa(verktyg){
  const matt = {};        // sida -> antal mätpunkter
  const varden = [];      // V11: de värden grinden bygger sitt besked på
  const forsokta = [];
  const skal = SKAL.filter(s => s.verktyg === verktyg);

  return {
    forsok: function(sida){ if(forsokta.indexOf(sida) < 0) forsokta.push(sida); if(!(sida in matt)) matt[sida] = 0; },
    rakna: function(sida, antal){ matt[sida] = (matt[sida] || 0) + (antal || 0); },

    /* V11: grinden anmäler de värden den bygger sitt besked på. Ett värde som inte blev ett
       värde fäller — oavsett hur grönt beskedet ser ut. Grinden väljer själv VAD som är dess
       mätning; den som anmäler fel saker vaktas inte, och det syns i att listan är tom. */
    varde: function(sida, namn, obj){
      Object.keys(obj || {}).forEach(function(k){
        var v = obj[k];
        var trasigt = v === undefined || v === null || v === '' ||
                      (typeof v === 'number' && !isFinite(v));
        varden.push({ sida: sida, namn: namn, nyckel: k, varde: v, trasigt: trasigt });
      });
    },

    granska: function(){
      if(UTANFOR[verktyg]) return 0;
      const bladsidor = new Set(Sidor.alla());
      let brott = 0;
      const nollor = [], undantagna = [], gamla = [];

      /* Sidorna i NYTT FORMAT (niva-las-upp.js, jobb) heter "<fil><fråga> @<vy>" och står inte i Sidor.alla() — utan
         raden nedan gav en sådan sida noll mätpunkter tyst (mätt 2026-11-25: momentsidorna och d5 i brytningsgrinden). */
      forsokta.filter(s => bladsidor.has(s) || / @\d+x\d+$/.test(s)).forEach(function(sida){
        const n = matt[sida] || 0;
        const u = skal.find(x => traffar(x, sida));
        if(n > 0){
          // Ett undantag för en sida som mäts ska bort — annars döljer det nästa riktiga nolla.
          if(u) gamla.push(sida + ' ger ' + n + ' mätpunkter men står kvar i SKAL');
          return;
        }
        if(!u){ nollor.push(sida); return; }
        const kalla = kallaFor(sida);
        if(kalla.indexOf(u.bevis) < 0) gamla.push(sida + ': skälet säger "' + u.skal + '" men ' + u.bevis + ' finns inte i sidan');
        else undantagna.push(sida + ' — ' + u.skal);
      });

      console.log('\nV14 — mätpunkter per sida');
      if(nollor.length){
        brott += nollor.length;
        // Kända röda och nya röda skiljs i utskriften. Båda är brott; bara den nya är en nyhet.
        const kanda = nollor.filter(s => ETIKETT.some(e => traffar(e, s)));
        const nya = nollor.filter(s => !ETIKETT.some(e => traffar(e, s)));
        if(nya.length){
          console.log('  ✗ ' + nya.length + ' NY röd: sida i listan gav NOLL mätpunkter, utan skäl och utan etikett:');
          nya.forEach(s => console.log('      ' + s));
          console.log('      En oavsiktlig nolla är ett fynd att utreda — skriv inte bort den som skäl.');
        }
        if(kanda.length){
          console.log('  ✗ ' + kanda.length + ' känd röd (räknas som brott, orsaken känd):');
          kanda.forEach(function(s){
            const e = ETIKETT.find(x => traffar(x, s));
            console.log('      [' + e.etikett + '] ' + s + ' — ' + e.skal);
          });
        }
      }
      gamla.forEach(function(g){ brott++; console.log('  ✗ gammalt skäl: ' + g); });
      if(!nollor.length && !gamla.length){
        console.log('  ✓ varje bladsida i listan gav minst en mätpunkt' +
          (undantagna.length ? ' (' + undantagna.length + ' undantagna med prövat skäl)' : ''));
      }
      undantagna.forEach(u => console.log('      undantagen: ' + u));

      // ── V11: blev mätningen ett värde? ──────────────────────────────────────────────────
      if(varden.length){
        const trasiga = varden.filter(v => v.trasigt);
        if(trasiga.length){
          brott += trasiga.length;
          console.log('  ✗ V11: ' + trasiga.length + ' mätvärde(n) blev aldrig ett värde — grinden skrev besked utan att mäta:');
          trasiga.slice(0, 12).forEach(t => console.log('      ' + t.sida + ' · ' + t.namn + ' · ' + t.nyckel + ' = ' + String(t.varde)));
          if(trasiga.length > 12) console.log('      … och ' + (trasiga.length - 12) + ' fler');
        } else {
          console.log('  ✓ V11: alla ' + varden.length + ' anmälda mätvärden blev verkliga värden');
        }
      }

      /* En etikett som inte längre behövs döljer nästa riktiga nolla, precis som ett dött skäl.
         Men ETIKETT-listan är DELAD mellan grindarna, och en enda körning kan inte bevisa att en
         etikett är död: att DEN HÄR grinden mäter något på sidan säger inget om de andra. Mätt
         2026-10-03: flik-grind ger 1 mätpunkt på tal-och-berakna-ova.html (5 svarsrutor, inga
         flikar) medan nians nolla står kvar i tre andra grindar — etiketten blev ett brott fast
         den behövs. Ett brott som är fel lär oss att strunta i röda rader, vilket är värre än
         inget brott. Beskedet står därför kvar med sin begränsning utskriven, men räknas inte.
         Vill man göra det till ett brott måste etiketten bära vilka grindar den gäller för, eller
         mätningen samlas över alla grindar i en körning. De verkliga nollorna är brott som förr. */
      forsokta.filter(s => (matt[s] || 0) > 0 && ETIKETT.some(e => traffar(e, s))).forEach(function(s){
        console.log('  · etiketten för ' + s + ' behövs inte för DEN HÄR grinden — sidan ger '
          + matt[s] + ' mätpunkter här. Delad lista: pröva de andra grindarna före du tar bort den.');
      });
      return brott;
    }
  };
}

module.exports = { skapa, SKAL, ETIKETT, UTANFOR };

if(require.main === module){
  console.log('V14 — skäl-listan (' + SKAL.length + ' rader):');
  SKAL.forEach(s => console.log('  ' + s.verktyg.padEnd(18) + (s.sida || (s.monster ? 'mönster ' + s.monster : 'motor ' + s.motor)) + '  [bevis: ' + s.bevis + ']  ' + s.skal));
  console.log('\nKända röda med orsak (' + ETIKETT.length + ' rader) — röda, inte gröna:');
  ETIKETT.forEach(e => console.log('  [' + e.etikett + '] ' + (e.sida || (e.monster ? 'mönster ' + e.monster + (e.kalla ? ' med ' + e.kalla : '') : 'motor ' + e.motor))));
  // Sidorna raderna träffar, utskrivna (Sidor.alla()): en rad som slutar träffa syns här.
  ETIKETT.forEach(e => console.log('    ' + (e.etikett) + ': ' + Sidor.alla().filter(s => traffar(e, s)).join(', ')));
  console.log('\nUtanför V14:s räckvidd:');
  Object.keys(UTANFOR).forEach(k => console.log('  ' + k.padEnd(18) + UTANFOR[k]));
}
