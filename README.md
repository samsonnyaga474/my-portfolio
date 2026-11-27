# Samson Nyaga — Personal Portfolio

A personal developer portfolio built with React 19, Vite and Bootstrap 5.
Information Science student in Nairobi, Kenya.

[![React](https://img.shields.io/badge/React-19.3.1-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8.3.8-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3.9-7952B3?logo=bootstrap&logoColor=white)](https://getbootstrap.com/)
[![Three.js](https://img.shields.io/badge/Three.js-0.187.0-000000?logo=three.js&logoColor=white)](https://threejs.org/)

---

## 📸 Website Preview

| View | Screenshot |
|------|------------|
| Desktop — Hero section | ![Desktop Hero](docs/images/desktop-hero.png) |
| Desktop — Projects section | ![Desktop Projects](docs/images/desktop-projects.png) |
| Mobile — Full view | ![Mobile View](docs/images/mobile-view.png) |

All screenshots are genuine captures from the running development server.

---

## Contents

- [About the Project](#about-the-project)
- [Website Sections](#website-sections)
- [Key Features & Interactions](#key-features--interactions)
- [Technology Stack](#technology-stack)
- [Project Architecture](#project-architecture)
- [Project Structure](#project-structure)
- [Installation & Setup](#installation--setup)
- [Available Scripts](#available-scripts)
- [Development & Production Build](#development--production-build)
- [Vercel Deployment](#vercel-deployment)
- [Live Portfolio URL](#live-portfolio-url)
- [Contact & Links](#contact--links)

---

## About the Project

This is a personal portfolio website for Samson Nyaga, an Information Science
student at the Technical University of Kenya in Nairobi. The site is built as a
single-page application with full-screen sticky sections that transition
cinematically as the user scrolls — a car-window style effect where incoming
sections progressively take over the viewport while previous sections move away.

The design uses a restrained colour palette of lime (`#E3FF00`), teal
(`#01A79E`), orange (`#FF6A00`), near-black (`#0C0B0B`), dark surface
(`#141414`) and white (`#FFFFFF`), with Host Grotesk as the primary typeface.

The site respects `prefers-reduced-motion`: animations pause, transforms are
disabled and background videos stop when the user has requested reduced motion.

---

## Website Sections

| Section | Component | Description |
|---------|-----------|-------------|
| Hero | `Hero` | Introduction, split-flap text animation ("Areas I'm exploring"), interactive Three.js lanyard badge, and two call-to-action buttons. |
| About | `About` | Keyboard-accessible card stack with four cards: About Me, Mission, Values and Proof. Selection is user-driven. |
| Skills | `Skills` | Continuous horizontal logo loop for HTML5, CSS3, JavaScript, React, Vite, Bootstrap, Git, PHP and SQLite, plus skill groups for areas being explored and strengthened. |
| Projects | `Projects` | Three project cards with 3D tilt hover effects: TicketsKenya (in progress), Computer Pride Project and StockSight. |
| Education | `Education` | Bento-grid layout covering formal study (BSc Information Science), practical training (Computer Pride), independent learning and applied project work. |
| Contact | `Contact` | Contact methods: email, phone, GitHub and location (Nairobi, Kenya). |

The site has **6 scroll sections** (Hero through Contact), each wrapped in a
`ScrollSection` component for the car-window transition. A separate `Footer`
component sits at the bottom of the Contact stage with section navigation links
and a dynamic copyright year — it is not a scroll section and is not part of the
car-window transition.

Navigation is provided by **GooeyNav**, a sticky top bar with a liquid "gooey"
active pill that slides between items based on scroll position. On mobile it
shows a simpler list layout. GooeyNav links to the 6 sections via in-page hash
anchors (`#hero`, `#about`, etc.) — there is no client-side router.

---

## Key Features & Interactions

| Feature | Description |
|---------|-------------|
| Car-window scroll | Full-screen sticky sections layer over each other as you scroll; outgoing sections move up and shrink slightly. |
| Gooey navigation | Sticky top nav with an SVG-filtered liquid pill that follows the active section. |
| Split-flap text | Mechanical character-flip animation for cycling phrases (respects reduced motion). |
| Interactive 3D lanyard | Draggable, flippable Three.js badge with lanyard physics. Falls back to a lightweight 2D card if WebGL is unavailable. |
| Tactile buttons | Pressable CTA buttons with optional eye-tracking pupils that follow the cursor. |
| Background videos | Local MP4 video used in Hero and Contact/Footer backgrounds, with poster image fallback. Pauses on reduced motion. |
| Reduced motion | All animations, transforms and video playback respect `prefers-reduced-motion: reduce`. |
| Keyboard accessibility | Skip link, focus outlines, ARIA attributes and keyboard-operable card buttons. |

---

## Technology Stack

| Layer | Technology | Version | Role |
|-------|-----------|---------|------|
| Framework | React | 19.3.1 | UI component library |
| Build tool | Vite | 8.3.8 | Dev server and production bundler |
| CSS framework | Bootstrap | 5.3.9 | Layout and responsive utilities |
| 3D graphics | Three.js | 0.187.0 | Interactive lanyard badge (loaded from unpkg CDN) |
| Styling | Plain CSS | — | Custom CSS with CSS variables; no Tailwind |
| Typeface | Host Grotesk | — | Google Fonts (weights 400–700) |
| Linting | ESLint | 10.14.0 | Code linting with React hooks plugin |

---

## Project Architecture

### React Application Architecture

```mermaid
graph TD
    index.html --> main.jsx
    main.jsx --> App.jsx
    App.jsx --> GooeyNav[GooeyNav]
    App.jsx --> Hero[Hero]
    App.jsx --> About[About]
    App.jsx --> Skills[Skills]
    App.jsx --> Projects[Projects]
    App.jsx --> Education[Education]
    App.jsx --> Contact[Contact]
    App.jsx --> Footer[Footer]

    Hero --> SplitFlapText[SplitFlapText]
    Hero --> Lanyard[Lanyard]
    Hero --> TactileButton[TactileButton]

    Lanyard -.-> ThreeJS[Three.js via unpkg CDN]
    main.jsx --> Bootstrap[Bootstrap CSS + JS]
    main.jsx --> CSS[Custom CSS stylesheets]
```

### Website Section Navigation

```mermaid
graph LR
    subgraph Navigation
        GooeyNav["GooeyNav (sticky top bar)"]
    end

    subgraph ScrollSections
        Hero[Hero / #hero]
        About[About / #about]
        Skills[Skills / #skills]
        Projects[Projects / #projects]
        Education[Education / #education]
        Contact[Contact / #contact]
    end

    Footer[Footer<br/>not a scroll section]

    GooeyNav --> Hero
    GooeyNav --> About
    GooeyNav --> Skills
    GooeyNav --> Projects
    GooeyNav --> Education
    GooeyNav --> Contact

    Hero -.-> |hash link| About
    About -.-> |hash link| Skills
    Skills -.-> |hash link| Projects
    Projects -.-> |hash link| Education
    Education -.-> |hash link| Contact
```

### Build Workflow

```mermaid
graph TD
    subgraph Development
        Dev["npm run dev<br/>Vite dev server<br/>localhost:5173"]
        Lint["npm run lint<br/>ESLint on src/"]
    end

    subgraph Production
        Build["npm run build<br/>vite build<br/>output: dist/"]
        Preview["npm run preview<br/>serve dist locally"]
    end

    Dev --> Lint
    Lint --> Build
    Build --> Preview
```

---

## Project Structure

```
my-portfolio/
├── docs/                 # Documentation and screenshots
│   └── images/           # Genuine website screenshots
│       ├── desktop-hero.png
│       ├── desktop-projects.png
│       └── mobile-view.png
├── public/                 # Static assets served at root
│   ├── favicon.png         # Logo / browser tab icon
│   ├── portrait.jpg        # Portrait used in lanyard badge
│   ├── contact-footer-background.mp4   # Background video (Hero & Contact)
│   └── contact-footer-background-poster.jpg  # Video poster fallback
├── src/
│   ├── main.jsx            # React entry point; imports Bootstrap + CSS
│   ├── App.jsx             # Top-level component; composes all sections
│   ├── getFlowTop.js       # Utility: computes section scroll offsets
│   ├── components/
│   │   ├── GooeyNav.jsx    # Sticky nav with gooey active pill
│   │   ├── Hero.jsx        # Hero section (split-flap + lanyard + CTAs)
│   │   ├── About.jsx       # About section (card stack)
│   │   ├── Skills.jsx      # Skills section (logo loop + groups)
│   │   ├── Projects.jsx    # Projects section (3 project cards)
│   │   ├── Education.jsx   # Education section (bento grid)
│   │   ├── Contact.jsx     # Contact section (contact methods)
│   │   ├── Footer.jsx      # Footer (nav links + copyright)
│   │   ├── ScrollSection.jsx # Sticky car-window section wrapper
│   │   ├── Lanyard.jsx     # Interactive Three.js 3D badge
│   │   ├── SplitFlapText.jsx # Mechanical split-flap text animation
│   │   └── TactileButton.jsx # Pressable CTA button with eye tracking
│   ├── data/
│   │   └── images.js       # Central image references (logo, portrait)
│   └── styles/
│       ├── index.css       # CSS variables, reset, base typography
│       ├── layout.css      # Layout, navbar, hero, sections, gooey nav
│       ├── components.css  # Buttons, badges, cards, split-flap, lanyard, tactile
│       ├── sections.css    # About, skills, education, contact, footer styles
│       ├── projects.css    # Project cards and grid
│       └── responsive.css  # Mobile breakpoints and reduced-motion rules
├── eslint.config.js        # ESLint flat config
├── vite.config.js          # Vite configuration with React plugin
├── index.html              # HTML shell; mounts #root
├── package.json            # Dependencies and npm scripts
└── README.md               # This file
```

---

## Installation & Setup

### Prerequisites

- Node.js (LTS recommended)
- npm (comes with Node.js)

### Steps

```powershell
# Clone the repository
git clone https://github.com/samsonnyaga474/my-portfolio.git

# Enter the project directory
cd my-portfolio

# Install dependencies
npm install

# Start the development server
npm run dev
```

The site will be available at `http://localhost:5173` by default.

---

## Available Scripts

| Script | Command | Purpose |
|--------|---------|---------|
| `dev` | `npm run dev` | Start the Vite development server with hot module replacement |
| `build` | `npm run build` | Build the project for production output to `dist/` |
| `lint` | `npm run lint` | Run ESLint on the `src/` directory |
| `preview` | `npm run preview` | Serve the production build locally for testing |

There is no test script configured in this project.

---

## Development & Production Build

### Development

```powershell
npm run dev
```

Starts the Vite dev server. Changes to source files are reflected in the
browser automatically via hot module replacement.

### Linting

```powershell
npm run lint
```

Runs ESLint against all JavaScript and JSX files in `src/`. Use this before
committing to catch style and potential issues.

### Production Build

```powershell
npm run build
```

Creates an optimized production build in the `dist/` directory. The output is
static HTML, CSS and JavaScript, ready for deployment to any static hosting
provider.

### Preview Production Build

```powershell
npm run preview
```

Serves the `dist/` build locally so you can verify the production output
before deploying.

---

## Vercel Deployment

This is a static Vite site and is ready for deployment on Vercel without any
server-side configuration.

### Recommended settings

| Setting | Value |
|---------|-------|
| Framework preset | Vite |
| Build command | `npm run build` |
| Output directory | `dist` |
| Install command | `npm install` |

### Steps

1. Push this repository to GitHub.
2. Import the repository in Vercel (Add New → Project → Import Git Repository).
3. Vercel will auto-detect the Vite framework.
4. Confirm the build command is `npm run build` and the output directory is `dist`.
5. Deploy.

No `vercel.json` is required. The site uses in-page hash navigation
(`#section`), so no client-side routing rewrite rules are needed.

> Deployment has not been performed yet. This section documents the process
> for when you are ready to deploy.

---

## Live Portfolio URL

The live portfolio URL will be added here once the site is deployed to Vercel.

> No live URL has been established yet. This section is a placeholder for the
> production deployment.

---

## Contact & Links

| Method | Value |
|--------|-------|
| Email | samsonnyaga473@gmail.com |
| Phone | +254 715385073 |
| GitHub | https://github.com/samsonnyaga474 |
| Location | Nairobi, Kenya |

### Related Projects

- [TicketsKenya](https://github.com/samsonnyaga474/TicketsKenya) — Event ticketing platform (PHP 8, SQLite, JSON fallback)
- [Computer Pride Project](https://github.com/samsonnyaga474/computer-pride-project) — Responsive multi-page website (HTML, CSS, Bootstrap 5, PHP, MySQL)
- [StockSight](https://github.com/samsonnyaga474/stocksight-lstm) — Stock analysis and forecasting dashboard (Python, PyTorch LSTM, Streamlit, SQLite)

---

## Notes

- The interactive Three.js lanyard badge loads Three.js 0.187.0 from unpkg at
  runtime. A network connection is required for the 3D version; a lightweight
  2D fallback badge is shown if WebGL or the module is unavailable.
- Background videos are stored locally in `public/` and do not require
  external video requests.
- The video used in the Hero and Contact/Footer sections is by Nicola Narracci
  from [Pexels video 27980029](https://www.pexels.com/video/abstract-background-with-blue-lines-and-dots-27980029/),
  used under the [Pexels License](https://www.pexels.com/license/).
