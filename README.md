# Chandrachud Siddharth — portfolio

A single-page static portfolio for applied AI and Python backend work. No dependency install, build, JavaScript, API keys, or backend required.

## Preview locally

From the repository root:

    python -m http.server 8000

Open http://localhost:8000. Opening index.html directly also works.

## Update the site

- Edit index.html for project cards, public contact links, experience, and credentials.
- Edit the variables at the top of css/style.css for the color palette and type.
- Keep research or planned projects in the workbench until there is code or a demo worth featuring.
- projects.html, resume.html, blog.html, and contact.html preserve previously shared URLs and redirect to the relevant home page section.
- The contact button opens the visitor’s email app. The page does not collect form data.

## Hosting

Serve the repository root as static files. All internal files use relative paths, so the site can be hosted under a GitHub Pages project subpath. This branch does not change any Pages settings.

## Checks

Run the dependency-free checks for page structure, internal links, and redirects:

    python -m unittest discover -s tests -v
