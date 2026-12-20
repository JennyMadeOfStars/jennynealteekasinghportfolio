# Jennifer Neal-Teekasingh
My personal web development portfolio, live at [jennynt.com](https://jennynt.com).

## Technologies
Next.js (App Router, static export), React, JavaScript, CSS

### Features
- Static HTML for every page, so search engines see real content
- Sun/moon (light/dark) theme toggle that remembers your choice
- Responsive design
- Resume built from the data files in `src/data`

## Run it
```
npm install
npm run dev      # local dev server at http://localhost:3000
npm run build    # writes the static site to ./out
```

## Deploy
`wrangler.jsonc` serves `./out` on Cloudflare: run `npm run build`, then `npx wrangler deploy`.

## Where things live
- `src/app` – one folder per page (`work`, `resume`, `services`, `contact`)
- `src/components` – header, footer, hero, cards
- `src/data` – resume content (`experience.js`, `projects.js`, `certifications.js`) and site copy (`site.js`)
- `public/assets` – images

### Licenses
This is my personal portfolio site and represents my development skills.
This repository is for viewing purposes only.
