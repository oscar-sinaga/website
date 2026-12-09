# Agency documents and public navigation

Inventory checked 9 December 2026: 32 PDFs in 22 agency groups from the user-provided Drive folder, including every direct child in the seven nested agency folders. Names, sizes, and Drive modification times are preserved. Document kinds are navigation labels inferred from filenames, not legal classifications. File modification dates are not document issue dates.

PDFs are linked at agency level in vacancy details and in the searchable source library. This does not assert that each API row has been reconciled to a PDF row. Kemdiktisaintek has API data but no mapped PDF in this inventory; the UI states that explicitly. Google Drive sharing permissions are not changed and anonymous access is not asserted. API data, PDF quota totals, and qualification matching remain unchanged.

## Owner navigation limitation

The public back-to-project link is removed from index.html, index-v5.html, and index-v4.html. The owner email oscarmsinaga@gmail.com is noninteractive attribution, not authentication. No typed email, URL parameter, or localStorage flag can enable this removed link. There is currently no deployed identity provider/session backend in this dashboard, so an owner-only return button has NOT been enabled. The root project directory is still publicly hosted and can be reached by its direct URL. Its hosting/privacy settings and unrelated projects were not changed.

To enable actual owner-only access, configure a verified sign-in provider and server-side authorization for the owner account. Protect the destination itself if its content is intended to be private; hiding a button or checking email only in client code is not an access-control boundary. Do not put client secrets or personal access tokens in this static site.
