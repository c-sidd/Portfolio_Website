# Your website knowledge base

Write here. The build automatically creates homepage lists, sidebar links, and full pages from Markdown. You do not need to register entries in HTML or JavaScript.

| Content | Location |
| --- | --- |
| Articles | `posts/` |
| Projects | `projects/` |
| About | `pages/about.md` |
| Books | `books/` |
| Videos | `videos/` |
| Experience | `experience/` |
| Certificates | `certifications/` |
| Intro text for books and videos | `pages/books.md`, `pages/videos.md` |
| Name, hero, portrait, skills, links, contact, headings | `site.json` |
| Copyable starter files | `templates/` |

## Add a blog

Copy `templates/post.md.example` into `posts/my-first-post.md`. The filename becomes the permanent link: `writing.html#my-first-post`. Use lowercase letters, numbers, and hyphens in filenames.

```markdown
---
title: "My first post"
summary: "A sentence about it."
category: "Cloud"
date: "2026-12-13"
draft: false
---

This is my article.

## A section

Write paragraphs, **bold text**, lists, and [links](https://aws.amazon.com).
```

Keep the `---` lines. The top part is YAML metadata; the rest is Markdown. Quoting text avoids problems with colons. Use `draft: true` or `draft: false` without quotes. Posts appear newest first. Future dates hide posts until a build on or after that date (India time). A future date does not trigger a scheduled deployment by itself.

## Add other entries

Copy the matching example into its folder, change the extension to `.md`, fill in the fields and body, and set `draft: false`. `order: 1` appears before `order: 2`. Delete a file to remove an entry. Renaming it changes its URL.

Projects require `github`; `live` is optional. Videos require `url`. Books can have optional `url`, `author`, and `cover`. Certificates require `issuer` and `verification`; `expires` is optional. `technologies` is a YAML list.

## Images

Add images to the repository's `assets/images/` folder. Use `![Description](assets/images/example.png)` in a post or project. Use filenames without spaces. Markdown supports headings, paragraphs, lists, tables, quotes, and code blocks. Scripts and embedded players are stripped; videos link to their hosting platform.

## Preview

Run `npm ci` once, then `npm run dev`. Open http://localhost:3000. Save edits and refresh: the preview rebuilds automatically. Invalid content produces a terminal error while keeping the last valid preview. Stop with Ctrl+C.

## Publish

Commit and push updates to `main` once Vercel is connected. Vercel automatically tests, builds, and deploys the site. On GitHub, use the pencil button to edit a file, or **Add file → Create new file** to create `content/posts/my-title.md`. Commit to `main` to publish. Pull requests do not publish to production until merged.

Saving locally only changes your local preview; it does not publish. Drafts are excluded from the deployed site but remain readable in this public GitHub repository. Keep private notes elsewhere.
