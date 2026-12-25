# LEVERANSGUIDE — matematikboken

Regler för hur ett arbete körs och levereras, för varje Claude Code-session som arbetar i repot. Konventionerna för
innehåll och utseende står i `doc/KONVENTIONER.md`; öppna punkter i `doc/KO.md`.

## 1. Minne och webbläsare före varje grind (Joachim 2026-12-20)

Flera sessioner (matematik, kemi, samhällskunskap …) delar datorn. Regeln gäller alla Code-sessioner på den
(den står också i `~/.claude/CLAUDE.md`).

Före VARJE grind eller webbläsarkörning (grind, röktest, skärmbild, mätning med `verktyg/cdp-kor.js`):

1. Minst **2,5 GB** fysiskt minne ledigt (PowerShell: `(Get-CimInstance Win32_OperatingSystem).FreePhysicalMemory / 1MB`
   ger GB).
2. Ingen annan session kör en grind eller en headless-webbläsare: ingen `msedge`/`chrome` med `--headless` i
   kommandoraden. Före en körning ska det inte finnas några alls; en annan sessions processer stoppas aldrig.
3. Är något av det inte uppfyllt: starta inte, vänta.

**Joachims program (Edge eller annat) stängs aldrig för att frigöra minne** (Joachim 2026-12-25). Räcker minnet inte:
vänta och rapportera.

Under körningen:

- **En webbläsare och en sida i taget**, och den stängs efteråt. Grindarna gör så redan: `cdp-kor.js` startar en
  headless-Edge per sida och stänger den, och grindarna anropar den en i taget (`spawnSync`).
- **Grindarna en i taget**, logg per grind i `verktyg/grindlogg/<prefix>-<grind>-<bascommit>.txt`.
- Sjunker ledigt minne **under 1,5 GB**: avbryt (döda det egna processträdet, `taskkill /T /F /PID <pid>`) och
  rapportera vilken grind som avbröts, efter hur lång tid och hur lite minne som var ledigt.

En körare som följer regeln: PowerShell startar varje grind med `Start-Process node … -PassThru` (håll `$p.Handle`, annars
blir slutkoden tom), kontrollerar punkt 1–2 före start och läser ledigt minne var tionde sekund under körningen.
