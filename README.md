# iCON Technologies — branding and communications release

This reconstructed release combines the recovered full ICON_GitHub_Direct_Access package with the subsequent Cloudflare, AI Document Studio, Website Studio Pro and Enterprise Security update packages, then applies the December 12 branding changes. It is not a verified checkout of the live GitHub repository. Compare against your current branch before merging, especially if you have made additional edits.

## Deploy to the existing Cloudflare Pages project

1. Back up the current repository (download ZIP or create a backup branch). Keep database backups private. Do not delete the current GitHub repository or Supabase project.
2. Extract this ZIP. Copy the contents of `iCON-Website-System/` (not the outer folder) into your existing `ICON-Technologies` repository, preserving the folder structure. Review differences; preserve any live-only files/configuration. Commit to a new branch, then review and merge into the production branch.
3. In Cloudflare: Workers & Pages > icon-technologies > Deployments. Check that the new GitHub commit deploys successfully. Keep the existing build settings. The site is static HTML/CSS/JS; there is no build command in this package. Site root contains index.html and _redirects. Do not upload database backups, private keys or real student files.
4. Open https://icon-technologies.pages.dev/ and the existing portal login. Test with designated test users and fictional records. The eight portal roles, existing school paths (/schools/<slug>), Website Studio Pro, security views and original database settings are retained in the recovered source.
5. Super Admin > Communications > Platform announcements > choose All active schools or Selected schools > enter title and message > Publish announcement. This creates one published record per recipient in the existing announcements table, in a single database request. Use a test school first. School dashboards and Announcements display the records; it does not send WhatsApp/SMS/email. No messages were sent by the development test.

## Existing Supabase project

Existing URL and browser publishable key in school-portal/config.js are unchanged. No new project, SQL migration or database reset required for this release. Live read-only inspection confirmed announcements, schools and platform_admins RLS, existing policies, and authenticated announcement INSERT privileges. This is not a full security audit. No live database data was modified. Public company pages are informational; the company enquiry form still prepares email locally, not a database submission. The authenticated portal and published school-site features use the original database. Provider secrets belong on the server. Retain real auth, permission, consent, encryption and recovery safeguards.

## Future updates

- Replace `assets/icon-logo.png` with the official updated PNG (maintain aspect ratio). The same asset is used on company pages, portal, generated print/AI PDF/Word/Excel and powered-by school site footer.
- Phone, WhatsApp and approved HTTPS production host settings: `assets/brand-config.js`. For a newly purchased custom domain, append the hostname to `productionHosts` and configure the exact Supabase auth redirect URLs; update static contact fallback and legal contact text when changing phone numbers. Do not remove security notices on unapproved origins.
- Portal typography: `school-portal/brand.css`; public typography: `assets/style.css`. Design Perfect is configured via a local font reference. The licensed font file was not supplied, so devices without that font use Inter/Segoe UI/Arial. To use it everywhere, obtain a licensed WOFF2, place it in assets/fonts and add its URL to the two @font-face rules. No font file is included.
- Public policies: `privacy.html` and `terms.html`. Professional wording is provided; the business must verify actual data handling, legal identity and school agreements before treating these as approved legal terms. Privacy requests may be sent to the existing business email or phone.
- CSV and JSON are machine-readable formats and do not support embedded visual logos; CSV naming is branded. The existing encrypted backup format, imported template columns and original uploaded documents remain unchanged. Branded Excel files have a logo outside the data columns. Word and PDF AI drafts retain review indicators. Historical product screenshots remain illustrative and may show the older UI branding.
- GitHub commit -> Cloudflare automatic deployment remains the normal update workflow.

## Validation performed

JavaScript syntax checks and offline Word/Excel export tests with fictional data passed. The generated Word document contains an inline image; the generated XLSX contains the logo and unchanged test cell values. Static source/link checks performed. Browser-based verification was blocked by the execution environment, so portal login, actual PDF canvas rendering, all role workflows, the live broadcast and the deployed Cloudflare build have not been tested end-to-end here. Verify these after deploying to a test branch. No new secrets or database migrations included.
