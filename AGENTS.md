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
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## AI Call Agent widget
- The third-party voice agent widget mounts in the `#ai-call-agent` container inside the hero card on `/` — the most prominent spot for visitors; keep it there.

## Deployment
- Select Nitro's Netlify preset only when `NETLIFY=true` and publish `dist`; this generates Netlify SSR functions while preserving Lovable's deployment target elsewhere.

## Page navigation
- Keep the floating navigation linked to section anchors and the existing adviser card; this preserves the widget's visitor-detail collection before a call.
- `AdviserCallForm` keeps the `data-call-button` enabled and blocks clicks in the capture phase until `src/lib/call-form.ts` validation passes; field required/optional/off comes from the widget's public config (all required as fallback).
