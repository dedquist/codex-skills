# Användning och urval

Installera bara de skills som hjälper projektet. Referenser till andra arbetsflöden betyder inte att samtliga måste vara installerade.

## Startgrupp

Startgruppen innehåller tio skills: codebase-design, diagnosing-bugs, code-review, prototype, mobile-native, break-ui, declutter-ui, unslop-ui, to-spec och launch-checklist.

De ger stöd för krav, kodstruktur, felsökning, design, mobil webb och lansering. Det är ett starturval, inte en lista över allt varje projekt måste använda.

## Lägg till efter uppgift

| Projekt eller behov | Bra tillägg |
| --- | --- |
| Publik hemsida | seo, browser-qa |
| Kommersiell landningssida | landing-page-cro, product-analytics när mätning behövs |
| Webbapp med data och roller | domain-modeling, tdd, security-review |
| Betald produkt | pricing-and-paywalls, user-activation |
| Personuppgifter och tracking | legal-compliance |
| Ny kodbas eller teknisk skuld | codebase-audit |
| Animationer | ui-motion |
| Förhandspublicering | preview-deploy |
| Commits, PR och CI | git-pr |
| Större otydlig idé | grilling, sedan to-spec |
| Kundkrav saknas | to-questionnaire |
| Underhåll av agentinstruktioner | knowledge-curator, skill-design |

implement, deepen-prompt och llm-council är valfria stödmetoder. De behövs inte för att Codex ska kunna utveckla ett projekt.

## Exempel

- ”Använd $break-ui för profilsidan och kontrollera lång text och saknade bilder.”
- ”Använd $code-review för alla mina lokala ändringar, även nya filer.”
- ”Använd $browser-qa och verifiera bokningen som en inloggad testanvändare.”
- ”Använd $seo för de publika innehållssidorna.”
- ”Använd $git-pr och skapa en PR med mina färdiga ändringar.”

Explicit anrop i lokal Codex kan göras med skillnamnet, exempelvis $break-ui. Väljaren och syntaxen kan skilja mellan klienter; kontrollera aktuell klientdokumentation.

## Verifiering

Versionsnumret i `package.json` gäller repots privata Node-paket. Pluginen har en egen versionsserie. En ändrad referensfil kan ingå i en ny pluginrelease även när både Node-paketets version och `SKILL.md` är oförändrade.

| Fråga | Kontroll |
| --- | --- |
| Vilken källa jämför jag med? | Spara hela Git-revisionen och kontrollera `git status --short -- skills catalog.json`. `--verify` läser arbetskopians filer, även lokala ändringar. Utan identifierbar Git-kopia visas `unknown`. Spara i så fall ursprungsuppgifterna för arkivet. |
| Vilken pluginrelease är registrerad? | Läs version och release-ID från det privata registret. Knyt en export till samma release innan du jämför dess uppackade `skills/`. Versionsnumret i en lös manifestfil räcker inte som kvitto. |
| Vad finns på disken? | [Kör verifieringen](../README.md#kontrollera-en-kopia-utan-att-installera) för rätt sökväg och urval. Den jämför filnamn och innehåll med SHA-256, inklusive referenser. Installerarens `assets/.codex-skills-source.json` undantas. Övriga skillmappar och pluginens manifest ingår inte i jämförelsen. |
| Vad använder chatten? | Kontrollera vilken sökväg eller plugin sessionen faktiskt läser från. Öppna den ändrade filen via den källan och prova uppgiften. Om klienten bara visar ett namn är den laddade versionen okänd. |

Exempelvis kan du be den aktuella chatten att använda `$app-store-readiness` och läsa avsnittet om Androids bakåtnavigering i `references/mobile-release-tests.md`. Be om källan och vilka inmatningssätt som kontrolleras. Ett sådant prov gäller just den filen och sessionen. Automatisk aktivering behöver provas separat. Om filändringar ännu inte syns, prova i en ny session.
