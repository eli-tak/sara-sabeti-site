# Sara Sabeti site: working notes for Claude

This folder is a git clone of https://github.com/eli-tak/sara-sabeti-site.
The live site is https://eli-tak.github.io/sara-sabeti-site/ (GitHub Pages, branch `main`, root folder).

- Before starting any work, run `git pull` so this folder has the latest version from GitHub.
- When a change is finished and the owner is happy with it, commit with a short message and `git push`.
  The live site updates about a minute after the push.
- Plain HTML, CSS and JavaScript. No build step.
- Keep images in WebP with a `-sm` (700px wide) and a large (1600px wide) version, as the existing ones are.
- If a page's content changes, update `<lastmod>` in `sitemap.xml`.
- Explain steps to the owner in simple Persian; she is new to GitHub.
