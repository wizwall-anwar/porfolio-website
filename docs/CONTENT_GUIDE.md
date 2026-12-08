# Adding Content (no local setup needed)

You can add notebook posts and projects straight from GitHub's website — no terminal, no git, works from your phone. Every commit auto-deploys to Vercel in ~1-2 min.

## Add a notebook post

1. Go to `github.com/wizwall-anwar/porfolio-website` → `content/notebook/`
2. Open `_TEMPLATE.mdx`, click the **Copy raw file** (or select-all the raw contents).
3. **Add file → Create new file**, name it `your-slug.mdx`, paste, edit.
4. Set `status: "published"` when ready (leave `"draft"` to keep it hidden).
5. **Commit changes.** Done — it appears at `/notebook/your-slug`.

## Add a project card

Same flow in `content/projects/`, copying that folder's `_TEMPLATE.mdx`.
(Full case-study pages like Fast-SCNN are hand-built in `src/app/work/<slug>/` — ask Claude for those.)

## Rules that silently break things

- `slug` must equal the filename without `.mdx`, and becomes the URL.
- Notebook `category` must be EXACTLY one of: Building · Data & AI · Problem Solving · Systems & People · Learning · Career · Experiments
- `date` is `YYYY-MM-DD` (notebook) — projects use a free-form year string.
- No `"` inside the `title:` line.
- Files starting with `_` are ignored (that's why the templates never show).

## Safety net

If a file's frontmatter is malformed or missing a `slug`, the build **skips just that file** (with a warning in the Vercel build log) instead of taking the whole site down. So a typo breaks at most the one post, and you fix it with another commit. There's still no preview before it goes live, so for a notebook post, committing and glancing at the live page is the loop.
