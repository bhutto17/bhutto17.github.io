# faizanbhutto.com

My personal site: projects, an about page, and a library. Built with [Astro](https://astro.build), plain CSS, and no client framework.

Two details make it mine:
- **A highlighter.** My name and key phrases are marked like a page in a book; links highlight on hover.
- **Every number has a receipt.** Dotted numbers open a card with the source dataset, the notebook cell and the math.

## Edit the words
All copy lives in `src/data/`:

| File | What it holds |
|---|---|
| `site.ts` | Name, links, home hero, About page |
| `projects.ts` | Projects and their receipts |
| `books.ts` | The Library: `library` (books read) and `antiLibrary` (not read yet, shown in grey), each with title, author, Google Books link and cover, plus the words for its three tabs. The nav shows it once either list has a book |

Markup inside the copy:
- `==words==` draws the highlighter on "words".
- `{{id}}` turns a receipt from `projects.ts` into a clickable number.

## Run it
```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
```

## Deploy
Every push to `main` builds and deploys to GitHub Pages (`.github/workflows/deploy.yml`). The site is live at https://bhutto17.github.io. A custom domain goes in `public/CNAME` once its DNS records are set.
