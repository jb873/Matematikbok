<!--
KÄLLA: Code 2026-12-09, k1-d4-brak-decimal-v2.md (order "k1 d4 Bråkform och decimalform, version 2", Joachim 2026-12-08). Facit kontrollräknat av ramverkschatten 2026-12-09: alla nya uppgifter (tallinje, teckenruta, ordna, ja/nej, flerval, sant/falskt, välj ur ruta) i A och B; v1-delen jämförd rad för rad mot doc/innehall/k1-d4-brak-decimal.md (bara omnumrering). Fel: inga.
ÄNDRINGAR (ramverkschatten): inga.
PLACERING: doc/innehall/k1-d4-brak-decimal-v2.md
-->

---

<!-- KÄLLA: k1-d4-brak-decimal.md (2026-12-07). Kontroll av ramverkschatten 2026-12-07. Facit (bråk ↔ decimal, enklaste form, hundradelar, blandad form) kontrollerat med skript, inga fel. Avsnitt 4 enligt Joachims beslut i Code-ordern 2026-12-07. PLACERING: doc/innehall/k1-d4-brak-decimal.md -->

---

<!-- KÄLLA: innehållschatten (Joachim 2026-12-07), ordern "Kapitel 1 åk 7 till nytt format, innehållet", delkapitel d4. Facit och A mot B kontrollerade med skript (se avsnitt 7). PLACERING: doc/innehall/k1-d4-brak-decimal.md -->

# Kapitel 1 åk 7 – d4 Bråkform och decimalform, nytt format (version 2)

Underlag: Codes inventering (`doc/k1-migrering-forslag.md`, d4), dagens grundblad i `js/motor/blad/blad-k1d4.js` (Bråk ↔ decimal och Tiondelar & hundradelar, nivå 1 och 2) och analyserna av de fotade sjuanböckerna. Typerna finns främst i MM Scala 1.4, HH Matematik X 1.3, II och OO Matte Direkt, PP Vektor 3.1 och QQ Matte Direkt (Bonniers). NN, RR och JJ bidrar med enstaka lästal.

Bokkoder som i d1–d3. Beteckningar: [k1 Bråk↔decimal grund N1] = dagens grundblad, nivå 1; ‹bd-vaxla:rakna› = lövet. "____" är en ruta, "__" en lucka i meningen, "▢" en lucka i bråket. Hakparentesen och lövet visas inte för eleven.

---

## 0 Bladkärnan

d4 ritas med bladkärnan b (`blad-karna-b.js`) sedan 2026-12-08 (commit 28eeb63). Bladen använder bara dess format:

- formkedjan: bråk → decimal, decimal → bråk i enklaste form, bråk → decimal och blandad form ("7/4 = 1,75 = 1 3/4"), bråk med given nämnare ("9/60 = ▢/100 = ▢")
- uttryck = decimal
- lästal med uträkning, svar och enhet
- ruta och lucka i meningen
- valrutan med staplade bråk: flerval, sant/falskt, ja/nej och välj ur ruta (två rätta)
- teckenrutan <, > eller = (bråken staplade)
- tallinjen: streck med tal under, pilar med bokstav, svar i decimalform
- klick-ordnan: eleven klickar talen i ordning

**Ny del (Joachims ja 2026-12-08).** Klick-ordnan ritar i dag varje tal som ett staplat bråk, också decimaltal (0,6 blir "0,6 över 1"). I v2 ritar den ett tal utan nämnare som vanligt tal (0,6); bråken staplas som förut. Ordningen och rättningen är oförändrade. Delen byggs när v2 byggs och ändrar ingen annan sida. Den används i M1 B2:6.

Inget annat nytt format behövs. Två saker kan kärnan inte, och de är inte med: bråk som tal under tallinjens streck (talen där måste vara tal, inte bråk) och att placera ett tal på tallinjen (eleven läser av pilar, se 2.1 B14).

## 1 Analys av böckerna

### Bråkform och decimalform

| Nr | Uppgiftstyp | Förlagor | Antal | Format |
|---|---|---|---|---|
| B1 | Standardbråk → decimalform (halvor, fjärdedelar, femtedelar, tiondelar) | MM M4:10, KT7; PP 3123; QQ 17, D7; II B26 | 6 | skriv tal |
| B2 | Decimalform → bråk i enklaste form | MM 77, 81, 94, M4:11; QQ D8 | 5 | skriv bråk |
| B3 | Åttondelar ↔ decimalform, så liten nämnare som möjligt | OO R28, R29; II G62 | 3 | skriv tal / bråk |
| B4 | Bråk större än 1 → decimalform och blandad form | PP 3112; HH 63; OO G66, G71; PP 3222 | 5 | skriv tal + blandad form |
| B5 | Lästal: bråk av meter, kg, recept → decimalform | II B26, B27, B28; QQ B34, B35, B36; OO B56, B57, B59, B62, G77 | 11 | skriv tal |
| B6 | Lästal: minuter → timmar i decimalform | NN 53, 54, 144; RR B10:4 | 4 | skriv tal |
| B7 | Räcker det, bråk mot decimaltal (⅗ dl mot 0,7 dl) | MM 91 | 1 | ja/nej |
| B8 | Bråk ± decimaltal utan räknare, i decimalform | MM 82, 93, R2:17, R2:22; HH 67, 68, 76, 85; OO G75, G76; QQ 51, R4 | 12 | skriv tal |
| B9 | Till varje decimaltal hör två bråk (0,4 = □/5 = □/10) | II G63; QQ 18 | 2 | välj ur ruta |
| B10 | Talet mitt emellan, en fjärdedel av en tiondel | HH 80, 86, 92, 159 | 4 | skriv tal + bråk |
| B11 | Visa att påståendet är fel, varför fel | MM 85; QQ 45 | 2 | fritext |
| B12 | Jämför bråk och decimaltal med <, =, > | MM 79, 95, 99; HH 64, 74 | 5 | välj tecken |
| B13 | Ordna tal i olika former | MM 84; OO G73; PP 3130; QQ 58, 66, D12 | 6 | skriv |
| B14 | Avläs eller placera bråk och decimaltal på tallinjen | MM 78, 89, 98, M4:16; OO G72; PP 3114, 3115, 3124 | 8 | figur → skriv / välj |
| B15 | Sant eller falskt (0,25 = 2/5, 0,2 > 10/100) | II SF1–SF12; QQ SF1–SF12 | 24 | välj sant/falskt |
| B16 | Blandad form ↔ bråkform utan decimaltal | GG 4007–4010; HH 59, 60, 71, 72; II G8, G9; OO G9, G10; PP 3109, 3110; RR B1:8, B1:9 | 16 | skriv bråk |
| B17 | Räknare: bråk → decimalform, avrunda till två decimaler | II G64, B30–B32; OO G78, B61; PP 3128; QQ 19, 20, B38–B40 | 12 | skriv tal – räknare |
| B18 | Elftedelar, sjundedelar, periodiska decimaltal | II G65; OO G79, G80; HH 93; MM M4:23 | 5 | skriv tal / fritext |
| B19 | Bråk med olika nämnare via decimalform | QQ B44, B45, B46, R3 | 4 | skriv tal |
| B20 | Siffror i rutor (bråk = decimaltal), decimaltal mellan två bråk | MM 96, 97, 100 | 3 | öppen |

### Tiondelar och hundradelar

| Nr | Uppgiftstyp | Förlagor | Antal | Format |
|---|---|---|---|---|
| T1 | Tiondelar och hundradelar → decimalform, decimalform → bråk | MM 75, 76, 80, M4:4; II G61; OO G66, G67; QQ 16, D7a | 9 | skriv tal / bråk |
| T2 | Förläng till hundradelar och skriv i decimalform | MM 87, 88, 92; II G62, D14; OO G68 | 6 | skriv tal |
| T3 | Förkorta till hundradelar och skriv i decimalform (8/200, 300/200) | MM 90; OO G69, G70, D12, B60 | 5 | skriv tal |
| T4 | Förkorta eller förläng med lämpligt tal (9/60, 24/60, 420/560) | OO R26, R27; QQ R28, R29 | 4 | skriv tal |
| T5 | Hur många hundradelar är …, tiondelar som hundradelar | JJ 158; LL 1107, 1108 | 3 | skriv tal |
| T6 | Lästal med tiondelar och hundradelar (längdhopp, meter) | HH 65, 66; II B26; QQ B35 | 4 | skriv tal |
| T7 | Lästal: bråk av liter, km och kronor → hundradelar | II B27; QQ B36; OO G77; MM R2:22 | 4 | skriv tal |
| T8 | Vilket tal i rutan är lika mycket som 7 hundradelar | II G26, B29, B30; QQ 30 | 4 | välj ur ruta |
| T9 | Tabell: bråkform, blandad form, decimalform | PP 3113 | 1 | fyll i tabell |
| T10 | Begreppskarta (10/4, 2,25, 4/10, 12/30) | OO U-Karta | 1 | lucka |

## 2 Täckning

### 2.1 Böckernas typer

**Bråkform och decimalform**

| Nr | Uppgiftstyp | Hamnar i, eller stryks med skäl |
|---|---|---|
| B1 | Standardbråk → decimalform (halvor, fjärdedelar, femtedelar, tiondelar) | M1 B1:1, B1:3 |
| B2 | Decimalform → bråk i enklaste form | M1 B1:2, B1:3, B2:2 |
| B3 | Åttondelar ↔ decimalform, så liten nämnare som möjligt | M1 B2:1, B2:2, B4:6 |
| B4 | Bråk större än 1 → decimalform och blandad form | M1 B2:3, B2:4 |
| B5 | Lästal: bråk av meter, kg, recept → decimalform | M1 B3:1, B3:2, B3:5 |
| B6 | Lästal: minuter → timmar i decimalform | M1 B3:3 |
| B7 | Räcker det, bråk mot decimaltal (⅗ dl mot 0,7 dl) | M1 B3:6a (ja/nej), följd av "hur mycket blir över" i B3:6b |
| B8 | Bråk ± decimaltal utan räknare, i decimalform | M1 B4:4, B4:8 |
| B9 | Till varje decimaltal hör två bråk (0,4 = □/5 = □/10) | M1 B4:3 (välj två bråk ur rutan) |
| B10 | Talet mitt emellan, en fjärdedel av en tiondel | M1 B4:7 (svar i decimalform) |
| B11 | Visa att påståendet är fel, varför fel | Fritexten stryks. Hitta felet som flerval: M1 B4:1, M2 B4:1. |
| B12 | Jämför bråk och decimaltal med <, =, > | M1 B2:5 (teckenrutan) |
| B13 | Ordna tal i olika former | M1 B2:6 (klick-ordnan, med den nya delen i avsnitt 0) |
| B14 | Avläs eller placera bråk och decimaltal på tallinjen | Avläsa: M1 B1:4. Placera stryks: tallinjen har pilar och talsvar, eleven kan inte sätta ut ett tal. |
| B15 | Sant eller falskt (0,25 = 2/5, 0,2 > 10/100) | M1 B4:2 |
| B16 | Blandad form ↔ bråkform utan decimaltal | stryks i d4: hör till bråkkapitlet (k2). Blandad form finns här bara tillsammans med decimalform: M1 B2:3. |
| B17 | Räknare: bråk → decimalform, avrunda till två decimaler | stryks i d4: avrundning hör till d8. |
| B18 | Elftedelar, sjundedelar, periodiska decimaltal | stryks: över åk 7. |
| B19 | Bråk med olika nämnare via decimalform | stryks: addition av bråk hör till k2, och bokens metod är inte din. |
| B20 | Siffror i rutor (bråk = decimaltal), decimaltal mellan två bråk | stryks: flera rätta svar. |

**Tiondelar och hundradelar**

| Nr | Uppgiftstyp | Hamnar i, eller stryks med skäl |
|---|---|---|
| T1 | Tiondelar och hundradelar → decimalform, decimalform → bråk | M2 B1:1, B2:1 |
| T2 | Förläng till hundradelar och skriv i decimalform | M2 B1:2, B2:2 |
| T3 | Förkorta till hundradelar och skriv i decimalform (8/200, 300/200) | M2 B2:3 |
| T4 | Förkorta eller förläng med lämpligt tal (9/60, 24/60, 420/560) | M1 B4:5, M2 B4:3 |
| T5 | Hur många hundradelar är …, tiondelar som hundradelar | M2 B1:3, B4:2 |
| T6 | Lästal med tiondelar och hundradelar (längdhopp, meter) | M2 B3:1, B3:2 |
| T7 | Lästal: bråk av liter, km och kronor → hundradelar | M2 B3:3–5 |
| T8 | Vilket tal i rutan är lika mycket som 7 hundradelar | M2 B1:4 (flerval) |
| T9 | Tabell: bråkform, blandad form, decimalform | stryks i d4: ordern lägger inte tillbaka tabellen. Bråkform, decimalform och blandad form tränas i formkedjan: M1 B2:3. |
| T10 | Begreppskarta (10/4, 2,25, 4/10, 12/30) | stryks: figuren finns inte bland formaten. |

### 2.2 Dagens k1-uppgifter

Dagens grundblad blandar nivå 1 och nivå 2 i samma grupp. Nivå 1-delen står ordagrant som Blad 1A och nivå 2-delen som Blad 2A, i dagens ordning. d4 har inga B-varianter i dag, så alla B är nya tal i samma typer, ordning och antal.

**Grundblad "Bråk ↔ decimal" (blad-k1d4.js)**

| Grupp | Hamnar i |
|---|---|
| Skriv bråket som decimaltal: 1/2, 3/4, 2/5, 7/10 | M1 B1:1 A |
| Skriv bråket som decimaltal: 1/8, 5/8, 9/10 (nivå 2) | M1 B2:1 A |
| Skriv som bråk i enklaste form: 0,5 0,25 0,8 0,6 0,2 0,3 | M1 B1:2 A |
| Skriv som bråk i enklaste form: 0,875 0,375 (nivå 2) | M1 B2:2 A |

**Grundblad "Tiondelar & hundradelar"**

| Grupp | Hamnar i |
|---|---|
| Skriv decimaltalet i bråkform: 0,5 0,3 0,4 0,7 | M2 B1:1 A |
| Skriv decimaltalet i bråkform: 0,05 0,12 0,45 (nivå 2) | M2 B2:1 A |
| Förläng till hundradelar: 3/4 1/2 1/5 3/10 | M2 B1:2 A |
| Förläng till hundradelar: 1/20 3/25 7/10 (nivå 2) | M2 B2:2 A |

**Test grundblad nivå 1 och 2**

| Grupp | Hamnar i |
|---|---|
| rader i testet | flyttas inte till bladen. Underlag för "<momentet>, Test 1" när testen skrivs. |

### 2.3 Märkning

- **[k1 …]** = dagens uppgift. Bok-förlagor efter visar att typen också finns i böckerna.
- **[bokkod nr]** = ny uppgift efter bokens typ.
- **[författad]** används inte. Alla typer har förlaga.

## 3 Vad som kompletteras, breddas och fördjupas

**Kompletteras:**
- B-varianter till alla blad (Codes punkt 1).
- Lästal (punkt 2): M1 Blad 3 och M2 Blad 3. Dagens d4 har inga.
- Banker för de fyra löven (punkt 4): i metodträningen.

**Breddas:** bråk större än 1 i decimalform och blandad form, förkorta till hundradelar (8/200), tjugondelar och tjugofemtedelar, hur många hundradelar.

**Fördjupas (Blad 4):** hitta felet som flerval, sant eller falskt, två bråk till samma decimaltal ur en ruta, bråk och decimaltal i samma uttryck, förkorta och förläng med lämpligt tal (9/60), minsta nämnaren (2,625), mitt emellan, lästal i två steg.

**Tillbaka i v2 (bladkärnan b):** teckenrutan och ordna (M1 Blad 2), tallinjen (M1 Blad 1), ja/nej i lästalet (M1 Blad 3), välj ur ruta (M1 Blad 4, M2 Blad 1).

**Inte med i d4 (skäl i 2.1):** tabellen, att placera tal på tallinjen, räknare och avrundning (d8), periodiska decimaltal, bråkräkning med olika nämnare (k2), blandad form utan decimaltal (k2).

**Löven:** alla 4 d4-löv har uppgifter på bladen och en bank i metodträningen.

## 4 Ändringar och beslut (behöver ditt ja)

1. **Grundbladet delas** i nivå 1 (Blad 1A) och nivå 2 (Blad 2A). Uppgifterna står ordagrant men inte längre på samma blad.
2. **Bladens titlar och intron** följer inte med (B6). Introts mening "Skriv bråken som decimaltal och decimaltalen som bråk i enklaste form" blir uppgiftsrubriker.
3. **Hitta felet** görs som "skriv det rätta talet" i stället för flerval, eftersom den äldre kärnan saknar flerval. *Ersatt i v2 av punkt 6.*
4. **Teorikortet** (Codes fråga): mitt förslag är ett stöddokument med tabellen över standardbråk (1/2, 1/4, 3/4, 1/5, 1/8, 1/10, 1/20, 1/25, 1/50) i bråkform, hundradelar och decimalform, inte en föreläsning.

### Ändringar mot v1 (version 2, behöver ditt ja)

Allt annat står som i v1: samma uppgifter, tal, rubriker och löv. Inga uppgifter är strukna.

5. **Bladkärnan b** (avsnitt 0). Formatlistan gäller bladkärnan b. Klick-ordnan får den nya delen du sa ja till 2026-12-08: ett tal utan nämnare ritas som vanligt tal.
6. **Hitta felet som flerval** (B11), med samma påståenden som i v1: M1 B4:1 (A: 1/4 = 0,4, B: 1/5 = 0,5) och M2 B4:1 (A: 0,05 = 5/10, B: 0,08 = 8/10). Svarsrutan blir fyra alternativ. Felsvaret står med bland dem. Punkt 3 ovan är ersatt.
7. **Tallinjen** (B14), ny uppgift M1 B1:4: två tallinjer från 0 till 1, en i fjärdedelar och en i femtedelar. Eleven läser av pilen och svarar i decimalform. Placeringen är mitt förslag: täckningstabellen i v1 hade ingen.
8. **Teckenrutan** (B12), ny uppgift M1 B2:5: tre jämförelser mellan åttondelar eller bråk större än 1 och decimaltal, en av dem lika. Mitt förslag till placering.
9. **Storleksordna** (B13), ny uppgift M1 B2:6: fem tal, tre decimaltal och två bråk, ett av bråken större än 1. Det sker med klick-ordnan. Mitt förslag till placering.
10. **Ja/nej** (B7), M1 B3:6: lästalet får en a-fråga, "Räcker grädden?". Den gamla frågan blir b. Svaret är Ja i både A och B, eftersom b-frågan förutsätter att det räcker.
11. **Sant eller falskt** (B15), ny uppgift M1 B4:2 med tre påståenden: två likheter och en jämförelse. Talen är nya, inte bokens 0,25 = 2/5. Uppgifterna 2–7 i v1 blir 3–8.
12. **Välj ur ruta** (B9), M1 B4:3 (v1:s uppgift 2): "Välj de två bråk som är lika med decimaltalet". Det blir två rader med fyra bråk var, och två av dem är rätt. Decimaltalen är v1:s (A: 0,4 och 0,75, B: 0,6 och 0,25). v1:s luckor 0,4 = ▢/5 och 0,4 = ▢/10 blir rad a. Raden 0,75 = ▢/4 blir rad b, med 3/4 och 6/8 som rätta bråk. Antalet deluppgifter går från 3 till 2.
13. **Välj ur ruta** (T8), ny uppgift M2 B1:4: "Vilket tal i rutan är lika mycket som 7 hundradelar?" (B: 4 hundradelar), som flerval med fyra tal.

Inte tillbaka: tabellen (T9), eftersom ordern inte tar upp den, och att placera tal på tallinjen (B14), som kärnan inte kan (avsnitt 0).

## 5 Moment och blad

Två moment, som i Codes förslag. Varje moment har fyra blad: metod (nivå 1), metod (nivå 2), lästal och ökad svårighet. Varje blad slutar med en blandad uppgift eller blandar typer, så inget blad har en enda typ.

| Moment | Blad |
|---|---|
| Bråkform och decimalform | 4 × A/B |
| Tiondelar och hundradelar | 4 × A/B |

---

# Moment 1 Bråkform och decimalform

**Stegring:** Blad 1 halvor, fjärdedelar, femtedelar och tiondelar åt båda hållen (dagens grundblad, nivå 1-delen), avläsa tallinjen → Blad 2 åttondelar och bråk större än 1, också i blandad form (dagens grundblad, nivå 2-delen), jämföra med <, > och = och storleksordna → Blad 3 lästal (meter, kg, timmar, recept; räcker det) → Blad 4 ökad svårighet (hitta felet som flerval, sant eller falskt, två bråk till samma decimaltal ur en ruta, bråk och decimaltal i samma uttryck, förkorta och förläng med lämpligt tal, minsta nämnaren, mitt emellan, två steg).

## Blad 1A

**1** Skriv bråket som decimaltal [k1 Bråk↔decimal grund N1 · MM 75, PP 3123, QQ 17] ‹bd-vaxla:rakna›

a) 1/2 = ____

b) 3/4 = ____

c) 2/5 = ____

d) 7/10 = ____

**2** Skriv som bråk i enklaste form [k1 Bråk↔decimal grund N1 · MM 77, MM 94, QQ D8] ‹bd-tillbrak:rakna›

a) 0,5 = ____

b) 0,25 = ____

c) 0,8 = ____

d) 0,6 = ____

e) 0,2 = ____

f) 0,3 = ____

**3** Skriv bråken som decimaltal och decimaltalen som bråk i enklaste form [MM M4:10, OO G66 (blandat)]

a) 9/10 = ____ ‹bd-vaxla:rakna›

b) 0,4 = ____ ‹bd-tillbrak:rakna›

c) 1/5 = ____ ‹bd-vaxla:rakna›

**4** Vilka tal pekar pilarna på? Svara i decimalform. [MM 78, MM 89, PP 3114] ‹bd-vaxla:rakna›

a) (Figur: en tallinje från 0 till 1 med streck vid varje fjärdedel. Under strecken vid 0 och 1 står talen.)  A = ____

b) (Figur: en tallinje från 0 till 1 med streck vid varje femtedel. Under strecken vid 0 och 1 står talen.)  B = ____

## Blad 1B

**1** Skriv bråket som decimaltal [k1 Bråk↔decimal grund N1 · MM 75, PP 3123, QQ 17] ‹bd-vaxla:rakna›

a) 1/4 = ____

b) 3/5 = ____

c) 4/5 = ____

d) 3/10 = ____

**2** Skriv som bråk i enklaste form [k1 Bråk↔decimal grund N1 · MM 77, MM 94, QQ D8] ‹bd-tillbrak:rakna›

a) 0,75 = ____

b) 0,4 = ____

c) 0,1 = ____

d) 0,9 = ____

e) 0,7 = ____

f) 2,5 = ____

**3** Skriv bråken som decimaltal och decimaltalen som bråk i enklaste form [MM M4:10, OO G66 (blandat)]

a) 1/10 = ____ ‹bd-vaxla:rakna›

b) 0,6 = ____ ‹bd-tillbrak:rakna›

c) 1/2 = ____ ‹bd-vaxla:rakna›

**4** Vilka tal pekar pilarna på? Svara i decimalform. [MM 78, MM 89, PP 3114] ‹bd-vaxla:rakna›

a) (Figur: en tallinje från 0 till 1 med streck vid varje fjärdedel. Under strecken vid 0 och 1 står talen.)  A = ____

b) (Figur: en tallinje från 0 till 1 med streck vid varje femtedel. Under strecken vid 0 och 1 står talen.)  B = ____

### Facit Blad 1

**Blad 1A**

**1** a) 0,5   b) 0,75   c) 0,4   d) 0,7

**2** a) 1/2   b) 1/4   c) 4/5   d) 3/5   e) 1/5   f) 3/10

**3** a) 0,9   b) 2/5   c) 0,2

**4** a) A = 0,25 (pilen vid 1/4)   b) B = 0,6 (pilen vid 3/5)

**Blad 1B**

**1** a) 0,25   b) 0,6   c) 0,8   d) 0,3

**2** a) 3/4   b) 2/5   c) 1/10   d) 9/10   e) 7/10   f) 2 1/2

**3** a) 0,1   b) 3/5   c) 0,5

**4** a) A = 0,75 (pilen vid 3/4)   b) B = 0,4 (pilen vid 2/5)

## Blad 2A

**1** Skriv bråket som decimaltal [k1 Bråk↔decimal grund N2 · II G62, OO G68] ‹bd-vaxla:rakna›

a) 1/8 = ____

b) 5/8 = ____

c) 9/10 = ____

**2** Skriv som bråk i enklaste form [k1 Bråk↔decimal grund N2 · OO R28] ‹bd-tillbrak:rakna›

a) 0,875 = ____

b) 0,375 = ____

**3** Skriv bråket som decimaltal och i blandad form [PP 3112, HH 63, OO G66] ‹bd-vaxla:rakna›

a) 7/4 = ____ (decimal) = ____ (blandad form)

b) 6/5 = ____ (decimal) = ____ (blandad form)

**4** Skriv bråken som decimaltal och decimaltalen som bråk i enklaste form [HH 63 · MM 94 (blandat)]

a) 11/10 = ____ ‹bd-vaxla:rakna›

b) 1,75 = ____ ‹bd-tillbrak:rakna›

c) 3/2 = ____ ‹bd-vaxla:rakna›

**5** Sätt in <, > eller = [MM 79, MM 95, MM 99, HH 64, HH 74] ‹bd-vaxla:rakna›

a) 3/8  ___  0,4

b) 1,25  ___  5/4

c) 0,9  ___  7/8

**6** Storleksordna talen från minst till störst [MM 84, OO G73, PP 3130] ‹bd-vaxla:rakna›

0,7   5/8   1,4   0,6   11/8

## Blad 2B

**1** Skriv bråket som decimaltal [k1 Bråk↔decimal grund N2 · II G62, OO G68] ‹bd-vaxla:rakna›

a) 3/8 = ____

b) 7/8 = ____

c) 7/10 = ____

**2** Skriv som bråk i enklaste form [k1 Bråk↔decimal grund N2 · OO R28] ‹bd-tillbrak:rakna›

a) 0,125 = ____

b) 0,625 = ____

**3** Skriv bråket som decimaltal och i blandad form [PP 3112, HH 63, OO G66] ‹bd-vaxla:rakna›

a) 9/4 = ____ (decimal) = ____ (blandad form)

b) 8/5 = ____ (decimal) = ____ (blandad form)

**4** Skriv bråken som decimaltal och decimaltalen som bråk i enklaste form [HH 63 · MM 94 (blandat)]

a) 13/10 = ____ ‹bd-vaxla:rakna›

b) 2,25 = ____ ‹bd-tillbrak:rakna›

c) 5/2 = ____ ‹bd-vaxla:rakna›

**5** Sätt in <, > eller = [MM 79, MM 95, MM 99, HH 64, HH 74] ‹bd-vaxla:rakna›

a) 5/8  ___  0,6

b) 3,5  ___  7/2

c) 0,3  ___  3/8

**6** Storleksordna talen från minst till störst [MM 84, OO G73, PP 3130] ‹bd-vaxla:rakna›

0,4   3/8   1,3   0,3   5/4

### Facit Blad 2

**Blad 2A**

**1** a) 0,125   b) 0,625   c) 0,9

**2** a) 7/8   b) 3/8

**3** a) 1,75 = 1 3/4   b) 1,2 = 1 1/5

**4** a) 1,1   b) 1 3/4   c) 1,5

**5** a) <   b) =   c) >

**6** 0,6   5/8   0,7   11/8   1,4

**Blad 2B**

**1** a) 0,375   b) 0,875   c) 0,7

**2** a) 1/8   b) 5/8

**3** a) 2,25 = 2 1/4   b) 1,6 = 1 3/5

**4** a) 1,3   b) 2 1/4   c) 2,5

**5** a) >   b) =   c) <

**6** 0,3   3/8   0,4   5/4   1,3

## Blad 3A

**1** [II B26, QQ B34] ‹bd-vaxla:rakna›

En planka är 3/4 m lång. Hur lång är den i meter, skrivet som decimaltal?

**2** [OO G77] ‹bd-vaxla:rakna›

Sara köper 2/5 kg ost. Hur många kg är det, skrivet som decimaltal?

**3** [NN 53, RR B10:4] ‹bd-vaxla:rakna›

En film är 45 minuter lång. Hur många timmar är det, skrivet som decimaltal?

**4** [MM 77, MM 81] ‹bd-tillbrak:rakna›

Ali springer 0,6 km. Hur långt är det i bråkform, i enklaste form? ____

**5** [OO B62] ‹bd-vaxla:rakna›

I ett recept står 1 1/2 dl mjölk. Hur många dl är det, skrivet som decimaltal?

**6** [MM 91] ‹bd-vaxla:rakna›

Det finns 0,7 dl grädde. Receptet behöver 3/5 dl.

a) Räcker grädden?   Ja / Nej

b) Hur mycket grädde blir över?

## Blad 3B

**1** [II B26, QQ B34] ‹bd-vaxla:rakna›

Ett rep är 4/5 m långt. Hur långt är det i meter, skrivet som decimaltal?

**2** [OO G77] ‹bd-vaxla:rakna›

Ali köper 3/4 kg ost. Hur många kg är det, skrivet som decimaltal?

**3** [NN 53, RR B10:4] ‹bd-vaxla:rakna›

En rast är 15 minuter lång. Hur många timmar är det, skrivet som decimaltal?

**4** [MM 77, MM 81] ‹bd-tillbrak:rakna›

Bea simmar 0,8 km. Hur långt är det i bråkform, i enklaste form? ____

**5** [OO B62] ‹bd-vaxla:rakna›

I ett recept står 2 1/4 dl mjöl. Hur många dl är det, skrivet som decimaltal?

**6** [MM 91] ‹bd-vaxla:rakna›

Det finns 0,9 dl grädde. Receptet behöver 3/4 dl.

a) Räcker grädden?   Ja / Nej

b) Hur mycket grädde blir över?

### Facit Blad 3

**Blad 3A**

**1** 0,75 m

**2** 0,4 kg

**3** 0,75 h

**4** 3/5

**5** 1,5 dl

**6** a) Ja   b) 0,1 dl

**Blad 3B**

**1** 0,8 m

**2** 0,75 kg

**3** 0,25 h

**4** 4/5

**5** 2,25 dl

**6** a) Ja   b) 0,15 dl

## Blad 4A

**1** [MM 85, QQ 45 (hitta felet)] ‹bd-vaxla:rakna›

Ali skrev 1/4 = 0,4. Vilket är det rätta decimaltalet?

A) 0,4   B) 0,14   C) 0,25   D) 0,75

**2** Stämmer det? Markera Sant eller Falskt. [II SF, QQ SF]

a) 0,35 = 3/5   Sant / Falskt ‹bd-vaxla:rakna›

b) 0,8 = 8/10   Sant / Falskt ‹bd-tillbrak:rakna›

c) 0,3 < 1/4   Sant / Falskt ‹bd-vaxla:rakna›

**3** Välj de två bråk som är lika med decimaltalet [II G63, QQ 18] ‹bd-tillbrak:rakna›

a) 0,4:   4/5   2/5   1/4   4/10

b) 0,75:   3/4   7/5   6/8   3/5

**4** Skriv bråket i decimalform och beräkna [MM 82, HH 67, QQ 51] ‹bd-vaxla:rakna›

a) 1/4 + 0,3 = ____

b) 0,9 − 1/2 = ____

**5** Förkorta eller förläng till hundradelar och skriv som decimaltal [OO R26, OO R27, QQ R28] ‹bd-forlang:rakna›

a) 9/60 = ____/100 = ____

b) 24/60 = ____/100 = ____

**6** Skriv som bråk med så liten nämnare som möjligt [OO R28, OO R29] ‹bd-tillbrak:rakna›

a) 0,125 = ____

b) 2,625 = ____

**7** [HH 80, HH 86] ‹bd-vaxla:rakna›

a) Vilket tal ligger mitt emellan 3/4 och 1? Svara i decimalform. ____

b) Hur mycket är en fjärdedel av en tiondel? Svara i decimalform. ____

**8** [MM R2:22, OO G77] ‹bd-vaxla:rakna›

Ella köper 3/4 kg äpplen och 0,6 kg päron. Hur många kg frukt köper hon?

## Blad 4B

**1** [MM 85, QQ 45 (hitta felet)] ‹bd-vaxla:rakna›

Bea skrev 1/5 = 0,5. Vilket är det rätta decimaltalet?

A) 0,5   B) 0,15   C) 0,05   D) 0,2

**2** Stämmer det? Markera Sant eller Falskt. [II SF, QQ SF]

a) 0,75 = 7/5   Sant / Falskt ‹bd-vaxla:rakna›

b) 0,5 = 5/10   Sant / Falskt ‹bd-tillbrak:rakna›

c) 0,45 > 2/5   Sant / Falskt ‹bd-vaxla:rakna›

**3** Välj de två bråk som är lika med decimaltalet [II G63, QQ 18] ‹bd-tillbrak:rakna›

a) 0,6:   3/5   1/6   6/10   5/6

b) 0,25:   2/5   1/4   5/2   2/8

**4** Skriv bråket i decimalform och beräkna [MM 82, HH 67, QQ 51] ‹bd-vaxla:rakna›

a) 3/4 + 0,1 = ____

b) 0,8 − 1/5 = ____

**5** Förkorta eller förläng till hundradelar och skriv som decimaltal [OO R26, OO R27, QQ R28] ‹bd-forlang:rakna›

a) 21/60 = ____/100 = ____

b) 12/40 = ____/100 = ____

**6** Skriv som bråk med så liten nämnare som möjligt [OO R28, OO R29] ‹bd-tillbrak:rakna›

a) 0,375 = ____

b) 1,875 = ____

**7** [HH 80, HH 86] ‹bd-vaxla:rakna›

a) Vilket tal ligger mitt emellan 1/2 och 1? Svara i decimalform. ____

b) Hur mycket är en halv tiondel? Svara i decimalform. ____

**8** [MM R2:22, OO G77] ‹bd-vaxla:rakna›

Omar köper 2/5 kg druvor och 0,75 kg bananer. Hur många kg frukt köper han?

### Facit Blad 4

**Blad 4A**

**1** C (0,25)

**2** a) Falskt   b) Sant   c) Falskt

**3** a) 2/5 och 4/10   b) 3/4 och 6/8

**4** a) 0,55   b) 0,4

**5** a) 15/100 = 0,15   b) 40/100 = 0,4

**6** a) 1/8   b) 2 5/8

**7** a) 0,875   b) 0,025

**8** 1,35 kg

**Blad 4B**

**1** D (0,2)

**2** a) Falskt   b) Sant   c) Sant

**3** a) 3/5 och 6/10   b) 1/4 och 2/8

**4** a) 0,85   b) 0,6

**5** a) 35/100 = 0,35   b) 30/100 = 0,3

**6** a) 3/8   b) 1 7/8

**7** a) 0,75   b) 0,05

**8** 1,15 kg

---

# Moment 2 Tiondelar och hundradelar

**Stegring:** Blad 1 decimaltal till bråk via tiondelar och förläng till hundradelar (dagens grundblad, nivå 1-delen), välj talet som är lika mycket som några hundradelar → Blad 2 hundradelar som förkortas, förläng från tjugondelar och tjugofemtedelar, förkorta till hundradelar (nivå 2-delen) → Blad 3 lästal (meter och centimeter, liter och centiliter, kronor) → Blad 4 ökad svårighet (hitta felet som flerval, hur många hundradelar, förkorta och förläng, enklaste form i två steg).

## Blad 1A

**1** Skriv decimaltalet i bråkform [k1 Tiondelar & hundradelar grund N1 · MM 77, II G61] ‹bd-hundra:rakna›

a) 0,5 = ____

b) 0,3 = ____

c) 0,4 = ____

d) 0,7 = ____

**2** Förläng till hundradelar och skriv som decimaltal [k1 Tiondelar & hundradelar grund N1 · MM 87, II G62] ‹bd-forlang:rakna›

a) 3/4 = ____/100 = ____

b) 1/2 = ____/100 = ____

c) 1/5 = ____/100 = ____

d) 3/10 = ____/100 = ____

**3** Skriv talet i hundradelar [JJ 158, LL 1107, LL 1108 (blandat)] ‹bd-hundra:rakna›

a) 0,35 = __ hundradelar

b) 0,6 = __ hundradelar

c) 7 tiondelar = __ hundradelar

**4** Vilket tal i rutan är lika mycket som 7 hundradelar? [II G26, II B29, QQ 30] ‹bd-hundra:rakna›

A) 0,7   B) 70   C) 0,07   D) 7/10

## Blad 1B

**1** Skriv decimaltalet i bråkform [k1 Tiondelar & hundradelar grund N1 · MM 77, II G61] ‹bd-hundra:rakna›

a) 0,9 = ____

b) 0,1 = ____

c) 0,6 = ____

d) 0,8 = ____

**2** Förläng till hundradelar och skriv som decimaltal [k1 Tiondelar & hundradelar grund N1 · MM 87, II G62] ‹bd-forlang:rakna›

a) 1/4 = ____/100 = ____

b) 2/5 = ____/100 = ____

c) 4/5 = ____/100 = ____

d) 9/10 = ____/100 = ____

**3** Skriv talet i hundradelar [JJ 158, LL 1107, LL 1108 (blandat)] ‹bd-hundra:rakna›

a) 0,48 = __ hundradelar

b) 0,9 = __ hundradelar

c) 3 tiondelar = __ hundradelar

**4** Vilket tal i rutan är lika mycket som 4 hundradelar? [II G26, II B29, QQ 30] ‹bd-hundra:rakna›

A) 4/10   B) 0,04   C) 0,4   D) 40

### Facit Blad 1

**Blad 1A**

**1** a) 1/2   b) 3/10   c) 2/5   d) 7/10

**2** a) 75/100 = 0,75   b) 50/100 = 0,5   c) 20/100 = 0,2   d) 30/100 = 0,3

**3** a) 35   b) 60   c) 70

**4** C (0,07)

**Blad 1B**

**1** a) 9/10   b) 1/10   c) 3/5   d) 4/5

**2** a) 25/100 = 0,25   b) 40/100 = 0,4   c) 80/100 = 0,8   d) 90/100 = 0,9

**3** a) 48   b) 90   c) 30

**4** B (0,04)

## Blad 2A

**1** Skriv decimaltalet i bråkform [k1 Tiondelar & hundradelar grund N2 · MM 94] ‹bd-hundra:rakna›

a) 0,05 = ____

b) 0,12 = ____

c) 0,45 = ____

**2** Förläng till hundradelar och skriv som decimaltal [k1 Tiondelar & hundradelar grund N2 · MM 88, MM 92] ‹bd-forlang:rakna›

a) 1/20 = ____/100 = ____

b) 3/25 = ____/100 = ____

c) 7/10 = ____/100 = ____

**3** Förkorta till hundradelar och skriv som decimaltal [OO G69, OO G70, MM 90] ‹bd-forlang:rakna›

a) 8/200 = ____/100 = ____

b) 30/200 = ____/100 = ____

c) 42/600 = ____/100 = ____

**4** Skriv decimaltalet i bråkform och förläng bråket till hundradelar [MM 94 · OO G68 (blandat)]

a) 0,24 = ____ ‹bd-hundra:rakna›

b) 7/20 = ____/100 = ____ ‹bd-forlang:rakna›

## Blad 2B

**1** Skriv decimaltalet i bråkform [k1 Tiondelar & hundradelar grund N2 · MM 94] ‹bd-hundra:rakna›

a) 0,15 = ____

b) 0,08 = ____

c) 0,35 = ____

**2** Förläng till hundradelar och skriv som decimaltal [k1 Tiondelar & hundradelar grund N2 · MM 88, MM 92] ‹bd-forlang:rakna›

a) 9/20 = ____/100 = ____

b) 4/25 = ____/100 = ____

c) 3/50 = ____/100 = ____

**3** Förkorta till hundradelar och skriv som decimaltal [OO G69, OO G70, MM 90] ‹bd-forlang:rakna›

a) 6/200 = ____/100 = ____

b) 18/300 = ____/100 = ____

c) 90/500 = ____/100 = ____

**4** Skriv decimaltalet i bråkform och förläng bråket till hundradelar [MM 94 · OO G68 (blandat)]

a) 0,16 = ____ ‹bd-hundra:rakna›

b) 11/20 = ____/100 = ____ ‹bd-forlang:rakna›

### Facit Blad 2

**Blad 2A**

**1** a) 1/20   b) 3/25   c) 9/20

**2** a) 5/100 = 0,05   b) 12/100 = 0,12   c) 70/100 = 0,7

**3** a) 4/100 = 0,04   b) 15/100 = 0,15   c) 7/100 = 0,07

**4** a) 6/25   b) 35/100 = 0,35

**Blad 2B**

**1** a) 3/20   b) 2/25   c) 7/20

**2** a) 45/100 = 0,45   b) 16/100 = 0,16   c) 6/100 = 0,06

**3** a) 3/100 = 0,03   b) 6/100 = 0,06   c) 18/100 = 0,18

**4** a) 4/25   b) 55/100 = 0,55

## Blad 3A

**1** [HH 65, HH 66] ‹bd-hundra:rakna›

Ett längdhopp mäts till 4 m och 35 hundradels meter. Skriv längden som decimaltal.

**2** [II B26, QQ B35] ‹bd-hundra:rakna›

En penna är 0,14 m lång. Hur många hundradels meter är det? ____

**3** [II B27, QQ B36] ‹bd-forlang:rakna›

En flaska rymmer 3/4 liter. Hur många hundradels liter (centiliter) är det? ____ cl

**4** [OO G77] ‹bd-forlang:rakna›

Leo har sprungit 7/20 km. Skriv sträckan i kilometer som decimaltal.

**5** [MM R2:22] ‹bd-forlang:rakna›

Sara har 1/4 av en hundralapp kvar. Hur många kronor är det? ____ kr

## Blad 3B

**1** [HH 65, HH 66] ‹bd-hundra:rakna›

Ett längdhopp mäts till 3 m och 8 hundradels meter. Skriv längden som decimaltal.

**2** [II B26, QQ B35] ‹bd-hundra:rakna›

En sax är 0,27 m lång. Hur många hundradels meter är det? ____

**3** [II B27, QQ B36] ‹bd-forlang:rakna›

En flaska rymmer 2/5 liter. Hur många hundradels liter (centiliter) är det? ____ cl

**4** [OO G77] ‹bd-forlang:rakna›

Mia har sprungit 9/25 km. Skriv sträckan i kilometer som decimaltal.

**5** [MM R2:22] ‹bd-forlang:rakna›

Nils har 3/5 av en hundralapp kvar. Hur många kronor är det? ____ kr

### Facit Blad 3

**Blad 3A**

**1** 4,35 m

**2** 14

**3** 75

**4** 0,35 km

**5** 25

**Blad 3B**

**1** 3,08 m

**2** 27

**3** 40

**4** 0,36 km

**5** 60

## Blad 4A

**1** [MM 85 (hitta felet)] ‹bd-hundra:rakna›

Moa skrev 0,05 = 5/10. Vilket är det rätta bråket i enklaste form?

A) 1/2   B) 1/5   C) 1/20   D) 1/50

**2** Vilket tal ska stå i rutan? [JJ 158, MM 87]

a) 1,2 = __ hundradelar ‹bd-hundra:rakna›

b) 3/5 = ▢/100 ‹bd-forlang:rakna›

**3** Förkorta eller förläng till hundradelar och skriv som decimaltal [OO R26, QQ R28] ‹bd-forlang:rakna›

a) 13/20 = ____/100 = ____

b) 27/300 = ____/100 = ____

**4** Skriv decimaltalet som bråk i enklaste form [MM 94, OO R28] ‹bd-hundra:rakna›

a) 0,36 = ____

b) 0,85 = ____

## Blad 4B

**1** [MM 85 (hitta felet)] ‹bd-hundra:rakna›

Nils skrev 0,08 = 8/10. Vilket är det rätta bråket i enklaste form?

A) 4/5   B) 2/25   C) 1/8   D) 2/5

**2** Vilket tal ska stå i rutan? [JJ 158, MM 87]

a) 2,4 = __ hundradelar ‹bd-hundra:rakna›

b) 4/5 = ▢/100 ‹bd-forlang:rakna›

**3** Förkorta eller förläng till hundradelar och skriv som decimaltal [OO R26, QQ R28] ‹bd-forlang:rakna›

a) 17/25 = ____/100 = ____

b) 42/200 = ____/100 = ____

**4** Skriv decimaltalet som bråk i enklaste form [MM 94, OO R28] ‹bd-hundra:rakna›

a) 0,64 = ____

b) 0,55 = ____

### Facit Blad 4

**Blad 4A**

**1** C (1/20)

**2** a) 120   b) 60

**3** a) 65/100 = 0,65   b) 9/100 = 0,09

**4** a) 9/25   b) 17/20

**Blad 4B**

**1** B (2/25)

**2** a) 240   b) 80

**3** a) 68/100 = 0,68   b) 21/100 = 0,21

**4** a) 16/25   b) 11/20

---

## 6 Det som inte ingår i den här filen

- Test: ett "<momentet>, Test 1" per moment skrivs när bladen är godkända. Dagens test grundblad nivå 1 och 2 är underlaget.
- Metodträningen står i `k1-d4-metodtraning.md`.
- d4 har inget test ännu. Kontrollen i punkt 4 i ordern ("inga uttryck som redan finns … i testet") gäller därför bara bladen och metodträningen.

## 7 Kontroll med skript

Kontrollen är körd på v2 2026-12-09.

- Facit: alla 172 deluppgifter (v1:s 152 och 20 nya) är räknade om med exakta bråk. Skriptet läser uppgiften och räknar svaret: bråk = decimaltal = blandad form, förlängningen till nämnaren 100, svaret i enklaste form, luckorna och lästalen. Det räknar också tecknet i teckenrutan, sant eller falskt, ordningen, de två rätta bråken i välj ur ruta, flervalets enda rätta alternativ och tallinjens pilar (pilen står på ett streck, och decimaltalet är lika med bråket). Fel: inga. Som prov planterades tre fel i en kopia (ett tecken, ett sant/falskt och en ordning), och skriptet fann alla tre.
- Flerval: varje flerval har exakt ett rätt alternativ. "I enklaste form" kräver att bråket är förkortat. Välj ur ruta har exakt två rätta bråk.
- Nya uttryck mot bladen och metodträningen: 20 nya uttryck (jämförelser, påståenden, tallinjer, ordna, välj ur ruta). Inget av dem finns på v1:s blad (85 uttryck) eller i metodträningen (31 uttryck), varken med leden i samma ordning eller omvänd. Inget nytt uttryck upprepar ett annat i v2. Krockar: 0. Testet finns inte ännu (avsnitt 6).
- A mot B: samma antal deluppgifter och samma typer i varje uppgift. Utöver 0–10, 20, 25, 50 och 100 finns två tal i både A och B i samma uppgift. Båda är nämnare som står kvar från v1: 60 i M1 B4:5 (v1:s B4:4) och 200 i M2 B2:3. I de nya uppgifterna finns inga gemensamma tal.
- Löven: samma fyra som i v1 (`bd-vaxla:rakna`, `bd-tillbrak:rakna`, `bd-hundra:rakna`, `bd-forlang:rakna`), alla i K1_TAXONOMI.
