<!--
KÄLLA: innehållschatten 2026-12-23 (k2-d2-byta-form-k1-v2.md). Facit kontrollräknat av ramverkschatten 2026-12-23: 111 led med exakta bråk (blandad form, bråkform, decimalform), tidsomvandlingarna och luckraderna för hand. Fel: inga.
ÄNDRINGAR: inga.
PLACERING: doc/innehall/k2-d2-byta-form-k1.md
-->
# Kapitel 2 åk 7 – d2 Byta form, nytt format (k1-format, version 2)

Delkapitlet får k1:s momentsida. Ett moment per befintligt löv. Inget nytt löv. Beslut B (Joachim 2026-12-23).

**Stöd: Byta form.** Överst i d2 står en länk till k1 d4:s moment *Bråkform och decimalform* (bd-vaxla, bd-tillbrak). Länk, ingen kopia – samma upplägg som "Stöd: Byta form" i procenten.

**Räkna med former** (dagens tredje Öva-flik, loggas på brak-add/brak-sub) flyttar till d5 när d5 migreras. Den finns inte i denna fil.

## Beteckningar

- [förlaga] = bokuppgift som uppgiften följer. GG Modul 7, II Matte Direkt 7, OO Matte Direkt 7 (ny), PP Vektor 7, QQ Matte Direkt 7 Bonniers, RR Favorit 7.
- [dagens blad …] = uppgiften står ordagrant i dagens blad-k2-d2.js (flyttad).
- ____ = svarsruta. ☐ = lucka i en luckrad (som k1 d1 och d6). Rutans form står inom parentes (bladkärna b: formRuta blandad, brak, enklaste, decimal, exakt; valruta; lucka).
- Bråk skrivs t/n. Blandad form skrivs h t/n (heltalsrutan före det staplade bråket).

## Regler

- Sjuans metoder och svarsrader som i dagens d2. Blandad form: heltal + bråkdel i enklaste form. Bråkform: oäkta bråk i enklaste form.
- Metodnamnet står i uppgiftstexten på Blad 1.
- Ingen fritext. Inget flerval med flera rätta svar. Valrutan har ett rätt alternativ; felalternativen är vanliga elevfel.
- Avrundning: uppgiften säger hur svaret avrundas ("Avrunda till hundradelar"). Facit har ett svar.
- Grund först på varje blad (stegringsregeln), svårare sist.
- Facit är kontrollräknat med exakta bråk (Python Fraction).

## 1 Analys av böckerna

| Uppgiftstyp | Förlagor | Antal | Format |
|---|---|---|---|
| Bråkform → blandad form | GG 4007, 4008, 4013, 4023; II G9, B9; OO G10, B10, B11; PP 3110, 3121 | 13 | skriv blandad form |
| Blandad form → bråkform | GG 4009, 4010, 4014, 4022; II G8, B11; OO G9, B12, B13; PP 3109, 3120 | 13 | skriv bråk |
| Bråk i ord → blandad form | II D3; OO D3; QQ 7, D3 | 4 | skriv |
| Dela lika (pizzor) → blandad form | OO G13 | 1 | skriv |
| Saknad heltalsdel/täljare | OO D10d | 1 | lucka |
| Blandad form ↔ decimaltal | OO G74; OO U-Karta; PP 3222 | 3 | välj ur ruta / lucka / skriv |
| Bråk > 1 → decimalform, tabell bråk–blandad–decimal | PP 3112, 3113; OO G71 | 3 | skriv tal / tabell |
| Recept i blandad form → decimalform | OO B62 | 1 | skriv tal |
| Bråkdel av timme/dygn → minuter/timmar | II G44, G45, D15; OO B26, D5; QQ 43, 44, D6 | 8 | skriv tal |
| Kvart, tre kvart – minuter | QQ 37 | 1 | skriv tal |
| Rest av en tid (lektion) | II G46, D10; QQ 45 | 3 | skriv tal |

HH, JJ, KK, LL, MM och NN saknar bråkanalys. Typerna ovan är hämtade ur de sex analyserade böckerna.

## 2 Täckning

| Typ | Moment | Blad 1 | Blad 2 | Blad 3 | Test 1 |
|---|---|---|---|---|---|
| Bråkform → blandad form | 1 | uppg 1 | uppg 4 | uppg 1 | uppg 1, 3 |
| Välj ur ruta (bråkform/blandad form) | 1 | uppg 3 | – | – | – |
| Saknad heltalsdel/täljare (lucka) | 1 | – | – | uppg 4 | – |
| Blandad form → bråkform | 1 | uppg 2 | uppg 3 | uppg 2 | uppg 2 |
| Oäkta bråkdel → enklaste form | 1 | – | – | uppg 3 | – |
| Bråk i ord | 1 | – | uppg 4 | – | – |
| Dela lika | 1 | – | uppg 1 | – | – |
| Blandad form ↔ decimaltal | 2 | uppg 1, 2 | uppg 2–4 | uppg 3 | uppg 1, 2 |
| Välj ur ruta (blandad form/decimaltal) | 2 | uppg 4 | – | – | – |
| Bråk → blandad form och decimalform | 2 | uppg 3 | – | – | uppg 3 |
| Bråk > 1 → decimal (spiral från dagens flik) | 2 | – | – | uppg 1 | – |
| Avrunda till hundradelar (spiral från dagens flik) | 2 | – | – | uppg 2 | – |
| Recept/mått | 2 | – | uppg 1, 4 | – | – |
| Minuter → del av timme | 3 | uppg 1 | uppg 2 | – | uppg 1 |
| Del av timme → minuter | 3 | uppg 2 | uppg 1, 3, 4 | uppg 4 | uppg 2, 4 |
| Tid i decimalform | 3 | uppg 3 | – | uppg 2 | uppg 3 |
| Tid i blandad form, del av dygn | 3 | – | – | uppg 1, 3 | – |

Flyttat till d5: rest av en tid (II G46, QQ 45).

## 3 Moment, stegring och format

| Moment | Löv | Metodträning | Blad 1 Metod | Blad 2 Lästal | Blad 3 Svårare |
|---|---|---|---|---|---|
| Blandad form och bråkform | brak-blandad:rakna | blandadEngine (Färdighetsträningens "Blandad form", ko=brak-blandad) | metodrader | 4 lästal | nivå 2 / spiral |
| Decimaltal och blandad form | brak-blandad:dec-blandad | saknas (avvikelse 1) | metodrader | 4 lästal | nivå 2 / spiral |
| Tid i bråkform | brak-tid:rakna | tidBrakEngine (Färdighetsträningens "Tid i bråkform", ko=brak-tid) | metodrader | 4 lästal | nivå 2 / spiral |

# Moment 1 Blandad form och bråkform

Löv: brak-blandad:rakna. Metod: Dela täljaren med nämnaren (bråkform → blandad form). Gör om de hela till delar (blandad form → bråkform).

## Blad 1A

**1.** Dela täljaren med nämnaren. Skriv i blandad form. [dagens blad nivå 1; GG 4007, II G9, OO G10, PP 3110]
- a) 7/2 = ____
- b) 18/5 = ____
- c) 13/3 = ____
- d) 17/7 = ____

(Ruta: formRuta blandad)

**2.** Gör om de hela till delar. Skriv i bråkform. [dagens blad nivå 1; GG 4009, II G8, OO G9, PP 3109]
- a) 3 1/3 = ____
- b) 1 2/7 = ____
- c) 2 3/4 = ____
- d) 2 3/5 = ____

(Ruta: formRuta brak)

**3.** Välj det tal som är lika mycket. [II B8, B10; OO B12, B13]
- a) 11/4   2 3/4 / 3 1/4 / 2 1/4
- b) 4 2/7   30/7 / 6/7 / 42/7

(Ruta: valruta)

## Blad 1B

**1.** Dela täljaren med nämnaren. Skriv i blandad form. [dagens blad nivå 1; GG 4007, II G9, OO G10, PP 3110]
- a) 10/3 = ____
- b) 19/8 = ____
- c) 16/5 = ____
- d) 29/4 = ____

(Ruta: formRuta blandad)

**2.** Gör om de hela till delar. Skriv i bråkform. [dagens blad nivå 1; GG 4009, II G8, OO G9, PP 3109]
- a) 1 3/7 = ____
- b) 1 5/6 = ____
- c) 7 2/3 = ____
- d) 5 3/4 = ____

(Ruta: formRuta brak)

**3.** Välj det tal som är lika mycket. [II B8, B10; OO B12, B13]
- a) 13/6   2 1/6 / 3 1/6 / 2 1/3
- b) 3 4/9   31/9 / 7/9 / 12/9

(Ruta: valruta)

### Facit Blad 1

**Blad 1A**

**1.** Dela täljaren med nämnaren. Skriv i blandad form.
- a) 7/2 = 3 1/2
- b) 18/5 = 3 3/5
- c) 13/3 = 4 1/3
- d) 17/7 = 2 3/7

**2.** Gör om de hela till delar. Skriv i bråkform.
- a) 3 1/3 = 10/3
- b) 1 2/7 = 9/7
- c) 2 3/4 = 11/4
- d) 2 3/5 = 13/5

**3.** Välj det tal som är lika mycket.
- a) 2 3/4
- b) 30/7

**Blad 1B**

**1.** Dela täljaren med nämnaren. Skriv i blandad form.
- a) 10/3 = 3 1/3
- b) 19/8 = 2 3/8
- c) 16/5 = 3 1/5
- d) 29/4 = 7 1/4

**2.** Gör om de hela till delar. Skriv i bråkform.
- a) 1 3/7 = 10/7
- b) 1 5/6 = 11/6
- c) 7 2/3 = 23/3
- d) 5 3/4 = 23/4

**3.** Välj det tal som är lika mycket.
- a) 2 1/6
- b) 31/9

## Blad 2A

**1.** Sju pizzor delas lika mellan tre personer. Hur mycket pizza får var och en? Svara i blandad form. [OO G13]

Svar: ____  (formRuta blandad)

**2.** Ali har 9 halva äpplen. Hur många hela äpplen är det? Svara i blandad form. [II G11, OO G8]

Svar: ____  (formRuta blandad)

**3.** Ett rep är 2 3/4 meter långt. Hur många fjärdedels meter är repet? [OO R36, II G8]

Svar: ____  (formRuta exakt)

**4.** Skriv nitton femtedelar i blandad form. [II D3, OO D3, QQ 7]

Svar: ____  (formRuta blandad)

## Blad 2B

**1.** Elva pizzor delas lika mellan fyra personer. Hur mycket pizza får var och en? Svara i blandad form. [OO G13]

Svar: ____  (formRuta blandad)

**2.** Moa har 15 halva bullar. Hur många hela bullar är det? Svara i blandad form. [II G11, OO G8]

Svar: ____  (formRuta blandad)

**3.** Ett tyg är 3 2/5 meter långt. Hur många femtedels meter är tyget? [OO R36, II G8]

Svar: ____  (formRuta exakt)

**4.** Skriv tjugonio sjättedelar i blandad form. [II D3, OO D3, QQ 7]

Svar: ____  (formRuta blandad)

### Facit Blad 2

**Blad 2A**

**1.** Svar: 2 1/3

**2.** Svar: 4 1/2

**3.** Svar: 11

**4.** Svar: 3 4/5

**Blad 2B**

**1.** Svar: 2 3/4

**2.** Svar: 7 1/2

**3.** Svar: 17

**4.** Svar: 4 5/6

## Blad 3A

**1.** Skriv i blandad form. [dagens blad nivå 2; GG 4013, 4023]
- a) 31/5 = ____
- b) 48/7 = ____
- c) 34/3 = ____
- d) 62/9 = ____

(Ruta: formRuta blandad)

**2.** Skriv i bråkform. [dagens blad nivå 2; GG 4014, 4022]
- a) 13 1/4 = ____
- b) 16 2/5 = ____
- c) 11 3/11 = ____
- d) 19 1/3 = ____

(Ruta: formRuta brak)

**3.** Skriv i enklaste form. [dagens blad nivå 2; PP 3121]
- a) 2 7/6 = ____
- b) 7 8/5 = ____
- c) 5 9/7 = ____

(Ruta: formRuta blandad)

**4.** Skriv det tal som saknas i rutan. [OO D10d]
- a) 2 ☐/7 = 19/7
- b) ☐ 3/8 = 43/8
- c) 27/4 = ☐ 3/4

(Ruta: lucka)

## Blad 3B

**1.** Skriv i blandad form. [dagens blad nivå 2; GG 4013, 4023]
- a) 51/8 = ____
- b) 57/5 = ____
- c) 92/17 = ____
- d) 97/15 = ____

(Ruta: formRuta blandad)

**2.** Skriv i bråkform. [dagens blad nivå 2; GG 4014, 4022]
- a) 12 2/7 = ____
- b) 14 3/8 = ____
- c) 17 1/6 = ____
- d) 15 4/9 = ____

(Ruta: formRuta brak)

**3.** Skriv i enklaste form. [dagens blad nivå 2; PP 3121]
- a) 11 7/3 = ____
- b) 7 7/4 = ____
- c) 4 10/3 = ____

(Ruta: formRuta blandad)

**4.** Skriv det tal som saknas i rutan. [OO D10d]
- a) 3 ☐/7 = 26/7
- b) ☐ 5/9 = 32/9
- c) 37/6 = ☐ 1/6

(Ruta: lucka)

### Facit Blad 3

**Blad 3A**

**1.** Skriv i blandad form.
- a) 31/5 = 6 1/5
- b) 48/7 = 6 6/7
- c) 34/3 = 11 1/3
- d) 62/9 = 6 8/9

**2.** Skriv i bråkform.
- a) 13 1/4 = 53/4
- b) 16 2/5 = 82/5
- c) 11 3/11 = 124/11
- d) 19 1/3 = 58/3

**3.** Skriv i enklaste form.
- a) 2 7/6 = 3 1/6
- b) 7 8/5 = 8 3/5
- c) 5 9/7 = 6 2/7

**4.** Skriv det tal som saknas i rutan.
- a) 2 5/7 = 19/7  (☐ = 5)
- b) 5 3/8 = 43/8  (☐ = 5)
- c) 27/4 = 6 3/4  (☐ = 6)

**Blad 3B**

**1.** Skriv i blandad form.
- a) 51/8 = 6 3/8
- b) 57/5 = 11 2/5
- c) 92/17 = 5 7/17
- d) 97/15 = 6 7/15

**2.** Skriv i bråkform.
- a) 12 2/7 = 86/7
- b) 14 3/8 = 115/8
- c) 17 1/6 = 103/6
- d) 15 4/9 = 139/9

**3.** Skriv i enklaste form.
- a) 11 7/3 = 13 1/3
- b) 7 7/4 = 8 3/4
- c) 4 10/3 = 7 1/3

**4.** Skriv det tal som saknas i rutan.
- a) 3 5/7 = 26/7  (☐ = 5)
- b) 3 5/9 = 32/9  (☐ = 3)
- c) 37/6 = 6 1/6  (☐ = 6)

## Blandad form och bråkform, Test 1

**1.** Skriv i blandad form. [GG 4007, PP 3110]
- a) 22/5 = ____
- b) 25/6 = ____

(Ruta: formRuta blandad)

**2.** Skriv i bråkform. [GG 4009, PP 3109]
- a) 2 5/6 = ____
- b) 4 2/9 = ____

(Ruta: formRuta brak)

**3.** På bordet ligger 17 fjärdedels pizzor. Hur många hela pizzor är det? Svara i blandad form. [II G11, OO G8]

Svar: ____  (formRuta blandad)

### Facit Test 1

**1.** Skriv i blandad form.
- a) 22/5 = 4 2/5
- b) 25/6 = 4 1/6

**2.** Skriv i bråkform.
- a) 2 5/6 = 17/6
- b) 4 2/9 = 38/9

**3.** Svar: 4 1/4

## Metodträning

Befintlig drill: blandadEngine (Färdighetsträningens "Blandad form", ko=brak-blandad). Oförändrad.

# Moment 2 Decimaltal och blandad form

Löv: brak-blandad:dec-blandad. Metod: Heltalet står kvar. Decimaldelen blir ett bråk, och bråkdelen blir ett decimaltal.

## Blad 1A

**1.** Heltalet står kvar. Skriv decimaltalet i blandad form. [OO G74, PP 3222]
- a) 1,5 = ____
- b) 2,25 = ____
- c) 3,4 = ____
- d) 4,75 = ____

(Ruta: formRuta blandad)

**2.** Heltalet står kvar. Skriv talet i decimalform. [OO G74, OO B62]
- a) 1 3/10 = ____
- b) 3 7/10 = ____
- c) 5 1/2 = ____
- d) 2 3/20 = ____

(Ruta: formRuta decimal)

**3.** Skriv bråket i blandad form och i decimalform. [PP 3113, PP 3222, OO G71]
- a) 23/10 = ____ = ____
- b) 21/5 = ____ = ____

(Ruta: formRuta blandad, formRuta decimal)

**4.** Välj det tal som är lika mycket. [OO G74]
- a) 4,6   4 3/5 / 4 1/6 / 4 6/100
- b) 4 1/4   4,25 / 4,14 / 4,4

(Ruta: valruta)

## Blad 1B

**1.** Heltalet står kvar. Skriv decimaltalet i blandad form. [OO G74, PP 3222]
- a) 1,15 = ____
- b) 4,5 = ____
- c) 3,8 = ____
- d) 5,75 = ____

(Ruta: formRuta blandad)

**2.** Heltalet står kvar. Skriv talet i decimalform. [OO G74, OO B62]
- a) 1 3/4 = ____
- b) 4 9/10 = ____
- c) 2 1/2 = ____
- d) 3 7/20 = ____

(Ruta: formRuta decimal)

**3.** Skriv bråket i blandad form och i decimalform. [PP 3113, PP 3222, OO G71]
- a) 11/4 = ____ = ____
- b) 13/10 = ____ = ____

(Ruta: formRuta blandad, formRuta decimal)

**4.** Välj det tal som är lika mycket. [OO G74]
- a) 2,8   2 4/5 / 2 1/8 / 2 8/100
- b) 3 3/4   3,75 / 3,34 / 3,3

(Ruta: valruta)

### Facit Blad 1

**Blad 1A**

**1.** Heltalet står kvar. Skriv decimaltalet i blandad form.
- a) 1,5 = 1 1/2
- b) 2,25 = 2 1/4
- c) 3,4 = 3 2/5
- d) 4,75 = 4 3/4

**2.** Heltalet står kvar. Skriv talet i decimalform.
- a) 1 3/10 = 1,3
- b) 3 7/10 = 3,7
- c) 5 1/2 = 5,5
- d) 2 3/20 = 2,15

**3.** Skriv bråket i blandad form och i decimalform.
- a) 23/10 = 2 3/10 = 2,3
- b) 21/5 = 4 1/5 = 4,2

**4.** Välj det tal som är lika mycket.
- a) 4 3/5
- b) 4,25

**Blad 1B**

**1.** Heltalet står kvar. Skriv decimaltalet i blandad form.
- a) 1,15 = 1 3/20
- b) 4,5 = 4 1/2
- c) 3,8 = 3 4/5
- d) 5,75 = 5 3/4

**2.** Heltalet står kvar. Skriv talet i decimalform.
- a) 1 3/4 = 1,75
- b) 4 9/10 = 4,9
- c) 2 1/2 = 2,5
- d) 3 7/20 = 3,35

**3.** Skriv bråket i blandad form och i decimalform.
- a) 11/4 = 2 3/4 = 2,75
- b) 13/10 = 1 3/10 = 1,3

**4.** Välj det tal som är lika mycket.
- a) 2 4/5
- b) 3,75

## Blad 2A

**1.** Ett recept behöver 1 1/2 dl mjölk. Skriv mängden i decimalform. [OO B62]

Svar: ____ dl  (formRuta decimal)

**2.** Leo springer 2,75 km. Skriv sträckan i blandad form. [OO G74, PP 3222]

Svar: ____ km  (formRuta blandad)

**3.** En påse mjöl väger 3,2 kg. Skriv vikten i blandad form. [OO G74]

Svar: ____ kg  (formRuta blandad)

**4.** En kanna rymmer 4 3/4 liter. Skriv mängden i decimalform. [OO B62, PP 3113]

Svar: ____ liter  (formRuta decimal)

## Blad 2B

**1.** Ett recept behöver 2 1/2 dl grädde. Skriv mängden i decimalform. [OO B62]

Svar: ____ dl  (formRuta decimal)

**2.** Mia cyklar 6,25 km. Skriv sträckan i blandad form. [OO G74, PP 3222]

Svar: ____ km  (formRuta blandad)

**3.** En säck potatis väger 5,6 kg. Skriv vikten i blandad form. [OO G74]

Svar: ____ kg  (formRuta blandad)

**4.** En hink rymmer 7 1/4 liter. Skriv mängden i decimalform. [OO B62, PP 3113]

Svar: ____ liter  (formRuta decimal)

### Facit Blad 2

**Blad 2A**

**1.** Svar: 1,5 dl

**2.** Svar: 2 3/4 km

**3.** Svar: 3 1/5 kg

**4.** Svar: 4,75 liter

**Blad 2B**

**1.** Svar: 2,5 dl

**2.** Svar: 6 1/4 km

**3.** Svar: 5 3/5 kg

**4.** Svar: 7,25 liter

## Blad 3A

**1.** Skriv bråket som decimaltal. [dagens flik Bråk ↔ decimal, nivå 2; PP 3112]
- a) 9/8 = ____
- b) 11/8 = ____
- c) 9/5 = ____

(Ruta: formRuta decimal)

**2.** Skriv bråket som decimaltal. Avrunda till hundradelar. [dagens flik Bråk ↔ decimal, nivå 1–2; PP 3113]
- a) 1/3 ≈ ____
- b) 2/3 ≈ ____
- c) 10/3 ≈ ____
- d) 11/3 ≈ ____

(Ruta: formRuta decimal)

**3.** Heltalet står kvar. Skriv decimaltalet i blandad form. [OO U-Karta, PP 3222]
- a) 2,125 = ____
- b) 3,375 = ____
- c) 1,05 = ____

(Ruta: formRuta blandad)

## Blad 3B

**1.** Skriv bråket som decimaltal. [dagens flik Bråk ↔ decimal, nivå 2; PP 3112]
- a) 13/8 = ____
- b) 15/8 = ____
- c) 12/5 = ____

(Ruta: formRuta decimal)

**2.** Skriv bråket som decimaltal. Avrunda till hundradelar. [dagens flik Bråk ↔ decimal, nivå 1–2; PP 3113]
- a) 1/6 ≈ ____
- b) 5/6 ≈ ____
- c) 16/3 ≈ ____
- d) 14/3 ≈ ____

(Ruta: formRuta decimal)

**3.** Heltalet står kvar. Skriv decimaltalet i blandad form. [OO U-Karta, PP 3222]
- a) 4,625 = ____
- b) 2,875 = ____
- c) 3,04 = ____

(Ruta: formRuta blandad)

### Facit Blad 3

**Blad 3A**

**1.** Skriv bråket som decimaltal.
- a) 9/8 = 1,125
- b) 11/8 = 1,375
- c) 9/5 = 1,8

**2.** Skriv bråket som decimaltal. Avrunda till hundradelar.
- a) 1/3 ≈ 0,33
- b) 2/3 ≈ 0,67
- c) 10/3 ≈ 3,33
- d) 11/3 ≈ 3,67

**3.** Heltalet står kvar. Skriv decimaltalet i blandad form.
- a) 2,125 = 2 1/8
- b) 3,375 = 3 3/8
- c) 1,05 = 1 1/20

**Blad 3B**

**1.** Skriv bråket som decimaltal.
- a) 13/8 = 1,625
- b) 15/8 = 1,875
- c) 12/5 = 2,4

**2.** Skriv bråket som decimaltal. Avrunda till hundradelar.
- a) 1/6 ≈ 0,17
- b) 5/6 ≈ 0,83
- c) 16/3 ≈ 5,33
- d) 14/3 ≈ 4,67

**3.** Heltalet står kvar. Skriv decimaltalet i blandad form.
- a) 4,625 = 4 5/8
- b) 2,875 = 2 7/8
- c) 3,04 = 3 1/25

## Decimaltal och blandad form, Test 1

**1.** Skriv decimaltalet i blandad form. [OO G74]
- a) 5,5 = ____
- b) 3,6 = ____

(Ruta: formRuta blandad)

**2.** Skriv talet i decimalform. [OO G74]
- a) 3 1/4 = ____
- b) 6 3/5 = ____

(Ruta: formRuta decimal)

**3.** Skriv bråket i blandad form och i decimalform. [PP 3113]
- a) 15/4 = ____ = ____

(Ruta: formRuta blandad, formRuta decimal)

### Facit Test 1

**1.** Skriv decimaltalet i blandad form.
- a) 5,5 = 5 1/2
- b) 3,6 = 3 3/5

**2.** Skriv talet i decimalform.
- a) 3 1/4 = 3,25
- b) 6 3/5 = 6,6

**3.** Skriv bråket i blandad form och i decimalform.
- a) 15/4 = 3 3/4 = 3,75

## Metodträning

Ingen egen drill finns för brak-blandad:dec-blandad. Se avvikelse 1.

# Moment 3 Tid i bråkform

Löv: brak-tid:rakna. Metod: En timme är 60 minuter. Minuterna delat med 60 är delen av en timme.

## Blad 1A

**1.** En timme är 60 minuter. Hur stor del av en timme är det? Svara i enklaste form. [QQ 37, QQ 44, II G45]
- a) 30 minuter = ____
- b) 15 minuter = ____
- c) 20 minuter = ____
- d) 45 minuter = ____
- e) 10 minuter = ____

(Ruta: formRuta enklaste)

**2.** En timme är 60 minuter. Hur många minuter är det? [II G44, II G45, OO D5]
- a) 2/3 timme = ____ minuter
- b) 1/5 timme = ____ minuter
- c) 5/6 timme = ____ minuter

(Ruta: formRuta exakt)

**3.** Skriv tiden i timmar i decimalform. [QQ 44, OO B26]
- a) 18 minuter = ____ timmar
- b) 1 timme 45 minuter = ____ timmar
- c) 3 timmar 30 minuter = ____ timmar
- d) 2 timmar 6 minuter = ____ timmar

(Ruta: formRuta decimal)

## Blad 1B

**1.** En timme är 60 minuter. Hur stor del av en timme är det? Svara i enklaste form. [QQ 37, QQ 44, II G45]
- a) 6 minuter = ____
- b) 40 minuter = ____
- c) 12 minuter = ____
- d) 50 minuter = ____
- e) 5 minuter = ____

(Ruta: formRuta enklaste)

**2.** En timme är 60 minuter. Hur många minuter är det? [II G44, II G45, OO D5]
- a) 3/4 timme = ____ minuter
- b) 3/10 timme = ____ minuter
- c) 7/12 timme = ____ minuter

(Ruta: formRuta exakt)

**3.** Skriv tiden i timmar i decimalform. [QQ 44, OO B26]
- a) 9 minuter = ____ timmar
- b) 2 timmar 30 minuter = ____ timmar
- c) 24 minuter = ____ timmar
- d) 1 timme 3 minuter = ____ timmar

(Ruta: formRuta decimal)

### Facit Blad 1

**Blad 1A**

**1.** En timme är 60 minuter. Hur stor del av en timme är det? Svara i enklaste form.
- a) 30 minuter = 1/2
- b) 15 minuter = 1/4
- c) 20 minuter = 1/3
- d) 45 minuter = 3/4
- e) 10 minuter = 1/6

**2.** En timme är 60 minuter. Hur många minuter är det?
- a) 2/3 timme = 40 minuter
- b) 1/5 timme = 12 minuter
- c) 5/6 timme = 50 minuter

**3.** Skriv tiden i timmar i decimalform.
- a) 18 minuter = 0,3 timmar
- b) 1 timme 45 minuter = 1,75 timmar
- c) 3 timmar 30 minuter = 3,5 timmar
- d) 2 timmar 6 minuter = 2,1 timmar

**Blad 1B**

**1.** En timme är 60 minuter. Hur stor del av en timme är det? Svara i enklaste form.
- a) 6 minuter = 1/10
- b) 40 minuter = 2/3
- c) 12 minuter = 1/5
- d) 50 minuter = 5/6
- e) 5 minuter = 1/12

**2.** En timme är 60 minuter. Hur många minuter är det?
- a) 3/4 timme = 45 minuter
- b) 3/10 timme = 18 minuter
- c) 7/12 timme = 35 minuter

**3.** Skriv tiden i timmar i decimalform.
- a) 9 minuter = 0,15 timmar
- b) 2 timmar 30 minuter = 2,5 timmar
- c) 24 minuter = 0,4 timmar
- d) 1 timme 3 minuter = 1,05 timmar

## Blad 2A

**1.** En film är 1 1/2 timme lång. Hur många minuter är filmen? [II G44, QQ 44]

Svar: ____ minuter  (formRuta exakt)

**2.** Sara tränar i 40 minuter. Hur stor del av en timme tränar hon? Svara i enklaste form. [QQ 44, II G45]

Svar: ____  (formRuta enklaste)

**3.** Ett tåg kör i 2,5 timmar. Hur många minuter är det? [OO B26, QQ 44]

Svar: ____ minuter  (formRuta exakt)

**4.** En lektion är 3/4 timme. Hur många minuter är lektionen? [QQ 37, QQ 45]

Svar: ____ minuter  (formRuta exakt)

## Blad 2B

**1.** En konsert är 2 1/4 timme lång. Hur många minuter är konserten? [II G44, QQ 44]

Svar: ____ minuter  (formRuta exakt)

**2.** Omar läser i 25 minuter. Hur stor del av en timme läser han? Svara i enklaste form. [QQ 44, II G45]

Svar: ____  (formRuta enklaste)

**3.** En buss kör i 1,5 timmar. Hur många minuter är det? [OO B26, QQ 44]

Svar: ____ minuter  (formRuta exakt)

**4.** En match är 2/3 timme. Hur många minuter är matchen? [QQ 37, QQ 45]

Svar: ____ minuter  (formRuta exakt)

### Facit Blad 2

**Blad 2A**

**1.** Svar: 90 minuter

**2.** Svar: 2/3

**3.** Svar: 150 minuter

**4.** Svar: 45 minuter

**Blad 2B**

**1.** Svar: 135 minuter

**2.** Svar: 5/12

**3.** Svar: 90 minuter

**4.** Svar: 40 minuter

## Blad 3A

**1.** Ett dygn är 24 timmar. Hur många timmar är 1/3 av ett dygn? [QQ 43, OO B26, II G44]

Svar: ____ timmar  (formRuta exakt)

**2.** En arbetsdag är 7 timmar och 48 minuter. Skriv tiden i timmar i decimalform. [QQ 44, OO B26]

Svar: ____ timmar  (formRuta decimal)

**3.** Leo cyklar i 2 timmar och 20 minuter. Skriv tiden i timmar i blandad form. [II G45, OO D5]

Svar: ____ timmar  (formRuta blandad)

**4.** Hur många minuter är 1,2 timmar? [QQ 45, II G46]

Svar: ____ minuter  (formRuta exakt)

## Blad 3B

**1.** Ett dygn är 24 timmar. Hur många timmar är 3/8 av ett dygn? [QQ 43, OO B26, II G44]

Svar: ____ timmar  (formRuta exakt)

**2.** En resa tar 3 timmar och 36 minuter. Skriv tiden i timmar i decimalform. [QQ 44, OO B26]

Svar: ____ timmar  (formRuta decimal)

**3.** Mia springer i 1 timme och 40 minuter. Skriv tiden i timmar i blandad form. [II G45, OO D5]

Svar: ____ timmar  (formRuta blandad)

**4.** Hur många minuter är 2,3 timmar? [QQ 45, II G46]

Svar: ____ minuter  (formRuta exakt)

### Facit Blad 3

**Blad 3A**

**1.** Svar: 8 timmar

**2.** Svar: 7,8 timmar

**3.** Svar: 2 1/3 timmar

**4.** Svar: 72 minuter

**Blad 3B**

**1.** Svar: 9 timmar

**2.** Svar: 3,6 timmar

**3.** Svar: 1 2/3 timmar

**4.** Svar: 138 minuter

## Tid i bråkform, Test 1

**1.** Hur stor del av en timme är det? Svara i enklaste form. [QQ 44]
- a) 35 minuter = ____

(Ruta: formRuta enklaste)

**2.** Hur många minuter är det? [II G45]
- a) 4/5 timme = ____ minuter

(Ruta: formRuta exakt)

**3.** Skriv tiden i timmar i decimalform. [QQ 44]
- a) 1 timme 30 minuter = ____ timmar

(Ruta: formRuta decimal)

**4.** En bok tar 3 1/2 timme att läsa. Hur många minuter är det? [II G44]

Svar: ____ minuter  (formRuta exakt)

### Facit Test 1

**1.** Hur stor del av en timme är det? Svara i enklaste form.
- a) 35 minuter = 7/12

**2.** Hur många minuter är det?
- a) 4/5 timme = 48 minuter

**3.** Skriv tiden i timmar i decimalform.
- a) 1 timme 30 minuter = 1,5 timmar

**4.** Svar: 210 minuter

## Metodträning

Befintlig drill: tidBrakEngine (Färdighetsträningens "Tid i bråkform", ko=brak-tid). Oförändrad.

---

## Flyttat (ordagrant ur dagens blad-k2-d2.js)

| Var nu | Tal | Därifrån |
|---|---|---|
| Blandad form och bråkform, Blad 1A uppg 1a | 7/2 | flik Blandad form, nivå 1 |
| Blandad form och bråkform, Blad 1A uppg 1b | 18/5 | flik Blandad form, nivå 1 |
| Blandad form och bråkform, Blad 1A uppg 1c | 13/3 | flik Blandad form, nivå 1 |
| Blandad form och bråkform, Blad 1A uppg 1d | 17/7 | flik Blandad form, nivå 1 |
| Blandad form och bråkform, Blad 1A uppg 2a | 3 1/3 | flik Blandad form, nivå 1 |
| Blandad form och bråkform, Blad 1A uppg 2b | 1 2/7 | flik Blandad form, nivå 1 |
| Blandad form och bråkform, Blad 1A uppg 2c | 2 3/4 | flik Blandad form, nivå 1 |
| Blandad form och bråkform, Blad 1A uppg 2d | 2 3/5 | flik Blandad form, nivå 1 |
| Blandad form och bråkform, Blad 1B uppg 1a | 10/3 | flik Blandad form, nivå 1 |
| Blandad form och bråkform, Blad 1B uppg 1b | 19/8 | flik Blandad form, nivå 1 |
| Blandad form och bråkform, Blad 1B uppg 1c | 16/5 | flik Blandad form, nivå 1 |
| Blandad form och bråkform, Blad 1B uppg 1d | 29/4 | flik Blandad form, nivå 1 |
| Blandad form och bråkform, Blad 1B uppg 2a | 1 3/7 | flik Blandad form, nivå 1 |
| Blandad form och bråkform, Blad 1B uppg 2b | 1 5/6 | flik Blandad form, nivå 1 |
| Blandad form och bråkform, Blad 1B uppg 2c | 7 2/3 | flik Blandad form, nivå 1 |
| Blandad form och bråkform, Blad 1B uppg 2d | 5 3/4 | flik Blandad form, nivå 1 |
| Blandad form och bråkform, Blad 3A uppg 1a | 31/5 | flik Blandad form, nivå 2 |
| Blandad form och bråkform, Blad 3A uppg 1b | 48/7 | flik Blandad form, nivå 2 |
| Blandad form och bråkform, Blad 3A uppg 1c | 34/3 | flik Blandad form, nivå 2 |
| Blandad form och bråkform, Blad 3A uppg 1d | 62/9 | flik Blandad form, nivå 2 |
| Blandad form och bråkform, Blad 3A uppg 2a | 13 1/4 | flik Blandad form, nivå 2 |
| Blandad form och bråkform, Blad 3A uppg 2b | 16 2/5 | flik Blandad form, nivå 2 |
| Blandad form och bråkform, Blad 3A uppg 2c | 11 3/11 | flik Blandad form, nivå 2 |
| Blandad form och bråkform, Blad 3A uppg 2d | 19 1/3 | flik Blandad form, nivå 2 |
| Blandad form och bråkform, Blad 3A uppg 3a | 2 7/6 | flik Blandad form, nivå 2 |
| Blandad form och bråkform, Blad 3A uppg 3b | 7 8/5 | flik Blandad form, nivå 2 |
| Blandad form och bråkform, Blad 3A uppg 3c | 5 9/7 | flik Blandad form, nivå 2 |
| Blandad form och bråkform, Blad 3B uppg 1a | 51/8 | flik Blandad form, nivå 2 |
| Blandad form och bråkform, Blad 3B uppg 1b | 57/5 | flik Blandad form, nivå 2 |
| Blandad form och bråkform, Blad 3B uppg 1c | 92/17 | flik Blandad form, nivå 2 |
| Blandad form och bråkform, Blad 3B uppg 1d | 97/15 | flik Blandad form, nivå 2 |
| Blandad form och bråkform, Blad 3B uppg 2a | 12 2/7 | flik Blandad form, nivå 2 |
| Blandad form och bråkform, Blad 3B uppg 2b | 14 3/8 | flik Blandad form, nivå 2 |
| Blandad form och bråkform, Blad 3B uppg 2c | 17 1/6 | flik Blandad form, nivå 2 |
| Blandad form och bråkform, Blad 3B uppg 2d | 15 4/9 | flik Blandad form, nivå 2 |
| Blandad form och bråkform, Blad 3B uppg 3a | 11 7/3 | flik Blandad form, nivå 2 |
| Blandad form och bråkform, Blad 3B uppg 3b | 7 7/4 | flik Blandad form, nivå 2 |
| Blandad form och bråkform, Blad 3B uppg 3c | 4 10/3 | flik Blandad form, nivå 2 |
| Decimaltal och blandad form, Blad 3A uppg 1a | 9/8 | flik Bråk ↔ decimal, nivå 1–2 |
| Decimaltal och blandad form, Blad 3A uppg 1b | 11/8 | flik Bråk ↔ decimal, nivå 1–2 |
| Decimaltal och blandad form, Blad 3A uppg 1c | 9/5 | flik Bråk ↔ decimal, nivå 1–2 |
| Decimaltal och blandad form, Blad 3A uppg 2a | 1/3 | flik Bråk ↔ decimal, nivå 1–2 |
| Decimaltal och blandad form, Blad 3A uppg 2b | 2/3 | flik Bråk ↔ decimal, nivå 1–2 |
| Decimaltal och blandad form, Blad 3A uppg 2c | 10/3 | flik Bråk ↔ decimal, nivå 1–2 |
| Decimaltal och blandad form, Blad 3A uppg 2d | 11/3 | flik Bråk ↔ decimal, nivå 1–2 |

Flyttade deluppgifter: 45. Dagens blandad-pooler (BL1, BL2, BL2_ENKLASTE) är alla med, 38 tal.

Bråk ↔ decimal: alla tal i dagens flik finns redan i k1 d4 v2 utom 9/5 = 1,8 (bara decimaltalet finns där), 9/8, 11/8, 1/3, 2/3, 10/3 och 11/3. De sju ligger som spiraluppgift i Moment 2 Blad 3A uppg 1. Övriga tal nås via länken till k1 d4.

## Nytt

Nya deluppgifter: 117 av 162. Alla har förlaga i hakparentes. Inget är [författad].

## Avvikelser

1. **dec-blandad har ingen egen drill.** Beslut (a): ingen metodträning i Moment 2 tills vidare.
2. **Metodnamn i uppgiftstexten** (notering, godkänd). På Blad 1 står metoden före sjuans rubrik: "Dela täljaren med nämnaren.", "Gör om de hela till delar.", "Heltalet står kvar.", "En timme är 60 minuter."
3. **Tid i bråkform** omfattar även tid i decimalform och blandad form (notering, godkänd). Drillen tidBrakEngine övar bara minuter → bråk.
4. **Avrundning.** Beslut: ingen ny ruta. Spiraluppgiften är delad i två: exakta decimaltal (uppg 1) och "Avrunda till hundradelar." (uppg 2). Facit har ett svar, t.ex. 1/3 ≈ 0,33.
5. **Lucka och valruta.** Beslut: används. Luckraden (☐, som k1 d1 och d6) står i Moment 1 Blad 3 uppg 4. Valrutan (ett rätt alternativ) står i Moment 1 Blad 1 uppg 3 och Moment 2 Blad 1 uppg 4. Rest av en tid flyttar till d5.
6. **Tal i andra delkapitel med annan fråga** (notering, godkänd). 10/3 står två gånger: Moment 1 (dagens blandad-pool) och spiralen (dagens decimal-flik), båda flyttade ordagrant.
7. **Räkna med former** flyttar till d5 (notering, godkänd).
8. Bråkanalys saknas för HH, JJ, KK, LL, MM och NN (notering, godkänd).

## Ändrat i v2

- Moment 1 Blad 1A/1B: ny uppg 3, välj ur ruta [II B8, B10; OO B12, B13].
- Moment 1 Blad 3A/3B: ny uppg 4, luckrad [OO D10d].
- Moment 2 Blad 1A/1B: ny uppg 4, välj ur ruta [OO G74].
- Moment 2 Blad 3A/3B: uppg 1 delad i uppg 1 (exakt) och uppg 2 ("Avrunda till hundradelar."); gamla uppg 2 är nu uppg 3. Facit utan alternativsvar.
- Avvikelserna 1, 4 och 5 är markerade med beslut.

## Kontroll

162 deluppgifter. Varje svar omräknat med exakta bråk: fel inga. Valrutan: exakt ett alternativ har samma värde som talet. Luckraden: ifyllt tal ger lika värde på båda sidor. Dubbletter i filen: bara 10/3 (avvikelse 6). Krock mot dagens d2, k1 d4, plugg-brak och repprov sökt.
