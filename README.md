<<<<<<< HEAD
# Gunesh Murugesan | Developer Portfolio

A modern, responsive portfolio website built with **React 18**, **Vite**, **Bootstrap 5**, custom **CSS** and JavaScript.

## Features

- Floating glass navigation bar with smooth scrolling, hover effects and an active-section indicator
- Black and red theme, with a matching warm-white and red light mode, and a smooth transition between them. The choice is saved and the system preference is used on a first visit
- Scroll progress bar and a floating back-to-top button
- Mouse effects: ember-spark cursor trail with a click shockwave, a dotted grid that lights up around the pointer, parallax movement in the hero, and glow that follows the pointer on cards
- Hero with animated typed text, portrait and call-to-action buttons
- About, Skills (animated progress bars), Projects, Education (timeline) and Contact sections
- Contact form with validation and clear status messages
- Accessible: skip link, keyboard navigation, visible focus, ARIA labels, and `prefers-reduced-motion` support
- Fast: lazy-loaded images, small dependencies and no animation libraries

## Requirements

- [Node.js](https://nodejs.org/) version 18 or newer (check with `node -v`)

## Install and run

```bash
# 1. Open a terminal in this folder
cd gunesh-portfolio

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev      # (npm start does the same)
```

Open the address shown in the terminal (usually http://localhost:5173).

## Build for production

```bash
npm run build     # creates the optimized site in the /dist folder
npm run preview   # optional: preview the production build locally
```

Upload the contents of `dist/` to any static host such as Netlify, Vercel, GitHub Pages or Cloudflare Pages. The build uses relative paths, so it also works from a sub-folder.

## Customize with your own information

### 1. Text content: `src/data/portfolioData.js`

This is the only file you need for most changes. Edit it to update:

| What | Where in the file |
| --- | --- |
| Name, title, email, phone, location | top of the file |
| GitHub and LinkedIn links | `social` |
| Intro text and the typed words | `hero` |
| About text, career goal, interests | `about` |
| Work experience (add your dates in `period`) | `experience` |
| Skills and their levels (0 to 100) | `skills` |
| Projects, tags and links | `projects` |
| Education timeline | `education` |
| Workshops and hackathons | `achievements` |

**Project links:** set `liveUrl` and `githubUrl` for each project. While `liveUrl` is empty, the button shows "Demo coming soon". Replace the default `githubUrl` (your GitHub profile) with each project's repository link.

**Skill levels:** the percentages are estimates. Change them so they reflect how you see your own skills.

### 2. Photo

Replace `src/assets/profile.jpg` with your own image (keep the same file name). A portrait photo around 900 x 1200 px works best. The same image is used in the hero and the About section.

### 3. R&eacute;sum&eacute;

Replace `public/Gunesh_Murugesan_Resume.pdf` with your latest PDF (keep the file name), or change `resumeUrl` in `portfolioData.js`.

### 4. Colours and fonts

Open `src/styles/variables.css`. Colours are defined once for dark mode and once for light mode (`--accent`, `--accent-2`, `--grad`, `--bg`, and so on). `--ember-rgb` sets the cursor spark colour. Fonts are loaded in `index.html` and named in the `--font-display` and `--font-body` variables.

### 5. Contact form

By default, the form opens the visitor's email app with the message pre-filled, so it works without a server.

To receive messages directly instead:

1. Create a free form at [Formspree](https://formspree.io) (or a similar service).
2. Copy `.env.example` to `.env`.
3. Set `VITE_CONTACT_ENDPOINT=https://formspree.io/f/your_form_id`.
4. Restart `npm run dev` (or rebuild).

### 6. Page title and description

Edit the `<title>` and `<meta>` tags in `index.html`.

## Project structure

```
gunesh-portfolio/
├── index.html                 # Page shell, fonts, early theme script
├── package.json
├── vite.config.js
├── .env.example               # Optional contact-form endpoint
├── public/
│   ├── favicon.svg
│   └── Gunesh_Murugesan_Resume.pdf
└── src/
    ├── main.jsx               # Entry point, loads all CSS
    ├── App.jsx                # Page layout and navigation links
    ├── data/
    │   └── portfolioData.js   # All your content lives here
    ├── assets/
    │   └── profile.jpg
    ├── hooks/                 # Reusable logic
    │   ├── useTheme.js        # Dark/light mode with saving
    │   ├── useScrollSpy.js    # Active nav link
    │   ├── useInView.js       # Scroll-triggered animations
    │   ├── useTyped.js        # Typewriter text
    │   └── useMouseParallax.js
    ├── components/            # Shared UI pieces
    │   ├── Navbar.jsx, ThemeToggle.jsx, ScrollProgress.jsx
    │   ├── CustomCursor.jsx, BackToTop.jsx, Footer.jsx
    │   └── GlowCard.jsx, Reveal.jsx, SectionHeading.jsx
    ├── sections/              # One file per page section
    │   ├── Hero.jsx, About.jsx, Skills.jsx
    │   └── Projects.jsx, Education.jsx, Contact.jsx
    └── styles/
        ├── variables.css      # Colours, fonts, radii (both themes)
        ├── base.css           # Typography, buttons, cards, utilities
        ├── layout.css         # Navbar, cursor, progress bar, footer
        └── sections.css       # Styles for each section
```

## Troubleshooting

- **`Missing script: "start"` or `Unknown command: "dev"`:** use `npm run dev` from inside the project folder (the one containing `package.json`). Run `npm run` to list available scripts.

- **`npm install` fails:** make sure Node.js is version 18 or newer.
- **Fonts look different offline:** the fonts load from Google Fonts. Without an internet connection, the site falls back to system fonts.
- **The custom cursor does not appear:** it is only enabled for mouse or trackpad users who have not enabled "reduce motion" in their system settings.

## Tech stack

React 18, Vite 5, Bootstrap 5, React Icons, plain CSS (custom properties) and JavaScript (ES modules).
=======
# Gunesh-porfolio
>>>>>>> a2a9343c0f8bcd93dfe8e60a5eb53bdb7b98dbd3
