# Frame to Final

A B2B video-editing service website for wedding videographers and studios.

Static HTML/CSS/JS, deployed on Vercel.

## Structure
- `index.html`, `services.html`, `portfolio.html`, `about.html`, `contact.html` — pages
- `style.css` — all styles
- `site.js` — shared behaviour (menu, scroll reveal, header state)
- `vercel.json` — clean URLs (`/portfolio` instead of `/portfolio.html`) and basic security headers
- `sitemap.xml`, `robots.txt` — SEO

## Things to update by hand
- `your-image.jpg` (Home and About) — add your photo
- Social share image: pages point at `Thumbnails/N&N PREWED thumb.jpg`; add a 1200×630 `og-cover.jpg` and update the `og:image` / `twitter:image` tags
- Contact form uses Web3Forms (access key is in `contact.html`)
