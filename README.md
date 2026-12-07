# Pallavi Akasapu — Developer Portfolio

An interactive, Vice City–inspired daytime portfolio. Scroll to drive a car along the road at the bottom of the screen and visit each section: profile, skills, projects, achievements, experience and journey.

**Live site:** [pallavi-akasapu.vercel.app](https://pallavi-akasapu.vercel.app)

---

## About

I'm a B.Tech Computer Science and Engineering (AI & ML) student at ANITS, Visakhapatnam, building full stack web apps and exploring AI and machine learning. This portfolio presents my projects, skills, certifications and experience in a game-style experience that stays easy to read.

*The visual style is an original, fan-inspired design. It is not affiliated with Rockstar Games.*

## Features

- **Scroll-driven navigation:** a car moves along a road bar as you scroll, with a stop marker for each section. Click a marker to jump there.
- **Animated scene:** drifting clouds and birds, a plane with a banner, swaying palm trees and a parallax sun.
- **Sections:** Player Profile, Skill Arsenal, Mission Select (projects), Trophies and Certificates, Experience, Journey, Contact.
- **Responsive:** works on phones, tablets and desktops, with a mobile menu.
- **Accessible:** keyboard-friendly navigation, visible focus styles, and reduced-motion support (animations switch off for visitors who prefer less motion).
- **Easy to update:** all content lives in a single data file.

## Tech Stack

| Area | Tools |
| --- | --- |
| Framework | React 18 |
| Build tool | Vite 5 |
| Styling | Plain CSS (custom properties, grid, flexbox) |
| Fonts | Bebas Neue and Rajdhani (Google Fonts) |
| Hosting | Vercel |

## Projects Featured

| Project | Stack | Links |
| --- | --- | --- |
| **ReUseGo** — waste collection and recycling management platform | React, Node.js, Express.js, MongoDB | [Live](https://re-use-go.vercel.app) · [Code](https://github.com/Akasapu-Pallavi/ReUseGo) |
| **NOVA RESCUE** — emergency response app built for a hackathon | HTML, CSS, JavaScript | [Live](https://akasapu-pallavi.github.io/Mini-Projects/) · [Code](https://github.com/Akasapu-Pallavi/Mini-Projects) |
| **ShowTime** — full-stack movie booking app | Node.js, Express.js, JavaScript | [Code](https://github.com/Akasapu-Pallavi/Online_Movie_Tickect_Booking) |

## Getting Started

**Requirements:** [Node.js](https://nodejs.org) 18 or later.

```bash
# 1. Clone the repository
git clone https://github.com/Akasapu-Pallavi/my-portfolio.git
cd my-portfolio

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open the address shown in the terminal (usually `http://localhost:5173`).

### Other commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the local development server |
| `npm run build` | Creates a production build in `dist/` |
| `npm run preview` | Previews the production build locally |

## Project Structure

```
my-portfolio/
├── index.html        # Page shell, SEO meta tags and fonts
├── package.json      # Dependencies and scripts
├── vite.config.js    # Vite configuration
└── src/
    ├── main.jsx      # App entry point
    ├── App.jsx       # Page layout, scroll logic and animated scene
    ├── data.js       # All portfolio content (edit this to update the site)
    └── styles.css    # All styling and colour variables
```

## Customising

- **Update content:** edit `src/data.js` to change projects, skills, certificates, experience, journey and contact links.
- **Change colours:** edit the variables at the top of `src/styles.css` (`--sky1`, `--sky2`, `--sky3`, `--coral`, `--teal` and others).

## Deployment

The site is deployed on [Vercel](https://vercel.com). To deploy your own copy:

1. Push the project to a GitHub repository.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Keep the Vite defaults (build command `npm run build`, output directory `dist`) and click **Deploy**.

Every commit to the `main` branch redeploys the site automatically.

## Contact

- **GitHub:** [Akasapu-Pallavi](https://github.com/Akasapu-Pallavi)
- **LinkedIn:** [pallavi-akasapu](https://www.linkedin.com/in/pallavi-akasapu-903471340/)
- **Email:** akasapupallavi@gmail.com
