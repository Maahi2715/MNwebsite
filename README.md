# Marutinandan Engineering Works — React Site

Converted from the Figma prototype into a React (Vite) project. Faithful to the
design's structure, colors, and copy, but rebuilt with normal responsive flow
(flexbox/grid) instead of the raw absolute positioning Figma exports by default,
so it works on mobile and tablet too.

## Run it

```bash
npm install
npm run dev
```

Then open the printed local URL (usually http://localhost:5173).

## Build for production

```bash
npm run build
```

Output goes to `dist/`.

## Structure

```
src/
  App.jsx                 top-level layout
  components/
    Navbar.jsx / .css      sticky header, nav links, mobile menu
    Hero.jsx / .css        3-image banner with headline
    ServiceCards.jsx/.css  horizontal-scroll service strip
    About.jsx / .css       about blurb + Vision/Mission/Values
    WhyChooseUs.jsx/.css   6-card reasons grid
    Industries.jsx/.css    industries-served list
    Gallery.jsx / .css     15-image gallery grid
    Contact.jsx / .css     quality-assurance blurb + enquiry form
    Footer.jsx / .css      copyright footer
  assets/images.js         image URL constants
  styles/global.css        CSS variables (colors/fonts) + resets
```

## Important: swap the image URLs before shipping

`src/assets/images.js` currently points at Figma's temporary asset-hosting URLs
(`https://www.figma.com/api/mcp/asset/...`). **These links expire after about 7
days.** Before deploying:

1. Download each image from the Figma file (or export directly from the
   original design) into `src/assets/img/`.
2. Update the constants in `images.js` to point at those local files, e.g.
   `import heroBg1 from './img/hero-1.jpg'`.

## Notes on fidelity

- Colors, type (Poppins), copy, and section order match the Figma file closely.
- The enquiry form is wired up with local React state (`Contact.jsx`) but
  doesn't submit anywhere yet — connect it to your email service / backend
  endpoint of choice.
- The "Industries We Serve" card in Figma sits behind a background image with
  overlaid text; this build uses a simpler list card for clarity/legibility —
  swap in a background image on `.industries__card` if you want the original look.
