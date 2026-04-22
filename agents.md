# Agents Notes

## Purpose

Context Pack Studio helps users turn vague AI coding requests into structured, exportable context packs with token-aware strategy comparison, history snapshots, and bilingual UI support.

## File Map

- `index.html`: main structure for the hero, step workflow, summary cards, preview pane, and action controls.
- `styles.css`: visual system, layout, typography, responsive behavior, and animated background styling.
- `app.js`: local state, bilingual copy, workflow rendering, analysis logic, snapshot history, import/export, and demo query support.
- `.github/workflows/deploy.yml`: GitHub Pages deployment workflow for the static site.
- `docs/`: screenshot, GIF, and demo support assets.
- `README.md`: bilingual project documentation with inspiration sources, innovation, and usage notes.

## Guardrails

- Keep the product local-first and static-deployable unless a backend adds very clear user value.
- Preserve the visible Chinese / English toggle in the UI.
- Do not reduce the app into a simple form-plus-result page; keep the multi-step workflow, comparison logic, history, and export flow intact.
- If extending the analysis, prefer deterministic heuristics over fake AI claims.
- If revising the design, keep the interface polished and intentional rather than flattening it into a generic dashboard.

## Next-Step Ideas

- Add reusable templates for website, extension, internal tool, and automation project types.
- Support zipped multi-file export such as `brief.md`, `tasks.md`, and `agents.md`.
- Add richer diff rendering between snapshots instead of simple score/token deltas.
- Add optional import from markdown requirement documents and transform them into the structured pack.
