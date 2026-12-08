# Editing the site

## The easy way: the visual editor (phone-friendly)

Go to **`https://portfolio-anwar-zeta.vercel.app/admin/`** and sign in.

**First-time login (once):** click **Sign In with Token**. The dialog links to a GitHub
page with the right permissions pre-selected — generate the token, copy it, paste it back.
It's remembered in that browser. (Make the token no-expiry, or you'll repaste it when it lapses.)

Then you get a visual editor — no Markdown by hand — for:
- **Notebook** — write posts. Set Status to **Published** to go live, **Draft** to hide.
- **Projects** — the project summary cards.
- **Pages → About** — your About prose.
- **Pages → Resume** — summary, experience, projects, education, skills, etc.

Hit **Save**/**Publish** → it commits to GitHub → the site redeploys in ~1-2 min.
Works the same on your phone.

## The manual way (fallback)

You can still edit the files directly on github.com if the editor is ever down:
- Notebook posts: `content/notebook/*.mdx` (copy `_TEMPLATE.mdx`)
- Projects: `content/projects/*.mdx`
- About: `content/pages/about.md`
- Resume: `content/pages/resume.json`

## Rules that silently break things
- A notebook/project `slug` must be lowercase-with-hyphens and becomes its URL.
- Notebook `category` must be one of: Building · Data & AI · Problem Solving · Systems & People · Learning · Career · Experiments
- Files starting with `_` are ignored (that's why the templates never show).

## Safety net
If a content file is malformed, the build skips just that file (with a warning in the Vercel
log) instead of taking the whole site down. There's no preview before publish, so for a
notebook post, publish and glance at the live page.

## What the editor can't touch
The two flagship case studies (`src/app/work/fast-scnn-road-segmentation`,
`.../financial-well-being`) are hand-built interactive pages, not content — ask Claude to change those.
