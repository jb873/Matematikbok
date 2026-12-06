# Kapitel 1 åk 7 till nytt format: inventering och förslag

*Steg 1 i ordern "Kapitel 1 åk 7 (Positionssystem och de fyra räknesätten) migreras till nytt format" (Joachim
2026-12-06). Här byggs inget. Skrivet 2026-12-06 ur koden på HEAD.*

Kapitlet har nio sidor: d1–d8 och d10 Plugg till prov (d9 Fördjupning har ingen sida). Alla nio är byggda i det
gamla navram-formatet. Det nya formatet är momentsida + uppgiftssida, enligt KONVENTIONER: MOMENT OCH BLAD,
METODTRÄNING, TEST och PLUGG TILL PROV. Uppgiftssidan i nytt format använder samma bladkärna som k1-bladen
(`blad-karna-b.js`). Därför kan nästan allt innehåll flyttas utan att någon motor skrivs om.

---

## 1. Beslut som behövs före steg 2

Sex frågor avgör hur flytten görs. De gäller hela kapitlet, och varje svar styr också d1. För varje fråga står
ett förslag.

**B1. Metodträningen. Inget av kapitlets löv har en författad bank.**
- Alla 72 löv i d1–d8 (19 + 36 + 3 + 4 + 2 + 3 + 3 + 2) tränas i dag i drillar från `ak7-k1-ram.html`. Drillarna är
  algoritmiska generatorer, och K1_TAXONOMI har inget bank-id. Lästalen drar ur fasta listor (ADD_LASTAL,
  SUB_LASTAL, MULT_LASTAL, DIV_LASTAL, PROBLEM_BANK), men de har inte heller något bank-id.
- Enligt METODTRÄNING står ett löv utan bank utan länk, och står inget löv med bank blir raden "Kommer senare". Det
  betyder att alla k1-sidor tappar sin metodträning vid flytten.
- **Förslag:** ett godkänt undantag för kapitel 1. Trädet byggs som i nytt format, men ett löv utan bank öppnar dagens
  generatordrill (`ak7-k1-ram.html?ko=…&formaga=…`) tills innehållschatten har skrivit banken. Då byts länken ut
  löv för löv.
- Negativa tal har redan författade banker: k3 d3:s N1–N5 på `neg-rakna:addsub` och `neg-rakna:multdiv`, i k1-storen.
  Prioriteringsregeln har k3 d1:s R1–R2 på `prio-prioritering:rakna`. De kan länkas direkt.

**B2. Testen. Kapitlets test byggs av provbyggaren.**
- Varje delkapitel har test i `js/data/k1-fardiga-test.js`, sammanlagt 6 + 4 + 2 + 2 + 1 + 1 + 1 + 1 = 18. Testen
  genereras och öppnas i `ak7-k1-ram.html?view=test-fardigt`.
- Enligt TEST får det aldrig finnas länkar till gamla test eller till provbyggaren. Utan författade test står Test
  med "Kommer senare".
- **Förslag:** samma slags undantag som i B1. Dagens test står kvar i listan tills ett författat "<momentet>,
  Test 1" finns.
- Om du hellre följer regeln strikt, står Test som "Kommer senare" i hela kapitlet tills testen är skrivna.

**B3. Blad som genereras.**
- Några blad har ingen fast version, så det finns inget "dagens blad" att flytta ordagrant:
  - d8: Avrundning och Överslagsräkning slumpas vid varje laddning.
  - d2: Additionen genereras i sidan av `genAddBlad`, och Subtraktionen har två slumpade grupper.
- d4–d7 visar ett fast grundblad vid första besöket och slumpar därefter ("Nytt blad", generatorlägena A/B).
- **Förslag:**
  - Grundbladet blir Blad nA ordagrant.
  - Generatorlägena "A/B" i d5–d7 är inte författade varianter och flyttas inte med. Generatorerna ligger kvar i
    motorerna, orörda.
  - Ett blad som saknar fast version står som "Kommer senare" tills innehållschatten har skrivit det. Det gäller
    d8:s Avrundning och Överslag och d2:s Addition.
  - Ett blad som maskinen fryser ur en generator räknas som maskinförfattat innehåll, och det föreslår jag inte.

**B4. Innehåll som redan finns i nytt format i kapitel 3.**
- **Negativa tal:** k1 d3 Räkna och k3 d3 moment 2 "Negativa tal" har samma löv. k3 d3 har dessutom Blad 1–3 A/B,
  banker och test.
- **Prioriteringsregeln:** d2 och k3 d1:s moment Prioriteringsregeln har samma löv, och k3 d1 har Blad 1–2 A/B.
- Enligt ETT BLAD BYGGS EN GÅNG OCH LÄNKAS och ETT MOMENT I TVÅ ÅRSKURSER finns två möjligheter: kapitel 1 länkar
  till kapitel 3:s moment, eller kapitel 1 behåller sina egna blad.
- **Förslag:** k1 behåller sina egna blad, som är andra uppgifter (enklare tal), och länkar k3:s banker i
  metodträningen. Valet är ditt.

**B5. Lövtaggar på bladen.**
- I nytt format loggar bladen på typens löv. I dag loggar de flesta k1-blad inte alls:
  - d1, d4 och d5: inget blad loggar.
  - d2: bara Multiplikationens uppställning.
  - d3: bara Fördjupning 2.
  - d6 och d7: bara Blad 1.1 och förlängningen.
  - d8: bara Blad 1.2.
- **Förslag:**
  - Varje grupp taggas med ett befintligt löv ur K1_TAXONOMI, utan nya noder. Det görs på samma sätt som
    repetitionsprovets TAGGNING.
  - Jag lägger fram taggningen per delkapitel i rapporten för steg 2 och för varje följande delkapitel.
  - Följden är att kunskapsläget får evidens från bladen där det i dag inte får någon. Det är en ändring av vad kartan
    visar, så den ska godkännas.

**B6. Blad med en enda uppgiftstyp och bladtitlar.**
- De gamla bladen är ofta ett blad per typ: d2 Division och Prio, d5–d7, d3 Räkna. Det strider mot "inom varje blad
  blandas uppgifterna".
- Bladen har också titlar, men i nytt format heter de bara "Blad 1", "Blad 2" och så vidare.
- **Förslag:**
  - Flytten är ordagrann, så dagens blad behåller sina uppgifter. Titlarna tas bort.
  - Momentets namn bär det titeln bar.
  - Blandningen hör till innehållschattens beställning.
  - Tills dess är de blad som har en enda typ ett godkänt mellanläge, som k3 d5:s undantag.

---

## 2. Gemensamt för hela kapitlet

### Vad det nya formatet kräver per delkapitel
- En momentsida (`index.html`, `Momentsida`) och en uppgiftssida (`uppgift.html`, `Arbetsyta` +
  `blad-karna-b.js`). Uppgiftssidan öppnas med `?moment=<id>&blad=<nr><variant>` och `?test=<id>`.
- Ett moment är en bladfil med `MOMENT`. Bladen är Blad 1, 2, 3 …, var och ett i variant A och B, och ordningen är
  en stegring. Nivå 1 och 2 är alltid öppna; från nivå 3 öppnas ett blad först när bladet före är gjort (NivaRad,
  `<prefix>_naddNiva<n>_<bladId>`).
- Föreläsningarna läses ur `js/data/forelasningar.js`. Kapitel 1:s filmlistor ligger i dag i bladmotorerna
  (`FORELASNINGAR` i blad-k1-dN.js) och **flyttas** dit.

### Elevernas sparade resultat: vad som följer med

| Lagring | Nyckel | Vid flytten |
|---|---|---|
| Kunskapsläget (k1-storen) | `k1.taluppfattning.mastery.v1`, `k1.taluppfattning.lard.v1` | Följer med utan migrering. Inga nod-id ändras, och nyckeln bygger inte på sidans adress. |
| Självskattningen | `k1.taluppfattning.belief.v1`, `k1.taluppfattning.pref.v1` | Orörd. Kunskapslägessidan flyttas inte. |
| Drillarna | `kapitel1_tutorScores_v1`, `kapitel1_repetition_v1`, `kapitel1_repSkipDate_v1`, `matematik.rekord.v1` | Orörda så länge drillarna är ramens (B1). |
| NivaRad | bara `k1d7_naddNiva2_smaforl` och `k1d7_naddNiva3_smaforl` (d7, Med förlängning) | Följer med om d7:s moment får `nivaPrefix:'k1d7'` och bladId `smaforl`. Ingen annan k1-sida skriver en NivaRad-nyckel. |
| Bladens visningsflaggor | `k1d4_besokt_*`, `k1d4_klar_*` (localStorage); `besokt_*` (sessionStorage, d5–d7) | Styr bara grundblad mot slumpat och bär inga resultat. De försvinner när grundbladet blir det fasta Blad A. |
| Metodträdets färg | fältet `lov` på drillförsöken | Gamla drillförsök saknar fältet, så trädet är ofärgat tills eleven tränar i det nya trädet, som regeln säger. |
| Repetitionsprovet | `repprov.ak7-taluppfattning.v1` | Orört. Provet loggar på löv, inte på sidor. |

### Beroenden som måste följa med
- **Åttans procent moment 1** (`ak8/k3/d1-grundlaggande/index.html:106–107`) länkar Blad 1 och Blad 2 med
  `../../../ak7/k1/d6-multiplikation/index.html?blad=decimal-a&retur=…` och
  `../../../ak7/k1/d8-avrundning/index.html?blad=miniraknare-a&retur=…`.
  - Den gamla adressen ska leda vidare till uppgiftssidan: `decimal-a` → Blad 1.1:s plats i Små tal, och
    `miniraknare-a` → Blad 1.2:s plats i d8. `retur` ska följa med. Det görs som `ak7/k4/d1-procent/index.html`.
  - Bladdatan (`BLAD_K1_D6_DECIMAL`, `BLAD_K1_D8_MINIRAKNARE`) och dess löv (`mult-rakna:sma`,
    `avr-avrundning:begrepp`) behålls.
  - Att i stället ändra åttans href är en ändring på en annan sida och läggs fram först.
- **K1_TAXONOMI delas med åk 8 och 9.** Det gäller `ak8/k1/karta`, `ak8/k1/sjalvskattning`, `ak8-k1-ram.html`,
  `ak9/k1/karta`, `js/mastery-migrering.js`, `k1-sjalvskattning.js` och `repprov-karna.js`. Därför ändras inga noder
  och inga id. Fältet `visning.utbudslista`, som de gamla sidorna läser, får stå kvar.
- **Kapitel 3 loggar i k1-storen:** negativa tal (`blad-k3-d3-metod.js`, `blad-k3-d3-negativa.js`, `blad-k3-d3-test.js`)
  och prioriteringsregeln (`blad-k3-d1-prio.js`). Flytten rör dem inte.
- **Repetitionsprovet "Taluppfattning"** taggar d1:s löv (position:*, primtal:metod/kommunikation), d2:s
  (add-/mult-metoder:talsorterna), d5:s (mult-/div-rakna:pow10) och d8:s (avr-avrundning:begrepp,
  avr-overslag:rakna). Inget av dem byter id, så provet påverkas inte.
- **Kartan och kunskapsläget** (`ak7/k1/karta`, `ak7/k1/kunskapslage`) läser taxonomin och storen, inte sidorna.
  De flyttas inte. Momentsidornas "Mina kunskaper" bäddar in kunskapslägessidan som i dag.
- **Kapitelsidan** `ak7-k1.html` länkar `ak7/k1/dN-…/index.html`. Om momentsidan får samma adress (index.html i
  samma mapp) behöver kapitelsidan inte ändras. Kapitelfotens "Skapa test" (`ak7-k1-ram.html?view=test-config`)
  står kvar.
- **Andra som läser sidorna eller deras filer:**
  - `js/data/generate-taxonomi.js:91–96` läser d1:s och d2:s sidfiler. Ankaret den letar efter finns redan inte
    kvar. Det är inte en elevsida.
  - `js/data/ova-koppling.js:15–29` pekar på `blad:blad-k1-d1:<rubrik>`, och koppling-grinden kräver att bladfilen
    finns. Filnamnet `blad-k1-d1.js` behålls.
  - `prototyp/ak7-k1-d2-uppslag/index.html:171` djuplänkar d2 med `?visa=`. Det är en prototyp, inte en elevsida.
- **Grindar som namnger k1-sidorna och som justeras med flytten:**
  - `navram-beteende.js:279–281`;
  - `test-tacker-ova.js:23–43`, som jämför TRANING mot bladens globaler;
  - `yt-kontrakt.js:459`;
  - `flik-grind.js:79`, som letar efter `nivaPrefix:'k1d7'` i d7:s bladfil;
  - `loggnings-grind.js` och `facit-grind.js` för d10, som anropar `oppnaDokument(id)` och läser `PLUGG_DOKUMENT`,
    `PLUGG_FAKTORISERA` och `TALLINJE_*`;
  - `hjalptext-grind.js` för blad-k1-d10.

---

## 3. Per delkapitel

Förkortningar: **A/B** betyder att författade varianter finns, och **gen** betyder genererat. "Logg" anger vilket löv
bladet loggar på i dag.

### d1 Positionssystem och talförståelse (`ak7/k1/d1-positionssystem/`)

**Det som finns:**
- **Sidan:** byggd med `NavRam.montera` direkt, eftersom den var piloten. `mastery.js` laddas inte, så bladen
  loggar ingenting. Sidan har 6 filmer: Begreppskunskap, Positionssystemet, Delbarhetsregler, Primtalsfaktorisera
  med faktorträd, Talföljder och Räkna i positionssystemet.
- **Bladen:** allt är fast, författat innehåll i `blad-k1-d1.js`, utan generator och utan figurmodul (tallinjen är
  inline-SVG i kärnan).
  - **Tiosystemet A/B** (`TIO_A`, `TIO_B`): 11 grupper och 42 rader, med radtyperna ordtext, enkel och uttryck.
    Grupp 1–5 handlar om heltal och grupp 6–11 om decimaltal och enhetsbyten.
  - **Storlek och ordning, Stencil A:** 9 grupper och 20 rader (talföljd, tallinje, enkel, ordna).
  - **Storlek och ordning, Stencil B:** 7 grupper och 13 rader (ordna, enkel, tallinje, intervall). Stencil B är
    "lite svårare" och var förr spärrad bakom 80 % på A, så de två är **nivåer, inte varianter**.
  - **Räkna i positionssystemet A/B** (`POSRAK`): 11 grupper och 33 rader (intervall, enkel).
  - **Tals egenskaper A/B** (`EGEN`): 11 grupper och 24 rader (valruta, uttryck, enkel): delbarhet, primtal,
    faktorisera och faktorträd skrivet som produkt.
  - Inga lästal.
- **Metodträning:** 19 löv, alla generatorer. Grupperna är Siffror och tal, Positionssystemet, Utvecklad form,
  Räkneträning, Primtal & faktorträd och Delbarhet. Lövet `mult-begrepp:metod` "Faktorträd" saknar delkapitel.
- **Test:** 6 provbyggartest: Tiosystemet del 1 och 2, Storlek och ordning, Räkna i positionssystemet, och Tals
  egenskaper del 1 och 2.

**Förslag på moment och blad.** Det här är mallen för steg 2.

| Moment | Blad 1 | Blad 2 | Blad 3 |
|---|---|---|---|
| Tiosystemet | Tiosystemet A/B (dagens blad, ordagrant) | saknas: lästal | n/a |
| Storlek och ordning | Stencil A (som 1A) | Stencil B (som 2A, nivån ovanför) | saknas: lästal |
| Räkna i positionssystemet | Räkna i positionssystemet A/B | saknas | n/a |
| Tals egenskaper | Tals egenskaper A/B | saknas | n/a |

- Varje dagens blad blir ett blad, och inga grupper flyttas mellan bladen. Att dela Tiosystemet i heltal och
  decimaltal (grupp 1–5 och 6–11) är en möjlig stegring, men den är ett innehållsbeslut och görs inte vid flytten.
- **Stegringen** metod → lästal → ökad svårighet finns bara i Storlek (A → B). Lästal saknas helt.

**Det som saknas, som beställning till innehållschatten:**
1. B-varianter till Storlek och ordning Blad 1 och Blad 2.
2. Lästal som sista blad i varje moment. Kapitlet har inget lästal om positionssystemet.
3. En stegring i Tiosystemet, Räkna och Tals egenskaper (Blad 2 och 3).
4. Författade test, "<momentet>, Test 1", ett per moment, med lövtaggar.
5. Banker för de 19 löven, eller ett urval och ett beslut om vilka som får bank.
6. Innehållsfiler `doc/innehall/k1-d1-*.md` med analys och täckningstabell. I dag finns innehållet bara i koden.
7. Tals egenskaper c och d skrivna med rutan i likheten (se KO nedan).

**KO-punkter för d1:**
- **4 brott i k1 d1** (Tals egenskaper A c, d och B c, d, "45 = ___ · ___ · 5"). Flytten löser dem inte, eftersom
  innehållet är ordagrant. Att skriva rutorna i likheten är en ändring av elevtexten, och den föreslår jag i steg 2
  innan den görs.
- **Talföljder med kommatecken.** Beslutet säger att de byggs om när sidan uppdateras. Flytten är den
  uppdateringen, så Storleks talföljder får ett fast mellanrum utan kommatecken. Det står i rapporten för steg 2.

### d2 Fyra räknesätt (`ak7/k1/d2-fyraraknesatt/`)

**Det som finns:**
- 9 filmer, om uppställning, talsorterna, flytta över, öka och minska lika, addition bakifrån och kort division.
- **Bladen** har inga varianter.

  | Blad | Innehåll i dag | Källa | Loggar |
  |---|---|---|---|
  | Addition | 7 grupper, 18 rader. En egen renderare i sidan, `bygg_ova_metod`. | **gen** av `genAddBlad` i sidan. De författade additionsgrupperna i `BLAD_ADDSUB` används inte. | nej |
  | Subtraktion | 15 rader: uppställning med räkneyta (två av raderna är additioner), addition bakifrån, öka och minska lika. | blandat; två grupper genereras | nej |
  | Multiplikation | 4 grupper, 17 rader: uppställning, talsorterna, dubbla och halvera. | fast (`BLAD_MULT`) | grupp 1–2 |
  | Division | 5 grupper med 20 staplade bråk. En enda typ. | fast | nej |
  | Prioriteringsregeln | 3 grupper, 12 mellanledsrader. En enda typ. | fast | nej |
  | Problemlösning | 24 lästal, med rubrikerna "Blad 1–4". | fast, inline i sidan | nej |

- **Metodträning:** 36 löv, alla generatorer. Addition 7, subtraktion 7, multiplikation 10, division 6 och
  prioriteringsregeln 6.
- **Test:** 4 provbyggartest. Lästalen har ingen testgenerator.

**Förslag:**

| Moment | Blad 1 | Blad 2 | Blad 3 |
|---|---|---|---|
| Addition och subtraktion | Addition: saknas, eftersom den genereras (B3). Innehållschatten skriver den ur `BLAD_ADDSUB`:s författade grupper. | Subtraktion (den fasta delen) | Lästal + och − (12 av de 24) |
| Multiplikation | grupp 1–2 (uppställning) | grupp 3–4 (talsorterna, dubbla och halvera) | Lästal (7) |
| Division | grupp 1–3 | grupp 4–5 (decimalkvot, tvåsiffrig nämnare) | Lästal (4 + tvåstegstalet) |
| Prioriteringsregeln | Prio (12 rader) | se B4 | n/a |

Att dela ett blad i grupper (Multiplikation och Division) följer stegringen som redan finns i bladet. Det ändrar
ingen uppgift, men det är ett beslut. Alternativet är att ett blad blir ett blad.

**Det som saknas, som beställning:**
1. Variant A och B till alla blad.
2. Ett författat additionsblad.
3. Fler lästal i division.
4. Blandade typer i Division och Prio.
5. Subtraktionens uppställning utan de två additionerna.
6. Test per moment.
7. Banker för löven. Prio kan länka k3 d1:s R1 och R2.
8. Innehållsfiler `doc/innehall/k1-d2-*.md`.

**KO:** ingen punkt för d2.

### d3 Negativa tal (`ak7/k1/d3-negativa-tal/`)

**Det som finns:**
- Inga filmer.
- **Bladen** är fasta, utan varianter:

  | Blad | Innehåll i dag | Loggar |
  |---|---|---|
  | Begrepp | 9 rader: motsatta tal, storleksordna, talföljder med kommatecken | nej |
  | Räkna | 15 rader | nej |
  | Räkna vidare | 15 rader | nej |
  | Fördjupning 1 "Teckenregler & prioritering" | 20 rader | nej |
  | Fördjupning 2 "Division som bråk · decimaltal" | 18 rader | grupp 1–3 på `neg-rakna:multdiv` |

  `BLAD_TEST` ritas men skrivs över av testlistan, så det syns aldrig.
- **Metodträning:** 3 löv, alla generatorer.
- **Test:** 2 provbyggartest. Fördjupningen har inget test.

**Förslag:**
- Moment **Negativa tal**: Blad 1 = Begrepp, Blad 2 = Räkna, Blad 3 = Räkna vidare. Stegringen finns redan.
- Moment **Multiplikation och division med negativa tal**, märkt F i åk 7 och kärna i åk 8 (som löven: ak8 mål):
  Blad 1 = Fördjupning 1, Blad 2 = Fördjupning 2.
- Metodträningen länkar k3 d3:s banker N1–N5 (B1, B4).

**Det som saknas, som beställning:**
1. Variant A och B.
2. Lästal (temperatur, saldo).
3. Föreläsningar.
4. Test, eller k3 d3:s test.
5. En bank för `neg-begrepp:begrepp`.
6. Innehållsfiler `doc/innehall/k1-d3-*.md`.

**KO:** talföljderna med kommatecken byggs om vid flytten, som i d1.

### d4 Bråkform och decimalform (`ak7/k1/d4-brak-decimal/`)

**Det som finns:**
- Sidan laddar den äldre bråkkärnan `blad-karna.js`, inte `blad-karna-b.js`.
- Inga filmer. Ett teorikort med en tallinje finns i sidan, men ramen visar det inte.
- **Bladen**, båda i formen grundblad vid första besöket och därefter slumpat:
  - **Bråk ↔ decimal**: 7 + 8 rader.
  - **Tiondelar och hundradelar**: 7 + 7 rader, med radtypen `brakForlang` (▢/100 = ▢), som bara finns i
    `blad-karna.js`.
  - Nivå 1 och 2 per ämne finns i koden men byggs inte.
- **Metodträning:** 4 löv, alla generatorer (`BrakDecimalGen`).
- **Test:** 2 provbyggartest.
- **Loggning:** bladen loggar inte.

**Förslag:**
- Moment **Bråkform och decimalform**: Blad 1 = grundbladet (halvor, fjärdedelar, femtedelar och tiondelar), Blad 2
  = nivå 2 (åttondelar), Blad 3 saknas (lästal).
- Moment **Tiondelar och hundradelar**: Blad 1 = grundbladet, Blad 2 = nivå 2, Blad 3 saknas.
- Nivå 2 finns bara som generatordata, inte som ett fast blad (B3).

**Teknisk risk:** uppgiftssidan i nytt format laddar `blad-karna-b.js`. Om `brakForlang` och bråkraderna fungerar när
båda kärnorna är laddade är inte prövat. Det prövas först i d4, och motorerna skrivs inte om.

**Det som saknas, som beställning:**
1. Ett innehållsdokument med Blad 1–3, variant A och B, där dagens grundblad står ordagrant som Blad 1A.
2. Lästal.
3. Test.
4. Banker för de 4 löven.
5. Ett beslut om teorikortet: ska det bli en föreläsning eller ett stöddokument?

**KO:** ingen punkt för d4.

### d5 Multiplikation och division med 10, 100 och 1000 (`ak7/k1/d5-tiopotenser/`)

**Det som finns:**
- 1 film, om multiplikation. Ingen film om division.
- **Bladen:**
  - **Multiplikation:** ett grundblad med 11 rader: heltal → decimaltal → "vilket tal saknas?". Därefter
    genereras det.
  - **Division:** ett grundblad med 16 rader. Grupp 4, staplade bråk, finns bara i grundbladet.
  - Inga figurer.
  - Kopior av d6:s generatorer ligger kvar i filen utan att användas.
- **Metodträning:** 2 löv, `mult-rakna:pow10` och `div-rakna:pow10`.
- **Test:** 1 provbyggartest.
- **Loggning:** bladen loggar inte.

**Förslag:**
- Moment **Multiplikation med 10, 100 och 1000**: Blad 1 = grundbladet (A), Blad 2 och 3 saknas (svårare, lästal).
- Moment **Division med 10, 100 och 1000**: Blad 1 = grundbladet grupp 1–3, Blad 2 = grupp 4. Blad 3 saknas.

**Det som saknas, som beställning:**
1. Variant B.
2. Svårare blad och lästal.
3. En film om division.
4. Test.
5. Banker inom spec-villkorens talband.

Löven bär redan evidens från repetitionsprovet (uppgift 7–9).

**KO:** ingen punkt för d5.

### d6 Multiplikation med stora och små tal (`ak7/k1/d6-multiplikation/`)

**Det som finns:**
- 3 filmer.
- **Bladen:**

  | Blad | Innehåll i dag | Källa | Loggar |
  |---|---|---|---|
  | Stora tal | 10 rader | grundblad, sedan gen | nej |
  | Små tal | 12 rader | grundblad, sedan gen | nej |
  | Stora och små tal | 7 mellanledsrader | grundblad, sedan gen | nej |
  | Problemuppgifter | 4 lästal | fast | nej |
  | Blad 1.1 "Decimaltal större än 1" A/B | 5 uppgifter, 34 rader: sorterad metod → blandat → sant/falskt → hitta felet | författat; källa `doc/innehall/k1-d6-blad-decimaltal-storre-an-1.md` | `mult-rakna:sma` |

  Åttan länkar till Blad 1.1.
- **Metodträning:** 3 löv, alla generatorer.
- **Test:** 1 provbyggartest. Generatorn för "stora" ger 12–49 · 3–9, och "storasma" har inget mellanled.

**Förslag:**

| Moment | Blad 1 | Blad 2 | Blad 3 |
|---|---|---|---|
| Stora tal | Stora tal (A) | saknas | Lästal (200 min → s, 8000 steg) |
| Små tal | Små tal (A) | Blad 1.1 A/B | Lästal (potatisen) |
| Stora och små tal | Stora och små tal (A) | saknas | Lästal (rockbandet) |

- Att fördela de fyra problemuppgifterna på momentens Blad 3 flyttar uppgifter mellan blad. Det är ett beslut;
  alternativet är att de står kvar i ett eget blad.
- **Gamla adressen:** `?blad=decimal-a` och `decimal-b` leder till Små tal Blad 2A och 2B, med `retur`.

**Det som saknas, som beställning:**
1. Variant B till Blad 1 och Blad 3.
2. Svårare blad.
3. Fler lästal.
4. Test.
5. Banker.

**KO-punkter för d6:**
- **"48000000" klipps.** Talet står i Problemuppgifter (rockbandet), inte i Stora tal som KO-punkten säger. Om
  uppgiftssidans svarsruta växer (RUTAN VÄXER FÖRBI KLIPPNING) kan flytten lösa det. Det mäts i d6:s steg.
- **14 äldre elevtexter.** De fyra bladtitlarna i d6 försvinner när bladen heter "Blad n", och punkten krymper
  därmed.
- **Loggningen mäts inte.** Flytten är tillfället att lägga d6 i `loggnings-grind.js`.

### d7 Division med stora och små tal (`ak7/k1/d7-division/`)

**Det som finns:**
- 2 filmer.
- **Bladen:**

  | Blad | Innehåll i dag | Källa | Loggar |
  |---|---|---|---|
  | Stora tal | 11 rader | grundblad, sedan gen | nej |
  | Små tal | 17 rader | grundblad, sedan gen | nej |
  | Med förlängning | nivå 1–3: förlängningsled, "Hur mycket är x?", produktled, ordna. Den enda NivaRad i kapitlet: `k1d7`, `smaforl`, 3 nivåer. | fast | `div-rakna:sma` |
  | Lästal | 6 lästal, varav 2 är multiplikation | fast | nej |

  Tiopotensbladet ligger kvar som död kod.
- **Metodträning:** 3 löv, alla generatorer.
- **Test:** 1 provbyggartest. `div-rakna:storasma` har inget test.

**Förslag:**
- Ett moment, **Division med stora och små tal**:
  - Blad 1 = Stora tal (A)
  - Blad 2 = Små tal (A)
  - Blad 3 = Med förlängning, nivå 1–2
  - Blad 4 = Med förlängning, nivå 3
  - Blad 5 = Lästal
- Förlängningsbladets nivåer finns redan i datan som steg. Om nivå 3 blir ett låst blad med `nivaPrefix:'k1d7'` och
  bladId `smaforl` läser NivaRad samma nyckel som i dag, `k1d7_naddNiva3_smaforl`. Låsets tillstånd följer då med.
- Alternativ: två moment, "Division" och "Division med förlängning".

**Det som saknas, som beställning:**
1. Variant B.
2. Lästal som bara är division.
3. Blandade typer i Blad 1 och 2.
4. Test.
5. Banker för de 3 löven.

**KO:** ingen punkt för d7.

### d8 Avrundning och överslagsräkning (`ak7/k1/d8-avrundning/`)

**Det som finns:**
- Inga filmer. Platshållaren talar felaktigt om division.
- **Bladen:**

  | Blad | Innehåll i dag | Källa | Loggar |
  |---|---|---|---|
  | Avrundning | 12 rader | **gen** vid varje laddning | nej |
  | Överslagsräkning | 10 rader, utan mellanled, så ÖVERSLAGSREGELN uppfylls inte | **gen** | nej |
  | Problemlösning | grått, inte byggt | n/a | n/a |
  | Blad 1.2 "Avrunda miniräknarens svar" A/B | 5 uppgifter, 31 rader | författat; källa `doc/innehall/k1-d8-blad-avrunda-miniraknarens-svar.md` | `avr-avrundning:begrepp`, ett försök per procentrad |

  Åttan länkar till Blad 1.2. Bladen byggs inline i sidan.
- **Metodträning:** 2 löv. Avrundning är en generator. Överslag är `kommer:true`, och dess drill är en stubb.
- **Test:** 1 provbyggartest.

**Förslag:**
- Ett moment, **Avrundning och överslagsräkning**:
  - Blad 1 = Avrundning: saknas, eftersom det genereras (B3)
  - Blad 2 = Blad 1.2 A/B, oförändrat
  - Blad 3 = Överslag: saknas, det genereras och saknar mellanled
  - Blad 4 = Lästal: saknas
- Blad 1, 3 och 4 står "Kommer senare" tills de är skrivna. Från början har momentet alltså bara Blad 2.
- **Gamla adressen:** `?blad=miniraknare-a` och `-b` leder till Blad 2A och 2B, med `retur`.
- **Var bladen bor:** blad 1.2:s data ligger inline i sidan och **flyttas** till en bladfil.

**Det som saknas, som beställning:**
1. Avrundning A/B. Hänvisningen T9 i blad 1.2-filen pekar dit.
2. Överslag A/B med det avrundade ledet.
3. Lästal med överslag. Plugg till prov dokument 14 är förlaga.
4. Problemlösningsbladet.
5. En bank för avrundning och en drill med bank för överslag. Överslagsdrillen finns inte alls i dag.
6. Test.
7. Föreläsningar.

**KO-punkter för d8:**
- 14 äldre elevtexter: d8:s titlar försvinner när bladen heter "Blad n".
- Loggningen mäts inte: d8 läggs i loggningsgrinden, som d6.
- "Raden bryts när två besked står i den" (blad 1.2) löses inte av flytten.

### d10 Plugg till prov (`ak7/k1/d10-pluggtillprov/`)

**Det som finns:**
- 14 dokument i 5 områden, alla författade i en version, utan A/B (`PLUGG_GRUPPER` i `blad-k1-d10.js`):

  | Område | Dokument |
  |---|---|
  | Talsystem | Tiosystemet, Tallinjer (egen SVG-kod och egen rättning), Jobba med tal |
  | Räknesätt | Metoder (med uppställningsyta), Tiopotenser, Stora och små tal, Prio |
  | Delbarhet | Delbarhet, Faktorisera (egna interaktiva faktorträd) |
  | Tal i olika former | Bråk, Negativa tal, Avrundning |
  | Problemlösning | Överslag (med mellanled), Lästal |

- Självskattningsmatrisen är redan bortfiltrerad.
- Varje grupp loggar på ett k1-löv eller har `loggarEj` med skäl. `loggnings-grind.js` och `facit-grind.js` mäter
  sidan.
- Sidan har ingen metodträning och inga test. Mina → Test visar "Byggs senare".

**Förslag enligt PLUGG TILL PROV** (förlaga `ak7/k4/d3-pluggtillprov`):
- En momentsida med ett moment, Plugg till prov (`utanTraning`). Där står de 14 dokumenten, namngivna efter
  området, till exempel "Plugg Tiosystemet" och "Plugg Avrundning".
- Alla dokument är öppna, med A från dagens dokument.
- Tallinjen och faktorträden är egen kod som behålls som den är.
- `oppnaDokument` och globalerna behålls, så att båda grindarna fortsätter att mäta.

**Det som saknas, som beställning:**
1. B-varianter till alla 14 dokument.
2. Rubriker som inte namnger typen.
3. Titlarna i dokument 1, 3, 5 och 6 stämmer inte med menyns namn.
4. Täckning för division med förlängning, negativa tal × och ÷, och kort division (som i dag har `loggarEj`).
5. Eventuellt provlika blad.

**KO-punkter för d10:**
- "brakUt läser bara heltal" ("8 / 0,5") löses inte av flytten.
- "Bladens loggning i k3:s nya format mäts inte" gäller k3, inte k1.

---

## 4. KO-punkter för k1, och om flytten löser dem

| KO-punkt | Löser flytten den? |
|---|---|
| 4 brott i k1 d1 (Tals egenskaper c, d) | Nej, innehållet är ordagrant. Rutan i likheten föreslås i steg 2. |
| Talföljder med kommatecken (d1, d3) | Ja, enligt beslutet 2026-11-30: de byggs om när sidan uppdateras. |
| Stora tal d6: "48000000" klipps | Kanske, om uppgiftssidans ruta växer. Det mäts i d6. Talet står i Problemuppgifter. |
| Loggningen i k1 d6 och d8 mäts inte | Ja, om d6 och d8 läggs i `loggnings-grind.js` när de flyttas (förslag). |
| 14 äldre elevtexter i d6 och d8 | Delvis: bladtitlarna försvinner. Intron och rubrikerna i blad 1.2 står kvar. |
| 87 bokstäver ovanför rutor (mest k1) | Nej. Beslutet var att de står kvar. |
| Raden bryts när två besked står i den (blad 1.2) | Nej. |
| brakUt läser bara heltal (d10) | Nej. |
| Vänsterspalten i d6 och d8 med rubrik och rad med samma namn ([x]) | Försvinner av sig själv: momentet har ett namn och bladen heter "Blad n". |

---

## 5. Steg 2 (efter ditt ja): d1 som mall

Det här görs när B1–B6 är besvarade:

1. **Sidorna:** `ak7/k1/d1-positionssystem/index.html` blir momentsidan, på samma adress, så kapitelsidan och alla
   länkar fungerar som förut. `uppgift.html` läggs bredvid.
2. **Bladdatan flyttas och delas:**
   - Innehållet i `blad-k1-d1.js` (TIO, STORLEK, POSRAK, EGEN) står kvar ordagrant och under samma namn, eftersom
     ova-koppling och test-tacker läser det.
   - Flikkoden och filmlistan delas ut ur filen, och filmerna flyttas till `forelasningar.js`.
   - En ny, tunn modul med `MOMENT` per moment pekar på datan. Ingen motor skrivs om.
3. **Moment och blad som i tabellen för d1:** Storlek A blir Blad 1 och Storlek B blir Blad 2. Blad med två
   varianter får A/B, och Storlek får bara A.
4. **Metodträning och test** enligt B1 och B2. **Lövtaggarna** enligt B5 läggs fram i rapporten.
5. **Elevernas resultat:** d1 har inga NivaRad-nycklar och inga bladresultat. Drillarnas och testens evidens ligger i
   k1-storen på oförändrade noder och följer med.
6. **Rök och grindar:**
   - Rök i 1366 × 768 och 1366 × 633 på momentsidan och på varje blad, A och B.
   - Momentsida-, delkapitel-, keypad-, notation-, facit- och elevtextgrindarna, med de tunga en i taget och loggarna
     i `verktyg/grindlogg/`.
   - Grindlistorna som namnger d1 justeras.

Därefter stannar jag, så att du kan titta innan d2–d10 görs.
