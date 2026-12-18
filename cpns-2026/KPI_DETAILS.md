# KPI detail explorer — 18 December 2026

The Quota, Formasi, Instansi and Jabatan unik cards are native keyboard-accessible buttons. They open a modal explorer containing the complete filtered result set, not only the currently visible table page.

- Formasi and quota cards show source rows, quota, agency, role, category, placement, qualifications and source salary. Rincian opens the existing full-detail modal with requirements and documents.
- Instansi groups filtered rows by exact source agency name, with row count, quota, distinct jobs and distinct placements. Open a group to inspect its formasi.
- Jabatan groups by exact source job name, with row count, quota, agency count and placements. Open a group to inspect its formasi.
- Search, sorting, 25/50/100-row pagination, first/last page and full-result CSV export are available. Export is not limited to the visible page.
- Main filters, source selection and saved-only view are respected. A modal captures a copy of the filtered row list when opened; navigation within it does not mutate the main filters.
- Each source row contributes quota once regardless of how many education qualifications it lists. Unknown quota is distinct from zero, and partially known totals are labelled. API and PDF modes are never combined.
- Native dialogs support Escape, focus return and nested full-detail access. Text is rendered with textContent; CSV cells guard formula injection.

Integration: index.html and index-v5.html load kpi-drilldown-v1.js before app-v5.js. The app supplies a small context/detail adapter; the module does not depend on private global state.

Tests: node cpns-2026/tests/kpi-drilldown.cjs; NODE_PATH pointing to Playwright and axe-core, node cpns-2026/tests/kpi-drilldown-browser.cjs. Browser checks cover real snapshot totals, all-result CSV export, group navigation, filter preservation, nested detail, empty results, keyboard, mobile and accessibility.

Competition data now includes the 17 December 2026 08:00 WIB release: 23 agencies, 1,967,538 applicants and 1,121,008 submitted registrations. Source URLs are stored with the release in competition-sources.json. Older releases remain intact. The vacancy snapshot and official quota audit still date to 9 December; this update does not claim they have been refreshed. Applicant statistics remain agency-level, not degree/job/formation-level competition or selection probabilities.
