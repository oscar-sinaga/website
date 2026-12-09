# Formasi Explorer — UI/UX v5

## Purpose
Help a visitor find relevant vacancies, inspect their original requirements, and compare the distribution without mistaking a matching education label for administrative eligibility.

## Information architecture
- **Cari formasi:** primary filters, live counts, concise results, original source detail.
- **Analisis persebaran:** interactive distributions using the same active filters.
- **Tersimpan:** saved vacancies on the active source. IDs are stored only in this browser under `cpns.saved.v1`; there is no account, backend profile, or SSCASN synchronization. Clearing browser storage clears these choices. A storage-blocked browser keeps choices only for the current session.
- **Sumber & kualitas:** snapshot timestamp, manifest, scope limitations, and API/PDF reconciliation.

Search comes before analysis. Advanced filters are progressively disclosed in a native modal dialog. Each active filter can be removed independently. Missing education is never presented as unrestricted eligibility.

## Design system
Self-contained light interface with an off-white canvas, white surfaces, ink text, and teal actions. System sans-serif fonts avoid loading a font CDN. Use consistent spacing, restrained borders, tabular numerals, short labels and full original text inside details. Color is not the only indication of active, saved or disabled states.

Desktop supports a fixed navigation rail and table/card results. Small screens use a bottom navigation and one-column cards, without requiring a sideways table scroll for the main task. The wide source-audit table is intentionally contained in its own keyboard-focusable scrolling region.

## Interaction
- Search updates automatically with a short debounce.
- Qualification suggestions support Arrow Up/Down, Enter, Escape and pointer selection. Suggested counts describe the entire active source, not all other selected filters.
- `/` focuses keyword search when no text input or dialog is active.
- Native dialogs support focus containment and Escape.
- Clipboard sharing includes filters and source, not saved IDs. When clipboard access is unavailable, a selectable URL appears in a dialog.
- CSV export includes all filtered records, not only the visible page.
- Original qualification strings, requirements, IDs and quota are retained. Title case is presentation only.

## Integrity boundary
`core-v4.js`, source datasets, and BKN import logic are not changed by this redesign. API and PDF remain independent views; quotas are never combined. `app-v5.js` verifies catalog counts against the manifest before displaying them.

## Accessibility targets and checks
The implementation targets visible focus, clear labels, meaningful accessible names, sufficient text contrast, keyboard-operable controls, reduced-motion preferences and responsive reflow. References: W3C WCAG 2.2 and WAI-ARIA Authoring Practices combobox pattern.

`tests/design-v5.cjs` exercises the actual Chromium browser against the checked-out real snapshot, writes screenshots and machine-readable results, and runs axe-core checks for WCAG A/AA rule tags. `tests/core.cjs` separately tests matching and data integrity across the snapshot.

Automated passes do not constitute accessibility certification. Human screen-reader testing and moderated usability research are not represented as having been completed.

## Release and rollback
The v5 candidate is `index-v5.html` with `styles-v5.css` and `app-v5.js`. Publish the tested candidate to `index.html` after review. The existing `index-v4.html`, `app-v4.js`, and `styles-v4.css` are retained for rollback. No scheduled data-sync frequency is changed by the UI release.
