# Shaikh Sharjeel — Portfolio

Next.js (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion · Lucide.

## Run locally

Requires Node.js 20+.

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck  # TypeScript check
npm run build && npm start   # production build
```

## Where to edit things

All content lives in `src/data/`. No component needs to change for normal updates.

| What | File |
| --- | --- |
| Name, email, location, availability pill, nav links, GitHub / LinkedIn / LeetCode URLs | `src/data/site.ts` |
| Experience timeline | `src/data/experience.ts` |
| Projects (text, stack, links, screenshots) | `src/data/projects.ts` |
| Skills, "currently learning", "what I bring" | `src/data/skills.ts` |
| LeetCode numbers | `src/data/leetcode.ts` |
| Colours / theme tokens | `src/app/globals.css` (`:root` and `[data-theme="dark"]`) |

### Project screenshots
1. Save an image to `public/projects/`, e.g. `public/projects/jobxpert.png` (16:9 or similar works best).
2. In `src/data/projects.ts` set `image: "/projects/jobxpert.png"` on that project.
Projects without an `image` show a generated cover instead.

### Project links
Each project has a `links` array. Add `{ label: "GitHub", href: "https://github.com/...", kind: "repo" }` or a `live` link.
Projects with an empty array show no buttons, so nothing dead is ever displayed.

### Resume
Replace `public/resume.pdf` with your latest file (keep the name, or change `resumePath` in `site.ts`).
Note: the PDF is public once deployed, including any phone number it contains.

### Email and contact form
Change `email` in `src/data/site.ts`. The form has no backend: on a valid submit it opens the visitor's email app with the
message pre-filled. To send directly instead, add a service such as Resend or Formspree and post to it from
`src/components/contact-form.tsx`, keeping any API key in server-side environment variables.

### Site URL (sitemap, robots, Open Graph)
Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SITE_URL` to your real domain.

## Deploy on Vercel
1. Push the folder to a GitHub repository.
2. On vercel.com choose **Add New → Project**, import the repository (framework is auto-detected as Next.js).
3. Under **Environment Variables** add `NEXT_PUBLIC_SITE_URL` with your production URL.
4. Click **Deploy**. Add a custom domain under Project → Settings → Domains if you have one.

## Final check before sharing
- `npm run build` finishes with no errors or warnings.
- Resize to 1440, 1024, 768, 375 and 320px: no horizontal scroll, navbar and cards don't overlap.
- Toggle light/dark and reload; the choice persists.
- Turn on "reduce motion" in your OS; animations should calm down.
- Click every project link, the resume download and the social links.
- Open `/sitemap.xml`, `/robots.txt` and view the page title and Open Graph preview.
