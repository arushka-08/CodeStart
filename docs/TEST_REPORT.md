# Manual test report worksheet

**Status:** Not run during authoring. This document is a handoff checklist, not a claim that every browser and viewport has passed. Record the browser, date, tester, and observed result before the defense.

| Check | Steps | Expected result | Status / notes |
| --- | --- | --- | --- |
| Required: burger menu | On each of the five pages at 375px, open the menu, follow a link, reopen it and press Escape. | `aria-expanded` matches the open state; link and Escape close the menu. | Not run — assign M1 |
| Required: theme | Change theme, reload, then visit each page. | Chosen theme remains visible across pages and reloads. | Not run — assign M2 |
| Required: project cards | On Home, search and choose each category; try a query with no match. | Twelve data-backed cards; count updates; empty-state message appears; no HTML injection. | Not run — assign M1 |
| Required: Java form | Submit empty, malformed and valid values; test optional phone empty and formatted; try age 15 and 16. | Field errors appear beside invalid entries, first error receives focus; valid form announces success and clears. | Not run — assign M4 |
| Python tabs | Click each tab, then use Left/Right arrows while focused on the tablist. | One panel is visible; focus and `aria-selected` follow the active tab. | Not run — assign M2 |
| Assembly converter | Enter decimal, binary, hex, invalid characters, empty text and values below/above the range. | Valid values show grouped 32-bit binary, padded `0x` HEX and `mov eax`; invalid values explain the issue. | Not run — assign M3 |
| Scroll-to-top | Scroll the Assembly page below 400px, activate the created control. | Control appears after the threshold and returns smoothly to the top. | Not run — assign M3 |
| C++ slider and accordion | Use Next/Previous, all dots, ArrowLeft/ArrowRight, then open different error cards. | Four local SVG slides loop without autoplay; only one error card stays open. | Not run — assign M5 |
| Java modal and code lab | Open each concept, close with ×, backdrop and Escape; tab through dialog; cycle code examples. | Correct details appear; focus stays in the dialog and returns to its opener; code/output update. | Not run — assign M5 |
| Responsive layout | Inspect every page at 375px and 1280px. | No horizontal page overflow; content and controls remain readable and usable. | Not run — all members |
| Console and file links | Open F12 Console on each page, exercise visible controls, follow every main navigation link. | No red console errors; all internal pages and local SVG files load. | Not run — all members |

## Recording a run

For each row, replace **Not run** with **Pass** or **Fail**, add the date and browser, and describe any defect. Fix failures and rerun the affected row. Capture the final GitHub Pages URL in the team's README only after the team has published its version.
