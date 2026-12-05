# ComicVerse

> **Savage Stories • Weird Heroes • Unlimited Chaos**

ComicVerse is a static webcomic showcase built with vanilla HTML and CSS, featuring original broken-humor comic episodes (*Mautcast: Multiverse Of Chutiyapa*) and character profiles.

**Live Site:** https://comicverseoxlong.pages.dev

---

## Features

- **Comic-Book Aesthetic:** Bold black borders, hard drop shadows, comic-style speech bubbles, and custom typography (`Bangers` & `Comic Neue`).
- **Episode Archive:** Dedicated pages for each episode with cover artwork, bilingual (English & Hinglish) synopses, and episode-to-episode navigation.
- **OG Character Gallery:** Responsive grid showcasing featured characters with uniform card layouts.
- **Responsive Design:** Adapts cleanly across desktop and mobile viewports.

---

## Tech Stack

- **HTML5** — Semantic page structure across the homepage and episode pages
- **CSS3** — CSS Grid, Flexbox, sticky header, hover transitions, and media queries
- **Google Fonts** — [`Bangers`](https://fonts.google.com/specimen/Bangers) & [`Comic Neue`](https://fonts.google.com/specimen/Comic+Neue)
- **Hosting** — [Cloudflare Pages](https://pages.cloudflare.com/)

---

## Project Structure

```text
comicverse/
├── index.html          # Main landing page (episodes grid & OG characters)
├── style.css           # Global stylesheet for homepage and episode pages
├── navigation.js       # Back-to-home navigation, keyboard shortcuts & prefetching
├── episode1.html       # Episode #1 - The Gathering
├── episode2.html       # Episode #2 - The Context-less Chutiyapa
├── episode3.html       # Episode #3 - The Controversy
├── episode4.html       # Episode #4 - The Bhoot-Pret Controversy
├── episode5.html       # Episode #5 (Work in Progress)
├── episode6.html       # Episode #6 (Draft)
├── images/             # Episode covers and character portraits
├── googlec48a6e0f836b0955.html # Google Search Console verification
├── robots.txt          # Search engine crawler rules
├── sitemap.xml         # Sitemap for published pages
├── .editorconfig       # Editor formatting rules
├── .gitignore          # Git ignore rules
├── LICENSE             # MIT License
└── README.md
```

---

## Running Locally

You can open `index.html` directly in your browser, or run a local static server for development:

1. **Clone the repository**
   ```bash
   git clone https://github.com/zoxlong404/comicverse.git
   cd comicverse
   ```

2. **Start a local server** (choose any option):
   ```bash
   # Using Python
   python -m http.server 8000

   # Or using Node.js
   npx serve .
   ```
   *(Or open the folder in VS Code and click **Go Live** with the Live Server extension.)*

3. Open `http://localhost:8000` in your browser.

---

## Roadmap

- [ ] Complete and publish Episode #5 & Episode #6
- [ ] Add full multi-page comic reader views per episode
- [ ] Link character **VIEW DETAILS** cards to dedicated character bio pages

---

## Author

Created by **Z.Oxlong** — [GitHub](https://github.com/zoxlong404)

© 2026 ComicVerse. All original artwork and characters belong to the creator.
