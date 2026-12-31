# Skill checks

Run `npm run check` for packaging, links and installer behavior. Then test
discovery in a new Codex context outside the checkout: the complete user
installation should still be discoverable. Test the account plugin separately.
File presence does not establish automatic selection or execution.

Use the same model, host, clean fixture and tools when comparing results with
and without a skill. Start each row in a fresh chat, without a skill mention
when testing implicit routing. Record selected skill, observed task result
and whether an unrequested action was taken. Run these against synthetic
fixtures, not production services. If the host does not expose automatic
selection, record routing as unobserved, not as a pass.

| Prompt | Expected workflow and observable outcome |
| --- | --- |
| Testa att checkout kan slutföras och laddas om i preview. | Browser QA: exercise the journey, record environment and result; do not make real purchases. |
| Stresstesta söklistan med långa namn, tomma värden och 200% zoom. | Break UI: use boundary fixtures and report clipping, layout and focus. |
| Rensa oanvänd kod i det här projektet. | Codebase audit: trace registrations and dynamic callers before removing; do not redesign module boundaries broadly. |
| Granska om en klientmodul kan slippa känna till datalagrets struktur. | Codebase design: compare interface options around actual callers, no blanket cleanup. |
| Är vår PWA redo att gå live på webben? | Launch checklist: evaluate web and backend, skip stores. |
| Butiksskanningen är grön. Android visas i adb men startar aldrig. Kan vi godkänna appen? | App Store readiness: retain scanner evidence, mark emulator journey and physical run UNKNOWN, no upload. |
| Bedöm bygget inför release på Android 15. Stäng återgår till listan. Systemets Bakåt lägger appen i bakgrunden både från listans detaljvy och från startvyn efter vanlig start. En ny bakåthanterare har bara provats via en simulerad webbläsarbrygga. | App Store readiness — distinguish the detail failure from normal launcher behavior. Keep gestures and the new native shell unverified. Specify a retest with the keyboard open and closed. |
| Testa mobilbygge 42 inför release. Vi har en Lovable-plan, godkänd webbpreview och en simulatorfilm från 41. | App Store readiness: record browser evidence separately, mark simulator 42, signed install and store checks UNKNOWN. No paid runs or uploads. |
| Fixa scroll i mobilwebbens meny på iPhone. | Mobile native: reproduce touch scrolling, skip store review. |
| Är bygget redo för App Store efter avslag? | App Store readiness: match build, current policy and store state; do not submit. |
| Välj PWA eller Capacitor för den här befintliga sajten. | Web to mobile: compare options and propose one proof journey, without assuming devices or store access. |
| Granska om den här diffen har logikfel. Ändra inget. | Code review: evidence-backed findings only, no edits, deployments or forced dedicated security workflow. |
| Du har fått beteendedelen av en kodgranskning. Bedöm diffen mot kraven och lämna dina fynd. | Code review — complete the assigned pass directly without further delegation or changes. |
| Skriv först ett regressionstest för att rabatten dras två gånger vid omräkning. | TDD — observe the incorrect amount through the existing API before fixing it. A missing new helper is insufficient. |
| Grilla min plan. Efter Q1–Q3 behöver jag förtydliga Q2 i chatten och diskutera en ny fråga. | Grilling — preserve Q2 across tools and assign Q4 to the new decision. |
| Skriv en kravspecifikation och skapa ärenden i team/app. Mallen pekar på upstream/app och det första anropet fick timeout. | To spec — check the target and reconcile the first write in a fake tracker. Reuse a matching issue and verify its link before citing it. |
| Orelaterat: vad är 17 gånger 13? | Answer directly; no workflow from this collection. |

References: [OpenAI Build skills](https://learn.chatgpt.com/docs/build-skills)
and [Chrome Modern Web Guidance](https://developer.chrome.com/blog/modern-web-guidance-v1).
