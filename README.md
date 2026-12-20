# ORBIT — Explore the Universe ✦

A responsive, single-page space-exploration website built with plain HTML, CSS and vanilla JavaScript. ORBIT presents an animated solar system, an interactive planet explorer and a short showcase of landmark space missions, all wrapped in a dark, glassmorphism-style "deep space" theme.

No frameworks, no build step and no dependencies to install. Open `index.html` and it runs.

---

## Features

- **Animated hero section** with a pulsing Sun and counter-rotating orbit rings.
- **Interactive solar system** — all eight planets orbit the Sun at different speeds. Click any planet to open its details, and hover over the system to pause the animation.
- **Planet cards** — a grid of the eight planets, each labelled by type (terrestrial, gas giant or ice giant) with an "Explore Planet" button.
- **Planet detail modal** showing the planet's description, diameter, day length and number of moons. Close it with the ✕ button, by clicking outside it, or with the `Esc` key.
- **Space missions section** featuring Voyager 1, James Webb and Chandrayaan-3.
- **Scroll-aware UI** — the navbar darkens as you scroll, the active nav link follows the section in view, and content fades in as it enters the viewport.
- **Fully responsive** layout with a mobile hamburger menu and breakpoints at 1000px, 700px and 380px.
- **Animated starfield and nebula background**, built entirely with CSS.

## Tech stack

| Layer | Details |
| --- | --- |
| Markup | HTML5 |
| Styling | CSS3 (custom properties, Grid, Flexbox, keyframe animations, `backdrop-filter`) |
| Logic | Vanilla JavaScript (DOM APIs, `IntersectionObserver`) |
| Fonts | [Orbitron](https://fonts.google.com/specimen/Orbitron) and [Inter](https://fonts.google.com/specimen/Inter) via Google Fonts |

## Project structure

```
byte/
├── index.html   # Page structure: navbar, hero, solar system, planet grid, modal, missions, footer
├── style.css    # Theme, layout, animations and responsive breakpoints
└── script.js    # Navigation, planet data, modal logic, scroll effects
```

### How `script.js` is organised

| Section | What it does |
| --- | --- |
| Mobile navigation | Toggles the hamburger menu and closes it when a link is tapped |
| Planet database | A `planets` object holding the diameter, day length, moon count and description for each planet |
| Planet modal | `openPlanet()` fills and shows the modal, `hideModal()` closes it |
| Event wiring | Connects planet cards and orbiting planets to the modal |
| Navbar scroll effect | Changes the navbar background after 50px of scrolling |
| Active link tracking | Highlights the nav link of the section currently in view |
| Reveal animations | Fades and slides elements in as they enter the viewport |
| Solar system hover | Pauses orbit animations while the cursor is over the system |

## Getting started

### Prerequisites

Just a modern web browser. An internet connection is needed to load the Google Fonts; without it the page falls back to default system fonts.

### Run locally

```bash
# Clone the repository
git clone https://github.com/iangrybird62-stack/byte.git
cd byte

# Option 1: open the file directly
open index.html          # macOS
xdg-open index.html      # Linux
start index.html         # Windows

# Option 2: serve it locally
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Customisation

- **Edit planet facts:** update the `planets` object near the top of `script.js` (diameter, day length, moons, description).
- **Change the colour theme:** edit the CSS variables in the `:root` block at the top of `style.css` (`--bg`, `--purple`, `--blue`, and so on).
- **Add a mission:** copy an `<article class="mission-card">` block inside the `.mission-grid` in `index.html` and change its text.
- **Tune orbit speeds and sizes:** adjust the `*-orbit` rules in `style.css` (`width`, `height` and `animation-duration`).


# Planet textures

The 3D viewer shows a photo texture for any world listed in `REAL_TEXTURES`
(near the top of the 3D viewer section in `script.js`). Worlds without a
texture keep the generated surface.

## Included

| File | Used for |
| --- | --- |
| `earth_atmos_2048.jpg` | Earth |
| `earth_clouds_1024.png` | Earth cloud layer |
| `moon_1024.jpg` | The Moon |

These three files come from the `examples/textures/planets` folder of the
three.js repository (https://github.com/mrdoob/three.js), which is MIT licensed.
Check that repository if you need the exact terms for the images.

## Adding more

1. Get an equirectangular (2:1) map, for example 2048 x 1024 pixels.
2. Save it here, for example `mars.jpg`.
3. In `script.js`, add or uncomment the matching line in `REAL_TEXTURES`:
   `Mars: "assets/textures/mars.jpg",`

Free sources to check (read each site's licence and credit it if required):

- Solar System Scope textures, https://www.solarsystemscope.com/textures/ (Creative Commons Attribution 4.0, credit required)
- NASA image and 3D resources, https://nasa3d.arc.nasa.gov/ and https://visibleearth.nasa.gov/

Textures must be served over http (a local server or GitHub Pages).
They cannot load when `index.html` is opened directly from the disk.


## Known issues and ideas

- The navbar contains a **"NASA Today"** link (`#nasa`), but there is no matching section yet, so the link does not scroll anywhere. It looks intended for a future live-data section, such as NASA's Astronomy Picture of the Day.
- Planet facts such as moon counts are hard-coded and will go out of date as new moons are confirmed.
- The page title and branding say "ORBIT", while the repository is named `byte`.
- Possible next steps: add real planet imagery, extra missions, and a keyboard focus trap inside the modal for better accessibility.

## Browser support

Works in current versions of Chrome, Edge, Firefox and Safari. It relies on `IntersectionObserver`, CSS Grid, `clamp()` and `backdrop-filter`.

## License

No license file is included in the repository. Add one (for example MIT) if you want others to be able to reuse the code.

---

Made for space enthusiasts ✦
Author @iangrybird62-stack Raj Kumar 
a curious and creative engineering student
