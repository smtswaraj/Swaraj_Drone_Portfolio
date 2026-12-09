# Swaraj Nayak — Drone Portfolio

A responsive React + Vite portfolio starter with reusable components and centralized content data.

## Run locally

1. Install Node.js (18+ recommended).
2. In this folder, run:

   ```bash
   npm install
   npm run dev
   ```

3. Open the local URL printed by Vite.
4. Create a production build with `npm run build`.

## Project structure

```text
src/
  components/
    Navbar.jsx
    SectionHeading.jsx
    ProjectCard.jsx
    ServiceCard.jsx
    Footer.jsx
  data/
    portfolio.js
  App.jsx
  main.jsx
  styles.css
```

## Update content without changing components

Edit `src/data/portfolio.js`:
- Update your email and phone.
- Add or edit projects in `projects`.
- Replace each `videoId` with the ID from your YouTube video URL. If blank, the card opens a search on your channel.
- Update services and capability tags.

The current project names and descriptions are starter copy based on the themes you've discussed. Replace them with the exact videos you want clients to see. Images are visual placeholders from Unsplash; replace them with your own drone stills for a fully authentic portfolio.

## Important before publishing

- Add your real email and phone number in `src/data/portfolio.js`.
- Replace placeholder images with licensed footage/stills you own.
- Add exact YouTube video IDs to each project.
- Only list services, certifications, permissions or qualifications you actually hold. The starter intentionally avoids claiming drone certifications.
- The website links to your YouTube channel: https://www.youtube.com/@SwarajNayak-iphon
