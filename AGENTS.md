# Gyan Setu UI

## Responsive design

- Treat mobile and desktop as equally important. Every UI change should look polished and professional on phones, tablets and large screens.
- Use responsive layouts, consistent spacing, clear visual hierarchy and legible text. Reflow content without clipping, overlap or unintended horizontal page scrolling.
- Make controls easy to tap, provide visible keyboard focus and keep menus, dialogs and form actions reachable on small screens. Preserve all functionality across screen sizes.
- Verify changed screens at narrow mobile and desktop widths before finishing. Check intermediate widths, long English and Nepali text, and relevant loading, empty and error states.

## Public website

- Always use the shared shadcn/ui components in `src/components/ui` for public-facing controls and UI patterns. Compose them into pages and features. Never build a custom replacement for a shadcn component.
- Check the installed components first. When shadcn/ui provides a missing component, install it with `pnpm exec shadcn add <component>` using the project's `components.json`. Install only the components needed for the task.
- Choose the custom shadcn control whenever one is available. Use `Select`, `Combobox`, `DropdownMenu`, `NavigationMenu` or `ContextMenu` as appropriate. Do not install or use native variants such as `NativeSelect`, or build menus and selects with raw HTML.
- Use the shared theme tokens and component variants. Keep the Luma style, blue primary, navy ink, sky and pale blue surfaces, gold highlights, small corner radius, Cyan charts, Andika body text (`font-sans`), Lora headings (`font-serif`) and Caveat for small handwritten accents (`font-hand`). Mukta and Martel are the fallbacks for Nepali text.
- Show a pointer cursor on enabled clickable controls. Preserve the appropriate cursor for disabled controls, text entry and resizing.

## Libraries and forms

- Do not build things from scratch when an established library already does the job. Check the installed packages first, then install a well-maintained one. Use library icons (Lucide or Tabler) directly and never paste their SVG code.
- Validate forms with Zod. Keep one schema per form and use it in both the browser and the server action. Always validate again in the server action.
- Build public forms with `react-hook-form` and `zodResolver`, together with the shared `Field` components.

## Payload admin

- Use Payload's built-in UI by default. Only add shadcn/ui or customize an admin control when the user explicitly requests it.
- Keep public theme styles scoped to the frontend. Preserve existing admin customizations unless the user asks to change them.

## Search (planned)

- The website will get a search feature later. An unused version for posts was removed in December 2026. Start from it instead of from scratch: Payload's `@payloadcms/plugin-search`, together with the old `src/search/beforeSync.ts` and `src/search/fieldOverrides.ts`. Plugins are now set up in `src/shared/payload/plugins.ts`.
- See the old code with `git show 2fe05bd:src/search/beforeSync.ts` and `git show 2fe05bd:src/plugins/index.ts`. Use it for study materials and subjects instead of posts, and create a new migration for its tables.

## Database migrations

- After changing a collection, global, block or field, run `pnpm payload migrate:create <name>` and commit the new files in `src/db/migrations` with the change. Vercel runs pending migrations on every deploy through the `vercel-build` script.
- Review the generated SQL before committing, especially when it drops or renames columns, because it runs on the live database.
- Never run `payload migrate` against the local database. It is kept in sync automatically in development.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
