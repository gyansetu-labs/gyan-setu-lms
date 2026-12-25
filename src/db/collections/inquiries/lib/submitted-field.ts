/**
 * Settings for the fields a visitor filled in: nobody can edit them, but the text stays easy to
 * read, because Payload fades read-only fields. `admin.css` lists this file so the classes work.
 *
 * @example
 * { ...submittedField, name: 'name', type: 'text' }
 */
export const submittedField = {
  access: { update: () => false },
  admin: {
    readOnly: true,
    className:
      '[--theme-elevation-400:var(--theme-text)] [&_:disabled]:opacity-100 [&_:disabled]:[-webkit-text-fill-color:currentColor]',
  },
}
