# Formasi Explorer 5.1 — 9 December 2026

- Add an agency-level reference panel above each vacancy's details with original Google Drive PDF links, filenames, file sizes, and Drive modification dates.
- Add a searchable PDF library in Sumber & kualitas. The current checked inventory contains 32 PDFs across 22 agency groups, including all direct PDF children of the seven agency folders.
- Display a clear missing-source message for API agencies without a mapped PDF. Do not substitute documents from another agency.
- Open PDFs in a new tab without automatically downloading large documents. Drive permissions remain unchanged; anonymous access is not claimed.
- Preserve the API snapshot, matching engine, quota totals, PDF table archive, and existing saved choices.
- Remove public back-to-project navigation from current and legacy dashboard entry pages. Display oscarmsinaga@gmail.com as non-clickable owner attribution.

## Access-control boundary

Owner-only sign-in is not configured. Removing a navigation link does not protect the publicly hosted project-directory URL. The owner label is not authentication and is never used to authorize a visitor. A verified identity provider and authorization at the protected destination are required before owner-only navigation can be enabled securely.

## Validation

Core data regression, the existing v5 browser/accessibility suite, and the new PDF-reference browser tests passed before the release workflow committed the integration. The release workflow also checks the actual GitHub Pages document library and retains screenshots and reports as artifacts.
