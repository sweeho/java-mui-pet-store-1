---
ticket: SWHJ9-T-0008
mockups: [SWHJ9-MCK-19, SWHJ9-MCK-20]
---
# Design check

Tokens changed to match the mockups: none. The mockup's brand, text, divider, surface and success colours, font and 8px radius already equal `design/tokens.mui.json`.

The built screen was measured at `/populating` with the populate request held pending (the loading state). The mockup moves through its steps on a timer, so only its first moments are comparable.

## SWHJ9-MCK-19 · Populating page (/populating, loading, 1440)
![mockup](design-check/SWHJ9-MCK-19-mockup.png) ![built](design-check/SWHJ9-MCK-19-built.png)
![diff](design-check/SWHJ9-MCK-19-diff.png)
Measured: 6.0% of pixels differ, 83 differences (first run, no earlier run).
Differences left:
- "missing in built" for every nav item, "Sign in", footer links and the rail footer: the rail, top bar and footer belong to the shared shell, which the approved site shell mockup decides (this mockup and the shell mockup disagree on the icon font). The built shell carries these elements with its own SVG icons, but the script matches the mockup's icon ligature text ("home", "database"), which the built icons do not contain.
- "text: Operations / Home / Database": case and ligature text of the same shell items.
- "3 of 5 steps", "Done", "Waiting", "check", "progress_activity": sample progress in the mockup. The built page makes one request, so the steps are all Loading and then all Done, and it shows "0 of 5 steps" while waiting.
- "Please wait. Leaving this page does not stop the load." and "info": the built page shows the red message "Please wait while the Java Pet Store Supplier Application is being populated..." that LDG-L0-54-008 requires.
- "Java™ Pet Store Demo 1.3.2" and the BluePrints link: only in built; LDG-L0-54-008 requires them and the mockup does not show them. They sit at the foot of the "What gets loaded" card.
- "arrow_forward Go to the landing page": the built button has no leading arrow icon.

## SWHJ9-MCK-20 · Populating page, mobile (/populating, loading, 390)
![mockup](design-check/SWHJ9-MCK-20-mockup.png) ![built](design-check/SWHJ9-MCK-20-built.png)
![diff](design-check/SWHJ9-MCK-20-diff.png)
Measured: 21.1% of pixels differ, 99 differences (first run, no earlier run). Page height: mockup 1003px, built 1252px.
Differences left:
- The same shell, sample-progress and required-copy differences as MCK-19, for the same reasons.
- Page height: the built page also holds the legacy banner text (LDG-L0-54-008) and wraps the step rows' locale chips; the mockup's sample state is shorter.
