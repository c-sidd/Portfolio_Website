# Chandrachud’s personal website

A Markdown-driven personal site. Edit content in [content/](content/README.md); the build generates HTML into `dist/`.

## Everyday updates

- Add an article to `content/posts/` or a project to `content/projects/`.
- Add books, videos, certificates, and experience in their matching folders.
- Edit `content/pages/about.md` for About; edit `content/site.json` for profile details, skills, and links.
- Copy starter files from `content/templates/` and set `draft: false` to publish.

See the [content guide](content/README.md) for examples. No HTML edits are needed for content updates.

## Development

Requires Node.js 22 or newer.

```sh
npm ci
npm test
npm run dev
```

Open http://localhost:3000. Saving content rebuilds the local preview; refresh to see changes.

```sh
npm run build
```

Output is `dist/`. Open `dist/index.html` or serve that folder. Generated HTML is replaced at the next build.

## Implementation

`scripts/content.mjs` validates YAML and renders sanitized Markdown using gray-matter, marked, and sanitize-html. `scripts/build.mjs` generates all three pages using shared layouts. Content is separate from styles and browser scripts. Static rendering works without JavaScript; JavaScript adds sidebar switching and share-link copying.

The build discovers files automatically, sorts posts by date and other entries by order, excludes drafts and future posts, and checks local image references. Empty collections work. The published folder excludes raw content and dependencies. Dependencies are recorded in the lockfile.

## Deployment

`vercel.json` runs checks and builds the site into `dist/`. Git-based deployment publishes changes on `main`. Deployment protection settings are not changed by this project.

Tests cover drafts, dates, Markdown safety, invalid metadata, automatic discovery, and output regeneration.
