# Static hosting

This portfolio is a single public page with native anchor navigation. It uses the required Lovable TanStack Start template (React and Vite), not React Router. It has no database, authentication, server functions, or backend-dependent content.

The Vite configuration uses `base: './'` and prerenders `/`. For a production export, run `bun run build` outside the Lovable editing session and locate the generated public folder containing `index.html` and its asset directory. Upload the entire contents of that folder together, not the source files or server bundle. No application server is needed for the prerendered page and its client-side language switching.

The preview has been verified, but an exported production folder has not been tested on a shared host. Check that the generated `index.html` and all referenced assets exist before uploading. If hosting inside a subdirectory, verify asset references and the page URL on that host; the embedded router bootstrap is still part of the required framework.

Google Fonts uses HTTPS and fallback fonts are provided. All remaining visual elements are local markup and CSS. Browser storage contains only the language preference, and there are no tracking scripts or cookies added by the portfolio.

The school name, email, project names, and profile links are intentionally unfilled. An unknown email is plain text rather than a broken `mailto:` link. Add a mail link only after a valid real address is supplied.