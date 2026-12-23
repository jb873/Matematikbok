<!--
KÄLLA: innehållschatten 2026-12-23 (k2-d1-andel-och-antal-k1-v2.md). Facit kontrollräknat av ramverkschatten 2026-12-23: alla svar mot uppgiftstexten för hand (andelar, luckrader, hela tal i bråkform, lästal), figurernas facit mot figuranropens antal. Fel: inga.
ÄNDRINGAR: inga.
PLACERING: doc/innehall/k2-d1-andel-och-antal-k1.md
-->

# Bråk åk 7 – d1 Andel och antal i k1-formatet

Indelningen är fem moment, ett per befintligt löv: Andel av en figur, Bråk på tallinjen, Andel av ett antal, Hela tal i bråkform och Andel kontra antal. Dagens 17 uppgifter (Öva-bladet, `blad-k2-d1.js`) står ordagrant i variant A. Det som saknas är nytt, med förlaga.

Beteckningar:
- [OO G14] = förlaga i boken (bokstaven som i analyserna). "Ö 11" = dagens Öva-blad uppgift 11, "Ö 3b" = uppgift 3 b).
- "____" är en ruta. Svaret i en bråkruta är ett staplat bråk, som på dagens blad (täljare över nämnare).
- "(Figur: …)" anger figuren med anropet i `js/motor/figur/svg-andel.js` (SvgAndel), samma generatorer som dagens blad. Ingen ny figur. Hakparentesen och figurraden visas inte för eleven; figuren ritas.
- "Sant / Falskt" och "Hugo / Hanna" är två knappar; eleven trycker på en.

Regler som förut:
- Svaren rättas som på dagens blad: ett bråk godtas värde-lika (2/8 = 1/4). Tallinjen rättas per markering. Rutnätet rättas på antalet markerade rutor. "Skriv … på tre olika sätt" godtar tre olika bråk med rätt värde.
- Tallinjen över 1 (beslut Joachim 2026-12-23, alternativ A): markeringen besvaras i bråkform i bråkrutan, och talet skrivs i blandad form i en egen deluppgift med rutan för blandad form (bladkärnan b, `blandad`: heltalet på värde, bråkdelen i enklaste form). Båda rutorna finns; ingen ny rättning.
- Ingen fritext. Inget flerval med flera rätta svar: dagens uppgift 5 är sant eller falskt per påstående.
- Metodens namn står i uppgiftstexten på Blad 1 (grunden), t.ex. "Räkna de lika stora delarna."
- Löv, ett per moment (alla finns): `andel-figur:rakna`, `andel-tallinje:begrepp`, `andel-antal:rakna`, `andel-hela:resonera`, `andel-kontra:resonera`.

## 1 Analys

**Underlag som saknas:** ordern nämner bråkanalyser för 12 böcker. I repot och i Hämtade filer finns sex: GG Modul 7, II Matte Direkt 7, OO Matte Direkt 7 ny upplaga, PP Vektor 7, QQ Matte Direkt år 7 (Bonniers) och RR Favorit 7. Bråkanalyser för HH, JJ, KK, LL, MM och NN finns inte; förlagorna nedan kommer från de sex.

Böckernas typer för d1 (ur analyserna):

| Uppgiftstyp | Förlagor | Antal | Format | Moment |
|---|---|---|---|---|
| Hur stor andel av figuren är färgad (även inte färgad) | GG 4004, 4006, 4011, 4024; II G3, G4, D1, B2–B6; OO G3, G4, D1, B2, B3, B5; QQ 3, 5, D1; PP 3106 | 22 | figur → skriv bråk | 1 Andel av en figur (Blad 1) |
| Andel av en figur med olika stora delar, mått eller nästlade figurer | PP 3117, 3118, 3228, 3229; II U-C; OO RU-C; QQ KL | 8 | figur → skriv bråk | 1 (Blad 3) |
| Andel av en figur i flera färger | PP 3133 | 1 | figur → skriv | 1 (Blad 3, Ö 17) |
| Lästal: andel av pizza, chokladkaka, tårta, brädor | II G11, G12; QQ KS, 32, 40; PP 3311; GG 4016 | 7 | skriv bråk | 1 (Blad 2) |
| Vilka figurer visar bråket / är färgade till 1/3 | GG G4.1; II G5, G23, G24, B14; OO G19, B32, B33; QQ 22, 24 | 10 | välj (flera rätt) | stryks: flerval med flera rätta; typen prövas som "markera rutor" (Ö 8) |
| Rita hela figuren när en del är given | GG 4021; PP 3107, 3108, 3119, 3134 | 5 | rita | stryks: rita |
| Avläs bråk på tallinjen (även över 1 och mellan 10 och 12) | GG 4005, 4017, G4.3; OO G6, B6, G11, B15; PP 3114, 3115, 3124, 3135 | 12 | figur → skriv bråk | 2 Bråk på tallinjen |
| Placera bråk på linjal/tallinje i sammanhang | OO R35; PP 3135 | 2 | figur → välj | 2 (Blad 2 som lästal) |
| Andel i en bild eller en grupp (frukter, kulor, karameller) | OO G14, G15, B16–B18; QQ 33, 34; PP 3105 | 9 | figur → skriv bråk | 3 Andel av ett antal (Blad 1) |
| Andel i en klass eller grupp (lästal) | OO G16, G23; GG 4028; QQ 41; II R22 | 5 | skriv bråk | 3 (Blad 2–3) |
| Hur många femtedelar är en hel, tre hela | OO G8, B9 | 2 | skriv tal | 4 Hela tal i bråkform |
| Skriv heltal som bråk med given nämnare / bråk → heltal | GG 4015, 4012 | 2 | skriv bråk / tal | 4 (Blad 1) |
| Skriv två bråk med lika stor andel / samma värde | OO G28 | 1 | öppen | 4 (Ö 4, villkor) |
| Pizzor och flaskor i delar: antal bitar | QQ 6, 32; II G11, G12 | 4 | skriv tal | 4 (Blad 2) |
| Störst andel och störst antal/belopp | GG 4020, 4047; OO G36, G24; QQ 15; II R24, U-A | 7 | välj | 5 Andel kontra antal |
| Är en tredjedel alltid lika mycket + motivera | PP 3404; OO G24 | 2 | fritext | stryks: fritext; prövas som välj (flest / störst andel) |
| Vilka påståenden stämmer (jämförelser av bråk) | GG FS4 | 1 | flerval (flera rätt) | 5 (Blad 3, Ö 5 som sant eller falskt) |
| Bråkdel av ett antal (2/3 av 12, 3/4 av 60) | II G42, G43; OO G20–G22; QQ 38, 39; PP 3406 | 20 | skriv tal | inte i d1: d6 Multiplikation ("Hur mycket är"); Terminsprovets bråkbok 3 |
| Det hela ur en del | PP 3419–3425; OO R32 | 7 | skriv tal | inte i d1: Terminsprovets bråkbok 4 (beslut 2026-12-10) |

Dagens d1 (k2) har tre delar: Öva-bladet (17 uppgifter, figurer ur SvgAndel), färdighetsträningens fem drillar (generatorer, inga fasta uppgifter: `ovamer-k2-andel.js`) och provbyggarens slumpade test (inga fasta uppgifter). Därför finns inget dagens test att flytta; varje moments Test 1 är nytt.

Det som saknades: Blad 1–3 i A och B för alla fem moment utom dagens 17 uppgifter, alla lästal, grunden i Hela tal i bråkform och Andel kontra antal, Blad 3 i Andel av ett antal och Hela tal i bråkform, och alla fem tester.

## 2 Täckning

Moment × Blad 1–3 och test (variant A; B har samma fördelning med nya tal). "ny" = nyskriven.

| Moment | Blad 1 Metod | Blad 2 Lästal | Blad 3 Svårare | Test 1 | Metodträning |
|---|---|---|---|---|---|
| 1 Andel av en figur (`andel-figur:rakna`) | Ö1a, Ö1b, Ö1c; Ö9a, Ö3a, ny; ny; Ö8a, Ö8b, Ö8c, Ö8d | ny; ny; ny; ny | Ö3b, Ö3c, Ö9b, Ö9c; Ö7; Ö17 | ny; ny | andelFigurEngine (Färdighetsträningens "Andel av en figur") |
| 2 Bråk på tallinjen (`andel-tallinje:begrepp`) | Ö6a, Ö6b; Ö2a, Ö2b; ny; ny | ny; ny; ny; ny | Ö15a, Ö15b, Ö15c; ny | ny; ny; ny | tallinjeEngine (Färdighetsträningens "Bråk på tallinje") |
| 3 Andel av ett antal (`andel-antal:rakna`) | Ö11, Ö12, ny; ny; ny | Ö16; ny; ny; ny | ny; ny; ny | ny; ny; ny | antalEngine (Färdighetsträningens "Andel av ett antal") |
| 4 Hela tal i bråkform (`andel-hela:resonera`) | ny; ny; ny; Ö4 | ny; ny; ny; ny | ny; ny; ny | ny; ny; ny | helaEngine (Färdighetsträningens "Skriva hela tal i bråkform") |
| 5 Andel kontra antal (`andel-kontra:resonera`) | ny; Ö13, Ö14; ny | ny; ny; ny | Ö5a, Ö5b, Ö5c, Ö5d, Ö5e, Ö5f; ny | ny; ny; ny | kontraEngine (Färdighetsträningens "Andel kontra antal") |

## 3 Moment, stegring och format

Varje moment har:
- **Blad 1 Metod, A och B.** Grunden först, med metoden i uppgiftstexten (ett steg, enkla tal), sedan provnivå.
- **Blad 2 Lästal.** Ingen rubrik.
- **Blad 3 Svårare.**
- **"<Momentets namn>, Test 1".**
- **Metodträning:** momentets drill i färdighetsträningen (en per löv). Drillarna är generatorer utan fasta uppgifter och står oförändrade.

Ordningen inom momenten:
- Andel av en figur: lika stora delar (kvadrat, kryss, åttondelar), sedan cirkel, sexhörning och remsa, sedan "inte färgad" och markera rutor. Blad 3: olika stora delar, huset och L-figurens omkrets.
- Bråk på tallinjen: fjärdedelar och femtedelar, pilen, sjättedelar och tiondelar, sist över 1. Blad 3: dagens uppgift 15 (över 1, tiondelar och mellan 10 och 12).
- Andel av ett antal: räkna kulor (blå, sedan röda), sedan "x av y". Lästal: två grupper, inte, tre grupper. Blad 3: tre grupper och "resten", "dubbelt så många".
- Hela tal i bråkform: delar i en hel, heltal → bråk, bråk → heltal, sist dagens uppgift 4 (tre olika sätt).
- Andel kontra antal: samma antal i hela gruppen (grund), dagens kulor (Hugo och Hanna), sedan jämföra med en halv. Blad 3: dagens uppgift 5 som sant eller falskt och flest mot störst andel.

---
# Moment 1 Andel av en figur

Löv: `andel-figur:rakna` (finns). Metoden: Räkna de lika stora delarna.

## Blad 1A

**1** Räkna de lika stora delarna. Hur stor andel av figuren är färgad? [Ö 1; GG 4004, II G3, OO G3]

a) (Figur: delRuta(2, 2, [2]) – rektangel i 2 · 2 lika rutor, 1 färgad)   ____

b) (Figur: delKryss([2]) – kvadrat delad i 4 lika trianglar med diagonalerna, 1 färgad)   ____

c) (Figur: delAtta([5]) – kvadrat delad i 8 lika trianglar, 1 färgad)   ____

**2** Räkna de lika stora delarna. Hur stor andel av figuren är färgad? [Ö 9a, Ö 3a; QQ 3, PP 3106]

a) (Figur: delCirkel(3, [1]) – cirkel i 3 lika sektorer, 1 färgad)   ____

b) (Figur: delHexagon([0, 2, 4]) – sexhörning i 6 lika trianglar, 3 färgade)   ____

c) (Figur: delStrip(5, [0, 1, 3]) – remsa i 5 lika delar, 3 färgade)   ____

**3** Räkna de lika stora delarna. Hur stor andel av figuren är inte färgad? [GG 4004, GG 4068]

a) (Figur: delRuta(2, 3, [0, 4]) – rektangel i 2 · 3 lika rutor, 2 färgade)   ____

b) (Figur: delCirkel(8, [0, 1, 2]) – cirkel i 8 lika sektorer, 3 färgade)   ____

**4** Markera rätt antal rutor så andelen stämmer. [Ö 8; II KL1]

a) 1/12   (12 rutor att markera)

b) 1/6   (12 rutor att markera)

c) 1/3   (12 rutor att markera)

d) 1/4   (12 rutor att markera)

## Blad 1B

**1** Räkna de lika stora delarna. Hur stor andel av figuren är färgad? [Ö 1; GG 4004, II G3, OO G3]

a) (Figur: delRuta(3, 3, [4]) – rektangel i 3 · 3 lika rutor, 1 färgad)   ____

b) (Figur: delKryss([0, 1, 3]) – kvadrat delad i 4 lika trianglar med diagonalerna, 3 färgade)   ____

c) (Figur: delAtta([1, 6]) – kvadrat delad i 8 lika trianglar, 2 färgade)   ____

**2** Räkna de lika stora delarna. Hur stor andel av figuren är färgad? [Ö 9a, Ö 3a; QQ 3, PP 3106]

a) (Figur: delCirkel(4, [0, 2, 3]) – cirkel i 4 lika sektorer, 3 färgade)   ____

b) (Figur: delHexagon([1]) – sexhörning i 6 lika trianglar, 1 färgad)   ____

c) (Figur: delStrip(7, [1, 2, 4, 6]) – remsa i 7 lika delar, 4 färgade)   ____

**3** Räkna de lika stora delarna. Hur stor andel av figuren är inte färgad? [GG 4004, GG 4068]

a) (Figur: delRuta(2, 4, [1, 2, 7]) – rektangel i 2 · 4 lika rutor, 3 färgade)   ____

b) (Figur: delCirkel(5, [3]) – cirkel i 5 lika sektorer, 1 färgad)   ____

**4** Markera rätt antal rutor så andelen stämmer. [Ö 8; II KL1]

a) 5/12   (12 rutor att markera)

b) 1/2   (12 rutor att markera)

c) 2/3   (12 rutor att markera)

d) 3/4   (12 rutor att markera)

### Facit Blad 1

**Blad 1A**

**1** a) 1/4   b) 1/4   c) 1/8

**2** a) 1/3   b) 1/2   c) 3/5

**3** a) 2/3   b) 5/8

**4** a) 1 ruta   b) 2 rutor   c) 4 rutor   d) 3 rutor

**Blad 1B**

**1** a) 1/9   b) 3/4   c) 1/4

**2** a) 3/4   b) 1/6   c) 4/7

**3** a) 5/8   b) 4/5

**4** a) 5 rutor   b) 6 rutor   c) 8 rutor   d) 9 rutor

## Blad 2A

**1** [II G11, QQ KS]

En pizza är delad i 8 lika stora bitar. Ali äter 3 bitar. Hur stor andel av pizzan äter Ali?

____

**2** [QQ 32]

En chokladkaka har 24 lika stora rutor. Mia äter 6 rutor. Hur stor andel av chokladkakan äter hon?

____

**3** [QQ 40, GG 4068]

En tårta är delad i 12 lika stora bitar. 5 bitar är kvar. Hur stor andel av tårtan är uppäten?

____

**4** [PP 3311]

Ett staket har 10 lika breda brädor. 7 brädor är målade. Hur stor andel av staketet är inte målad?

____

## Blad 2B

**1** [II G11, QQ KS]

En pizza är delad i 6 lika stora bitar. Lisa äter 5 bitar. Hur stor andel av pizzan äter Lisa?

____

**2** [QQ 32]

En chokladkaka har 18 lika stora rutor. Omar äter 4 rutor. Hur stor andel av chokladkakan äter han?

____

**3** [QQ 40, GG 4068]

En tårta är delad i 16 lika stora bitar. 9 bitar är kvar. Hur stor andel av tårtan är uppäten?

____

**4** [PP 3311]

Ett staket har 12 lika breda brädor. 5 brädor är målade. Hur stor andel av staketet är inte målad?

____

### Facit Blad 2

**Blad 2A**

**1** 3/8

**2** 1/4

**3** 7/12

**4** 3/10

**Blad 2B**

**1** 5/6

**2** 2/9

**3** 7/16

**4** 7/12

## Blad 3A

**1** Delarna är inte lika stora. Hur stor andel av figuren är färgad? [Ö 3b, Ö 3c, Ö 9b, Ö 9c; PP 3117, QQ KL]

a) (Figur: hackKvadrat() – kvadrat där en fjärdedel är urklippt)   ____

b) (Figur: olikStrip() – remsa i olika breda delar)   ____

c) (Figur: ratTriKvart() – rätvinklig triangel i en kvadrat)   ____

d) (Figur: diagKvadratAtta() – kvadrat delad med diagonaler, en hörntriangel färgad)   ____

**2** Hur stor del av den färgade figuren utgör den röda triangeln? [Ö 7; PP 3228]

(Figur: husFigur() – huset, en röd triangel i den färgade figuren)   ____

**3** Hur stor andel av figurens omkrets är grön, blå respektive röd? [Ö 17; PP 3133]

(Figur: LFigur() – L-figuren, sidorna gröna, blå och röda)

Grön = ____   Blå = ____   Röd = ____

## Blad 3B

**1** Delarna är inte lika stora. Hur stor andel av figuren är färgad? [Ö 3b, Ö 3c, Ö 9b, Ö 9c; PP 3117, QQ KL]

a) (Figur: hackVar(1, 8) – kvadrat där 1/8 är urklippt, resten färgad)   ____

b) (Figur: olikVar([1, 2, 1], [1]) – remsa i olika breda delar (bredderna 1, 2, 1), delen eller delarna 2 färgade)   ____

c) (Figur: delTriangel4([0, 3]) – triangel delad i 4 lika trianglar, 2 färgade)   ____

d) (Figur: hackVar(3, 8) – kvadrat där 3/8 är urklippt, resten färgad)   ____

**2** Hur stor andel av figuren är färgad? [Ö 7; PP 3228]

(Figur: olikVar([1, 1, 2], [2]) – remsa i olika breda delar (bredderna 1, 1, 2), delen eller delarna 3 färgade)   ____

### Facit Blad 3

**Blad 3A**

**1** a) 3/4   b) 1/2   c) 1/4   d) 1/8

**2** 1/3

**3** grön 1/3, blå 4/9, röd 2/9

**Blad 3B**

**1** a) 7/8   b) 1/2   c) 1/2   d) 5/8

**2** 1/2

## Andel av en figur, Test 1

**1** Hur stor andel av figuren är färgad? [GG 4004, QQ D1, PP 3117]

a) (Figur: delRuta(3, 4, [0, 5, 6, 11]) – rektangel i 3 · 4 lika rutor, 4 färgade)   ____

b) (Figur: delCirkel(6, [0, 3]) – cirkel i 6 lika sektorer, 2 färgade)   ____

c) (Figur: hackVar(1, 4) – kvadrat där 1/4 är urklippt, resten färgad)   ____

**2** [QQ 40]

En pizza är delad i 10 lika stora bitar. 3 bitar är kvar. Hur stor andel av pizzan är uppäten?

____

### Facit Test 1

**1** a) 1/3   b) 1/3   c) 3/4

**2** 7/10

## Metodträning

andelFigurEngine (Färdighetsträningens "Andel av en figur"), lövet `andel-figur:rakna`. Generator, inga fasta uppgifter; oförändrad.

---
# Moment 2 Bråk på tallinjen

Löv: `andel-tallinje:begrepp` (finns). Metoden: Räkna stegen från 0.

## Blad 1A

**1** Räkna stegen från 0. Vilka är talen A och B på tallinjen? [Ö 6; OO G6, PP 3114]

a) (Figur: tallinje(0, 1.5, 4, [A 1/4, B 1/2]) – tallinje från 0, ett streck för varje fjärdedel)

A = ____   B = ____

b) (Figur: tallinje(0, 1.4, 5, [A 1/5, B 4/5]) – tallinje från 0, ett streck för varje femtedel)

A = ____   B = ____

**2** Räkna stegen från 0. Vilket bråk pekar pilen på? [Ö 2; GG 4005]

a) (Figur: tallinje(0, 1.3, 5, [pil vid 3/5]) – tallinje från 0, ett streck för varje femtedel)

pilen = ____

b) (Figur: tallinje(0, 1.25, 8, [pil vid 3/8]) – tallinje från 0, ett streck för varje åttondel)

pilen = ____

**3** Räkna stegen från 0. Vilka är talen A och B på tallinjen? [PP 3115, OO B6]

a) (Figur: tallinje(0, 1.2, 6, [A 1/6, B 5/6]) – tallinje från 0, ett streck för varje sjättedel)

A = ____   B = ____

b) (Figur: tallinje(0, 1.3, 10, [A 3/10, B 7/10]) – tallinje från 0, ett streck för varje tiondel)

A = ____   B = ____

**4** Räkna stegen från 0. Vilka är talen A och B på tallinjen? Svara i bråkform. [OO G11, GG 4017]

a) (Figur: tallinje(0, 2.4, 5, [A 2/5, B 8/5]) – tallinje från 0, ett streck för varje femtedel)

A = ____   B = ____

b) Skriv talet B i blandad form.   ____ (blandad form)

## Blad 1B

**1** Räkna stegen från 0. Vilka är talen A och B på tallinjen? [Ö 6; OO G6, PP 3114]

a) (Figur: tallinje(0, 1.5, 3, [A 1/3, B 2/3]) – tallinje från 0, ett streck för varje tredjedel)

A = ____   B = ____

b) (Figur: tallinje(0, 1.4, 5, [A 2/5, B 3/5]) – tallinje från 0, ett streck för varje femtedel)

A = ____   B = ____

**2** Räkna stegen från 0. Vilket bråk pekar pilen på? [Ö 2; GG 4005]

a) (Figur: tallinje(0, 1.3, 7, [pil vid 2/7]) – tallinje från 0, ett streck för varje sjundedel)

pilen = ____

b) (Figur: tallinje(0, 1.25, 8, [pil vid 5/8]) – tallinje från 0, ett streck för varje åttondel)

pilen = ____

**3** Räkna stegen från 0. Vilka är talen A och B på tallinjen? [PP 3115, OO B6]

a) (Figur: tallinje(0, 1.2, 6, [A 1/6, B 2/3]) – tallinje från 0, ett streck för varje sjättedel)

A = ____   B = ____

b) (Figur: tallinje(0, 1.3, 10, [A 1/10, B 9/10]) – tallinje från 0, ett streck för varje tiondel)

A = ____   B = ____

**4** Räkna stegen från 0. Vilka är talen A och B på tallinjen? Svara i bråkform. [OO G11, GG 4017]

a) (Figur: tallinje(0, 2.4, 6, [A 5/6, B 3/2]) – tallinje från 0, ett streck för varje sjättedel)

A = ____   B = ____

b) Skriv talet B i blandad form.   ____ (blandad form)

### Facit Blad 1

**Blad 1A**

**1** a) A = 1/4   B = 1/2   b) A = 1/5   B = 4/5

**2** a) 3/5   b) 3/8

**3** a) A = 1/6   B = 5/6   b) A = 3/10   B = 7/10

**4** a) A = 2/5   B = 8/5   b) 1 3/5

**Blad 1B**

**1** a) A = 1/3   B = 2/3   b) A = 2/5   B = 3/5

**2** a) 2/7   b) 5/8

**3** a) A = 1/6   B = 2/3   b) A = 1/10   B = 9/10

**4** a) A = 5/6   B = 3/2   b) 1 1/2

## Blad 2A

**1** [GG G4.3, PP 3115]

En stig är 1 km lång. Det står en skylt vid varje femtedels kilometer. Sara står vid den tredje skylten. Hur långt har hon gått? Svara i bråkform.

____

**2** [OO R35, PP 3135]

Ett band är 2 meter långt. Det har ett märke vid varje fjärdedels meter. Hur långt från början är det sjunde märket? Svara i bråkform.

____

**3** [PP 3114]

En linjal är 1 dm lång och delad i tiondelar. En pil pekar på det sjätte strecket efter 0. Hur många decimeter pekar pilen på? Svara i bråkform.

____

**4** [GG G4.3, OO G11]

Lina springer ett lopp på 3 km. Det står en vattenstation vid varje tredjedels kilometer. Hur långt har hon sprungit vid den femte stationen? Svara i bråkform.

____

## Blad 2B

**1** [GG G4.3, PP 3115]

En stig är 1 km lång. Det står en skylt vid varje sjättedels kilometer. Leo står vid den fjärde skylten. Hur långt har han gått? Svara i bråkform.

____

**2** [OO R35, PP 3135]

Ett band är 3 meter långt. Det har ett märke vid varje femtedels meter. Hur långt från början är det åttonde märket? Svara i bråkform.

____

**3** [PP 3114]

En linjal är 1 dm lång och delad i tiondelar. En pil pekar på det nionde strecket efter 0. Hur många decimeter pekar pilen på? Svara i bråkform.

____

**4** [GG G4.3, OO G11]

Ali cyklar 2 km. Det står en lykta vid varje fjärdedels kilometer. Hur långt har han cyklat vid den sjätte lyktan? Svara i bråkform.

____

### Facit Blad 2

**Blad 2A**

**1** 3/5

**2** 7/4

**3** 3/5

**4** 5/3

**Blad 2B**

**1** 2/3

**2** 8/5

**3** 9/10

**4** 3/2

## Blad 3A

**1** Vilka är talen A, B och C på tallinjen? [Ö 15; GG 4017, OO G11, PP 3124]

a) (Figur: tallinje(0, 2.6, 5, [A 4/5, B 6/5, C 12/5]) – tallinje från 0, ett streck för varje femtedel)

A = ____   B = ____   C = ____

b) (Figur: tallinje(0, 2.3, 10, [A 9/10, B 3/2, C 19/10]) – tallinje från 0, ett streck för varje tiondel)

A = ____   B = ____   C = ____

c) (Figur: tallinje(10, 12.3, 5, [A 51/5, B 53/5, C 58/5]) – tallinje från 10, ett streck för varje femtedel)

A = ____   B = ____   C = ____

**2** Skriv talen från uppgift 1 i blandad form. [OO G11, PP 3111]

a) B i uppgift 1 a   ____ (blandad form)

b) C i uppgift 1 a   ____ (blandad form)

c) C i uppgift 1 b   ____ (blandad form)

## Blad 3B

**1** Vilka är talen A, B och C på tallinjen? [Ö 15; GG 4017, OO G11, PP 3124]

a) (Figur: tallinje(0, 2.6, 4, [A 3/4, B 7/4, C 9/4]) – tallinje från 0, ett streck för varje fjärdedel)

A = ____   B = ____   C = ____

b) (Figur: tallinje(0, 2.3, 10, [A 7/10, B 13/10, C 21/10]) – tallinje från 0, ett streck för varje tiondel)

A = ____   B = ____   C = ____

c) (Figur: tallinje(20, 22.3, 4, [A 81/4, B 85/4, C 87/4]) – tallinje från 20, ett streck för varje fjärdedel)

A = ____   B = ____   C = ____

**2** Skriv talen från uppgift 1 i blandad form. [OO G11, PP 3111]

a) B i uppgift 1 a   ____ (blandad form)

b) C i uppgift 1 a   ____ (blandad form)

c) C i uppgift 1 b   ____ (blandad form)

### Facit Blad 3

**Blad 3A**

**1** a) A = 4/5   B = 6/5   C = 12/5   b) A = 9/10   B = 3/2   C = 19/10   c) A = 51/5   B = 53/5   C = 58/5

**2** a) 1 1/5   b) 2 2/5   c) 1 9/10

**Blad 3B**

**1** a) A = 3/4   B = 7/4   C = 9/4   b) A = 7/10   B = 13/10   C = 21/10   c) A = 81/4   B = 85/4   C = 87/4

**2** a) 1 3/4   b) 2 1/4   c) 2 1/10

## Bråk på tallinjen, Test 1

**1** Vilka är talen A och B på tallinjen? [OO G6, PP 3114, GG 4017]

a) (Figur: tallinje(0, 1.3, 8, [A 1/8, B 3/4]) – tallinje från 0, ett streck för varje åttondel)

A = ____   B = ____

b) (Figur: tallinje(0, 2.3, 5, [A 7/5, B 9/5]) – tallinje från 0, ett streck för varje femtedel)

A = ____   B = ____

**2** Skriv talet från uppgift 1 b i blandad form. [OO G11]

B i uppgift 1 b   ____ (blandad form)

**3** [GG G4.3]

En väg är 1 km lång. Det står en lykta vid varje åttondels kilometer. Hur långt från början står den femte lyktan? Svara i bråkform.

____

### Facit Test 1

**1** a) A = 1/8   B = 3/4   b) A = 7/5   B = 9/5

**2** 1 4/5

**3** 5/8

## Metodträning

tallinjeEngine (Färdighetsträningens "Bråk på tallinje"), lövet `andel-tallinje:begrepp`. Generator, inga fasta uppgifter; oförändrad.

---
# Moment 3 Andel av ett antal

Löv: `andel-antal:rakna` (finns). Metoden: Andelen är antalet i delen delat med antalet i hela gruppen.

## Blad 1A

**1** Räkna kulorna. Hur stor andel av kulorna är blå? [Ö 11, Ö 12; OO G14, QQ 33]

a) Hugos kulor: (Figur: antalsfigur(["bla", "bla", "bla", "rod"]) – 3 blå och 1 röda kulor)   ____

b) Hannas kulor: (Figur: antalsfigur(["rod", "bla", "bla", "rod", "bla", "bla"]) – 4 blå och 2 röda kulor)   ____

c) (Figur: antalsfigur(["bla", "rod", "rod", "bla", "rod"]) – 2 blå och 3 röda kulor)   ____

**2** Räkna kulorna. Hur stor andel av kulorna är röda? [OO G15, QQ 34]

a) (Figur: antalsfigur(["rod", "bla", "rod", "rod", "bla", "rod", "bla"]) – 3 blå och 4 röda kulor)   ____

b) (Figur: antalsfigur(["bla", "bla", "rod", "bla", "bla", "rod", "bla", "rod"]) – 5 blå och 3 röda kulor)   ____

**3** Andelen är delen delat med det hela. Skriv andelen som ett bråk. [OO G16, GG 4028]

a) 5 av 7   ____

b) 7 av 9   ____

c) 11 av 16   ____

## Blad 1B

**1** Räkna kulorna. Hur stor andel av kulorna är blå? [Ö 11, Ö 12; OO G14, QQ 33]

a) (Figur: antalsfigur(["bla", "bla", "rod"]) – 2 blå och 1 röda kulor)   ____

b) (Figur: antalsfigur(["bla", "rod", "bla", "rod", "rod", "bla", "bla", "rod"]) – 4 blå och 4 röda kulor)   ____

c) (Figur: antalsfigur(["rod", "rod", "bla", "rod"]) – 1 blå och 3 röda kulor)   ____

**2** Räkna kulorna. Hur stor andel av kulorna är röda? [OO G15, QQ 34]

a) (Figur: antalsfigur(["bla", "rod", "rod", "rod", "bla", "rod"]) – 2 blå och 4 röda kulor)   ____

b) (Figur: antalsfigur(["rod", "bla", "rod", "bla", "rod", "bla", "rod", "rod", "bla"]) – 4 blå och 5 röda kulor)   ____

**3** Andelen är delen delat med det hela. Skriv andelen som ett bråk. [OO G16, GG 4028]

a) 4 av 9   ____

b) 9 av 11   ____

c) 13 av 30   ____

### Facit Blad 1

**Blad 1A**

**1** a) 3/4   b) 2/3   c) 2/5

**2** a) 4/7   b) 3/8

**3** a) 5/7   b) 7/9   c) 11/16

**Blad 1B**

**1** a) 2/3   b) 1/2   c) 1/4

**2** a) 2/3   b) 5/9

**3** a) 4/9   b) 9/11   c) 13/30

## Blad 2A

**1** [Ö 16; OO G16]

I en hage finns det 7 hästar och 15 kor. Hur stor andel av djuren är hästar?

____

**2** [OO G16, QQ 41]

I en klass går 11 flickor och 14 pojkar. Hur stor andel av eleverna är flickor?

____

**3** [GG 4028]

Leo har 20 kort. 6 av dem är guldkort. Hur stor andel av korten är inte guldkort?

____

**4** [OO G14]

I en skål ligger 5 äpplen, 3 päron och 4 bananer. Hur stor andel av frukterna är päron?

____

## Blad 2B

**1** [Ö 16; OO G16]

I en hage finns det 9 får och 14 getter. Hur stor andel av djuren är får?

____

**2** [OO G16, QQ 41]

I en klass går 15 flickor och 13 pojkar. Hur stor andel av eleverna är pojkar?

____

**3** [GG 4028]

Mia har 30 kort. 11 av dem är guldkort. Hur stor andel av korten är inte guldkort?

____

**4** [OO G14]

I en skål ligger 6 äpplen, 2 päron och 7 bananer. Hur stor andel av frukterna är bananer?

____

### Facit Blad 2

**Blad 2A**

**1** 7/22

**2** 11/25

**3** 7/10

**4** 1/4

**Blad 2B**

**1** 9/23

**2** 13/28

**3** 19/30

**4** 7/15

## Blad 3A

**1** [II R22, OO G14]

I en påse finns 6 röda, 4 gula och 10 gröna godisar. Hur stor andel av godisarna är inte gröna?

____

**2** [GG 4028, OO G16]

En klass har 24 elever. 9 åker buss, 5 cyklar och resten går. Hur stor andel av eleverna går?

____

**3** [GG 4016]

I en låda finns 12 blå kulor och dubbelt så många röda kulor. Hur stor andel av kulorna är blå?

____

## Blad 3B

**1** [II R22, OO G14]

I en påse finns 5 röda, 7 gula och 8 gröna godisar. Hur stor andel av godisarna är inte gula?

____

**2** [GG 4028, OO G16]

En klass har 28 elever. 11 åker buss, 6 cyklar och resten går. Hur stor andel av eleverna går?

____

**3** [GG 4016]

I en låda finns 15 blå kulor och tre gånger så många röda kulor. Hur stor andel av kulorna är blå?

____

### Facit Blad 3

**Blad 3A**

**1** 1/2

**2** 5/12

**3** 1/3

**Blad 3B**

**1** 13/20

**2** 11/28

**3** 1/4

## Andel av ett antal, Test 1

**1** Hur stor andel av kulorna är blå? [OO G14, QQ 33]

(Figur: antalsfigur(["bla", "rod", "bla", "bla", "rod", "bla"]) – 4 blå och 2 röda kulor)   ____

**2** Skriv andelen som ett bråk. [OO G16]

8 av 15   ____

**3** [GG 4028]

Ett lag har spelat 18 matcher och vunnit 7. Hur stor andel av matcherna har laget inte vunnit?

____

### Facit Test 1

**1** 2/3

**2** 8/15

**3** 11/18

## Metodträning

antalEngine (Färdighetsträningens "Andel av ett antal"), lövet `andel-antal:rakna`. Generator, inga fasta uppgifter; oförändrad.

---
# Moment 4 Hela tal i bråkform

Löv: `andel-hela:resonera` (finns). Metoden: En hel är lika många delar som nämnaren.

## Blad 1A

**1** En hel är lika många delar som nämnaren. [OO G8, OO B9]

a) Hur många fjärdedelar är 1 hel?   ____

b) Hur många femtedelar är 1 hel?   ____

c) Hur många tredjedelar är 2 hela?   ____

**2** Skriv heltalet som ett bråk med nämnaren som står. [GG 4015]

a) 1 = ☐/6

b) 3 = ☐/4

c) 5 = ☐/2

**3** Skriv bråket som ett heltal. [GG 4012]

a) 8/2 = ☐

b) 15/3 = ☐

c) 20/5 = ☐

**4** Skriv två hela i bråkform på tre olika sätt. [Ö 4; OO G28]

____ ,   ____ ,   ____

## Blad 1B

**1** En hel är lika många delar som nämnaren. [OO G8, OO B9]

a) Hur många sjättedelar är 1 hel?   ____

b) Hur många åttondelar är 1 hel?   ____

c) Hur många fjärdedelar är 3 hela?   ____

**2** Skriv heltalet som ett bråk med nämnaren som står. [GG 4015]

a) 1 = ☐/9

b) 4 = ☐/3

c) 6 = ☐/5

**3** Skriv bråket som ett heltal. [GG 4012]

a) 12/3 = ☐

b) 21/7 = ☐

c) 30/6 = ☐

**4** Skriv tre hela i bråkform på tre olika sätt. [Ö 4; OO G28]

____ ,   ____ ,   ____

### Facit Blad 1

**Blad 1A**

**1** a) 4   b) 5   c) 6

**2** a) 6   b) 12   c) 10

**3** a) 4   b) 5   c) 4

**4** tre olika bråk som är lika med 2, t.ex. 2/1, 4/2, 6/3

**Blad 1B**

**1** a) 6   b) 8   c) 12

**2** a) 9   b) 12   c) 30

**3** a) 4   b) 3   c) 5

**4** tre olika bråk som är lika med 3, t.ex. 3/1, 6/2, 9/3

## Blad 2A

**1** [II G11, QQ 6]

Tre pizzor är delade i åttondelar. Hur många bitar blir det?

____

**2** [II G11]

Ali har 2 hela tårtor. Han delar dem i fjärdedelar. Hur många fjärdedelar får han?

____

**3** [QQ 32, II G12]

En flaska rymmer 1 liter. Hur många glas på en femtedels liter kan man fylla med 3 flaskor?

____

**4** [OO G8]

Moa har 18 tredjedels äpplen. Hur många hela äpplen är det?

____

## Blad 2B

**1** [II G11, QQ 6]

Fem pizzor är delade i fjärdedelar. Hur många bitar blir det?

____

**2** [II G11]

Sara har 3 hela pajer. Hon delar dem i sjättedelar. Hur många sjättedelar får hon?

____

**3** [QQ 32, II G12]

En flaska rymmer 1 liter. Hur många glas på en fjärdedels liter kan man fylla med 4 flaskor?

____

**4** [OO G8]

Leo har 20 fjärdedels apelsiner. Hur många hela apelsiner är det?

____

### Facit Blad 2

**Blad 2A**

**1** 24

**2** 8

**3** 15

**4** 6

**Blad 2B**

**1** 20

**2** 18

**3** 16

**4** 5

## Blad 3A

**1** Skriv fyra hela i bråkform på tre olika sätt. [Ö 4; OO G28]

____ ,   ____ ,   ____

**2** Vad ska stå i rutorna? [GG 4015, OO D10d]

a) 3 = ☐/8

b) 3 = 12/☐

**3** [II G11, OO G8]

En bagare har 6 hela bröd. Han delar varje bröd i tredjedelar och säljer 14 bitar. Hur många tredjedelar har han kvar?

____

## Blad 3B

**1** Skriv fem hela i bråkform på tre olika sätt. [Ö 4; OO G28]

____ ,   ____ ,   ____

**2** Vad ska stå i rutorna? [GG 4015, OO D10d]

a) 4 = ☐/6

b) 4 = 20/☐

**3** [II G11, OO G8]

En bagare har 8 hela pajer. Hon delar varje paj i fjärdedelar och säljer 23 bitar. Hur många fjärdedelar har hon kvar?

____

### Facit Blad 3

**Blad 3A**

**1** tre olika bråk som är lika med 4, t.ex. 4/1, 8/2, 12/3

**2** a) 24   b) 4

**3** 4

**Blad 3B**

**1** tre olika bråk som är lika med 5, t.ex. 5/1, 10/2, 15/3

**2** a) 24   b) 5

**3** 9

## Hela tal i bråkform, Test 1

**1** En hel är lika många delar som nämnaren. [OO G8]

Hur många sjättedelar är 2 hela?   ____

**2** Vad ska stå i rutan? [GG 4015, GG 4012]

a) 5 = ☐/3

b) 28/4 = ☐

**3** [II G11]

Nio apelsiner delas i halvor. Hur många halvor blir det?

____

### Facit Test 1

**1** 12

**2** a) 15   b) 7

**3** 18

## Metodträning

helaEngine (Färdighetsträningens "Skriva hela tal i bråkform"), lövet `andel-hela:resonera`. Generator, inga fasta uppgifter; oförändrad.

---
# Moment 5 Andel kontra antal

Löv: `andel-kontra:resonera` (finns). Metoden: Jämför andelarna, inte antalen.

## Blad 1A

**1** Jämför andelarna, inte antalen. [OO G36, QQ 15]

Hög A har 2 blå av 5 kulor. Hög B har 4 blå av 5 kulor. Vilken hög har störst andel blå kulor?   A / B

**2** Kulor [Ö 11–14; OO G24, OO G36]

(Figur: Hugos kulor antalsfigur(["bla","bla","bla","rod"]) och Hannas kulor antalsfigur(["rod","bla","bla","rod","bla","bla"]), som i Andel av ett antal Blad 1A uppgift 1 a och b.)

a) Vem har flest blå kulor?   Hugo / Hanna

b) Vem har störst andel blåa kulor?   Hugo / Hanna

**3** Jämför andelarna, inte antalen. Jämför med en halv. [QQ 15, GG 4020]

I klass A cyklar 7 av 14 elever. I klass B cyklar 6 av 10 elever. I vilken klass cyklar störst andel?   A / B

## Blad 1B

**1** Jämför andelarna, inte antalen. [OO G36, QQ 15]

Hög A har 3 blå av 6 kulor. Hög B har 1 blå av 6 kulor. Vilken hög har störst andel blå kulor?   A / B

**2** Kulor [Ö 11–14; OO G24, OO G36]

(Figur: Ellas kulor antalsfigur(["bla","bla","rod","rod","rod","bla","rod","rod"]) och Omars kulor antalsfigur(["bla","bla","rod"]).)

a) Vem har flest blå kulor?   Ella / Omar

b) Vem har störst andel blåa kulor?   Ella / Omar

**3** Jämför andelarna, inte antalen. Jämför med en halv. [QQ 15, GG 4020]

I klass A cyklar 11 av 24 elever. I klass B cyklar 8 av 14 elever. I vilken klass cyklar störst andel?   A / B

### Facit Blad 1

**Blad 1A**

**1** B

**2** a) Hanna   b) Hugo

**3** B

**Blad 1B**

**1** A

**2** a) Ella   b) Omar

**3** B

## Blad 2A

**1** [GG 4047, QQ 15]

Lag A vann 9 av 15 matcher. Lag B vann 10 av 20 matcher.

a) Vilket lag vann flest matcher?   A / B

b) Vilket lag vann störst andel av sina matcher?   A / B

**2** [QQ 15, OO G16]

I klass 7A cyklar 13 av 26 elever. I klass 7B cyklar 11 av 18 elever. I vilken klass cyklar störst andel av eleverna?   7A / 7B

**3** [II R24, OO G24]

Sara fick 21 rätt av 35 på ett prov. Ali fick 18 rätt av 24 på ett annat prov. Vem fick störst andel rätt?   Sara / Ali

## Blad 2B

**1** [GG 4047, QQ 15]

Lag A vann 10 av 15 matcher. Lag B vann 11 av 22 matcher.

a) Vilket lag vann flest matcher?   A / B

b) Vilket lag vann störst andel av sina matcher?   A / B

**2** [QQ 15, OO G16]

I klass 7A cyklar 17 av 34 elever. I klass 7B cyklar 12 av 21 elever. I vilken klass cyklar störst andel av eleverna?   7A / 7B

**3** [II R24, OO G24]

Sara fick 28 rätt av 35 på ett prov. Ali fick 17 rätt av 25 på ett annat prov. Vem fick störst andel rätt?   Sara / Ali

### Facit Blad 2

**Blad 2A**

**1** a) B   b) A

**2** 7B

**3** Ali

**Blad 2B**

**1** a) B   b) A

**2** 7B

**3** Sara

## Blad 3A

**1** Sant eller falskt? [Ö 5; GG FS4]

a) 1/3 > 1/4   Sant / Falskt

b) 2/3 > 3/4   Sant / Falskt

c) 2/5 + 3/5 = 1   Sant / Falskt

d) 2/5 > 1/2   Sant / Falskt

e) 1/2 = 2/4 = 3/6   Sant / Falskt

f) 4/5 < 5/6   Sant / Falskt

**2** [GG 4047, OO G36]

Påse A har 5 gröna av 20 godisar. Påse B har 4 gröna av 12 godisar.

a) Vilken påse har flest gröna godisar?   A / B

b) Vilken påse har störst andel gröna godisar?   A / B

## Blad 3B

**1** Sant eller falskt? [Ö 5; GG FS4]

a) 1/5 > 1/6   Sant / Falskt

b) 3/4 > 4/5   Sant / Falskt

c) 3/7 + 4/7 = 1   Sant / Falskt

d) 3/8 > 1/2   Sant / Falskt

e) 1/3 = 2/6 = 3/9   Sant / Falskt

f) 5/6 < 6/7   Sant / Falskt

**2** [GG 4047, OO G36]

Påse A har 8 gröna av 20 godisar. Påse B har 7 gröna av 14 godisar.

a) Vilken påse har flest gröna godisar?   A / B

b) Vilken påse har störst andel gröna godisar?   A / B

### Facit Blad 3

**Blad 3A**

**1** a) sant   b) falskt   c) sant   d) falskt   e) sant   f) sant

**2** a) A   b) B

**Blad 3B**

**1** a) sant   b) falskt   c) sant   d) falskt   e) sant   f) sant

**2** a) A   b) B

## Andel kontra antal, Test 1

**1** Jämför andelarna, inte antalen. [OO G36]

Hög A har 4 blå av 6 kulor. Hög B har 3 blå av 6 kulor. Vilken hög har störst andel blå kulor?   A / B

**2** [QQ 15]

I klass A har 15 av 24 elever husdjur. I klass B har 12 av 16 elever husdjur.

a) I vilken klass har flest elever husdjur?   A / B

b) I vilken klass har störst andel av eleverna husdjur?   A / B

**3** Sant eller falskt? [GG FS4]

a) 3/5 > 1/2   Sant / Falskt

b) 4/9 > 1/2   Sant / Falskt

### Facit Test 1

**1** A

**2** a) A   b) B

**3** a) sant   b) falskt

## Metodträning

kontraEngine (Färdighetsträningens "Andel kontra antal"), lövet `andel-kontra:resonera`. Generator, inga fasta uppgifter; oförändrad.

---
## 4 Flyttat, nytt och avvikelser

### Flyttat (dagens Öva-blad, ordagrant i variant A)

| Dagens uppgift | Moment | Blad och uppgift |
|---|---|---|
| Ö1a | Andel av en figur | Blad 1A uppgift 1 a |
| Ö1b | Andel av en figur | Blad 1A uppgift 1 b |
| Ö1c | Andel av en figur | Blad 1A uppgift 1 c |
| Ö2a | Bråk på tallinjen | Blad 1A uppgift 2 a |
| Ö2b | Bråk på tallinjen | Blad 1A uppgift 2 b |
| Ö3a | Andel av en figur | Blad 1A uppgift 2 b |
| Ö3b | Andel av en figur | Blad 3A uppgift 1 a |
| Ö3c | Andel av en figur | Blad 3A uppgift 1 b |
| Ö4 | Hela tal i bråkform | Blad 1A uppgift 4 |
| Ö5a | Andel kontra antal | Blad 3A uppgift 1 a |
| Ö5b | Andel kontra antal | Blad 3A uppgift 1 b |
| Ö5c | Andel kontra antal | Blad 3A uppgift 1 c |
| Ö5d | Andel kontra antal | Blad 3A uppgift 1 d |
| Ö5e | Andel kontra antal | Blad 3A uppgift 1 e |
| Ö5f | Andel kontra antal | Blad 3A uppgift 1 f |
| Ö6a | Bråk på tallinjen | Blad 1A uppgift 1 a |
| Ö6b | Bråk på tallinjen | Blad 1A uppgift 1 b |
| Ö7 | Andel av en figur | Blad 3A uppgift 2 |
| Ö8a | Andel av en figur | Blad 1A uppgift 4 a |
| Ö8b | Andel av en figur | Blad 1A uppgift 4 b |
| Ö8c | Andel av en figur | Blad 1A uppgift 4 c |
| Ö8d | Andel av en figur | Blad 1A uppgift 4 d |
| Ö9a | Andel av en figur | Blad 1A uppgift 2 a |
| Ö9b | Andel av en figur | Blad 3A uppgift 1 c |
| Ö9c | Andel av en figur | Blad 3A uppgift 1 d |
| Ö11 | Andel av ett antal | Blad 1A uppgift 1 a |
| Ö12 | Andel av ett antal | Blad 1A uppgift 1 b |
| Ö13 | Andel kontra antal | Blad 1A uppgift 2 a |
| Ö14 | Andel kontra antal | Blad 1A uppgift 2 b |
| Ö15a | Bråk på tallinjen | Blad 3A uppgift 1 a |
| Ö15b | Bråk på tallinjen | Blad 3A uppgift 1 b |
| Ö15c | Bråk på tallinjen | Blad 3A uppgift 1 c |
| Ö16 | Andel av ett antal | Blad 2A uppgift 1 |
| Ö17 | Andel av en figur | Blad 3A uppgift 3 |
| Ö 10 (rubriken "Kulor") | Andel kontra antal | Blad 1A uppgift 2 (rubrik) |

Alla 17 uppgifter är med. Uppgift 5 är omgjord till sant eller falskt per påstående (samma sex påståenden). Uppgift 13 och 14 har kvar sina två knappar (ett rätt svar).

### Nytt

| Moment | Nya deluppgifter i A | i B | i Test 1 |
|---|---|---|---|
| Andel av en figur | 7 | 21 | 4 |
| Bråk på tallinjen | 11 | 18 | 4 |
| Andel av ett antal | 12 | 15 | 3 |
| Hela tal i bråkform | 17 | 18 | 4 |
| Andel kontra antal | 8 | 16 | 5 |

Alla deluppgifter i B är nya (B har samma typer och ordning som A). Totalt 197 deluppgifter, 163 nya.

### Avvikelser och frågor (byggs inte innan du godkänt)

1. **Fem moment, ett per befintligt löv.** Indelningen följer d1:s fem löv (Andel av en figur, Bråk på tallinjen, Andel av ett antal, Hela tal i bråkform, Andel kontra antal). Inga nya löv.
2. **Figurerna anges med SvgAndel-anropen** (`delRuta`, `tallinje`, `antalsfigur` …), samma generatorer som dagens blad och drillarna. Ingen ny figur. Huset (`husFigur`) och L-figuren (`LFigur`) finns bara i en version, så Blad 3B har två uppgifter mot A:s tre: B saknar uppgiften om omkretsen. Vill du ha en B-variant av L-figuren, behöver Code en ny figur.
3. **Sant eller falskt kräver en valruta.** Dagens bladkärna för d1 (`blad-k2-d1.js`) har bara val med två knappar, flerval och rutnät. Valrutan (sant/falskt) finns i `blad-karna-b.js`; Code kopplar den (Andel kontra antal Blad 3, Test 1).
4. **Plugg-slutprovets bråkböcker är underlag, inte flyttade.** Deras uppgifter står kvar i Terminsprovet; d1 har inga kopior av dem. "Delen av ett antal" (3/4 av 28) och "det hela ur delen" hör till d6 och Terminsprovets bok 3–4, inte till d1.
5. **Lästalen i Andel av en figur och Bråk på tallinjen har ingen figur.** Bilden står i texten (pizza i 8 bitar, skylt vid varje femtedels kilometer).
6. **Svarsformen (beslutad 2026-12-23):** bråk godtas värde-lika, som i dag (2/8 = 1/4). Tallinjen över 1 besvaras i bråkform, och talet skrivs i blandad form i en egen deluppgift (alternativ A). Lästalen på tallinjen svarar i bråkform, som de säger.
7. **Test 1 finns i en version per moment** (som procentens moment). Dagens d1 har inget fast test; provbyggarens slumpade test står kvar.
8. **Metodträningen** är d1:s fem drillar, en per moment. De är generatorer utan fasta uppgifter, så inget fördelas om.
9. **Talpar som också finns i procentens Andelen.** Några par i Andel kontra antal (t.ex. 7 av 14, 13 av 26) står också i procentens Andelen, där frågan är procenten. Uppgifterna är inte desamma. Säg till om paren ska bytas ändå.
10. **Bokanalyserna:** sex av tolv böcker finns (avsnitt 1). Förlagorna kommer från dem.
11. **Två delar finns bara i d1:s egen bladkärna.** Markera rutor (Ö 8, Andel av en figur Blad 1 uppgift 4) och "på tre olika sätt" (Ö 4, Hela tal i bråkform Blad 1 uppgift 4 och Blad 3 uppgift 1) finns i `blad-k2-d1.js`, inte i bladkärnan b som k1-formatet använder. Code flyttar dem därifrån; ingen ny design.

## 5 Kontroll med skript

- Facit: alla 197 deluppgifter är omräknade med exakta bråk. Figurernas andelar är räknade ur anropen (antal färgade delar och antal delar; olika stora delar ur bredderna). Tallinjens markeringar ligger på ett streck och inom linjen. Kulornas andel är räknad ur färgerna. Lästalens svar är räknade en gång till ur talen i texten, oberoende av facit. Luckorna är prövade genom insättning, sant eller falskt genom att räkna påståendet, och "vilken är störst" genom att jämföra värdena (aldrig lika).
- Fel: inga.
- Dubbletter: inga mellan momenten, mellan A och B eller mot testen. De nya figurerna, tallinjerna, "x av y"-uppgifterna och lästalen är prövade mot repot (doc/innehall, bladen, drillarna, testen och Terminsprovets data); inga träffar utom talparen i avvikelse 9.

## Ändrat i v2

Beslut Joachim 2026-12-23: tallinjen över 1 enligt alternativ A (två deluppgifter med befintliga rutor).

1. Bråk på tallinjen Blad 1 uppgift 4 (A och B): b) "Skriv talet B i blandad form." är ny (A: 1 3/5, B: 1 1/2).
2. Bråk på tallinjen Blad 3 uppgift 2 (A och B) är ny: "Skriv talen från uppgift 1 i blandad form." med B och C i 1 a och C i 1 b (A: 1 1/5, 2 2/5, 1 9/10; B: 1 3/4, 2 1/4, 2 1/10). Dagens uppgift 15 står ordagrant i uppgift 1.
3. Bråk på tallinjen Test 1 uppgift 2 är ny: B i uppgift 1 b i blandad form (1 4/5). Lästalet är nu uppgift 3.
4. Reglerna överst, avvikelse 6 (beslutad) och avvikelse 11 (markera rutor och tre olika sätt finns bara i d1:s bladkärna) är nya. Bråk på tallinjen Blad 1B uppgift 3 a har fått A = 1/6 i stället för 2/6, så att svaren inte blir desamma som i uppgift 1 a (1/3 och 2/3). Inget annat är ändrat.
