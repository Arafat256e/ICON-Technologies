# ICON direct-access development package

Root index.html is the public homepage. Portal Login opens school-portal/index.html using a relative link, including when hosted at a repository subpath. The existing Supabase browser configuration is unchanged. No migration or new account is required for local development.

## Upload
Extract the ZIP and upload its contents, preserving assets/ and school-portal/. On GitHub, choose Settings > Pages > Deploy from a branch > main > /(root). Check that the deployment succeeds.

## Important
GitHub Pages is for eligible project showcases, not commercial SaaS or sensitive transactions. Use this package for local development or an eligible development preview only; do not enter personal credentials or use real school records on GitHub Pages. Test authenticated flows locally with dedicated test users and fictional records; use appropriate production hosting for live school operations. Keep any backend secrets out of the repository. Existing Supabase configuration is preserved; no live auth or deployment test was performed.
