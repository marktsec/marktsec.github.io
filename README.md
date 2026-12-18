# marktsec.github.io

Personal cybersecurity and threat intelligence research site built with Jekyll for GitHub Pages.

## Publishing New Original Articles

1. Copy `_drafts/article-template.md` to `_posts/YYYY-MM-DD-your-slug.md` (files inside `_drafts/` are ignored during live GitHub Pages builds).
2. Place screenshots or diagrams in `assets/images/<your-slug>/` and reference them as `/assets/images/<your-slug>/image.png`.
3. Use any combination of the site's supported filter categories in frontmatter:
   - `Threat-Intelligence`
   - `Malware`
   - `Ransomware`
   - `Detection-Engineering`
4. Set `origin: original` (or omit `origin`—any post without `origin: cybereason-archive` renders as `ORIGINAL`).

## Adding External Publications

Add a new entry to `_data/external_articles.yml`:

```yaml
- title: "Article Title"
  date: 2026-12-04
  url: https://example.com/article-url
  categories:
    - threat-intelligence
    - malware
  tags:
    - Tag1
    - Tag2
  excerpt: "Short summary shown on the card."
```
