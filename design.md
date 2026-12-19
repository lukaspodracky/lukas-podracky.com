# Design

This site follows the luk design system. Its manual, colours and Figma links live in the separate `luk-design-system` project.

- `src/styles/luk/` is copied from there. Do not edit it here. To update it, run this from this folder:

  ```bash
  python3 ../luk-design-system/scripts/sync_tokens.py src/styles/luk --tailwind
  ```

- In pages and components, use roles such as `text-muted` or `bg-surface`, never fixed colours. `npm test` catches the most common mistakes.
- Look at every change in light and dark.
