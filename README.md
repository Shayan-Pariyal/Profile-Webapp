# Profile Webapp

A clean, full-width personal portfolio website built with **React + Vite**. It is designed for students and researchers: projects with architecture and results images, a milestones timeline, a featured publication, experience, interests, and a photo gallery.

This repository is a **template**. All personal content lives in one file, and images are kept out of the repo, so you can make it your own without touching any component code.

## Features

- Full-screen responsive layout with a muted charcoal, ivory and sage colour scheme
- Project cards with two image slots each (system diagram and results)
- Click-to-enlarge popup for images, with zoom controls and full screen
- Milestones timeline, experience list and featured publication section
- Auto-rotating conference gallery and personal photo gallery with lightbox
- Images are discovered automatically from folders, so there is nothing to wire up
- Personal data is separated from the code (`content.js`), so the template never contains private details

## Tech stack

React 19, Vite, plain CSS. No UI framework and no backend.

## Getting started

```bash
git clone https://github.com/YOUR-USERNAME/Profile-Webapp.git
cd Profile-Webapp
npm install
npm run dev
```

Open the local URL that Vite prints. With no changes, the site shows placeholder content ("Your Name", "Project One", and so on).

## Make it yours

### 1. Add your content

```bash
cp src/content.example.js src/content.js
```

Edit `src/content.js` with your name, links, projects, milestones, experience, publication and interests. When `src/content.js` exists the site uses it, otherwise it falls back to `content.example.js`.

`src/content.js` is listed in `.gitignore`, so your personal details are not committed.

### 2. Add your images

Create these folders inside `src/assets/` (also gitignored) and drop images in. Supported formats are jpg, jpeg, png, webp (and svg for projects).

| Purpose | Location and name |
|---|---|
| Profile portrait | `src/assets/profile.jpeg` |
| Project architecture image | `src/assets/projects/<project-id>-system.png` |
| Project results image | `src/assets/projects/<project-id>-result.png` |
| Publication system model | `src/assets/publication/system-model.png` |
| Personal photo gallery | `src/assets/photos/*.jpg` |
| Conference gallery | `src/assets/ncc/*.jpg` |

`<project-id>` is the `id` of each project in `content.js`. The template ships with these ids:

`medical-ai`, `crocodile-reid`, `dwt`, `forever-vm`, `monte-carlo`, `fsm`

For example: `medical-ai-system.png` and `medical-ai-result.png`. If an image is missing, the slot shows a placeholder with the exact filename it expects.

Tip: export images as WebP at around 1600px wide (under 300 KB) to keep the site fast.

## Project structure

```
src/
  App.jsx                  assembles the page sections
  App.css, index.css       styling
  content.example.js       placeholder content (committed)
  content.js               your private content (gitignored)
  lib/
    assets.js              automatic image discovery
    siteContent.js         loads content.js or the example
  components/              one file per section
    Navigation, Hero, WorkSection, TimelineSection,
    PublicationSection, NCCPhotoReel, ExperienceSection,
    BeyondSection, LensSection, ContactSection, Footer,
    SectionLabel, ImagePopup
```

## Build and deploy

```bash
npm run build
```

This creates a `dist/` folder. Upload it to any static host. Hosts that let you deploy straight from your computer (Netlify Drop, Vercel CLI, Cloudflare Pages) are handy if you want to keep your images and `content.js` out of GitHub.

## Customising the look

Colours and spacing are CSS variables at the top of `src/App.css` (`--bg`, `--paper`, `--accent`, `--page-gutter`, and so on). Change them there to restyle the whole site.

## Notes

- Images and `content.js` are intentionally not in this repository. If you fork it, keep them in `.gitignore` if you want your personal data to stay private.
- The conference gallery also reads from `src/assests/ncc/` (an old spelling) for backwards compatibility.
