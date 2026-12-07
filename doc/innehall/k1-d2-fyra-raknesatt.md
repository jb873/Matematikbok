<!-- KÄLLA: taluppfattningschatten, 2026-12-07, k1-d2-fyra-raknesatt-v3.md. Kontroll av ramverkschatten 2026-12-07. 222 räkneuppgifter kontrollerade med skript, inga fel. Avsnitt 4 godkänt; två multiplikationsmetoder enligt Joachim 2026-12-07. PLACERING: doc/innehall/k1-d2-fyra-raknesatt.md -->

---

<!-- KÄLLA: innehållschatten (Joachim 2026-12-07), ordern "Kapitel 1 åk 7 till nytt format, innehållet", delkapitel d2. Facit, flervalen och A mot B kontrollerade med skript (se avsnitt 7). PLACERING: doc/innehall/k1-d2-fyra-raknesatt.md -->

# Kapitel 1 åk 7 – d2 Fyra räknesätt, nytt format (v3)

**v3 (2026-12-07):** bara en rättad mening i avsnitt 5. Meningen om svarsformaten var kopierad från d1 och räknade upp fel format; nu står d2:s format. Inget annat ändrat.

**Ändringen i v2 (Joachim 2026-12-07):** avsnitt 4 punkt 1–4 godkända. Multiplikationen har två metoder i stället för en:
- **Dela upp i faktorer** (25 · 16 = 25 · 4 · 4 = 100 · 4) behåller lövet `mult-metoder:faktorer` och får egna uppgifter (M2 Blad 2 uppgift 2) och en egen bank.
- **Kompensationsmetoden** (19 · 6 = 20 · 6 − 1 · 6) blir ett nytt löv, `mult-metoder:kompensation`, efter dubbla och halvera. Dagens kompensationsuppgifter (M2 Blad 2 uppgift 4) loggar där.
- Ordningen i Moment 2 Blad 2 och i metodträningen: uppställning → talsorterna var för sig → dela upp i faktorer → dubbla och halvera → kompensationsmetoden → dubbelparentes.
- Till Code: lövet `mult-metoder:kompensation` finns inte i K1_TAXONOMI och ska läggas till (förälder `mult-metoder`). Dagens drill (`metod-mult.js`, scoreKey kompensation → faktorer) loggar i dag kompensation på `mult-metoder:faktorer`; den ska loggas på det nya lövet. Evidensen som redan finns på `faktorer` kommer alltså från kompensation.

Underlag: Codes inventering (`doc/k1-migrering-forslag.md`, d2), dagens blad i `js/motor/blad/blad-k1-d2.js` (BLAD_ADDSUB, BLAD_MULT, BLAD_DIV, BLAD_PRIO), sidans 24 lästal (`PROBLEM_BLAD_D2` i `ak7/k1/d2-fyraraknesatt/index.html`) och analyserna av de fotade sjuanböckerna. Matte Direkt-böckerna (II, OO, QQ) och Vektor (PP) har inte de fyra räknesätten i sina taluppfattningskapitel; där de har något står det under d1, d5–d7.

Bokkoder: KK Mondo 7 · MM Scala 7 · JJ Prio 7 · NN Matematikboken X (äldre) · GG Modul 7 · II Matte Direkt 7 (äldre) · OO Matte Direkt 7 (ny upplaga) · PP Vektor 7 · HH Matematik X (Liber) · LL Formula 7 · QQ Matte Direkt år 7 (Bonniers) · RR Favorit matematik 7.

Beteckningar som i d1: [k1 Addsub g3] = dagens blad och grupp, [k1 Problem B2:4] = sidans lästal (dess "Blad 2", nummer 4), [JJ 53] = förlaga i boken, ‹add-metoder:talsorterna› = lövet. "____" är en ruta, "__" en lucka i meningen. I mellanledsuppgifterna står en ruta per led; facit visar leden. Hakparentesen och lövet visas inte för eleven.

---

## 1 Analys av böckerna

### Addition och subtraktion

| Nr | Uppgiftstyp | Förlagor | Antal | Format |
|---|---|---|---|---|
| A1 | Begreppen term, summa och differens; summan/differensen av … | KK 22; MM B1.2:1, B1.2:2, 16; JJ 47; GG 1033, 1038; NN 38; LL 2001; RR 2:1, 2:13 | 11 | skriv tal / flerval |
| A2 | Huvudräkning med talsorterna var för sig | MM 8, 9, 10, 11, 14, 19, M2, M12; JJ 48, 49; LL 2029, 2030 | 12 | skriv tal |
| A3 | Välj metod och beräkna (addition och subtraktion, heltal och decimaltal) | KK 19, 20, 21, 24, 25, 26, 36, 37, 40, 41, 44; GG 1031, 1032, 1036, 1037, 1041, 1042, 1045, 1046, 1047; NN 28, 29, 30, 31, 33, 34; HH 124, 138; LL 2035, 2036, 2037, 2040, 2041 | 33 | skriv tal |
| A4 | Räknemetoderna i genomgången: flytta över, addition bakifrån, öka och minska lika | LL Räknemetoder addition och subtraktion (2029–2041); HH 141, 157; JJ 60, 62, 71 | 6 | skriv tal |
| A5 | Uppställning (även växling över nollor och olika många decimaler) | MM 38, 40, 42, 44; JJ 54, 55, 65, 67; RR 2:6, 2:11; NN 36, 37, 39 | 13 | skriv tal |
| A6 | Saknad term ur summa eller differens (rutan först eller sist) | MM 13, 17; JJ 50, 64; GG 1034, 1039, 1049, 1050, 1051, 1052, 1053; LL 2015, 2016, 2017; KK 39 | 15 | lucka |
| A7 | "Du vet att … – vad är då …" | JJ 53; LL 2010, 2011 | 3 | skriv tal |
| A8 | Summa och differens givna – vilka är talen | KK 23; JJ 70, 72; NN 47; k1 Addsub g1 | 4 | skriv tal |
| A9 | Givna siffror i rutor: största/minsta summa eller differens | KK 27, 33; MM 45, M10, M22, B1.2:3, B1.2:4; GG 1043, 1054, 1055; JJ 73; LL 2002, 2021 | 13 | välj / skriv tal |
| A10 | Flera termer med + och −, para ihop termer | KK 30, 31, 32; NN 73, 74, 75, 76, 77, 78, 79, 80, 81; LL 2031, 2032, 2033, 2034, 2038, 2039, 2042; MM M21 | 20 | skriv tal |
| A11 | Hitta felet (0,13 − 0,09 = 0,4, 45,8 + 8,25 = 12,83, fel uppställning) | JJ 52, 66; HH 148 | 3 | fritext |
| A12 | Lästal i ett steg (pris, ålder, temperatur, tider, sparande) | MM 39, 47, 48, 49, 50, 53, 54, M6, M7; JJ 56, 58, 61; GG 1035, 1040, 1044; NN 32, 35, 40, 42, 56, 57, 58, 59, 60; LL 2043, 2044, 2045, 2046, 2047 | 29 | skriv tal + enhet |
| A13 | Lästal i flera steg (konto, växel tillbaka, kvar efter köp) | MM 51, 52, M17; JJ 57, 68, 69, 76; NN 61, 62, 63, 65 | 11 | skriv tal + enhet |
| A14 | Tider i hundradelar och tusendelar (slalom, skeleton) | MM 55, 56; LL 2048, 2049; NN 70 | 5 | skriv tal |
| A15 | Överslagsräkning med + och − | MM 24, 25, 26, 27, 29, 30, 31, 32, 33, 34, 35, 36, 37, M18 | 14 | välj / skriv tal |
| A16 | Saknade siffror i en uppställning, kryptaritmer | KK 46; MM 41, 46; NN 46, 49, 51; HH 146 | 7 | lucka |
| A17 | Summan 1 + 2 + … + 100 (Gauss), summa av udda tal | GG G1.2, 1057; NN P11; KK 29, 34, 35 | 6 | skriv tal |
| A18 | Förklara hur du tänkte, ge tips om metod | KK 43; JJ RM2.3; HH 141, 157 | 4 | fritext |

### Multiplikation

| Nr | Uppgiftstyp | Förlagor | Antal | Format |
|---|---|---|---|---|
| M1 | Begreppen faktor och produkt; produkten av … | MM B1.3:1, 17, 59; JJ 77; HH 126; LL 2001; RR 2:1 | 7 | skriv tal / flerval |
| M2 | Välj metod och beräkna (heltal och decimaltal gånger heltal) | KK 48, 49, 52, 53, 54, 57, 58, TM10, TM11; GG 1061, 1062, 1063, 1071, 1072, 1081; NN 28, 29, 30; LL 2050; HH 125 | 20 | skriv tal |
| M3 | Talsorterna var för sig (6 · 146 = 600 + 240 + 36) | MM 7, 9, 14; LL Räknemetoder multiplikation | 4 | skriv tal |
| M4 | Dubbla och halvera, multiplicera med 5 via 10 | LL 2055, 2056, 2057; HH T1.5A; JJ 78, 92; MM 33 | 7 | skriv tal |
| M5 | Dela upp i faktorer (25 · 16 = 25 · 4 · 4), tre faktorer smart | JJ 78, S2.4; NN 119; GG 1082 | 4 | skriv tal |
| M5b | Kompensation och dela upp i termer (102 · 32 = 100 · 32 + 2 · 32, 99 · 57) | JJ 92; RR 14:22, 14:25, Fördjupning Huvudräkningsmetoder | 4 | skriv tal |
| M6 | Uppställning (ensiffrig faktor och båda faktorerna större än 10) | MM 48, 50, 51; JJ 83, 84, 97; RR 2:8 | 7 | skriv tal |
| M7 | Serier: 130 · 5, 13 · 5, 1,3 · 5 / "du vet att …" | LL 2051, 2052, 2053, 2054; KK 51, 56; JJ 80, 94, 103; GG 1070, G1.3; NN 120, 121 | 13 | skriv tal |
| M8 | Hitta faktorer som ger en produkt, tre faktorer med given produkt | KK 50, 55, B2; JJ 93; MM 18; GG 1064 | 6 | öppen / flerval |
| M9 | Sätt ut decimaltecknet | JJ 100; KK 66; MM 41 | 3 | skriv tal |
| M10 | Hitta felet (37 · 4) | JJ PRK-V1 | 1 | välj + fritext |
| M11 | Lästal i ett steg (vardag, per år, pris för flera) | KK 60, 61, TM14, TM15, TM16; MM 10, 16, 49, 68, 70; JJ 85, 87, 89, 91; GG 1065, 1076, 1077, 1079, 1080; LL 2058, 2059, 2060, 2061 | 23 | skriv tal + enhet |
| M12 | Lästal i flera steg (vinst, självförsörjning) | JJ 101, 102, 106; GG 1085, 1086, 1088, 1089, 1090; MM 74, 75, 76 | 11 | skriv tal + enhet |
| M13 | Välj räkneoperation eller uttryck till en situation | KK 47; JJ 79, 82; GG 1075 | 4 | flerval |
| M14 | Multiplikation med tal mellan 0 och 1, decimaltal gånger decimaltal | KK 104–121; JJ 108–134; GG 1151–1180; PP 1503–1529; NN 106, 107, 111; HH 167, 168 | 9 | skriv tal |
| M15 | Multiplikation med 10, 100 och 1000 | MM 20, 21, 22, 27, 28, 29, 31, 32; HH 127, 128, 139, 140 | 12 | skriv tal |
| M16 | Överslag i multiplikation | MM 35, 36, 37, 38, 39, 40, 42, 43, 44, 45, 46, 47 | 12 | välj / skriv tal |
| M17 | Förklara en huvudräkningsmetod | KK 59; JJ RM2.4; HH T1.5A | 3 | fritext |

### Division

| Nr | Uppgiftstyp | Förlagor | Antal | Format |
|---|---|---|---|---|
| D1 | Begreppen täljare, nämnare och kvot | MM B1.3:1, B1.3:2; RR 2:1, 2:3; LL 2001 | 5 | flerval / skriv tal |
| D2 | Välj metod och beräkna (bråkstreck) | KK 62, 63, 67, 68, 71, 72, TM12, TM13; GG 1066, 1067, 1068, 1073, 1074, 1083, 1084; HH 125, 171 | 17 | skriv tal |
| D3 | Kort division (ensiffrig nämnare, täljaren mindre än nämnaren, tvåsiffrig nämnare) | MM 56, 57, 60, 61, 64, 65; JJ 83, 84; RR 2:8, 2:11; LL 2063 | 11 | skriv tal |
| D4 | Divisionsalgoritmer (trappan, liggande stolen) | JJ HS1–HS4 | 4 | skriv tal |
| D5 | Samband multiplikation och division, "du vet att …", serier | LL 2024, 2025, 2026, 2027, 2064, 2065; KK 64; JJ 80 | 8 | skriv tal |
| D6 | Saknat tal i en division, räkna baklänges | MM 13, 62, 63, 66; PP 1506 | 5 | lucka / skriv tal |
| D7 | Halvera täljare och nämnare (96/16 = 48/8) | LL 2066; HH T1.6A | 2 | skriv tal |
| D8 | Placera decimaltecknet i kvoten | KK 66 | 1 | lucka |
| D9 | Lästal delningsdivision och innehållsdivision | KK 65, 69, 73, TM17; MM 58, 71, 72; JJ 88, 90; LL 2068, 2069, 2070, 2071 | 13 | skriv tal + enhet |
| D10 | Lästal där svaret avrundas uppåt (bussar, flaskor) | GG 1177, 1180; MM 34 | 3 | skriv tal |
| D11 | Produkt och kvot givna – vilka är talen | LL 2004, 2006; JJ 107 | 3 | skriv tal |
| D12 | Vilken nämnare ger störst kvot, ordna kvoter | MM B1.3:3; LL T2:1-4 | 2 | flerval |
| D13 | Delbarhetsregler | II R1, R2, R3; LL 2105 | 4 | ja/nej |
| D14 | Division med tal mellan 0 och 1 och med decimaltal i nämnaren | KK 105–118; NN 190–197; HH 172, 175, 176, 181, 183, 188; LL 2067; PP 1504, 1512 | 31 | skriv tal |
| D15 | Rättvis fördelning ur tabell, vilka tal kan ersätta x, y, z | KK 70, 74 | 2 | öppen |

### Prioriteringsregeln

| Nr | Uppgiftstyp | Förlagor | Antal | Format |
|---|---|---|---|---|
| P1 | Prioriteringsregeln utan parentes | JJ 163; HH 130, 132, 143, 153; RR 14:1, 14:2, 14:13 | 8 | skriv tal |
| P2 | Prioriteringsregeln med parentes och bråkstreck | JJ 164, 171, 173, 176; HH 131, 142, 153; RR 14:5, 14:10, 14:11, 14:17; LL 2144, 2145, 2146, 2147 | 15 | skriv tal |
| P3 | Prioriteringsregeln med decimaltal och tiopotenser (0,4 · 100 − 225 / 10) | HH 132d, 143d, 154 | 3 | skriv tal |
| P4 | Saknat tal i rutan | JJ 168, 174; LL 2148 | 3 | lucka |
| P5 | Vem har rätt, vad är misstaget (10 − 4 · 2, 16 − 3 · 4) | JJ S2.6, 167; HH 134, 158; LL 2143 | 5 | flerval + fritext |
| P6 | Sätt ut parenteser så att resultatet blir … | JJ 170, 175, 177; RR 14:19, 14:20 | 5 | skriv uttryck |
| P7 | Samma tal, olika parenteser | RR 14:14, 14:15 | 2 | skriv tal |
| P8 | Instruktion i ord → uttryck, teckna uttryck till lästal | JJ 169; RR 14:8, 14:9, 14:18; LL 2003 | 5 | skriv uttryck + tal |
| P9 | Vilket uttryck passar en situation, para ihop uttryck med samma värde | JJ 166, 172; LL 2146d, 2149 | 4 | välj / para ihop |
| P10 | Lästal med två räknesätt (motionsspår, inköp, varv kvar) | LL 2151, 2152, 2153, 2154; HH 145; JJ 169 | 6 | skriv tal |
| P11 | Räknelagarna: byt ordning, gruppera, tre faktorer smart | KK 30, 31, 32; GG 1082; NN 119; LL 2031, 2032, 2033, 2034; RR Exempel 6 | 10 | skriv tal |
| P12 | Distributiva lagen och bryta ut en faktor (93 · 67 + 7 · 67) | RR 14:22, 14:25, 14:26 | 3 | skriv tal |
| P13 | Prioriteringsregeln med potenser och negativa tal | RR 14:3, 14:4, 14:6, 14:16 | 4 | skriv tal |
| P14 | Fyra 4:or, uttryck med givet värde, tal i rutor så att = 100 | JJ 178, 179, RM2.6; RR 14:L; LL 2148 | 5 | öppen |
| P15 | Räknehändelse till uttryck, uttryck till ord | LL 2150; RR 14:12 | 2 | fritext |

## 2 Täckning

### 2.1 Böckernas typer

**Addition och subtraktion**

| Nr | Uppgiftstyp | Hamnar i, eller stryks med skäl |
|---|---|---|
| A1 | Begreppen term, summa och differens; summan/differensen av … | M1 B1:1, B2:1; metodträningens begreppslöv |
| A2 | Huvudräkning med talsorterna var för sig | M1 B1:3 (mellanled) |
| A3 | Välj metod och beräkna (addition och subtraktion, heltal och decimaltal) | M1 B1:7a, B2:7 |
| A4 | Räknemetoderna i genomgången: flytta över, addition bakifrån, öka och minska lika | M1 B1:4, B1:6, B2:4, B2:5 (mellanled) |
| A5 | Uppställning (även växling över nollor och olika många decimaler) | M1 B1:5, B2:3 |
| A6 | Saknad term ur summa eller differens (rutan först eller sist) | M1 B1:7b–d, B2:2, B2:6, B4:7 |
| A7 | "Du vet att … – vad är då …" | M1 B4:2 |
| A8 | Summa och differens givna – vilka är talen | M1 B1:2, B4:3 |
| A9 | Givna siffror i rutor: största/minsta summa eller differens | M1 B4:4 |
| A10 | Flera termer med + och −, para ihop termer | M1 B4:5 och M4 B1:3 (räknelagarna) |
| A11 | Hitta felet (0,13 − 0,09 = 0,4, 45,8 + 8,25 = 12,83, fel uppställning) | Fritexten stryks. Blir "Vilket är det rätta svaret?" som flerval: M1 B4:1. |
| A12 | Lästal i ett steg (pris, ålder, temperatur, tider, sparande) | M1 B3:1–12 |
| A13 | Lästal i flera steg (konto, växel tillbaka, kvar efter köp) | M1 B4:6 |
| A14 | Tider i hundradelar och tusendelar (slalom, skeleton) | flyttas till d1 Räkna i positionssystemet (Blad 3–4 har redan tider i tiondelar och hundradelar). |
| A15 | Överslagsräkning med + och − | flyttas till d8 Avrundning och överslagsräkning. |
| A16 | Saknade siffror i en uppställning, kryptaritmer | stryks: problemlösning med siffror, inget av bladens format bär en uppställning med luckor. |
| A17 | Summan 1 + 2 + … + 100 (Gauss), summa av udda tal | stryks: mönster (k3 Mönster). |
| A18 | Förklara hur du tänkte, ge tips om metod | stryks: fritext. Metoderna tränas med mellanled i stället. |

**Multiplikation**

| Nr | Uppgiftstyp | Hamnar i, eller stryks med skäl |
|---|---|---|
| M1 | Begreppen faktor och produkt; produkten av … | M2 B1:2; metodträningens begreppslöv |
| M2 | Välj metod och beräkna (heltal och decimaltal gånger heltal) | M2 B1:1, B1:5, B2:5 |
| M3 | Talsorterna var för sig (6 · 146 = 600 + 240 + 36) | M2 B1:3 (mellanled) |
| M4 | Dubbla och halvera, multiplicera med 5 via 10 | M2 B2:3 (mellanled) |
| M5 | Dela upp i faktorer (25 · 16 = 25 · 4 · 4), tre faktorer smart | M2 B2:2 (mellanled) |
| M5b | Kompensation och dela upp i termer (102 · 32 = 100 · 32 + 2 · 32, 99 · 57) | M2 B2:4 (kompensationsmetoden), B4:1 (dubbelparentes) |
| M6 | Uppställning (ensiffrig faktor och båda faktorerna större än 10) | M2 B1:4, B2:1 |
| M7 | Serier: 130 · 5, 13 · 5, 1,3 · 5 / "du vet att …" | M2 B2:5a, B4:6 |
| M8 | Hitta faktorer som ger en produkt, tre faktorer med given produkt | M2 B4:4 (rättas mot villkoret) |
| M9 | Sätt ut decimaltecknet | M2 B4:3 |
| M10 | Hitta felet (37 · 4) | Fritexten stryks. Blir "Vilket är det rätta svaret?": M2 B4:2. |
| M11 | Lästal i ett steg (vardag, per år, pris för flera) | M2 B3:1–7 |
| M12 | Lästal i flera steg (vinst, självförsörjning) | M2 B4:5 |
| M13 | Välj räkneoperation eller uttryck till en situation | M4 B2:4 (vilket uttryck har värdet) och M4 B3 (lästal med uttryck). |
| M14 | Multiplikation med tal mellan 0 och 1, decimaltal gånger decimaltal | flyttas till d6 Multiplikation med stora och små tal. |
| M15 | Multiplikation med 10, 100 och 1000 | flyttas till d5. |
| M16 | Överslag i multiplikation | flyttas till d8. |
| M17 | Förklara en huvudräkningsmetod | stryks: fritext. |

**Division**

| Nr | Uppgiftstyp | Hamnar i, eller stryks med skäl |
|---|---|---|
| D1 | Begreppen täljare, nämnare och kvot | M3 B1:2; metodträningens begreppslöv |
| D2 | Välj metod och beräkna (bråkstreck) | M3 B1:1, B1:5b, B2:4b |
| D3 | Kort division (ensiffrig nämnare, täljaren mindre än nämnaren, tvåsiffrig nämnare) | M3 B1:3, B1:4, B2:1–3 |
| D4 | Divisionsalgoritmer (trappan, liggande stolen) | M3 B4:1 (lång division) |
| D5 | Samband multiplikation och division, "du vet att …", serier | M3 B1:5a, B2:4a |
| D6 | Saknat tal i en division, räkna baklänges | M3 B2:4c, B4:3 |
| D7 | Halvera täljare och nämnare (96/16 = 48/8) | stryks i d2: ingen av dina metoder och inget löv. Kan bli metod i d7 om du vill. |
| D8 | Placera decimaltecknet i kvoten | M3 B4:2 (hitta felet med decimaltecknet) |
| D9 | Lästal delningsdivision och innehållsdivision | M3 B3:1–7 |
| D10 | Lästal där svaret avrundas uppåt (bussar, flaskor) | M3 B4:4 |
| D11 | Produkt och kvot givna – vilka är talen | M3 B4:5 |
| D12 | Vilken nämnare ger störst kvot, ordna kvoter | M3 B4:7 |
| D13 | Delbarhetsregler | M3 B1:5c (huvudtypen ligger i d1 Tals egenskaper) |
| D14 | Division med tal mellan 0 och 1 och med decimaltal i nämnaren | flyttas till d7 Division med stora och små tal. |
| D15 | Rättvis fördelning ur tabell, vilka tal kan ersätta x, y, z | stryks: öppna uppgifter utan entydigt svar. |

**Prioriteringsregeln**

| Nr | Uppgiftstyp | Hamnar i, eller stryks med skäl |
|---|---|---|
| P1 | Prioriteringsregeln utan parentes | M4 B1:1, B2:1 |
| P2 | Prioriteringsregeln med parentes och bråkstreck | M4 B1:2, B2:3 |
| P3 | Prioriteringsregeln med decimaltal och tiopotenser (0,4 · 100 − 225 / 10) | M4 B2:1 |
| P4 | Saknat tal i rutan | M4 B1:4, B4:5 |
| P5 | Vem har rätt, vad är misstaget (10 − 4 · 2, 16 − 3 · 4) | Fritexten stryks. Flerval: M4 B4:1, B4:4. |
| P6 | Sätt ut parenteser så att resultatet blir … | Blir flerval "Var ska parenteserna stå?": M4 B4:2. |
| P7 | Samma tal, olika parenteser | M4 B4:3 |
| P8 | Instruktion i ord → uttryck, teckna uttryck till lästal | M4 B2:4a, B3:1–6 |
| P9 | Vilket uttryck passar en situation, para ihop uttryck med samma värde | M4 B2:4b (vilket uttryck har värdet) |
| P10 | Lästal med två räknesätt (motionsspår, inköp, varv kvar) | M4 B3:1–6 |
| P11 | Räknelagarna: byt ordning, gruppera, tre faktorer smart | M4 B1:3 |
| P12 | Distributiva lagen och bryta ut en faktor (93 · 67 + 7 · 67) | M4 B2:2, B4:6 |
| P13 | Prioriteringsregeln med potenser och negativa tal | stryks i sjuan: potenser och negativa tal hör till åk 8 hos dig. |
| P14 | Fyra 4:or, uttryck med givet värde, tal i rutor så att = 100 | stryks: öppna uppgifter, kan bli d9 Fördjupning. |
| P15 | Räknehändelse till uttryck, uttryck till ord | stryks: fritext. |

### 2.2 Dagens k1-uppgifter

Alla fasta grupper och alla 24 lästal flyttas, ingen stryks. Variant A är dagens uppgifter ordagrant. d2 har inga B-varianter i dag, så alla B är nya tal i samma typer, ordning och antal. Det genererade additionsbladet och subtraktionens två slumpade grupper flyttas inte (B3); deras typer täcks av BLAD_ADDSUB:s författade grupper, som Code föreslog.

**Addition och subtraktion (BLAD_ADDSUB, i dag delat på två flikar)**

| Grupp | Hamnar i |
|---|---|
| g0 Beräkna (differensen och summan av 30 och 6) | M1 B1:1 |
| g1 Vilka tal? (dela upp 18, summa och differens) | M1 B1:2 |
| g2 Beräkna med uppställning, de två additionerna | M1 B1:5 |
| g2 Beräkna med uppställning, de två subtraktionerna | M1 B2:3 |
| g3 Talsorterna var för sig | M1 B1:3 |
| g4 Flytta över | M1 B1:4 |
| g5 Addition bakifrån | M1 B2:4 |
| g6 Flytta över (andra gruppen) | M1 B1:6 |
| g7 Öka och minska lika | M1 B2:5 |
| g8 Vilket tal saknas?, de fyra subtraktionerna | M1 B2:6 |
| g8 Vilket tal saknas?, de två additionerna | M1 B1:7b–c |

**Multiplikation (BLAD_MULT)**

| Grupp | Hamnar i |
|---|---|
| g1 Uppställning, ensiffrig faktor | M2 B1:4 |
| g2 Uppställning, båda faktorerna > 10 | M2 B2:1 |
| g3 Talsorterna var för sig | M2 B1:3 |
| g4 Dubbla och halvera | M2 B2:3 |

**Division (BLAD_DIV)**

| Grupp | Hamnar i |
|---|---|
| g1 Kort division | M3 B1:3 |
| g2 Kort division | M3 B1:4 |
| g3 Kort division | M3 B2:1 |
| g4 Kort division, täljaren mindre än nämnaren | M3 B2:2 |
| g5 Kort division, tvåsiffrig nämnare | M3 B2:3 |

**Prioriteringsregeln (BLAD_PRIO)**

| Grupp | Hamnar i |
|---|---|
| g1 | M4 B1:1 |
| g2 | M4 B1:2 |
| g3 | M4 B2:1 |

**Problemlösning (sidans PROBLEM_BLAD_D2, 24 lästal)**

| Grupp | Hamnar i |
|---|---|
| 12 lästal med + och − | M1 B3:1–12 |
| 7 lästal med · | M2 B3:1–7 |
| 4 lästal med / | M3 B3:1–4 |
| tvåstegstalet (pizzorna) | M3 B3:5 |

**Addition (genereras av genAddBlad) och Subtraktionens två slumpade grupper**

| Grupp | Hamnar i |
|---|---|
| genereras, ingen fast version | flyttas inte (beslut B3). Bladen skrivs i stället ur BLAD_ADDSUB:s författade grupper, som Code föreslog. |

### 2.3 Märkning

- **[k1 …]** = dagens uppgift. Bok-förlagor efter visar att typen också finns i böckerna.
- **[bokkod nr]** = ny uppgift efter bokens typ, med egna tal och sammanhang.
- **[författad]** används inte i d2: alla nya uppgifter har en förlaga i någon av böckerna eller i dagens drill.

## 3 Vad som kompletteras, breddas och fördjupas

**Kompletteras:**
- Ett additionsblad och ett subtraktionsblad som inte genereras: de skrivs av BLAD_ADDSUB:s grupper, och uppställningens två additioner flyttas till additionen (Codes punkt 2 och 5).
- B-varianter till alla blad (punkt 1).
- Fler lästal i division (punkt 3): två nya på Blad 3 och tre på Blad 4.
- Begreppen (term, summa, differens, faktor, produkt, täljare, nämnare, kvot) och tabellerna. Löven finns men har inga uppgifter på bladen i dag.
- Räknelagarna (kommutativa, associativa, distributiva) och samband mellan räknesätten. De har bara drillar i dag; nu har de uppgifter på bladen.
- Dela upp i faktorer (`mult-metoder:faktorer`), kompensationsmetoden (nytt löv `mult-metoder:kompensation`), dubbelparentes (`mult-metoder:termer`) och lång division (`div-metoder:lang`).

**Breddas:** "du vet att …" (sju böcker), summa och differens eller produkt och kvot givna, siffror i rutor, flera termer, lästal i två steg, avrunda uppåt i lästal.

**Fördjupas (Blad 4):** hitta felet som flerval (fyra moment), var ska parenteserna stå, samma tal med olika parenteser, decimaltecknet i svaret, baklänges, bryta ut en gemensam faktor.

**Blandade blad (punkt 4):** Division och Prioriteringsregeln är i dag ett blad per typ. Nu har varje blad flera typer och slutar med blandade uppgifter.

**Inte med i d2 (skäl i 2.1):** multiplikation och division med tal mellan 0 och 1 (d6, d7), med 10, 100 och 1000 (d5), överslag (d8), tider i hundradelar (d1), potenser och negativa tal i prioriteringsregeln (åk 8), kryptaritmer, Gauss summa, fritext.

**Löven:** alla 36 d2-löv har uppgifter på bladen och en gren i metodträningen.

**Beslut om multiplikationens metoder (2026-12-07):** se överst.

## 4 Ändringar i dagens elevtext (godkända av Joachim 2026-12-07)

1. **Bladens titlar och intron** följer inte med (B6). Rubriken på uppgiftssidan är momentets namn.
2. **Lästalen** står kvar ordagrant, också "*Svara i antal elever (st).*" i slutet. Sidans rubriker "Blad 1–4" försvinner, och talen fördelas på momenten efter räknesätt.
3. **Mellanleden** i flytta över, addition bakifrån och öka och minska lika står i dag inte i datan, men additionssidans egen vy visar dem (två rutor). Här står de i datan, med samma form som sidan: flytta över 59 + 35 = 60 + 34, addition bakifrån 116 − 73 = 27 + 16, öka och minska lika 638 − 396 = 642 − 400.
4. **Uppställningen i addition och subtraktion** står kvar som i dag: räkna på papper, svaret i rutan. Bladkärnans räkneyta finns bara för multiplikation.

## 5 Moment och blad

Fyra moment, som i Codes förslag, men med fyra blad var: metod, metod, lästal, ökad svårighet. Codes förslag hade ett blad per grupp (Multiplikation och Division), och då hade Blad 1 i Multiplikation bara uppställning. Här blandas grupperna så att inget blad har en enda typ. Metodbladen har en sorterad start med rubriker som namnger metoden och slutar med blandade uppgifter. Lästalen och Blad 4 har inga typrubriker.

Svarsformaten är bladkärnans befintliga: ruta (tal eller uttryck), lucka i meningen, flerval, ja/nej (valruta), mellanled (mellanled krävt), uppställning (räkneyta, multiplikation), staplat bråk (kort division), dela upp i termer, två tal, och lästal med uträkning, svar och enhet. Ingen fritext. Inget format saknas.

| Moment | Föreläsningar (dagens filmer) | Blad |
|---|---|---|
| Addition och subtraktion | Addition – uppställning, Addition – talsorterna var för sig, Addition – flytta över, Subtraktion – uppställning, Subtraktion – öka och minska lika, Subtraktion – addition bakifrån | 4 × A/B |
| Multiplikation | Multiplikation – uppställning, Multiplikation – talsorterna var för sig | 4 × A/B |
| Division | Division – kort division | 4 × A/B |
| Prioriteringsregeln | (ingen film i d2) | 4 × A/B |

---

# Moment 1 Addition och subtraktion

**Stegring:** Blad 1 addition (begreppen, sedan metoderna i tur och ordning: talsorterna var för sig, flytta över, uppställning; blandat sist) → Blad 2 subtraktion (begreppen, uppställning, addition bakifrån, öka och minska lika, saknat tal; blandat sist) → Blad 3 lästal med + och − blandade → Blad 4 ökad svårighet (hitta felet, "du vet att", summa och differens givna, siffror i rutor, flera termer, lästal i två steg, saknat tal i flera led).

## Blad 1A

**1** Beräkna [k1 Addsub g0 · GG 1033, GG 1038, LL 2001]

a) Differensen mellan 30 och 6 ____ ‹sub-begrepp:begrepp›

b) Summan av 30 och 6 ____ ‹add-begrepp:begrepp›

**2** Vilka tal? [k1 Addsub g1 · KK 22, JJ 70]

a) Dela upp 18 i två termer ‹add-begrepp:rakna›

b) Summan av två tal är 18 och differensen är 10. Vilka är talen? ‹add-begrepp:begrepp›

**3** Beräkna med talsorterna var för sig [k1 Addsub g3 · MM 8, LL 2029, KK 19] ‹add-metoder:talsorterna›

a) 245 + 378 = ____ = ____

b) 568 + 79 = ____ = ____

c) 14,5 + 3,9 = ____ = ____

**4** Beräkna med metoden flytta över [k1 Addsub g4 · LL 2029] ‹add-metoder:flytta-over›

a) 59 + 35 = ____ = ____

b) 198 + 467 = ____ = ____

c) 14,5 + 3,9 = ____ = ____

**5** Beräkna med uppställning [k1 Addsub g2 a, c · MM 38, JJ 54, RR 2:6] ‹add-metoder:uppstallning›

a) 419 + 145 = ____

b) 45,4 + 184,19 = ____

**6** Beräkna med metoden flytta över [k1 Addsub g6] ‹add-metoder:flytta-over›

a) 7,9 + 12,17 = ____ = ____

b) 16,9 + 29,2 = ____ = ____

c) 398 + 267 = ____ = ____

**7** [KK 19, GG 1031 · k1 Addsub g8 · LL 2015 (blandat)]

a) Välj metod och beräkna: 286 + 145 = ____ ‹add-rakna:rakna›

b) 407,8 + __ = 1659,3 ‹prio-samband:rakna›

c) __ + 302,9 = 1121,2 ‹prio-samband:rakna›

d) Summan är 10. Den ena termen är 2,5. Vilken är den andra termen? ____ ‹add-begrepp:begrepp›

## Blad 1B

**1** Beräkna [k1 Addsub g0 · GG 1033, GG 1038, LL 2001]

a) Differensen mellan 45 och 8 ____ ‹sub-begrepp:begrepp›

b) Summan av 45 och 8 ____ ‹add-begrepp:begrepp›

**2** Vilka tal? [k1 Addsub g1 · KK 22, JJ 70]

a) Dela upp 24 i två termer ‹add-begrepp:rakna›

b) Summan av två tal är 26 och differensen är 8. Vilka är talen? ‹add-begrepp:begrepp›

**3** Beräkna med talsorterna var för sig [k1 Addsub g3 · MM 8, LL 2029, KK 19] ‹add-metoder:talsorterna›

a) 356 + 247 = ____ = ____

b) 487 + 58 = ____ = ____

c) 23,6 + 4,8 = ____ = ____

**4** Beräkna med metoden flytta över [k1 Addsub g4 · LL 2029] ‹add-metoder:flytta-over›

a) 48 + 27 = ____ = ____

b) 297 + 356 = ____ = ____

c) 12,7 + 5,8 = ____ = ____

**5** Beräkna med uppställning [k1 Addsub g2 a, c · MM 38, JJ 54, RR 2:6] ‹add-metoder:uppstallning›

a) 538 + 276 = ____

b) 63,8 + 207,45 = ____

**6** Beräkna med metoden flytta över [k1 Addsub g6] ‹add-metoder:flytta-over›

a) 5,8 + 14,26 = ____ = ____

b) 18,7 + 26,5 = ____ = ____

c) 499 + 238 = ____ = ____

**7** [KK 19, GG 1031 · k1 Addsub g8 · LL 2015 (blandat)]

a) Välj metod och beräkna: 374 + 158 = ____ ‹add-rakna:rakna›

b) 512,6 + __ = 1438,2 ‹prio-samband:rakna›

c) __ + 415,7 = 1203,4 ‹prio-samband:rakna›

d) Summan är 10. Den ena termen är 3,25. Vilken är den andra termen? ____ ‹add-begrepp:begrepp›

### Facit Blad 1

**Blad 1A**

**1** a) 24   b) 36

**2** a) 2 tal med summan 18, inget av dem 18 (rättas mot villkoret)   b) 14 och 4

**3** a) 500 + 110 + 13 = 623   b) 500 + 130 + 17 = 647   c) 17 + 1,4 = 18,4

**4** a) 60 + 34 = 94   b) 200 + 465 = 665   c) 14,4 + 4 = 18,4

**5** a) 564   b) 229,59

**6** a) 8 + 12,07 = 20,07   b) 17 + 29,1 = 46,1   c) 400 + 265 = 665

**7** a) 431   b) 1251,5   c) 818,3   d) 7,5

**Blad 1B**

**1** a) 37   b) 53

**2** a) 2 tal med summan 24, inget av dem 24 (rättas mot villkoret)   b) 17 och 9

**3** a) 500 + 90 + 13 = 603   b) 400 + 130 + 15 = 545   c) 27 + 1,4 = 28,4

**4** a) 50 + 25 = 75   b) 300 + 353 = 653   c) 12,5 + 6 = 18,5

**5** a) 814   b) 271,25

**6** a) 6 + 14,06 = 20,06   b) 19 + 26,2 = 45,2   c) 500 + 237 = 737

**7** a) 532   b) 925,6   c) 787,7   d) 6,75

## Blad 2A

**1** Beräkna [GG 1038, JJ 47, LL 2001] ‹sub-begrepp:begrepp›

a) Differensen mellan 84 och 29 ____

b) Hur mycket större är 62 än 38? ____

**2** Vilket tal saknas? [MM B1.2:1, GG 1039] ‹sub-begrepp:rakna›

a) 63 = 40 + __

b) 100 = 64 + __

**3** Beräkna med uppställning [k1 Addsub g2 b, d · MM 40, MM 44] ‹sub-metoder:uppstallning›

a) 3838 − 1797 = ____

b) 6,7 − 3,62 = ____

c) 5003 − 2468 = ____

**4** Beräkna med metoden addition bakifrån [k1 Addsub g5 · LL 2036] ‹sub-metoder:bakifran›

a) 116 − 73 = ____ = ____

b) 268 − 198 = ____ = ____

c) 10,6 − 7,3 = ____ = ____

**5** Beräkna med metoden öka och minska lika [k1 Addsub g7 · LL 2037, HH 141, HH 157] ‹sub-metoder:okaminska›

a) 638 − 396 = ____ = ____

b) 704 − 488 = ____ = ____

c) 99,2 − 10,8 = ____ = ____

**6** Vilket tal saknas? [k1 Addsub g8 · GG 1049, GG 1050] ‹prio-samband:rakna›

a) 77,3 − __ = 57,7

b) __ − 66,5 = 57,9

c) 678,3 − __ = 59,7

d) __ − 706,5 = 157,9

**7** [KK 36, GG 1036, LL 2035 (blandat)] ‹sub-rakna:rakna›

a) Välj metod och beräkna: 92 − 47 = ____

b) Välj metod och beräkna: 5 − 1,4 = ____

c) Välj metod och beräkna: 1000 − 365 = ____

d) Välj metod och beräkna: 8,3 − 2,75 = ____

## Blad 2B

**1** Beräkna [GG 1038, JJ 47, LL 2001] ‹sub-begrepp:begrepp›

a) Differensen mellan 93 och 47 ____

b) Hur mycket större är 71 än 46? ____

**2** Vilket tal saknas? [MM B1.2:1, GG 1039] ‹sub-begrepp:rakna›

a) 87 = 50 + __

b) 100 = 58 + __

**3** Beräkna med uppställning [k1 Addsub g2 b, d · MM 40, MM 44] ‹sub-metoder:uppstallning›

a) 4726 − 2859 = ____

b) 8,4 − 5,73 = ____

c) 6002 − 3547 = ____

**4** Beräkna med metoden addition bakifrån [k1 Addsub g5 · LL 2036] ‹sub-metoder:bakifran›

a) 124 − 86 = ____ = ____

b) 352 − 297 = ____ = ____

c) 12,4 − 8,6 = ____ = ____

**5** Beräkna med metoden öka och minska lika [k1 Addsub g7 · LL 2037, HH 141, HH 157] ‹sub-metoder:okaminska›

a) 527 − 297 = ____ = ____

b) 812 − 395 = ____ = ____

c) 76,3 − 12,9 = ____ = ____

**6** Vilket tal saknas? [k1 Addsub g8 · GG 1049, GG 1050] ‹prio-samband:rakna›

a) 85,4 − __ = 46,8

b) __ − 54,7 = 68,3

c) 523,6 − __ = 87,9

d) __ − 615,8 = 246,7

**7** [KK 36, GG 1036, LL 2035 (blandat)] ‹sub-rakna:rakna›

a) Välj metod och beräkna: 83 − 37 = ____

b) Välj metod och beräkna: 7 − 2,6 = ____

c) Välj metod och beräkna: 1000 − 478 = ____

d) Välj metod och beräkna: 9,2 − 3,85 = ____

### Facit Blad 2

**Blad 2A**

**1** a) 55   b) 24

**2** a) 23   b) 36

**3** a) 2041   b) 3,08   c) 2535

**4** a) 27 + 16 = 43   b) 2 + 68 = 70   c) 0,7 + 2,6 = 3,3

**5** a) 642 − 400 = 242   b) 716 − 500 = 216   c) 99,4 − 11 = 88,4

**6** a) 19,6   b) 124,4   c) 618,6   d) 864,4

**7** a) 45   b) 3,6   c) 635   d) 5,55

**Blad 2B**

**1** a) 46   b) 25

**2** a) 37   b) 42

**3** a) 1867   b) 2,67   c) 2455

**4** a) 14 + 24 = 38   b) 3 + 52 = 55   c) 1,4 + 2,4 = 3,8

**5** a) 530 − 300 = 230   b) 817 − 400 = 417   c) 76,4 − 13 = 63,4

**6** a) 38,6   b) 123   c) 435,7   d) 862,5

**7** a) 46   b) 4,4   c) 522   d) 5,35

## Blad 3A

**1** [k1 Problem B1:1 · MM 39, GG 1035] ‹add-problem:problem›

På en skola går 128 elever i årskurs 7 och 115 elever i årskurs 8. Hur många elever är det tillsammans? *Svara i antal elever (st).*

**2** [k1 Problem B1:2 · NN 56] ‹sub-problem:problem›

En buss har 54 sittplatser. 37 av dem är upptagna. Hur många platser är lediga? *Svara i antal (st).*

**3** [k1 Problem B1:5 · JJ 56] ‹add-problem:problem›

Anna sparar 45 kr i januari och 68 kr i februari. Hur mycket har hon sparat totalt? *Svara i kronor (kr).*

**4** [k1 Problem B2:1 · NN 62] ‹sub-problem:problem›

Ett paket mjölk kostar 14 kr. Du betalar med en 50-lapp. Hur mycket får du tillbaka? *Svara i kronor (kr).*

**5** [k1 Problem B2:4 · MM 47] ‹add-problem:problem›

Ett bibliotek lånade ut 156 böcker på måndagen och 138 på tisdagen. Hur många böcker lånades ut totalt? *Svara i antal (st).*

**6** [k1 Problem B2:5 · MM 48] ‹sub-problem:problem›

En vattentank rymmer 200 liter. 85 liter har använts. Hur mycket vatten finns kvar? *Svara i liter (l).*

**7** [k1 Problem B3:2 · JJ 58] ‹add-problem:problem›

På en cykeltur åker Ali 17 km före lunch och 23 km efter lunch. Hur långt cyklar han totalt? *Svara i kilometer (km).*

**8** [k1 Problem B3:3 · NN 61] ‹sub-problem:problem›

En klass har 250 kr i klasskassan. De köper bollar för 175 kr. Hur mycket finns kvar? *Svara i kronor (kr).*

**9** [k1 Problem B3:6 · MM 49] ‹sub-problem:problem›

Ett flygplan flyger på 900 meters höjd och sjunker sedan 350 meter. På vilken höjd är planet nu? *Svara i meter (m).*

**10** [k1 Problem B4:1 · GG 1040] ‹add-problem:problem›

I en simhall simmar 34 barn och 28 vuxna. Hur många personer simmar totalt? *Svara i antal (st).*

**11** [k1 Problem B4:4 · MM 50] ‹sub-problem:problem›

Ett fullsatt tåg har 320 platser. Vid en station stiger 145 personer av. Hur många är kvar ombord? *Svara i antal (st).*

**12** [k1 Problem B4:5 · JJ 61] ‹add-problem:problem›

Elin läser 48 sidor på lördagen och 57 sidor på söndagen. Hur många sidor läser hon under helgen? *Svara i antal sidor (st).*

## Blad 3B

**1** [k1 Problem B1:1 · MM 39, GG 1035] ‹add-problem:problem›

På en skola går 137 elever i årskurs 8 och 124 elever i årskurs 9. Hur många elever är det tillsammans? *Svara i antal elever (st).*

**2** [k1 Problem B1:2 · NN 56] ‹sub-problem:problem›

En buss har 62 sittplatser. 48 av dem är upptagna. Hur många platser är lediga? *Svara i antal (st).*

**3** [k1 Problem B1:5 · JJ 56] ‹add-problem:problem›

Omar sparar 57 kr i mars och 76 kr i april. Hur mycket har han sparat totalt? *Svara i kronor (kr).*

**4** [k1 Problem B2:1 · NN 62] ‹sub-problem:problem›

En glass kostar 23 kr. Du betalar med en 100-lapp. Hur mycket får du tillbaka? *Svara i kronor (kr).*

**5** [k1 Problem B2:4 · MM 47] ‹add-problem:problem›

Ett bibliotek lånade ut 167 böcker på onsdagen och 149 på torsdagen. Hur många böcker lånades ut totalt? *Svara i antal (st).*

**6** [k1 Problem B2:5 · MM 48] ‹sub-problem:problem›

En vattentank rymmer 300 liter. 125 liter har använts. Hur mycket vatten finns kvar? *Svara i liter (l).*

**7** [k1 Problem B3:2 · JJ 58] ‹add-problem:problem›

På en cykeltur åker Lisa 19 km före lunch och 26 km efter lunch. Hur långt cyklar hon totalt? *Svara i kilometer (km).*

**8** [k1 Problem B3:3 · NN 61] ‹sub-problem:problem›

En klass har 300 kr i klasskassan. De köper spel för 185 kr. Hur mycket finns kvar? *Svara i kronor (kr).*

**9** [k1 Problem B3:6 · MM 49] ‹sub-problem:problem›

Ett flygplan flyger på 1200 meters höjd och sjunker sedan 450 meter. På vilken höjd är planet nu? *Svara i meter (m).*

**10** [k1 Problem B4:1 · GG 1040] ‹add-problem:problem›

I en simhall simmar 41 barn och 37 vuxna. Hur många personer simmar totalt? *Svara i antal (st).*

**11** [k1 Problem B4:4 · MM 50] ‹sub-problem:problem›

Ett fullsatt tåg har 410 platser. Vid en station stiger 165 personer av. Hur många är kvar ombord? *Svara i antal (st).*

**12** [k1 Problem B4:5 · JJ 61] ‹add-problem:problem›

Leo läser 63 sidor på lördagen och 49 sidor på söndagen. Hur många sidor läser han under helgen? *Svara i antal sidor (st).*

### Facit Blad 3

**Blad 3A**

**1** 243 st

**2** 17 st

**3** 113 kr

**4** 36 kr

**5** 294 st

**6** 115 l

**7** 40 km

**8** 75 kr

**9** 550 m

**10** 62 st

**11** 175 st

**12** 105 st

**Blad 3B**

**1** 261 st

**2** 14 st

**3** 133 kr

**4** 77 kr

**5** 316 st

**6** 175 l

**7** 45 km

**8** 115 kr

**9** 750 m

**10** 78 st

**11** 245 st

**12** 112 st

## Blad 4A

**1** [HH 148, JJ 52 (hitta felet)] ‹add-metoder:uppstallning›

Rasmus räknade 45,8 + 8,25 = 12,83. Vilket är det rätta svaret?

A) 53,05   B) 54,05   C) 12,83   D) 54,5

**2** Du vet att 89,8 + 8,79 = 98,59. Vad är då [LL 2010, JJ 53] ‹prio-samband:rakna›

a) 98,59 − 8,79 = ____

b) 98,59 − 89,8 = ____

c) 8,79 + 89,8 = ____

**3** [JJ 70, JJ 72, k1 Addsub g1] ‹add-begrepp:begrepp›

Summan av två tal är 50 och differensen är 12. Vilka är talen?

**4** Använd siffrorna 2, 5, 7 och 9 en gång var i ▢▢ − ▢▢. [LL 2021, MM 45, JJ 73] ‹sub-rakna:rakna›

a) Vilken är den största differensen du kan få? ____

b) Vilken är den minsta differensen som är större än 0? ____

**5** Beräkna. Räkna ihop de termer som är lätta att räkna ihop först. [NN 73, NN 78, LL 2038] ‹prio-lagar:kommutativa›

a) 48 − 17 + 52 − 33 = ____

b) 7,5 + 2,8 − 1,5 − 0,8 = ____

**6** [NN 61, MM 51] ‹sub-problem:problem›

Moa har 500 kr. Hon köper en bok för 189 kr och en penna för 27,50 kr. Hur mycket har hon kvar?

**7** Vilket tal saknas? [GG 1051, GG 1052, GG 1053] ‹prio-samband:rakna›

a) __ − 45 + 12 = 80

b) 250 − __ − 75 = 100

## Blad 4B

**1** [HH 148, JJ 52 (hitta felet)] ‹add-metoder:uppstallning›

Ida räknade 36,7 + 5,48 = 9,15. Vilket är det rätta svaret?

A) 41,18   B) 9,15   C) 42,18   D) 42,8

**2** Du vet att 67,4 + 5,86 = 73,26. Vad är då [LL 2010, JJ 53] ‹prio-samband:rakna›

a) 73,26 − 5,86 = ____

b) 73,26 − 67,4 = ____

c) 5,86 + 67,4 = ____

**3** [JJ 70, JJ 72, k1 Addsub g1] ‹add-begrepp:begrepp›

Summan av två tal är 64 och differensen är 18. Vilka är talen?

**4** Använd siffrorna 1, 4, 6 och 8 en gång var i ▢▢ − ▢▢. [LL 2021, MM 45, JJ 73] ‹sub-rakna:rakna›

a) Vilken är den största differensen du kan få? ____

b) Vilken är den minsta differensen som är större än 0? ____

**5** Beräkna. Räkna ihop de termer som är lätta att räkna ihop först. [NN 73, NN 78, LL 2038] ‹prio-lagar:kommutativa›

a) 71 − 24 + 29 − 16 = ____

b) 8,6 + 3,7 − 1,6 − 0,7 = ____

**6** [NN 61, MM 51] ‹sub-problem:problem›

Ali har 300 kr. Han köper en tröja för 145 kr och en mössa för 38,50 kr. Hur mycket har han kvar?

**7** Vilket tal saknas? [GG 1051, GG 1052, GG 1053] ‹prio-samband:rakna›

a) __ − 38 + 15 = 70

b) 400 − __ − 120 = 150

### Facit Blad 4

**Blad 4A**

**1** B

**2** a) 89,8   b) 8,79   c) 98,59

**3** 31 och 19

**4** a) 72   b) 13

**5** a) 50   b) 8

**6** 283,5 kr

**7** a) 113   b) 75

**Blad 4B**

**1** C

**2** a) 67,4   b) 5,86   c) 73,26

**3** 41 och 23

**4** a) 72   b) 13

**5** a) 60   b) 10

**6** 116,5 kr

**7** a) 93   b) 130

---

# Moment 2 Multiplikation

**Stegring:** Blad 1 tabellen och begreppen, talsorterna var för sig, uppställning med en ensiffrig faktor; blandat sist → Blad 2 uppställning när båda faktorerna är större än 10, dela upp i faktorer, dubbla och halvera, kompensationsmetoden; blandat sist → Blad 3 lästal → Blad 4 ökad svårighet (dubbelparentes, hitta felet, decimaltecknet, tre faktorer, två steg, "du vet att").

## Blad 1A

**1** Beräkna [KK 48, GG 1061] ‹mult-tabell:rakna›

a) 7 · 8 = ____

b) 9 · 6 = ____

c) 12 · 4 = ____

**2** [MM B1.3:1, JJ 77, LL 2001] ‹mult-begrepp:begrepp›

a) Beräkna produkten av 6 och 15. ____

b) 7 · __ = 63

**3** Beräkna med talsorterna var för sig [k1 Mult g3 · MM 7, LL Räknemetoder multiplikation] ‹mult-metoder:talsorterna›

a) 67 · 5 = ____ = ____

b) 346 · 4 = ____ = ____

c) 872 · 3 = ____ = ____

d) 2842 · 6 = ____ = ____

**4** Beräkna med uppställning [k1 Mult g1 · MM 48, JJ 83, RR 2:8] ‹mult-metoder:uppstallning›

a) 321 · 4 = ____

b) 6,24 · 2 = ____

c) 1,91 · 7 = ____

d) 0,283 · 3 = ____

**5** Välj metod och beräkna [KK 49, GG 1062, LL 2050 (blandat)]

a) 5 · 46 = ____ ‹mult-metoder:dubbla›

b) 4 · 2,3 = ____ ‹mult-metoder:talsorterna›

c) 3 · 1,07 = ____ ‹mult-metoder:talsorterna›

## Blad 1B

**1** Beräkna [KK 48, GG 1061] ‹mult-tabell:rakna›

a) 7 · 9 = ____

b) 8 · 4 = ____

c) 11 · 6 = ____

**2** [MM B1.3:1, JJ 77, LL 2001] ‹mult-begrepp:begrepp›

a) Beräkna produkten av 4 och 25. ____

b) 8 · __ = 56

**3** Beräkna med talsorterna var för sig [k1 Mult g3 · MM 7, LL Räknemetoder multiplikation] ‹mult-metoder:talsorterna›

a) 78 · 4 = ____ = ____

b) 257 · 3 = ____ = ____

c) 693 · 5 = ____ = ____

d) 3164 · 7 = ____ = ____

**4** Beräkna med uppställning [k1 Mult g1 · MM 48, JJ 83, RR 2:8] ‹mult-metoder:uppstallning›

a) 412 · 3 = ____

b) 5,36 · 2 = ____

c) 2,83 · 6 = ____

d) 0,174 · 4 = ____

**5** Välj metod och beräkna [KK 49, GG 1062, LL 2050 (blandat)]

a) 5 · 64 = ____ ‹mult-metoder:dubbla›

b) 3 · 4,2 = ____ ‹mult-metoder:talsorterna›

c) 4 · 2,06 = ____ ‹mult-metoder:talsorterna›

### Facit Blad 1

**Blad 1A**

**1** a) 56   b) 54   c) 48

**2** a) 90   b) 9

**3** a) 300 + 35 = 335   b) 1200 + 160 + 24 = 1384   c) 2400 + 210 + 6 = 2616   d) 12000 + 4800 + 240 + 12 = 17 052

**4** a) 1284   b) 12,48   c) 13,37   d) 0,849

**5** a) 230   b) 9,2   c) 3,21

**Blad 1B**

**1** a) 63   b) 32   c) 66

**2** a) 100   b) 7

**3** a) 280 + 32 = 312   b) 600 + 150 + 21 = 771   c) 3000 + 450 + 15 = 3465   d) 21000 + 700 + 420 + 28 = 22 148

**4** a) 1236   b) 10,72   c) 16,98   d) 0,696

**5** a) 320   b) 12,6   c) 8,24

## Blad 2A

**1** Beräkna med uppställning [k1 Mult g2 · MM 50, JJ 84] ‹mult-metoder:uppstallning-stora›

a) 67 · 23 = ____

b) 36 · 62 = ____

c) 348 · 52 = ____

d) 582 · 28 = ____

**2** Beräkna genom att dela upp i faktorer [JJ 78, JJ S2.4, NN 119] ‹mult-metoder:faktorer›

a) 25 · 24 = ____ = ____ = ____

b) 5 · 18 = ____ = ____ = ____

c) 15 · 8 = ____ = ____ = ____

**3** Beräkna med dubbla och halvera [k1 Mult g4 · LL 2055, LL 2056, HH T1.5A] ‹mult-metoder:dubbla›

a) 3 · 16 = ____ = ____

b) 5 · 28 = ____ = ____

c) 4 · 18 = ____ = ____

d) 6,8 · 5 = ____ = ____

e) 4,28 · 5 = ____ = ____

**4** Beräkna med kompensationsmetoden [RR 14:22, RR 14:25, JJ 78] ‹mult-metoder:kompensation›

a) 29 · 4 = ____ = ____ = ____

b) 21 · 8 = ____ = ____ = ____

c) 98 · 3 = ____ = ____ = ____

**5** [LL 2051, MM 9 · LL 2050 (blandat)]

a) Du vet att 13 · 5 = 65. Vad är då 1,3 · 5? ____ ‹prio-samband:rakna›

b) Välj metod och beräkna: 25 · 12 = ____ ‹mult-metoder:dubbla›

c) Välj metod och beräkna: 6 · 175 = ____ ‹mult-metoder:talsorterna›

## Blad 2B

**1** Beräkna med uppställning [k1 Mult g2 · MM 50, JJ 84] ‹mult-metoder:uppstallning-stora›

a) 58 · 34 = ____

b) 47 · 26 = ____

c) 263 · 43 = ____

d) 734 · 38 = ____

**2** Beräkna genom att dela upp i faktorer [JJ 78, JJ S2.4, NN 119] ‹mult-metoder:faktorer›

a) 50 · 14 = ____ = ____ = ____

b) 5 · 16 = ____ = ____ = ____

c) 35 · 4 = ____ = ____ = ____

**3** Beräkna med dubbla och halvera [k1 Mult g4 · LL 2055, LL 2056, HH T1.5A] ‹mult-metoder:dubbla›

a) 3 · 14 = ____ = ____

b) 5 · 36 = ____ = ____

c) 4 · 22 = ____ = ____

d) 7,4 · 5 = ____ = ____

e) 6,42 · 5 = ____ = ____

**4** Beräkna med kompensationsmetoden [RR 14:22, RR 14:25, JJ 78] ‹mult-metoder:kompensation›

a) 39 · 3 = ____ = ____ = ____

b) 51 · 6 = ____ = ____ = ____

c) 99 · 4 = ____ = ____ = ____

**5** [LL 2051, MM 9 · LL 2050 (blandat)]

a) Du vet att 17 · 4 = 68. Vad är då 1,7 · 4? ____ ‹prio-samband:rakna›

b) Välj metod och beräkna: 5 · 48 = ____ ‹mult-metoder:dubbla›

c) Välj metod och beräkna: 7 · 165 = ____ ‹mult-metoder:talsorterna›

### Facit Blad 2

**Blad 2A**

**1** a) 1541   b) 2232   c) 18 096   d) 16 296

**2** a) 25 · 4 · 6 = 100 · 6 = 600   b) 5 · 2 · 9 = 10 · 9 = 90   c) 15 · 2 · 4 = 30 · 4 = 120

**3** a) 6 · 8 = 48   b) 10 · 14 = 140   c) 8 · 9 = 72   d) 3,4 · 10 = 34   e) 2,14 · 10 = 21,4

**4** a) 30 · 4 − 1 · 4 = 120 − 4 = 116   b) 20 · 8 + 1 · 8 = 160 + 8 = 168   c) 100 · 3 − 2 · 3 = 300 − 6 = 294

**5** a) 6,5   b) 300   c) 1050

**Blad 2B**

**1** a) 1972   b) 1222   c) 11 309   d) 27 892

**2** a) 50 · 2 · 7 = 100 · 7 = 700   b) 5 · 2 · 8 = 10 · 8 = 80   c) 35 · 2 · 2 = 70 · 2 = 140

**3** a) 6 · 7 = 42   b) 10 · 18 = 180   c) 8 · 11 = 88   d) 3,7 · 10 = 37   e) 3,21 · 10 = 32,1

**4** a) 40 · 3 − 1 · 3 = 120 − 3 = 117   b) 50 · 6 + 1 · 6 = 300 + 6 = 306   c) 100 · 4 − 1 · 4 = 400 − 4 = 396

**5** a) 6,8   b) 240   c) 1155

## Blad 3A

**1** [k1 Problem B1:3 · KK 60] ‹mult-problem:problem›

En kartong rymmer 8 burkar. Hur många burkar är det i 7 kartonger? *Svara i antal burkar (st).*

**2** [k1 Problem B1:6 · GG 1080] ‹mult-problem:problem›

Ett lag tränar 3 gånger i veckan, 90 minuter varje gång. Hur många minuter tränar de på en vecka? *Svara i minuter (min).*

**3** [k1 Problem B2:2 · JJ 85] ‹mult-problem:problem›

I en biosalong finns 12 rader med 9 stolar i varje. Hur många stolar finns det? *Svara i antal stolar (st).*

**4** [k1 Problem B3:1 · JJ 89] ‹mult-problem:problem›

En godispåse innehåller 6 kolor. Hur många kolor är det i 9 påsar? *Svara i antal (st).*

**5** [k1 Problem B3:5 · MM 10] ‹mult-problem:problem›

En förpackning väger 250 gram. Hur mycket väger 4 förpackningar? *Svara i gram (g).*

**6** [k1 Problem B4:3 · JJ 87] ‹mult-problem:problem›

En affär säljer läsk i backar med 24 flaskor. Hur många flaskor är det i 5 backar? *Svara i antal flaskor (st).*

**7** [k1 Problem B4:6 · KK 61] ‹mult-problem:problem›

Varje elev behöver 3 pennor. Hur många pennor behövs till 25 elever? *Svara i antal (st).*

## Blad 3B

**1** [k1 Problem B1:3 · KK 60] ‹mult-problem:problem›

En kartong rymmer 12 burkar. Hur många burkar är det i 7 kartonger? *Svara i antal burkar (st).*

**2** [k1 Problem B1:6 · GG 1080] ‹mult-problem:problem›

Ett lag tränar 4 gånger i veckan, 75 minuter varje gång. Hur många minuter tränar de på en vecka? *Svara i minuter (min).*

**3** [k1 Problem B2:2 · JJ 85] ‹mult-problem:problem›

I en aula finns 14 rader med 8 stolar i varje. Hur många stolar finns det? *Svara i antal stolar (st).*

**4** [k1 Problem B3:1 · JJ 89] ‹mult-problem:problem›

En godispåse innehåller 8 kolor. Hur många kolor är det i 7 påsar? *Svara i antal (st).*

**5** [k1 Problem B3:5 · MM 10] ‹mult-problem:problem›

En förpackning väger 350 gram. Hur mycket väger 3 förpackningar? *Svara i gram (g).*

**6** [k1 Problem B4:3 · JJ 87] ‹mult-problem:problem›

En affär säljer vatten i backar med 12 flaskor. Hur många flaskor är det i 9 backar? *Svara i antal flaskor (st).*

**7** [k1 Problem B4:6 · KK 61] ‹mult-problem:problem›

Varje elev behöver 4 suddgummin. Hur många suddgummin behövs till 28 elever? *Svara i antal (st).*

### Facit Blad 3

**Blad 3A**

**1** 56 st

**2** 270 min

**3** 108 st

**4** 54 st

**5** 1000 g

**6** 120 st

**7** 75 st

**Blad 3B**

**1** 84 st

**2** 300 min

**3** 112 st

**4** 56 st

**5** 1050 g

**6** 108 st

**7** 112 st

## Blad 4A

**1** Beräkna med dubbelparentes [RR 14:22 · dagens drill (metod-mult.js, dubbelparentes)] ‹mult-metoder:termer›

a) 21 · 19 = ____ = ____ = ____

b) 31 · 29 = ____ = ____ = ____

**2** [JJ PRK-V1, JJ 52 (hitta felet)] ‹mult-metoder:talsorterna›

Noah räknade 37 · 4 = 128. Vilket är det rätta svaret?

A) 128   B) 1228   C) 148   D) 154

**3** Sätt ut decimaltecknet i svaret [JJ 100, KK 66, MM 41] ‹mult-metoder:uppstallning›

a) 3,6 · 7 = ____  (siffrorna i svaret är 2 5 2)

b) 0,45 · 8 = ____  (siffrorna i svaret är 3 6)

**4** [JJ 93, MM 18] ‹mult-begrepp:rakna›

Skriv 36 som en produkt av tre faktorer som alla är större än 1. ____

**5** [JJ 101, GG 1085] ‹mult-problem:problem›

Klassen säljer 48 korvar för 15 kr styck. Korvarna kostade 360 kr att köpa in. Hur stor blir vinsten?

**6** Du vet att 24 · 15 = 360. Vad är då [KK 51, NN 120, HH 191]

a) 24 · 16 = ____ ‹prio-lagar:distributiva›

b) 12 · 15 = ____ ‹mult-metoder:dubbla›

c) 24 · 1,5 = ____ ‹prio-samband:rakna›

## Blad 4B

**1** Beräkna med dubbelparentes [RR 14:22 · dagens drill (metod-mult.js, dubbelparentes)] ‹mult-metoder:termer›

a) 41 · 39 = ____ = ____ = ____

b) 22 · 18 = ____ = ____ = ____

**2** [JJ PRK-V1, JJ 52 (hitta felet)] ‹mult-metoder:talsorterna›

Elin räknade 46 · 3 = 1218. Vilket är det rätta svaret?

A) 1218   B) 134   C) 118   D) 138

**3** Sätt ut decimaltecknet i svaret [JJ 100, KK 66, MM 41] ‹mult-metoder:uppstallning›

a) 4,7 · 6 = ____  (siffrorna i svaret är 2 8 2)

b) 0,35 · 6 = ____  (siffrorna i svaret är 2 1)

**4** [JJ 93, MM 18] ‹mult-begrepp:rakna›

Skriv 42 som en produkt av tre faktorer som alla är större än 1. ____

**5** [JJ 101, GG 1085] ‹mult-problem:problem›

Klassen säljer 36 bullar för 12 kr styck. Bullarna kostade 180 kr att köpa in. Hur stor blir vinsten?

**6** Du vet att 18 · 25 = 450. Vad är då [KK 51, NN 120, HH 191]

a) 18 · 26 = ____ ‹prio-lagar:distributiva›

b) 9 · 25 = ____ ‹mult-metoder:dubbla›

c) 18 · 2,5 = ____ ‹prio-samband:rakna›

### Facit Blad 4

**Blad 4A**

**1** a) (20 + 1) · (20 − 1) = 400 − 20 + 20 − 1 = 399   b) (30 + 1) · (30 − 1) = 900 − 30 + 30 − 1 = 899

**2** C

**3** a) 25,2   b) 3,6

**4** tre faktorer ≥ 2 med produkten 36, t.ex. 2 · 2 · 9 eller 2 · 3 · 6 eller 3 · 3 · 4 (rättas mot villkoret)

**5** 360 kr

**6** a) 384   b) 180   c) 36

**Blad 4B**

**1** a) (40 + 1) · (40 − 1) = 1600 − 40 + 40 − 1 = 1599   b) (20 + 2) · (20 − 2) = 400 − 40 + 40 − 4 = 396

**2** D

**3** a) 28,2   b) 2,1

**4** tre faktorer ≥ 2 med produkten 42, alltså 2 · 3 · 7 (rättas mot villkoret)

**5** 252 kr

**6** a) 468   b) 225   c) 45

---

# Moment 3 Division

**Stegring:** Blad 1 tabellen och begreppen, kort division med heltalskvot och en decimal; blandat sist → Blad 2 kort division där kvoten får fler decimaler, täljaren är mindre än nämnaren och nämnaren är tvåsiffrig; blandat sist → Blad 3 lästal → Blad 4 ökad svårighet (lång division, hitta felet, baklänges, avrunda uppåt, produkt och kvot givna, två steg, jämföra kvoter).

## Blad 1A

**1** Beräkna [KK 62, GG 1066] ‹div-tabell:rakna›

a) 56 / 7 = ____  (staplat bråk)

b) 63 / 9 = ____  (staplat bråk)

c) 54 / 6 = ____  (staplat bråk)

**2** [MM B1.3:2, RR 2:1, LL 2001] ‹div-begrepp:begrepp›

a) Vad kallas 5 i 45 / 9 = 5?

A) täljare   B) nämnare   C) kvot

b) Beräkna kvoten av 84 och 4. ____

**3** Kort division [k1 Div g1 · MM 56, JJ 83] ‹div-metoder:kort›

a) 84,6 / 3 = ____  (staplat bråk)

b) 96 / 2 = ____  (staplat bråk)

c) 8,72 / 4 = ____  (staplat bråk)

d) 935 / 5 = ____  (staplat bråk)

**4** Kort division [k1 Div g2 · MM 57] ‹div-metoder:kort›

a) 24,5 / 5 = ____  (staplat bråk)

b) 13,2 / 6 = ____  (staplat bråk)

c) 4096 / 8 = ____  (staplat bråk)

d) 4,212 / 9 = ____  (staplat bråk)

**5** [LL 2024, KK 64 · LL 2064 · II R2, LL 2105 (blandat)]

a) Du vet att 8 · 12 = 96. Vad är då 96 / 8? ____ ‹prio-samband:rakna›

b) Beräkna med kort division: 2406 / 6 = ____ ‹div-metoder:kort›

c) Går 4536 att dela jämnt med 9?   Ja / Nej ‹div-begrepp:rakna›

## Blad 1B

**1** Beräkna [KK 62, GG 1066] ‹div-tabell:rakna›

a) 42 / 7 = ____  (staplat bråk)

b) 81 / 9 = ____  (staplat bråk)

c) 32 / 4 = ____  (staplat bråk)

**2** [MM B1.3:2, RR 2:1, LL 2001] ‹div-begrepp:begrepp›

a) Vad kallas 7 i 56 / 7 = 8?

A) kvot   B) nämnare   C) täljare

b) Beräkna kvoten av 96 och 3. ____

**3** Kort division [k1 Div g1 · MM 56, JJ 83] ‹div-metoder:kort›

a) 75,3 / 3 = ____  (staplat bråk)

b) 78 / 2 = ____  (staplat bråk)

c) 9,68 / 4 = ____  (staplat bråk)

d) 845 / 5 = ____  (staplat bråk)

**4** Kort division [k1 Div g2 · MM 57] ‹div-metoder:kort›

a) 31,5 / 5 = ____  (staplat bråk)

b) 16,8 / 6 = ____  (staplat bråk)

c) 3576 / 8 = ____  (staplat bråk)

d) 5,103 / 9 = ____  (staplat bråk)

**5** [LL 2024, KK 64 · LL 2064 · II R2, LL 2105 (blandat)]

a) Du vet att 7 · 14 = 98. Vad är då 98 / 7? ____ ‹prio-samband:rakna›

b) Beräkna med kort division: 3618 / 6 = ____ ‹div-metoder:kort›

c) Går 2735 att dela jämnt med 3?   Ja / Nej ‹div-begrepp:rakna›

### Facit Blad 1

**Blad 1A**

**1** a) 8   b) 7   c) 9

**2** a) C   b) 21

**3** a) 28,2   b) 48   c) 2,18   d) 187

**4** a) 4,9   b) 2,2   c) 512   d) 0,468

**5** a) 12   b) 401   c) Ja

**Blad 1B**

**1** a) 6   b) 9   c) 8

**2** a) B   b) 32

**3** a) 25,1   b) 39   c) 2,42   d) 169

**4** a) 6,3   b) 2,8   c) 447   d) 0,567

**5** a) 14   b) 603   c) Nej

## Blad 2A

**1** Kort division [k1 Div g3 · MM 60, MM 61] ‹div-metoder:kort›

a) 348 / 4 = ____  (staplat bråk)

b) 348,8 / 8 = ____  (staplat bråk)

c) 1926 / 5 = ____  (staplat bråk)

d) 152,4 / 8 = ____  (staplat bråk)

**2** Beräkna med kort division [k1 Div g4 · MM 64] ‹div-metoder:kort›

a) 2,7 / 5 = ____  (staplat bråk)

b) 3 / 8 = ____  (staplat bråk)

c) 0,4 / 5 = ____  (staplat bråk)

d) 0,6 / 4 = ____  (staplat bråk)

**3** Beräkna med kort division [k1 Div g5 · MM 65] ‹div-metoder:kort›

a) 775,2 / 4 = ____  (staplat bråk)

b) 1,85 / 4 = ____  (staplat bråk)

c) 169 / 13 = ____  (staplat bråk)

d) 4536 / 14 = ____  (staplat bråk)

**4** [LL 2064 · LL 2065 · PP 1506, MM 13 (blandat)]

a) Du vet att 2406 / 6 = 401. Vad är då 24,06 / 6? ____ ‹prio-samband:rakna›

b) Beräkna med kort division: 116 / 8 = ____ ‹div-metoder:kort›

c) __ / 4 = 2,5 ‹prio-samband:rakna›

## Blad 2B

**1** Kort division [k1 Div g3 · MM 60, MM 61] ‹div-metoder:kort›

a) 276 / 4 = ____  (staplat bråk)

b) 265,6 / 8 = ____  (staplat bråk)

c) 2143 / 5 = ____  (staplat bråk)

d) 176,4 / 8 = ____  (staplat bråk)

**2** Beräkna med kort division [k1 Div g4 · MM 64] ‹div-metoder:kort›

a) 3,8 / 5 = ____  (staplat bråk)

b) 5 / 8 = ____  (staplat bråk)

c) 0,3 / 5 = ____  (staplat bråk)

d) 0,9 / 4 = ____  (staplat bråk)

**3** Beräkna med kort division [k1 Div g5 · MM 65] ‹div-metoder:kort›

a) 865,6 / 4 = ____  (staplat bråk)

b) 2,35 / 4 = ____  (staplat bråk)

c) 204 / 12 = ____  (staplat bråk)

d) 4410 / 15 = ____  (staplat bråk)

**4** [LL 2064 · LL 2065 · PP 1506, MM 13 (blandat)]

a) Du vet att 3618 / 6 = 603. Vad är då 36,18 / 6? ____ ‹prio-samband:rakna›

b) Beräkna med kort division: 132 / 8 = ____ ‹div-metoder:kort›

c) __ / 5 = 3,4 ‹prio-samband:rakna›

### Facit Blad 2

**Blad 2A**

**1** a) 87   b) 43,6   c) 385,2   d) 19,05

**2** a) 0,54   b) 0,375   c) 0,08   d) 0,15

**3** a) 193,8   b) 0,4625   c) 13   d) 324

**4** a) 4,01   b) 14,5   c) 10

**Blad 2B**

**1** a) 69   b) 33,2   c) 428,6   d) 22,05

**2** a) 0,76   b) 0,625   c) 0,06   d) 0,225

**3** a) 216,4   b) 0,5875   c) 17   d) 294

**4** a) 6,03   b) 16,5   c) 17

## Blad 3A

**1** [k1 Problem B1:4 · KK 65] ‹div-problem:problem›

72 pennor delas lika i 6 lådor. Hur många pennor blir det i varje låda? *Svara i antal (st).*

**2** [k1 Problem B2:3 · GG 1069] ‹div-problem:problem›

En sträcka på 96 km delas i 4 lika långa etapper. Hur lång är varje etapp? *Svara i kilometer (km).*

**3** [k1 Problem B2:6 · KK 69] ‹div-problem:problem›

45 elever delas in i grupper med 5 elever i varje. Hur många grupper blir det? *Svara i antal grupper (st).*

**4** [k1 Problem B3:4 · KK 73] ‹div-problem:problem›

84 äpplen packas i påsar med 7 äpplen i varje. Hur många påsar behövs? *Svara i antal påsar (st).*

**5** [k1 Problem B4:2 · JJ 88] ‹div-problem:problem›

Tre pizzor delas i 8 bitar var. Alla bitarna delas sedan lika mellan 6 personer. Hur många bitar får var och en? *Svara i antal bitar (st).*

**6** [MM 16, KK 65] ‹div-problem:problem›

Ett rep är 7,5 m långt. Det klipps i 3 lika långa bitar. Hur lång blir varje bit?

**7** [LL 2068, JJ 90] ‹div-problem:problem›

Fem kompisar delar lika på en vinst på 1240 kr. Hur mycket får var och en?

## Blad 3B

**1** [k1 Problem B1:4 · KK 65] ‹div-problem:problem›

90 pennor delas lika i 6 lådor. Hur många pennor blir det i varje låda? *Svara i antal (st).*

**2** [k1 Problem B2:3 · GG 1069] ‹div-problem:problem›

En sträcka på 108 km delas i 4 lika långa etapper. Hur lång är varje etapp? *Svara i kilometer (km).*

**3** [k1 Problem B2:6 · KK 69] ‹div-problem:problem›

56 elever delas in i grupper med 7 elever i varje. Hur många grupper blir det? *Svara i antal grupper (st).*

**4** [k1 Problem B3:4 · KK 73] ‹div-problem:problem›

96 äpplen packas i påsar med 8 äpplen i varje. Hur många påsar behövs? *Svara i antal påsar (st).*

**5** [k1 Problem B4:2 · JJ 88] ‹div-problem:problem›

Fyra pizzor delas i 6 bitar var. Alla bitarna delas sedan lika mellan 8 personer. Hur många bitar får var och en? *Svara i antal bitar (st).*

**6** [MM 16, KK 65] ‹div-problem:problem›

Ett rep är 9,6 m långt. Det klipps i 4 lika långa bitar. Hur lång blir varje bit?

**7** [LL 2068, JJ 90] ‹div-problem:problem›

Sex kompisar delar lika på en vinst på 1470 kr. Hur mycket får var och en?

### Facit Blad 3

**Blad 3A**

**1** 12 st

**2** 24 km

**3** 9 st

**4** 12 st

**5** 4 st

**6** 2,5 m

**7** 248 kr

**Blad 3B**

**1** 15 st

**2** 27 km

**3** 8 st

**4** 12 st

**5** 3 st

**6** 2,4 m

**7** 245 kr

## Blad 4A

**1** Beräkna med lång division [JJ HS1–HS4, MM 65] ‹div-metoder:lang›

a) 672 / 12 = ____  (staplat bråk)

b) 1035 / 15 = ____  (staplat bråk)

**2** [JJ PRK-V1, KK 66 (hitta felet)] ‹div-metoder:kort›

Leo räknade 8,4 / 4 = 21. Vilket är det rätta svaret?

A) 21   B) 0,21   C) 2,4   D) 2,1

**3** [MM 62, MM 63 (baklänges)] ‹prio-samband:rakna›

Jag tänker på ett tal. Jag dividerar det med 6 och får 4,5. Vilket är talet? ____

**4** [GG 1177, GG 1180 (avrunda uppåt)] ‹div-problem:problem›

En buss tar 48 personer. Hur många bussar behövs för 250 elever? ____ st

**5** [LL 2004, JJ 107] ‹div-begrepp:begrepp›

Produkten av två tal är 36 och kvoten är 4. Vilka är talen?

**6** [JJ 101, GG 1088] ‹div-problem:problem›

Fyra kompisar köper en pizza för 136 kr och läsk för 64 kr. De delar lika på kostnaden. Hur mycket betalar var och en?

**7** [MM B1.3:3, LL T2:1-4] ‹div-begrepp:begrepp›

Vilken kvot är störst? Svara utan att räkna.

A) 96 / 6   B) 96 / 4   C) 96 / 2   D) 96 / 3

## Blad 4B

**1** Beräkna med lång division [JJ HS1–HS4, MM 65] ‹div-metoder:lang›

a) 728 / 14 = ____  (staplat bråk)

b) 1088 / 16 = ____  (staplat bråk)

**2** [JJ PRK-V1, KK 66 (hitta felet)] ‹div-metoder:kort›

Mia räknade 9,6 / 3 = 32. Vilket är det rätta svaret?

A) 0,32   B) 3,2   C) 3,6   D) 32

**3** [MM 62, MM 63 (baklänges)] ‹prio-samband:rakna›

Jag tänker på ett tal. Jag dividerar det med 8 och får 3,5. Vilket är talet? ____

**4** [GG 1177, GG 1180 (avrunda uppåt)] ‹div-problem:problem›

En båt tar 35 personer. Hur många turer behövs för 160 personer? ____ st

**5** [LL 2004, JJ 107] ‹div-begrepp:begrepp›

Produkten av två tal är 50 och kvoten är 2. Vilka är talen?

**6** [JJ 101, GG 1088] ‹div-problem:problem›

Fem kompisar köper biobiljetter för 475 kr och popcorn för 125 kr. De delar lika på kostnaden. Hur mycket betalar var och en?

**7** [MM B1.3:3, LL T2:1-4] ‹div-begrepp:begrepp›

Vilken kvot är minst? Svara utan att räkna.

A) 120 / 3   B) 120 / 8   C) 120 / 5   D) 120 / 4

### Facit Blad 4

**Blad 4A**

**1** a) 56   b) 69

**2** D

**3** 27

**4** 6

**5** 12 och 3

**6** 50 kr

**7** C

**Blad 4B**

**1** a) 52   b) 68

**2** B

**3** 28

**4** 5

**5** 10 och 5

**6** 120 kr

**7** B

---

# Moment 4 Prioriteringsregeln

**Stegring:** Blad 1 prioriteringsregeln utan och med parentes, räknelagarna (byt ordning, gruppera), saknat tal → Blad 2 decimaltal och tiopotenser i uttrycken, distributiva lagen, bråkstreck; blandat sist (uttryck ur ord, vilket uttryck har värdet) → Blad 3 lästal där uttrycket har två räknesätt → Blad 4 ökad svårighet (vem har rätt, var ska parentesen stå, samma tal med olika parenteser, vilket fel, saknat tal i parentes, bryta ut en faktor).

## Blad 1A

**1** Beräkna – visa mellanled [k1 Prio g1 · JJ 163, HH 130, RR 14:1] ‹prio-prioritering:rakna›

a) 2 + 5 · 6 = ____ = ____

b) (12 + 8) · 4 − 3 = ____ = ____

c) 7 · 3 + 4 · 2 = ____ = ____

d) 27 / 3 − 3 · 2 = ____ = ____

**2** Beräkna – visa mellanled [k1 Prio g2 · JJ 164, HH 131] ‹prio-prioritering:rakna›

a) 12 − 2 · 3 + 8 / 2 = ____ = ____

b) (32 − 8) / (4 + 6) = ____ = ____

c) 32 − 8 / 4 + 6 = ____ = ____

d) (9 − 4) / 2 + 7 = ____ = ____

**3** Räkna smart. Byt ordning på termerna eller faktorerna. [KK 30, LL 2031, GG 1082, RR Exempel 6]

a) 17 + 46 + 3 = ____ = ____ ‹prio-lagar:kommutativa›

b) 4 · 37 · 25 = ____ = ____ ‹prio-lagar:associativa›

c) 5 · 13 · 2 = ____ = ____ ‹prio-lagar:associativa›

**4** Vilket tal ska stå i rutan? [JJ 168, LL 2148] ‹prio-prioritering:rakna›

a) __ + 4 · 5 = 26

b) 30 − __ · 4 = 10

## Blad 1B

**1** Beräkna – visa mellanled [k1 Prio g1 · JJ 163, HH 130, RR 14:1] ‹prio-prioritering:rakna›

a) 3 + 4 · 7 = ____ = ____

b) (15 + 5) · 3 − 4 = ____ = ____

c) 6 · 4 + 3 · 5 = ____ = ____

d) 32 / 4 − 2 · 3 = ____ = ____

**2** Beräkna – visa mellanled [k1 Prio g2 · JJ 164, HH 131] ‹prio-prioritering:rakna›

a) 15 − 3 · 4 + 12 / 3 = ____ = ____

b) (28 − 4) / (3 + 5) = ____ = ____

c) 30 − 9 / 3 + 4 = ____ = ____

d) (11 − 6) / 2 + 4 = ____ = ____

**3** Räkna smart. Byt ordning på termerna eller faktorerna. [KK 30, LL 2031, GG 1082, RR Exempel 6]

a) 28 + 55 + 2 = ____ = ____ ‹prio-lagar:kommutativa›

b) 20 · 19 · 5 = ____ = ____ ‹prio-lagar:associativa›

c) 2 · 27 · 5 = ____ = ____ ‹prio-lagar:associativa›

**4** Vilket tal ska stå i rutan? [JJ 168, LL 2148] ‹prio-prioritering:rakna›

a) __ + 3 · 6 = 25

b) 40 − __ · 6 = 16

### Facit Blad 1

**Blad 1A**

**1** a) 2 + 30 = 32   b) 80 − 3 = 77   c) 21 + 8 = 29   d) 9 − 6 = 3

**2** a) 12 − 6 + 4 = 10   b) 24 / 10 = 2,4   c) 32 − 2 + 6 = 36   d) 2,5 + 7 = 9,5

**3** a) 20 + 46 = 66   b) 100 · 37 = 3700   c) 10 · 13 = 130

**4** a) 6   b) 5

**Blad 1B**

**1** a) 3 + 28 = 31   b) 60 − 4 = 56   c) 24 + 15 = 39   d) 8 − 6 = 2

**2** a) 15 − 12 + 4 = 7   b) 24 / 8 = 3   c) 30 − 3 + 4 = 31   d) 2,5 + 4 = 6,5

**3** a) 30 + 55 = 85   b) 100 · 19 = 1900   c) 10 · 27 = 270

**4** a) 7   b) 4

## Blad 2A

**1** Beräkna – visa mellanled [k1 Prio g3 · HH 132d, HH 154] ‹prio-prioritering:rakna›

a) 20 + 8,3 · 100 = ____ = ____

b) 100 − 270 / 9 = ____ = ____

c) 5 · 8 + 10 · 2,1 = ____ = ____

d) 4 + 4 · 25 − 5 = ____ = ____

**2** Beräkna med distributiva lagen [RR 14:22, RR 14:26] ‹prio-lagar:distributiva›

a) 6 · (10 + 4) = ____ = ____

b) 102 · 7 = ____ = ____ = ____

c) 93 · 4 + 7 · 4 = ____ = ____

**3** Beräkna – visa mellanled [JJ 164, RR 14:5] ‹prio-prioritering:rakna›

a) (12 + 18) / (2 + 4) = ____ = ____

b) (7 · 4) / (10 − 3) = ____ = ____

**4** [LL 2003, RR 14:8 · JJ 166 (blandat)]

a) Skriv ett uttryck och beräkna: Multiplicera summan av 4 och 6 med 3. ____ = ____ ‹prio-prioritering:metod›

b) Vilket uttryck har värdet 20?

A) 2 + 3 · 4   B) (2 + 3) · 4   C) 2 · 3 + 4   D) 2 + 3 + 4 ‹prio-prioritering:rakna›

## Blad 2B

**1** Beräkna – visa mellanled [k1 Prio g3 · HH 132d, HH 154] ‹prio-prioritering:rakna›

a) 30 + 6,4 · 100 = ____ = ____

b) 200 − 360 / 9 = ____ = ____

c) 4 · 9 + 10 · 3,2 = ____ = ____

d) 6 + 6 · 15 − 6 = ____ = ____

**2** Beräkna med distributiva lagen [RR 14:22, RR 14:26] ‹prio-lagar:distributiva›

a) 7 · (10 + 3) = ____ = ____

b) 103 · 6 = ____ = ____ = ____

c) 86 · 5 + 14 · 5 = ____ = ____

**3** Beräkna – visa mellanled [JJ 164, RR 14:5] ‹prio-prioritering:rakna›

a) (14 + 22) / (5 + 4) = ____ = ____

b) (6 · 9) / (11 − 5) = ____ = ____

**4** [LL 2003, RR 14:8 · JJ 166 (blandat)]

a) Skriv ett uttryck och beräkna: Multiplicera differensen av 9 och 4 med 7. ____ = ____ ‹prio-prioritering:metod›

b) Vilket uttryck har värdet 18?

A) 1 + 5 · 3   B) 1 · 5 + 3   C) (1 + 5) · 3   D) 1 + 5 + 3 ‹prio-prioritering:rakna›

### Facit Blad 2

**Blad 2A**

**1** a) 20 + 830 = 850   b) 100 − 30 = 70   c) 40 + 21 = 61   d) 4 + 100 − 5 = 99

**2** a) 60 + 24 = 84   b) 100 · 7 + 2 · 7 = 700 + 14 = 714   c) 100 · 4 = 400

**3** a) 30 / 6 = 5   b) 28 / 7 = 4

**4** a) (4 + 6) · 3 = 30   b) B

**Blad 2B**

**1** a) 30 + 640 = 670   b) 200 − 40 = 160   c) 36 + 32 = 68   d) 6 + 90 − 6 = 90

**2** a) 70 + 21 = 91   b) 100 · 6 + 3 · 6 = 600 + 18 = 618   c) 100 · 5 = 500

**3** a) 36 / 9 = 4   b) 54 / 6 = 9

**4** a) (9 − 4) · 7 = 35   b) C

## Blad 3A

**1** [JJ 169, LL 2154] ‹prio-prioritering:metod›

Elsa köper 3 tröjor för 120 kr styck och en mössa för 85 kr. Hur mycket betalar hon?

**2** [LL 2151] ‹prio-prioritering:metod›

Ett motionsspår är 2,5 km. Ali springer det 3 gånger i veckan och Bea 4 gånger. Hur långt springer de tillsammans på en vecka?

**3** [NN 61, JJ 169] ‹prio-prioritering:metod›

Klassen har 500 kr. De köper 6 fotbollar för 65 kr styck. Hur mycket pengar finns kvar?

**4** [LL 2149, JJ 172] ‹prio-prioritering:metod›

Leo köper 2 kg äpplen för 24 kr/kg och 3 kg päron för 30 kr/kg. Hur mycket betalar han?

**5** [HH 145] ‹prio-prioritering:metod›

Nora ska åka 20 km skidor. Ett varv i spåret är 2,5 km. Hon har åkt 5 varv. Hur många varv har hon kvar?

**6** [LL 2149, JJ 169] ‹prio-prioritering:metod›

En biobiljett kostar 110 kr för vuxna och 70 kr för barn. Vad kostar det för 2 vuxna och 3 barn?

## Blad 3B

**1** [JJ 169, LL 2154] ‹prio-prioritering:metod›

Omar köper 4 skjortor för 150 kr styck och en keps för 95 kr. Hur mycket betalar han?

**2** [LL 2151] ‹prio-prioritering:metod›

Ett motionsspår är 3,5 km. Cem springer det 2 gånger i veckan och Dana 4 gånger. Hur långt springer de tillsammans på en vecka?

**3** [NN 61, JJ 169] ‹prio-prioritering:metod›

Klassen har 800 kr. De köper 7 innebandyklubbor för 85 kr styck. Hur mycket pengar finns kvar?

**4** [LL 2149, JJ 172] ‹prio-prioritering:metod›

Mia köper 3 kg tomater för 28 kr/kg och 2 kg gurka för 19 kr/kg. Hur mycket betalar hon?

**5** [HH 145] ‹prio-prioritering:metod›

Tim ska åka 30 km skidor. Ett varv i spåret är 3 km. Han har åkt 6 varv. Hur många varv har han kvar?

**6** [LL 2149, JJ 169] ‹prio-prioritering:metod›

Ett museum tar 140 kr för vuxna och 60 kr för barn. Vad kostar det för 2 vuxna och 4 barn?

### Facit Blad 3

**Blad 3A**

**1** 445 kr

**2** 17,5 km

**3** 110 kr

**4** 138 kr

**5** 3 varv

**6** 430 kr

**Blad 3B**

**1** 695 kr

**2** 21 km

**3** 205 kr

**4** 122 kr

**5** 4 varv

**6** 520 kr

## Blad 4A

**1** [JJ S2.6, HH 158, LL 2143] ‹prio-prioritering:rakna›

Vem har räknat rätt?

A) Ali: 10 − 4 · 2 = 6 · 2 = 12   B) Bea: 10 − 4 · 2 = 10 − 8 = 2

**2** Var ska parenteserna stå för att värdet ska bli 25? [JJ 170, JJ 175, RR 14:19] ‹prio-prioritering:rakna›

2 + 3 · 4 + 1

A) (2 + 3) · 4 + 1   B) 2 + 3 · (4 + 1)   C) (2 + 3) · (4 + 1)   D) (2 + 3 · 4) + 1

**3** Samma tal med olika parenteser. Beräkna. [RR 14:14, RR 14:15] ‹prio-prioritering:rakna›

a) 3 · 4 + 5 · 2 = ____

b) (3 · 4 + 5) · 2 = ____

c) 3 · (4 + 5) · 2 = ____

**4** [HH 134, JJ 167 (hitta felet)] ‹prio-prioritering:rakna›

Leo räknade 16 − 3 · 4 och fick 52. Vad gjorde han för fel?

A) Han räknade 16 − 3 först.   B) Han räknade 3 · 4 först.   C) Han adderade i stället för att subtrahera.

**5** Vilket tal ska stå i rutan? [JJ 168, JJ 174] ‹prio-prioritering:rakna›

a) (__ + 4) · 3 = 27

b) 48 / (__ − 2) = 8

**6** Beräkna. Bryt ut den gemensamma faktorn. [RR 14:26] ‹prio-lagar:distributiva›

a) 37 · 6 + 63 · 6 = ____ = ____

b) 125 / 5 − 75 / 5 = ____ = ____

## Blad 4B

**1** [JJ S2.6, HH 158, LL 2143] ‹prio-prioritering:rakna›

Vem har räknat rätt?

A) Cem: 15 + 3 · 10 = 15 + 30 = 45   B) Dana: 15 + 3 · 10 = 18 · 10 = 180

**2** Var ska parenteserna stå för att värdet ska bli 20? [JJ 170, JJ 175, RR 14:19] ‹prio-prioritering:rakna›

3 + 5 · 2 + 4

A) (3 + 5) · 2 + 4   B) 3 + 5 · (2 + 4)   C) (3 + 5 · 2) + 4   D) (3 + 5) · (2 + 4)

**3** Samma tal med olika parenteser. Beräkna. [RR 14:14, RR 14:15] ‹prio-prioritering:rakna›

a) 2 · 6 + 3 · 4 = ____

b) (2 · 6 + 3) · 4 = ____

c) 2 · (6 + 3) · 4 = ____

**4** [HH 134, JJ 167 (hitta felet)] ‹prio-prioritering:rakna›

Ella räknade 20 − 8 / 2 och fick 6. Vad gjorde hon för fel?

A) Hon räknade 8 / 2 först.   B) Hon räknade 20 − 8 först.   C) Hon adderade i stället för att subtrahera.

**5** Vilket tal ska stå i rutan? [JJ 168, JJ 174] ‹prio-prioritering:rakna›

a) (__ + 5) · 4 = 36

b) 42 / (__ − 3) = 7

**6** Beräkna. Bryt ut den gemensamma faktorn. [RR 14:26] ‹prio-lagar:distributiva›

a) 48 · 7 + 52 · 7 = ____ = ____

b) 170 / 5 − 70 / 5 = ____ = ____

### Facit Blad 4

**Blad 4A**

**1** B

**2** C

**3** a) 22   b) 34   c) 54

**4** A

**5** a) 5   b) 8

**6** a) 100 · 6 = 600   b) 50 / 5 = 10

**Blad 4B**

**1** A

**2** A

**3** a) 24   b) 60   c) 72

**4** B

**5** a) 4   b) 9

**6** a) 100 · 7 = 700   b) 100 / 5 = 20

---

## 6 Det som inte ingår i den här filen

- Test: ett författat "<momentet>, Test 1" per moment skrivs när bladen är godkända.
- Metodträningen står i `k1-d2-metodtraning.md`.

## 7 Kontroll med skript

- Facit: alla svar är framräknade i skriptet med exakt decimalräkning (mellanled: varje led har samma värde som uttrycket; luckor: insättning; lästal: uttrycket räknat). Fel: inga.
- Flerval: varje flervalsfråga har exakt ett rätt alternativ. Rätt bokstav i A: {'A': 1, 'B': 3, 'C': 4, 'D': 1}, i B: {'A': 2, 'B': 4, 'C': 2, 'D': 1}.
- A mot B: samma antal deluppgifter och samma typer i varje uppgift. Inga tal är gemensamma mellan A och B i samma uppgift utöver ensiffriga strukturtal. Skriptets rest: inga.
- Bladen mot metodträningen: ingen uppgift i metodträningen har samma uttryck som en uppgift på bladen (0 krockar).
- Löven: alla löv som används finns i K1_TAXONOMI (37 st, utom det nya `mult-metoder:kompensation`), och alla 36 d2-löv och det nya lövet har uppgifter på bladen och en gren i metodträningen.
