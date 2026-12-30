# Ursprung och licens

Samlingen bygger på [dedquist/skills](https://github.com/dedquist/skills), låst till revision [e09293227511c642ac5e00c2f4b775f1d01bd911](https://github.com/dedquist/skills/tree/e09293227511c642ac5e00c2f4b775f1d01bd911). Den revisionen innehåller de 28 skills som granskades före flytten.

Detta är ett nytt, fristående repo med en egen Git-historik. Föregångaren lämnas oförändrad. Skillnamnen har behållits för att göra övergången begriplig. Instruktionerna har skrivits om för Codex och referenserna har anpassats. Fyra referensfiler har i huvudsak behållits och redigerats: katalogen för extremdata, glossary-format samt exemplen för tester och mocking.

## Krediter

Den tekniska grunden kommer från [Matt Pococks skills](https://github.com/mattpocock/skills). Ursprunglig MIT-notis för Matt Pocock finns kvar i [LICENSE](../LICENSE).

Föregångarens README krediterar också [HumanLayer](https://github.com/humanlayer/skills) för PR-struktur, Googles Mantis för regler om falska positiva säkerhetsfynd och [launch readiness guide](https://ducktate.com/learn/launch-readiness/) för delar av lanseringsunderlaget.

Det medföljande ursprungsunderlaget anger dessutom följande inspirationskällor:

- [Emil Kowalski](https://github.com/emilkowalski/skills): motion, mobil webb och UI-kvalitet.
- [Corey Haines](https://github.com/coreyhaines31/marketingskills): landningssidor, prissättning, aktivering och analys.
- [Silvio Ventre](https://github.com/silvioventre/lovable-skills): kodstädning och stående instruktioner.
- [Charles Skills](https://github.com/lemonface0309/charles-skills): visuell riktning och minskad generisk AI-estetik.
- [Claudient](https://github.com/Claudient/Claudient): systematisk felsökning.
- [Anthropic Agent Skills](https://platform.claude.com/docs/en/agents-and-tools/agent-skills): principer för fokuserade skills och referenser.

Ingen automatisk hämtning från dessa inspirationskällor sker vid installation. Deras aktuella innehåll eller licenser är inte en del av installationsprocessen.

## Codex-versionen

UI-vägledningen har kompletterats med idéer från [GoogleChrome Modern Web Guidance](https://github.com/GoogleChrome/modern-web-guidance-src), npm-paketet `modern-web-guidance` version 1.0.1 (Apache-2.0). Vägledningen har anpassats till detta repos arbetsflöden; paketet installeras eller körs inte av samlingen.

Nya arbetsflöden är browser-qa, preview-deploy och git-pr. Installerare, validerare, tester, Codex-metadata och dokumentation har lagts till i denna version.

Format och upptäckt följer [Codex dokumentation](https://developers.openai.com/codex/skills/). Samlingen är ett fristående projekt och inte en officiell OpenAI-produkt.

## Äldre förbättringar

Fem idéer från MIT-licensierade grenar i föregångaren har anpassats till fyra befintliga arbetsflöden. [Avgränsad granskning](https://github.com/dedquist/skills/commit/13ea86f0b001448df1d5f61ccd1e0305fa5f8711) hör till code-review, [reproduktion av fel](https://github.com/dedquist/skills/commit/b4aa0877be8075388ab482b014d5d0116b2af206) till tdd och [frågenumrering](https://github.com/dedquist/skills/commit/884378a2912d5d0ad19b2e8f0cdf6fcfb8a564b4) till grilling. I to-spec gäller [kontroll av målrepo](https://github.com/dedquist/skills/commit/f8d26d83d3e121614e27e090bb3d131c79722470) och [verifiering av uppgifter vid överlämning](https://github.com/dedquist/skills/commit/a8c37a114f0a34d50b7c491b18320a84da771958) när användaren vill skapa ärenden.

## Mobilappar

Den 1 december 2026 jämfördes `app-store-readiness` och `web-to-mobile-app` med fyra publicerade skills. Tabellen länkar till de granskade revisionerna. Butikskraven i avslagskatalogen har separata källor hos Apple och Google.

| Granskad skill | Vad vi tog med | Vad vi valde bort och varför |
| --- | --- | --- |
| [App Store submission health](https://github.com/rorkai/app-store-connect-cli-skills/blob/13194595ab6e438f3d2695101d654510c527731d/skills/asc-submission-health/SKILL.md) | Matcha ärendet med rätt bygge och köp, kontrollera aktiv granskning före omförsök och ange vilket hinder som avgör beslutet. | Kommandon för att avbryta och skicka in en version hör till själva publiceringen. Granskningen kan användas även med enbart konsolåtkomst. |
| [Expo EAS App Stores](https://github.com/expo/skills/blob/a857fb5364531d58c6e702b3398acfbf40bbaf4b/plugins/expo/skills/eas-app-stores/SKILL.md) | Läs versionsnumret ur arkivet och kontrollera faktisk Play-kanal och målgrupp. Ett färdigt CI-jobb räcker inte för att säga att användare kan installera versionen. | EAS-specifika profiler och inloggningssteg behövs bara i projekt som använder EAS. Vi kortade också vår egen avslagsstatistik till den praktiska slutsatsen om att testa granskarens väg genom appen. |
| [Capgo Web App to Capacitor](https://github.com/Cap-go/capgo-skills/blob/e82217b8fa76e11a2b2fdb49c6a221df8359cb54/skills/webapp-to-capacitor/SKILL.md) | Testa den paketerade klienten utan utvecklingsserver. Kontrollera service worker, gamla resurser och webbens installationsuppmaning vid uppgradering. | Tjänster för liveuppdatering och leverantörsspecifika pluginval skulle höja underhållet för projekt som saknar det behovet. |
| [Capawesome Capacitor App Creation](https://github.com/capawesome-team/skills/blob/847d536b4b6b09a8c575b607beaacd864a5ca81e/skills/capacitor-app-creation/SKILL.md) | Kontrollera mobilbyggets faktiska startfil och resurser, lägg till saknade plattformar och synka efter bygget. | Frågorna om val av nytt webbramverk passar nybyggen. Här finns redan en webbplats med etablerade teknikval. |

Vi tog också bort föreskriften om en enda CI-workflow, en förutbestämd årlig SDK-uppgradering och ett spelspecifikt test ur den generella mobilguiden. Projektets befintliga byggjobb, publicerade tidsfrister och den valda användarresan styr dessa beslut.

## What Lovable documents

These are public examples and workflows. Lovable does not establish an exhaustive internal rule list here. Record a Lovable check as run only with its actual result for the candidate. A plan or code review cannot establish that a simulator or store check ran. A favorable prediction cannot guarantee approval.

- [Testing](https://docs.lovable.dev/features/mobile-apps-test) distinguishes browser preview, cloud simulators labeled Real devices (iPhone, Android phone, iPad and Android tablet), and phone installs via TestFlight or a test APK. The agent can test its changes in Build mode. Manual simulator time can consume credits. Check costs before starting and stop sessions you started when finished. Verify the loaded revision after rebuilding or reloading.
- [Backend and features](https://docs.lovable.dev/features/mobile-apps) explains why the Android test APK can use preview server code while TestFlight and store builds use published code. Accounts and data can be shared. Verify the actual target before writes. An installed client can outlive a server deployment.
- [App Store](https://docs.lovable.dev/features/mobile-apps-app-store) checks cover code, listing and App Store Connect details. Examples include a missing privacy link, unfinished screen and unclear photo access explanation.
- [Google Play](https://docs.lovable.dev/features/mobile-apps-google-play) describes app and listing checks, signed AAB and listing assets. Lovable-generated upload keys are unavailable for download and absent from exported code. Distinguish the upload key from the Play app signing key.

For a compatible project with a mobile target, open **Mobile → Publish → Launch your app** (select Mobile first on mixed projects). Read **App Store (iOS)** checks in the review steps or the check result on the **Play Store (Android)** row. The linked guides document these in-product results. They do not establish a standalone scanner API. Download can create a new bundle and Fix all starts remediation. Neither is a read-only way to inspect a result.

The Android [ADB device states](https://developer.android.com/tools/adb#devicestatus) explain why a connected emulator can still be booting. The boot and journey criteria below are our verification practice.

The [release test protocol](../skills/delivery/app-store-readiness/references/mobile-release-tests.md) adds our own scenarios and evidence criteria.
