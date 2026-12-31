# Changelog

## Ej utgivet

- Lagt till skrivskyddad `--verify` för att jämföra installerade skills och uppackade pluginexporter med källfilerna. [Verifieringsguiden](docs/USAGE.md#verifiering) skiljer källrevision, registrerad pluginrelease och aktiv session åt.

- Lagt till en [checklista för Androids bakåtnavigering och systemfält](skills/delivery/app-store-readiness/references/mobile-release-tests.md#android-back-and-system-bars). Den skiljer appens stängknapp från systemknapp och gest samt visar vad som behöver provas efter ett byte av appskal.

- Förtydligat hur delegerade granskningar avslutas och hur ett regressionstest visar det rapporterade felet. Frågor behåller sina nummer mellan omgångar. Vid ärendeskapande kontrolleras målprojekt och beroendelänkar för att undvika felriktade ärenden och dubbletter.

- Förtydligat gränsen mellan webb- och appgranskning. App-store-readiness skiljer butiksskanning från verifierad start i Android-emulator och test på fysisk telefon.

- Utökat app-store-readiness med ett [testprotokoll för mobilbyggen](skills/delivery/app-store-readiness/references/mobile-release-tests.md) som skiljer [Lovables dokumenterade kontroller](docs/PROVENANCE.md#what-lovable-documents) från egna testfall och redovisar bevis per plattform och version.

## 1.1.0 - 2026-12-17

- Granskat samtliga 33 skills mot OpenAI:s vägledning. Renodlat överlappande aktivering, flyttat villkorade mobilchecklistor till referenser och förtydligat verifiering och externa skrivningar. Alla befintliga skillnamn är kvar.
- Lagt till stödpolicy och faktiska webbläsare/WebViews i webbläsargranskning, samt en avgränsad väg för att testa moderna ersättare till gamla workarounds.
- Lagt till [fall för att testa discovery, aktivering och utfall](docs/SKILL-EVALS.md).

- Tydliggjort appägarens checklista för HTTPS-staging, separat testdatabas, hemliga servervariabler och skillnaden mellan intern appport och publik URL. Lagt till SBS som markerat portexempel och varning mot att exponera databasportar.
- Utökat web-to-mobile-app med ett återanvändbart upplägg för isolerad iOS- och Android-testning: staging-backend, lokal Supabase, HTTPS/nätverksväg, simulatorer, fysiska enheter och tydlig evidens per plattform.
- Skärpt web-to-mobile-app med tidig kontroll av Xcode/JDK/Android SDK, KVM eller fysiska enheter, byggd HTTPS-routning och tydliga bevissteg från sync till installerad app. Kompletterat app-store-readiness med WebView-pilotbevis, faktisk CORS/origin-kontroll samt rättigheter och villkor för kartor, bilder och externa dataflöden.
- Förtydligat mobilskills efter granskning av SBS, Dedquist, Spelkväll och Träningsapp: korsappberoenden, dynamisk katalog, osynkade träningsdata, sensorstöd och motsägande spelvillkor.
- Lagt till app-store-readiness med källbelagda avslagsfall och kontroll av exakt butiksversion samt web-to-mobile-app med felsökning av installerade webbklienter. Jämförelsen med fyra externa skills finns i [ursprungsunderlaget](docs/PROVENANCE.md#mobilappar).
- Utökat UI-vägledningen med formulärfel, inmatningsmetoder, dialoger, containerfrågor och tillgänglig rörelse efter granskning av GoogleChrome Modern Web Guidance.
- Utökat SEO med källkritisk konkurrentanalys och tydlig skillnad mellan observationer och trafikuppskattningar.
- Kompletterat onboarding med rättvisande, tillgänglig framstegsvisning och mätbara hypoteser.
- Förtydligat hur moderna webbfunktioner väljs utifrån webbläsarstöd, tillgänglighet och projektets komponenter.

## 1.0.0 - 2026-11-14

- Skapat en separat Codex-version av Socialmannen/skills från revision e09293227511c642ac5e00c2f4b775f1d01bd911.
- Omarbetat samtliga 28 skills för verkliga projektverktyg, Git, lokala ändringar och proportionerlig verifiering.
- Lagt till browser-qa, preview-deploy och git-pr.
- Förtydligat tillgänglighet, mobilbeteende, motion, SEO-botar, tracking och juridisk källkontroll.
- Lagt till starturval, svensk dokumentation och Codex UI-metadata.
- Lagt till en installerare med dry-run, kollisionsskydd och uppdatering av oförändrade hanterade skills.
- Lagt till validerare, beteendetester och GitHub Actions.
