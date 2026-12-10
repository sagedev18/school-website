# Bright Future Academy — School Website

A responsive, multi-page website for Bright Future Academy, a nursery, primary and secondary school. Built with plain HTML, CSS and JavaScript — no build step required.

## What it does

The site promotes the school and helps parents learn about programmes, fees, teachers and how to enrol.

| Section | Page | Purpose |
|---------|------|---------|
| Home | `index.html` | Hero banner, enrolment stats, school levels (Nursery/Primary/Secondary), why-choose-us features, campus gallery, parent testimonials (carousel), FAQ accordion, CTA |
| Nursery | `pages/nursery.html` | Ages 2–4 programme, daily schedule, curriculum areas, enrolment CTA |
| Primary | `pages/primary.html` | Grades 1–6 programme, subjects offered, class highlights, apply CTA |
| Secondary | `pages/secondary.html` | Grades 7–12 programme, curriculum tracks, core subjects, student development, apply CTA |
| Teachers | `pages/teachers.html` | Teacher profiles by level (Nursery/Primary/Secondary), support staff, teacher qualities |
| Fees | `pages/fees.html` | Fee structure per level, payment plans, payment methods, scholarships, online portal info, policies |
| Contact | `pages/contact.html` | Contact info, working hours, working contact form (Formspree), Google Maps embed, quick links |

## Key features

- **Responsive design** — works on phones, tablets and desktops (`css/style.css` media queries + `overflow-x: hidden`)
- **Smart navigation bar** — sticky on scroll; hides when scrolling down, reappears when scrolling up; mobile hamburger menu on all pages; active page highlighting
- **Back-to-top button** — appears after scrolling 400px
- **Skip-to-content link** — accessibility improvement
- **Contact form** — submits to [Formspree](https://formspree.io) via `fetch` with success/error states (`pages/contact.html`)
- **Google Maps embed** — school location on the Contact page (requires an API key)
- **Testimonial carousel** — horizontal snap carousel on the Home page
- **FAQ accordion** — expandable questions on the Home page
- **Animated counters & scroll reveal** — stats count up and elements fade in as you scroll (`js/main.js`)
- **SEO** — Open Graph tags on every page, `sitemap.xml`, `robots.txt`, favicon, `preconnect` for Google Fonts
- **Reduced motion** — respects `prefers-reduced-motion` for accessibility

## File structure

```
school-website/
├── index.html                # Home page
├── sitemap.xml               # SEO sitemap
├── robots.txt                # Search engine instructions
├── assets/
│   └── favicon.svg           # Site icon
├── css/
│   ├── style.css             # Main styles (all pages)
│   └── buttons.css           # Reusable button styles
├── js/
│   └── main.js               # Nav, counters, reveal, form, carousel, FAQ, back-to-top
└── pages/
    ├── contact.html
    ├── fees.html
    ├── nursery.html
    ├── primary.html
    ├── secondary.html
    └── teachers.html
```

## Setup & deployment

No install or build step is needed — just open any `.html` file in a browser.

### GitHub Pages
1. Push to a `username.github.io` repo (this repo is `sagedev18/sage-dev.github.io`)
2. In GitHub repo **Settings → Pages**, set source to branch `main`, folder `/ (root)`
3. Site is at `https://sagedev18.github.io/school-website/index.html`

### Vercel
1. Import the repo at [vercel.com](https://vercel.com)
2. Set **Root Directory** to `school-website`
3. Deploy — auto-deploys on every push to `main`

## Configuration needed before launch

1. **Contact form** — In `pages/contact.html`, replace `YOUR_FORM_ID` in the form `action` URL with your Formspree form ID:
   ```html
   <form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
   ```
   Create a form at [formspree.io](https://formspree.io) to receive submissions.

2. **Google Maps** — In `pages/contact.html`, replace `YOUR_GOOGLE_MAPS_API_KEY` in the map iframe `src` with a Google Maps Embed API key:
   ```html
   src="https://www.google.com/maps/embed/v1/place?key=YOUR_GOOGLE_MAPS_API_KEY&q=..."
   ```

3. **Domain/SEO** — Update `https://brightfuture.example.com/` in `sitemap.xml`, `robots.txt` and every page's `og:url` to your real domain.

## Tech stack

- HTML5
- CSS3 (custom properties, grid, flexbox, animations)
- Vanilla JavaScript (IntersectionObserver, fetch, scroll handling)
- Google Fonts (Poppins)
- Formspree (form backend)
- Google Maps Embed API (map)

## License

MIT — free to use for personal or commercial projects.
