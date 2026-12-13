<!--
KÄLLA: taluppfattningschatten 2026-12-13, Plugg till slutprov åk 8, del 2 Algebra (plugg-slutprov-ak8-algebra-analys). Facit kontrollräknat av ramverkschatten 2026-12-13 med sympy: förenklingskedjor och insättningar mot uppgiften, 818 ekvations- och uträkningsrader (varje rad samma lösning/värde), ekvationernas första rad mot uppgiften; talföljder, mönster och problemlösning för hand. Fel: inga.
ÄNDRINGAR: inga.
PLACERING: doc/innehall/plugg-slutprov-ak8-algebra-analys.md
-->

# Plugg till slutprov åk 8 · Algebra · analys och täckning

Underlag för de tio böckerna i Plugg till slutprov åk 8, del 2 Algebra (Joachims order 2026-12-13). Bok 1, 2, 5 (del A), 6 och 9 bygger på sjuans Algebra-plugg (`plugg-slutprov-algebra-*`) med nya tal och samma typer. Bok 3, 4, 7, 8 och 10 bygger på åttans algebra i repot och de inskannade böckerna.

## Underlaget

| Underlag | Vad | Använt till |
|---|---|---|
| Sjuans Algebra-plugg, bok 1–5 (A och B) | form, beslut, typer och förlagor (GG–LL, mall, banker) | bok 1, 2, 5 del A, 6, 9 |
| Åttans algebra i repot: k2 d1 Algebraiska uttryck (`band-ak8-alg1.js`), d3 Uttryck med parentes nivå 1–3 (`band-ak8-alg3.js`, `blad-ak8-parentes.js`, `blad-ak8-mult-parentes.js`), d5 Ekvationer steg 1 (`ak8-ekv1.js`) | uttryck, parenteser med mellanledsregeln, balansmetoden nivå 1–3 | bok 1, 3, 4, 6, 7, 8 |
| Uppgiftsanalys uttryck, bladet Åk 8 (Docs, böckerna I–W) | inskannade åttaböcker uppgift för uppgift, rad 14–33 och K1–K37 | bok 1–5, 7, 8, 10 |
| Sjuans mönsteranalys (k3-d2-monster-steg1–5, böckerna GG–LL) | mönstrens typer | bok 5 |
| `procent-ak8-plan-v2.md`, moment 6 och 8 (böckerna A, K, L) | förändringsfaktor och gamla värdet med ekvation | bok 10 kategori 10 |
| Joachims problemlösningskategorier (6–11) | indelningen och filmerna 8–10 | bok 10 |

**Underlag som saknas**

- **Ekvationer med parentes (bok 7 och 8):** inga analyserade boksidor. Ekvationsuppgifterna i R (64–74) och U (4301–4364) står i uttrycksanalysen men är inte inlagda, och åttans Ekvationer steg 1 har inga parenteser. Typerna bygger på parentesreglerna i d3 och balansmetoden i d5.
- **Problemlösning 7 Likheter, 8 Area och 11 Proportioner:** inget bankdokument, inga blad och inga analyserade boksidor. De är inte byggda (bok 10). Rad K2 (samband) och rad 32 (teckna area) i uttrycksanalysen är teckna-uppgifter, inte problem med ekvation.
- **Problemlösning 9 Djurpark:** inget bankdokument. Typen bygger på rad K35 (x av den ena och (n − x) av den andra: N ex, 13, 74, 78) och din film om zoobesöket.
- **Mönster, åttans svårigheter:** rad K21 (K 82–101, W 4.2 34–54) har talföljder, kvadrattal och formler; den saknar egen typanalys. Del B och C bygger på den och på sjuans typer.

## Typerna per bok

### 1 Uttryck

| Uppgiftstyp | Förlagor | Antal | Format |
|---|---|---|---|
| Begreppen | åk8 rad 14: P kap 1 teori, ex 3, EC 1–4; N begreppsfråga 1; R begreppsfrågor 1–4; U 4308 | 4 | ruta, tal |
| Teckna uttryck | sjuans bok 1 nr 1; åk8 rad 30: J B605, B614, B616b; K 51, 58; N 6, 7; S 4001, 4006; W 1, 6; rad K3: J B617, N 3, W 30 | 4 | ruta, uttryck |
| Teckna i sammanhang | sjuans bok 1 nr 2; åk8 rad K3 och K26: K 72, 95; U 4112, 4113, 4146; W 20, 22 | 3 | ruta, uttryck |
| Tolka uttryck | sjuans bok 1 nr 3; åk8 rad 19: I Grundkurs 5, Blå 6; J B611, B622; M 6, 7, 9; N 10, 13, 17; W 5, 23a, 24 | 3 | ruta, tal |
| Räkna med uttryck | sjuans bok 1 nr 4; åk8 rad 20: I Grundkurs 2, 4; J B602, B604; K 60, 66; N 21–26; S 4020–4023; U 4101–4111; åk8 d1 | 4 | ruta, insättning |
| Räkna med decimaltal, bråk och parentes | sjuans bok 1 nr 5; åk8 rad 20: P kap 2 EC 7–14; L 13b, 14b; O 3049; S 4033; V 919, 920 | 4 | ruta, insättning |
| Två variabler | sjuans bok 1 nr 6; åk8 rad 20: P kap 2 EC 10–14; M 22b, 23b; O 3072–3075; V 1024 | 4 | ruta, insättning |
| Teckna och beräkna | sjuans bok 1 nr 7; åk8 rad K37 och K8: U 4146–4176; V 930–942; W 20; M 10e, 25 | 3 | radruta, ekvation; ruta, insättning; ruta, uttryck |
| T5 Para ihop, T6 Vilka värden kan x ha? | – | – | stryks: para ihop och ringa in finns inte i fria rutan (som i sjuan) |
| K5 Sträckor och tallinje | – | – | stryks: tallinjens rutor med uttryck finns inte i fria rutan (som i sjuan) |
| K6 Hitta felet (åttans felanalys med parenteser) | – | – | stryks: elevlösningarna är flerval eller förklara, som inte finns i fria rutan |

### 2 Förenkla uttryck

| Uppgiftstyp | Förlagor | Antal | Format |
|---|---|---|---|
| Samma variabel | sjuans bok 3 nr 1; åk8 rad 21: I Blå 2a, 3, 4; J B601; K 40; N 37, 41; S 4003, 4004; V 943–951; W 3, 11 | 4 | ruta, förenklat |
| Multiplicera och dela en term | sjuans bok 3 nr 2; åk8 rad K13: K 42, 49; M 12, 13; N 38, 41d; O 3031–3033; S 4012, 4059 | 4 | ruta, förenklat |
| Siffertermer och två variabler | sjuans bok 3 nr 3; åk8 rad 22: I Grundkurs 3; J B603, B606, B612; K 42, 49; M 20, 21; S 4013–4015; V 956–964 | 4 | ruta, förenklat |
| Negativa termer och decimaltal | sjuans bok 3 nr 4; åk8 rad 22: P kap 3 ex 1–2, EC 5–6; R 12d–f, 13; T 3012, 3015–3017; W 15, 26 | 4 | ruta, förenklat |
| Förenkla och beräkna | sjuans bok 3 nr 5; åk8 rad K17: J B613, B617; K 41c, 47c; L ex 2 (3.4); N 42, 53; V 965, 966; W 73 | 4 | ruta, förenklat; ruta, insättning |
| Tillämpning: omkrets | sjuans bok 3 nr 6; åk8 rad 31: I Grundkurs 1, Blå 1; J B618a, B619; K 41, 53, 55; M 5, 17, 18; S 4010b, 4011; W 9, 28a | 3 | ruta, förenklat; ruta, insättning; ruta, uttryck |
| S1 Skilja variabeltermer från siffertermer (ringa in) | – | – | stryks: ringa in finns inte i fria rutan (som i sjuan) |
| M4 Teckna och förenkla vikt och pris | – | – | stryks: samma metod som avsnittet Tillämpning (som i sjuan) |
| N1–N5 Negativa tal | – | – | prövas i del 1 Taluppfattning, bok 4 |

### 3 Parentes

| Uppgiftstyp | Förlagor | Antal | Format |
|---|---|---|---|
| Plus framför parentes | åk8 d3 nivå 1; åk8 rad 23: J B620; K ex 2a, 43a, 44c; L 1, 2a; N 50a–b, 51; S 4025a; V 970b; W 55a–b | 4 | ruta, förenklat |
| Minus framför parentes | åk8 d3 nivå 1–2; åk8 rad 24: J B621; K ex 2b–c, 43b, 45, 46; L ex 2, 3, 7; N 50c–f, 53; O 3003–3005; S 4026, 4027; T ex 2–3; W 55c–d, 58, 60 | 4 | ruta, förenklat, parentesled |
| Tal framför parentes | åk8 rad 25: K teori 2.4, 65, 66b, 68, 69; L ex 1 (3.2), 16a–b; M 36, 39; N 66–69; S 4029, 4075; T ex 2–4; W 78, 80, 82 | 4 | ruta, förenklat |
| Blandade parenteser | åk8 d3 nivå 2; åk8 rad 26: K ex b (2.4), 53, 54, 64, 70; L 7–9; N 70–72; O 3007, 3013–3016; S ex, 4032; T ex 5–6; V 994–1001; W 84c–d, 94–96 | 4 | ruta, förenklat; ruta, förenklat, parentesled |
| Förenkla och beräkna | åk8 d3 nivå 1 uppg. 6 och 14; åk8 rad K17: K 41c, 47c; L 68, 69b; O ex 7–9, 3065–3067; V 965, 984; W 73, 106 | 4 | ruta, förenklat, parentesled; ruta, insättning |
| Teckna och förenkla | åk8 d3 nivå 1 uppg. 12–13; åk8 rad K1: K 46, 52; M 33; U 4310, 4315; V 1022; W 18a | 3 | ruta, förenklat, parentesled; ruta, insättning; ruta, uttryck |
| Negativt tal framför parentes, −3(x − 2) | – | – | i bok 4 (ordern) |
| Välja och para ihop uttryck (alg-forenkla-parentes:begrepp), Hitta felet (rad K6) | – | – | stryks: flerval och para ihop finns inte i fria rutan |
| Talpyramid och saknat tal i parentesen (d3 nivå 1 uppg. 11, nivå 3) | – | – | stryks: pyramidens rutor och luckan inuti parentesen finns inte i fria rutan |

### 4 Parentes, svårare

| Uppgiftstyp | Förlagor | Antal | Format |
|---|---|---|---|
| Negativt tal framför parentes | åk8 rad 26: K ex b (2.4), 64, 70, 73; M 31; P kap 7 EC 22–23; S ex 3(x + 2) − 2(x − 4), 4032; T ex 5–6, 3043–3045; W 84c–d, 94–96; rad 13 i åk7 (H: negativ faktor) | 4 | ruta, förenklat; ruta, förenklat, parentesled |
| Två variabler | åk8 rad 28: I Röd 1c; K 57; M 13b–c, 128, 129; N 31, 63, 66; O 3040; T 3023, 3054; U 4118, 4121; V 990b, 994–996; W 25, 76, 79, 89 | 4 | ruta, förenklat; ruta, förenklat, parentesled |
| Uttryck som ger potenser | åk8 rad 27: M 3, 4, 12, 13, 130, 131; P kap 6 EC 1–8; W 4.5 teori, 109, 115, 117; I Röd ex, 1, 3; J B618c · rad K30: K ex c, 79; L 16c, 22b; R ex x(x + 5), 23; W 4.5 ex x(x + 5), 110, 111 · rad 32: I Röd 1–5; M 18, 19; R 6, 9a | 4 | ruta, förenklat |
| Beräkna uttryck | åk8 rad 20 och K17: M 24, 26b, 27c; P kap 4 ex 3, EC 4, 7; L 58b, 62c; R teori (värde när x = 5), 16, 25; V 1024; W 2, 28b; åk8 d3 nivå 3 uppg. 2 (x = 4, y = −2) | 4 | ruta, insättning |
| Parentes gånger parentes (rad K31) | – | – | stryks: nians stoff (L, O, P har det i åttan, men ordern tar inte med det) |
| Kvadrerings- och konjugatregeln (rad K32) | – | – | stryks: nians stoff |
| Faktorisera (rad K28) | – | – | stryks: inte i ordern |

### 5 Mönster

| Uppgiftstyp | Förlagor | Antal | Format |
|---|---|---|---|
| Fortsätta talföljder | sjuans bok 2 nr 1; GG 2151, 2155, 2171; JJ 75; KK 77, 89, 90; LL 1018 | 4 | luckor, tal |
| Välja uttryck | sjuans bok 2 nr 2; HH 45b; II 16; JJ 80d | 2 | ruta, uttryck |
| Skapa uttryck ur en talföljd | sjuans bok 2 nr 3; GG 2180a; HH 40d, 41d, 46d, 52, 53a, 55a, 55b | 4 | ruta, uttryck |
| Skapa uttryck ur en figur | sjuans bok 2 nr 4; GG 2166c, 2167c, 2174c; HH 47a, 49a; II 11c; JJ 83c; KK 86d | 3 | ruta, uttryck |
| Räkna med uttryck | sjuans bok 2 nr 5; GG 2165, 2172, 2173; HH 37, 44; JJ 84c | 4 | ruta, insättning |
| Uttryck med decimaltal och negativa tal | åk8 rad K21: K 82, 85, 86, 89; W 4.2 34–54; HH 55b | 4 | ruta, uttryck |
| Delmönster | GG 2167; II 11–12, 14, 19, 22; LL 1006, 1007, P1; åk8 rad K22: K 86; W 86 | 4 | ruta, insättning; ruta, tal; ruta, uttryck |
| Kvadrattal | åk8 rad 27 och K21: K 94, 96; W 4.2 44–54; GG 2177; HH 48; KK 91 | 4 | luckor, tal; ruta, insättning; ruta, uttryck |
| Talet och numret | sjuans bok 2 nr 6; GG 2154b, 2173c, 2174b; HH 51b; KK 79c; LL A4; HH Exempel 21c; HH 47–49 | 4 | radruta, ekvation |
| Uttryck, tal och nummer i ett sammanhang | sjuans bok 2 nr 7; GG 2178b–c; KK 93b–c; HH 43a–b; II 23a–b | 3 | radruta, ekvation; radrutor, ekvation och uträkning; ruta, uttryck |
| Para ihop, flerval, rita, beskriv med ord (sjuans steg 1–4) | – | – | stryks: inget fritt svar (som i sjuan) |
| Geometrisk talföljd (W 4.2) | – | – | stryks: bara aritmetiska talföljder och kvadrattal; geometrisk talföljd är inte i ordern |
| Korthus, Pascals triangel (S 7012, P kap 3 21) | – | – | stryks: enstaka uppgifter, över provnivå |

### 6 Ekvationer

| Uppgiftstyp | Förlagor | Antal | Format |
|---|---|---|---|
| Ett steg | sjuans bok 4 nr 1; ekvationssidan steg 1 En operation; åk8 d5 nivå 1 | 4 | radruta, ekvation |
| Två steg | sjuans bok 4 nr 2; ekvationssidan steg 2 Två operationer; åk8 d5 nivå 1 grupp 1–2 | 4 | radruta, ekvation |
| Variabel i båda leden | sjuans bok 4 nr 3; ekvationssidan steg 3 Variabel i båda leden; åk8 d5 nivå 1 grupp 3 | 4 | radruta, ekvation |
| Bråk och x i nämnaren (åk8 d5 nivå 2–3) | – | – | stryks: ordern tar bara sjuans typer; nivå 1 (x/7 + 4 = 9, 95 = 4x − 7) finns med som svårare |
| Läget kort (en rad per operation, åk8 d5 nivå 2–3) | – | – | stryks: pluggen rättar i läget utskriven, som sjuans plugg |

### 7 Ekvationer med parentes

| Uppgiftstyp | Förlagor | Antal | Format |
|---|---|---|---|
| Tal framför parentes | åk8 rad 25 (multiplicera in) och ekvationssidans steg 2–3; R 64–74; U 4301–4364 (ekvationerna, inte inlagda i uttrycksanalysen) | 4 | radruta, ekvation |
| Plus och minus framför parentes | åk8 d3 (minus framför parentes, mellanledsregeln); åk8 rad 23–24; R 64–74; U 4301–4364 | 4 | radruta, ekvation; radruta, ekvation, parentesled |
| Parentes i båda leden | åk8 rad 25–26 och ekvationssidans steg 3; R 64–74; U 4301–4364 | 4 | radruta, ekvation |
| Parentes gånger parentes i ekvationen | – | – | stryks: nians stoff |
| Negativt tal framför parentes i ekvationen | – | – | i bok 8 (flera svårigheter i samma ekvation) |

### 8 Ekvationer, blandade svårigheter

| Uppgiftstyp | Förlagor | Antal | Format |
|---|---|---|---|
| Förenkla först | åk8 d5 nivå 2 grupp 2–3 (2x + 10 = 38 − 5x); sjuans Förenkla; R 64–74; U 4301–4364 | 4 | radruta, ekvation |
| Tal framför och minus framför parentes | åk8 d3 nivå 2–3 (blandade parenteser) och ekvationssidans steg 3; åk8 rad 26: K ex b (2.4); R 64–74; U 4301–4364 | 4 | radruta, ekvation, parentesled |
| Svårigheter i båda leden | åk8 d5 nivå 2 grupp 2; åk8 rad 26; R 64–74; U 4301–4364 | 4 | radruta, ekvation; radruta, ekvation, parentesled |
| Bråk och x i nämnaren (åk8 d5 nivå 2–3) | – | – | stryks: inte i ordern för pluggen |

### 9 Problemlösning 1–5

| Uppgiftstyp | Förlagor | Antal | Format |
|---|---|---|---|
| Följa instruktion | sjuans bok 5 nr 1–2; prob-bank instruktion, variant 1, 4 och 6 | 3 | radrutor, ekvation och uträkning |
| Tal som följer varandra | sjuans bok 5 nr 3; prob-bank foljd, variant 1, 2, 3 och 4 | 2 | radrutor, ekvation och uträkning |
| Flera personer och saker | sjuans bok 5 nr 4–5; prob-bank delar, variant 1, 3 och 6 | 3 | radrutor, ekvation och uträkning |
| Omkrets | sjuans bok 5 nr 6; prob-bank omkrets, variant 1 och 3 | 2 | radrutor, ekvation och uträkning |
| Vinklar | sjuans bok 5 nr 7; prob-bank vinklar, variant 1 och 3 | 2 | radrutor, ekvation och uträkning |
| Variant 5 och 6 i kategorierna (vardag, fler steg) | – | – | stryks som i sjuan: en uppgift per sort och nivå räcker i pluggprovet |

### 10 Problemlösning 6–11

| Uppgiftstyp | Förlagor | Antal | Format |
|---|---|---|---|
| Följa instruktion med parentes | åk8 rad K4: S 4110, 4115, 4116 (tänk på ett tal); V 1041; W 27; sjuans kategori 1 | 3 | radrutor, ekvation och uträkning |
| Djurpark: vuxna och barn | åk8 rad K35: N ex (12 frukter), 13, 74, 78, Mixat 22; Joachims film Problemlösning 9 (zoobesök) | 3 | radrutor, ekvation och uträkning |
| Procent och förändringsfaktor | procent-ak8-plan-v2 moment 8: K 4507–4517, L röd 22–24 (gamla värdet med ekvation), L röd 25–28; moment 6: A 29–35, L röd 16–20 (upprepade förändringar); Joachims film Problemlösning 10 | 3 | radrutor, ekvation och uträkning |
| 7 Likheter (7.1 ett steg, 7.2 två steg) | – | – | saknas: inget bankdokument, inga blad och inga analyserade boksidor (rad K2 i uttrycksanalysen är teckna samband, inte likheter) |
| 8 Area | – | – | saknas: inget bankdokument och inga blad; rad 32 i uttrycksanalysen är teckna area, inte problem med ekvation |
| 11 Proportioner | – | – | saknas: inget underlag alls |

## Täckning

Raden per avsnitt (grund – provnivå – svårare) och de strukna typerna står överst i varje bokfil.

| Bok | Fil (A; B har -B) | Avsnitt | Deluppgifter | Ekvationer och problem |
|---|---|---|---|---|
| 1 Uttryck | `plugg-slutprov-ak8-algebra-1-uttryck.md` | 8 | 29 | 1 |
| 2 Förenkla uttryck | `plugg-slutprov-ak8-algebra-2-forenkla.md` | 6 | 23 | 0 |
| 3 Parentes | `plugg-slutprov-ak8-algebra-3-parentes.md` | 6 | 23 | 0 |
| 4 Parentes, svårare | `plugg-slutprov-ak8-algebra-4-parentes-svarare.md` | 4 | 16 | 0 |
| 5 Mönster | `plugg-slutprov-ak8-algebra-5-monster.md` | 10 | 36 | 6 |
| 6 Ekvationer | `plugg-slutprov-ak8-algebra-6-ekvationer.md` | 3 | 12 | 12 |
| 7 Ekvationer med parentes | `plugg-slutprov-ak8-algebra-7-ekvationer-parentes.md` | 3 | 12 | 12 |
| 8 Ekvationer, blandade svårigheter | `plugg-slutprov-ak8-algebra-8-ekvationer-blandade.md` | 3 | 12 | 12 |
| 9 Problemlösning 1–5 | `plugg-slutprov-ak8-algebra-9-problemlosning-1.md` | 5 | 12 | 12 |
| 10 Problemlösning 6–11 | `plugg-slutprov-ak8-algebra-10-problemlosning-2.md` | 3 | 9 | 9 |

## Kontroll med skript

- 368 deluppgifter i A och B: 100 förenklingar (46 med mellanled utan parentes), 58 insättningar, 84 ekvationer och 44 problem med 820 rader. Varje svar, led och rad är kontrollräknat exakt. Fel: inga.
- Stegringen kontrollerad i varje avsnitt: grund först, en eller två på provnivå, högst en svårare.
- Uttrycken, ekvationerna och talföljderna jämförda med 10424 uttryck och ekvationer i repot och med alla talföljder i repot: inga träffar. Enstaka termer (6x, 3x) räknas inte som uttryck. Inga dubbletter mellan de tio böckerna eller mellan A och B.
- A mot B: samma typer, ordning, stegring, svarsformer, märkning och radformer. Varje uppgifts löv står i exakt ett moment.

## 4 Avvikelser och förslag (byggs inte innan du godkänt)

1. **Fria rutan för algebra** är kopplad (KONVENTIONER, ALGEBRA I FRIA RUTAN): uttryck, förenkla, insättning och radformerna ekvation och uträkning. Böckerna använder bara det, utom punkt 2–5.
2. **Mellanledet utan parentes i fria rutan (`parentesled`).** Förenklingsrättningen (`gradePoly`) rättar bara slutsvaret. Förslag, ingen ny rättare: koppla åttans mellanledsrättare från d3 (`mellanled-rattare.js`, samma stränga regel: samma termer, tecknen inuti bytta, ingen hopslagning, ordningen fri) till kärnan för deluppgifter märkta `parentesled`. Eleven skriver kedjan i rutan: `12x − (5x + 3) = 12x − 5x − 3 = 7x − 3`. Ledet utan parentes krävs; övriga led prövas på värde. Plus framför parentes: kedjan är valfri.
3. **Potenser i förenklade svar (bok 4 avsnitt 3 och 4).** Svaret skrivs med potensknappen från del 1. Förenklingsrättningen behöver läsa x² som egen term. Ordningen är ny och behöver ditt beslut: förslaget är högsta graden först, sedan bokstavsordning, siffertermen sist (x² + 5x, 6x² + 15x).
4. **Negativt tal framför parentes (bok 4 avsnitt 1, bok 8 avsnitt 2 d).** Ledet utan parentes (20 − 4x − 8) är det som rättas strikt. K:s mellansteg med parentesen kvar (20 − (4x + 8)) är valfritt. Säg till om det ska krävas.
5. **Parentesraden i ekvationer (bok 7 och 8).** När det står minus framför en parentes i ekvationen ska raden utan parentes finnas (facit visar den, `parentesraden`). Ekvationsrättaren (`EkvRattare`, läget utskriven) prövar bara att varje rad har samma lösning. Förslag: kärnan prövar raden efter ekvationen med samma mellanledsrättare som i punkt 2. Raderna där variabeln står till höger (16 = x + 9 … 7 = x, x = 7) behöver regeln `spegling` från åttans ekvationssida.
6. **Mönster (bok 5)** har tre delar med egna rubriker i samma bok: A repetition av sjuan, B åttans svårigheter, C talet och figurens nummer med ekvation. Del B har kvadrattal (n², 3n², n² + 1), som sjuans plugg strök som utanför åk 7; åttans underlag finns (K 94, 96, W 4.2). Säg till om kvadrattalen ska bort.
7. **Underlaget för ekvationer med parentes (bok 7 och 8)** är tunt (se Underlag som saknas). Vill du att typerna stäms av mot böckerna kan du skicka R 64–74 och U 4301–4364, eller sidor ur andra åttaböcker.
8. **Bok 10:** kategori 7 Likheter, 8 Area och 11 Proportioner saknar underlag och är inte byggda. Bok 10 har därför bara kategori 6, 9 och 10. Djurparken har inget eget löv och loggar på `alg-prob-delar:problem`. Skicka bankdokumenten eller boksidorna, så bygger jag de tre kategorierna.
9. **Teckna och förenkla (bok 2 avsnitt 6, bok 3 avsnitt 6):** din regel från d3 är att ett redan förenklat uttryck i skrivarutan är fel. Uttrycksrättningen (`jamforUttryck`) godtar alla likvärdiga uttryck. Förslag: deluppgift a godtar likvärdiga uttryck som inte är förenklade (minst så många termer som uppställningen). Det kräver ett beslut.
10. **Stegringen gör böckerna längre.** Varje avsnitt har 2–4 deluppgifter. Problemlösningen har 2–3 problem per kategori (sjuans plugg hade 1–2). Säg till om provnivån ska ha en deluppgift där den har två.
