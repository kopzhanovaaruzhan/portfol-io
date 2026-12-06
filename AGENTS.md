<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Portfolio architecture
- Keep the portfolio at the index route with native section anchors; the required TanStack bootstrap remains, with no additional routing library or backend.
- Keep all visitor-facing text in the typed translation dictionary and update language metadata after hydration; this prevents SSR mismatches and makes every language complete.
- Store only the language preference, guarded against blocked browser storage; no other client persistence is needed.
- Prerender the public index and use relative Vite assets to support static hosting without a running application server.
- Keep unfilled contacts as non-interactive placeholders until a valid address or profile URL is supplied; fabricated mail links would be broken or misleading.
- Define editorial visual styles and tokens in the global stylesheet and reuse the portfolio section components to keep presentation consistent.
- Keep only UI components reachable from portfolio imports and their dependency closure; audit source, CSS, and configuration before removing packages so cleanup preserves rendering and tooling.
