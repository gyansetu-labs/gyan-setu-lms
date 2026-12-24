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
- Use the shared theme tokens and component variants. Keep the Luma style, Neutral base, Indigo theme, deep navy primary, Cyan charts, Mukta body text and Martel headings.
- Show a pointer cursor on enabled clickable controls. Preserve the appropriate cursor for disabled controls, text entry and resizing.

## Payload admin

- Use Payload's built-in UI by default. Only add shadcn/ui or customize an admin control when the user explicitly requests it.
- Keep public theme styles scoped to the frontend. Preserve existing admin customizations unless the user asks to change them.
