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

## Project rules

- All editable site content (contacts, navigation, services, gallery photos, testimonials) lives in `src/data/site.ts`; components read from it and never hard-code it. Why: the owner must be able to update content in one place.
- Every WhatsApp link is built with `whatsappUrl()` from `src/lib/whatsapp.ts`. Why: one source for the official number.
- Booking rules (validation, message text) live in `src/lib/booking.ts` and are covered by `src/test/booking.test.ts`; the form is client-only and hands off to WhatsApp, with no backend. Why: the owner chose WhatsApp as the only destination for requests.
- Site sections are independent components in `src/components/site/`; each nav item is its own route file. Why: reusable sections, crawlable pages.
- Photos are CDN assets (`src/assets/*.asset.json`) in two widths, rendered through `Picture`. Why: fast loading without layout shift.
