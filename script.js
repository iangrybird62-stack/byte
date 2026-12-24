/* ==========================================
   ORBIT - EXPLORE THE UNIVERSE
   Complete and self-contained JavaScript
   ========================================== */

document.addEventListener("DOMContentLoaded", () => {

    // ----------------------------------------
    // PLANET DATA
    // ----------------------------------------

    const planets = {
        Sun: {
            isStar: true,
            color: "#f5a623",
            description: "The star at the center of our Solar System.",
            diameter: "1,392,700 km",
            distance: "149.6 million km (from Earth)",
            temperature: "5,500°C surface",
            type: "Star",
            moons: "8 planets"
        },
        Moon: {
            color: "#a8a8a8",
            description: "Earth's only natural satellite.",
            diameter: "3,474 km",
            distance: "384,400 km",
            distanceLabel: "DISTANCE FROM EARTH",
            temperature: "-173°C to 127°C",
            type: "Moon of Earth",
            moons: "0"
        },
        Europa: {
            color: "#d9c9b4",
            description: "An icy moon of Jupiter hiding a global ocean.",
            diameter: "3,122 km",
            distance: "671,000 km",
            distanceLabel: "DISTANCE FROM JUPITER",
            temperature: "-160°C",
            type: "Moon of Jupiter",
            moons: "0"
        },
        Titan: {
            color: "#d99a3e",
            description: "Saturn's giant moon with thick air and methane lakes.",
            diameter: "5,150 km",
            distance: "1.22 million km",
            distanceLabel: "DISTANCE FROM SATURN",
            temperature: "-179°C",
            type: "Moon of Saturn",
            moons: "0"
        },
        Io: {
            color: "#e6c34a",
            description: "The most volcanically active world in the Solar System.",
            diameter: "3,643 km",
            distance: "421,700 km",
            distanceLabel: "DISTANCE FROM JUPITER",
            temperature: "-130°C average",
            type: "Moon of Jupiter",
            moons: "0"
        },
        Pluto: {
            color: "#c4a284",
            description: "A distant dwarf planet with a heart-shaped glacier.",
            diameter: "2,377 km",
            distance: "5.9 billion km (average)",
            temperature: "-230°C",
            type: "Dwarf Planet",
            moons: "5"
        },
        Ceres: {
            color: "#8a8683",
            description: "The largest object in the asteroid belt.",
            diameter: "940 km",
            distance: "413 million km",
            temperature: "-105°C",
            type: "Dwarf Planet",
            moons: "0"
        },
        Mercury: {
            color: "#99918a",
            description: "The smallest planet and closest to the Sun.",
            diameter: "4,879 km",
            distance: "57.9 million km",
            temperature: "167°C",
            type: "Terrestrial",
            moons: "0"
        },
        Venus: {
            color: "#d6a15e",
            description: "A hot world covered with thick clouds.",
            diameter: "12,104 km",
            distance: "108.2 million km",
            temperature: "464°C",
            type: "Terrestrial",
            moons: "0"
        },
        Earth: {
            color: "#2476c7",
            description: "Our home planet, with oceans and continents.",
            diameter: "12,742 km",
            distance: "149.6 million km",
            temperature: "15°C",
            type: "Terrestrial",
            moons: "1"
        },
        Mars: {
            color: "#bd5738",
            description: "The Red Planet, home to Olympus Mons.",
            diameter: "6,779 km",
            distance: "227.9 million km",
            temperature: "-65°C",
            type: "Terrestrial",
            moons: "2"
        },
        Jupiter: {
            color: "#c49a72",
            description: "The largest planet, famous for its Great Red Spot.",
            diameter: "139,820 km",
            distance: "778.5 million km",
            temperature: "-110°C",
            type: "Gas Giant",
            moons: "95"
        },
        Saturn: {
            color: "#d8c08e",
            description: "A gas giant famous for its magnificent ring system.",
            diameter: "120,536 km",
            distance: "1.432 billion km",
            temperature: "-140°C",
            type: "Gas Giant",
            moons: "285"
        },
        Uranus: {
            color: "#83cbd1",
            description: "An ice giant that rotates on its side.",
            diameter: "50,724 km",
            distance: "2.871 billion km",
            temperature: "-195°C",
            type: "Ice Giant",
            moons: "29"
        },
        Neptune: {
            color: "#3156b5",
            description: "A distant blue world with powerful winds.",
            diameter: "49,244 km",
            distance: "4.495 billion km",
            temperature: "-200°C",
            type: "Ice Giant",
            moons: "16"
        }
    };


    // ----------------------------------------
    // DETAILED PLANET INFORMATION
    // ----------------------------------------

    const planetDetails = {
        Sun: {
            overview: "The Sun is the star at the center of our Solar System. It is a nearly perfect ball of hot plasma, made mostly of hydrogen and helium, and it holds about 99.86% of all the mass in the Solar System. Deep in its core, nuclear fusion turns hydrogen into helium and releases the energy that reaches us as light and heat. That energy powers Earth's weather, oceans, plants and almost all life. The Sun is about 4.6 billion years old and is roughly halfway through its life.",
            dayLength: "About 25 Earth days at the equator and 35 days near the poles (it spins faster at the equator)",
            yearLength: "About 230 million years to orbit the center of the Milky Way",
            gravity: "274 m/s² (about 28 times Earth)",
            mass: "1.989 × 10³⁰ kg (about 333,000 times Earth)",
            atmosphere: "Three outer layers: the photosphere (visible surface, about 5,500°C), the chromosphere, and the corona, which is hotter than 1 million °C",
            composition: "About 73% hydrogen, 25% helium and 2% heavier elements. The core reaches about 15 million °C",
            facts: [
                "Sunlight takes about 8 minutes 20 seconds to reach Earth.",
                "More than 1.3 million Earths could fit inside the Sun.",
                "The core fuses around 600 million tonnes of hydrogen every second.",
                "Sunspots are cooler, darker patches caused by strong magnetic fields, and they follow an 11-year cycle.",
                "In about 5 billion years it will swell into a red giant and then shrink into a white dwarf.",
                "Solar flares and coronal mass ejections can disturb satellites and power grids, and they cause auroras."
            ],
            missions: "SOHO, Solar Dynamics Observatory, Parker Solar Probe (closest approach to the Sun), Solar Orbiter (ESA/NASA) and Aditya-L1 (ISRO, India)"
        },
        Moon: {
            overview: "The Moon is Earth's only natural satellite and the brightest object in our night sky. It most likely formed about 4.5 billion years ago when a Mars-sized body hit the young Earth and the debris came together. The Moon is airless and covered in craters and dark lava plains called maria. Its gravity drives Earth's ocean tides and helps keep Earth's tilt stable.",
            dayLength: "About 27.3 Earth days to rotate once (about 29.5 days from one sunrise to the next)",
            yearLabel: "ORBITAL PERIOD",
            yearLength: "27.3 Earth days around Earth",
            gravity: "1.62 m/s² (about 16.5% of Earth)",
            mass: "7.35 × 10²² kg (about 1.2% of Earth)",
            atmosphere: "Almost none, only an extremely thin exosphere",
            composition: "Rocky body with a small iron core, a mantle and a crust covered in loose dust called regolith",
            facts: [
                "The same side always faces Earth because the Moon is tidally locked.",
                "Twelve astronauts walked on the Moon between 1969 and 1972 during the Apollo program.",
                "It drifts away from Earth by about 3.8 cm every year.",
                "Water ice has been found in permanently shadowed craters near its poles."
            ],
            missions: "Luna, Apollo, Lunar Reconnaissance Orbiter, Chandrayaan-1, 2 and 3 (India), Chang'e series (China), and NASA's Artemis program"
        },
        Europa: {
            overview: "Europa is one of Jupiter's four large Galilean moons and one of the most promising places to look for life beyond Earth. Its surface is a shell of water ice, crossed by long reddish-brown cracks. Beneath that shell, scientists believe a deep salty ocean holds roughly twice as much water as all of Earth's oceans. Jupiter's gravity flexes Europa and keeps that ocean warm.",
            dayLength: "About 3.55 Earth days (tidally locked to Jupiter)",
            yearLabel: "ORBITAL PERIOD",
            yearLength: "3.55 Earth days around Jupiter",
            gravity: "1.31 m/s² (about 13% of Earth)",
            mass: "4.80 × 10²² kg (about 0.8% of Earth)",
            atmosphere: "Very thin atmosphere of oxygen",
            composition: "Rocky interior and metallic core, a global salty water ocean, and an outer shell of water ice",
            facts: [
                "It has one of the smoothest surfaces in the Solar System, with very few craters.",
                "Galileo Galilei discovered it in 1610 together with Io, Ganymede and Callisto.",
                "Hubble observations hint at plumes of water vapour erupting from its surface.",
                "Its ocean may be in contact with a rocky seafloor, which could supply the chemistry life needs."
            ],
            missions: "Galileo orbited Jupiter and flew past it. Europa Clipper (NASA, launched 2024) and JUICE (ESA, launched 2023) are on their way"
        },
        Titan: {
            overview: "Titan is Saturn's largest moon and the second largest moon in the Solar System. It is bigger than the planet Mercury and the only moon with a thick atmosphere. Titan is the only other world known to have stable liquid on its surface, though its rivers, lakes and seas are made of liquid methane and ethane, not water. Under its icy crust, scientists think there is also a hidden water ocean.",
            dayLength: "About 15.9 Earth days (tidally locked to Saturn)",
            yearLabel: "ORBITAL PERIOD",
            yearLength: "15.9 Earth days around Saturn",
            gravity: "1.35 m/s² (about 14% of Earth)",
            mass: "1.35 × 10²³ kg (about 2.3% of Earth)",
            atmosphere: "About 95% nitrogen and 5% methane. The surface pressure is about 1.5 times Earth's",
            composition: "Water ice and rock, with a subsurface water ocean and a surface shaped by hydrocarbons",
            facts: [
                "Christiaan Huygens discovered Titan in 1655.",
                "The Huygens probe landed on Titan on 14 January 2005, the farthest landing from Earth so far.",
                "Its largest sea, Kraken Mare, is bigger than the Caspian Sea on Earth.",
                "Orange haze made of organic molecules hides its surface from view."
            ],
            missions: "Pioneer 11, Voyager 1 and 2, Cassini–Huygens. NASA's Dragonfly rotorcraft is planned to arrive in the 2030s"
        },
        Io: {
            overview: "Io is the innermost large moon of Jupiter and the most volcanically active world we know. It has more than 400 active volcanoes that throw lava and sulfur gas high above the surface. The tidal pull of Jupiter, along with Europa and Ganymede, squeezes and stretches Io constantly, and that friction heats its interior. Its colourful yellow, orange and red surface comes from sulfur compounds.",
            dayLength: "About 1.77 Earth days (tidally locked to Jupiter)",
            yearLabel: "ORBITAL PERIOD",
            yearLength: "1.77 Earth days around Jupiter",
            gravity: "1.80 m/s² (about 18% of Earth)",
            mass: "8.93 × 10²² kg (about 1.5% of Earth)",
            atmosphere: "Very thin atmosphere, mostly sulfur dioxide",
            composition: "Silicate rock with an iron or iron-sulfide core and a surface covered in sulfur compounds",
            facts: [
                "Voyager 1 found its active volcanoes in 1979, the first seen anywhere beyond Earth.",
                "Volcanic plumes can rise hundreds of kilometres above the surface.",
                "Its surface is only about -130°C on average, yet its lava is above 1,200°C.",
                "Io has almost no impact craters because lava keeps covering the surface."
            ],
            missions: "Voyager 1 and 2, Galileo, New Horizons and Juno (close flybys in 2023–2024)"
        },
        Pluto: {
            overview: "Pluto is a dwarf planet in the Kuiper Belt, a ring of icy bodies beyond Neptune. Clyde Tombaugh discovered it in 1930, and it was reclassified as a dwarf planet in 2006. In 2015 NASA's New Horizons showed a surprising world with mountains of water ice, nitrogen glaciers and a large heart-shaped plain called Tombaugh Regio. Pluto has five known moons, and its largest, Charon, is so big that the two bodies orbit a point in space between them.",
            dayLength: "About 6.4 Earth days (it spins backwards)",
            yearLabel: "YEAR LENGTH",
            yearLength: "About 248 Earth years",
            gravity: "0.62 m/s² (about 6% of Earth)",
            mass: "1.30 × 10²² kg (about 0.2% of Earth)",
            atmosphere: "Thin atmosphere of nitrogen, methane and carbon monoxide that partly freezes and falls as snow when Pluto moves away from the Sun",
            composition: "Rock and water ice, with a surface of frozen nitrogen, methane and carbon monoxide",
            facts: [
                "The heart-shaped region, Sputnik Planitia, is a huge basin of nitrogen ice.",
                "Its five moons are Charon, Styx, Nix, Kerberos and Hydra.",
                "Pluto's orbit is tilted and oval, so for part of each orbit it is closer to the Sun than Neptune.",
                "A blue haze surrounds Pluto, and its sky would look dark with a bluish glow."
            ],
            missions: "New Horizons (NASA) flew past on 14 July 2015 and remains the only spacecraft to have visited it"
        },
        Ceres: {
            overview: "Ceres is the largest object in the main asteroid belt between Mars and Jupiter, and it is the only dwarf planet in the inner Solar System. Giuseppe Piazzi discovered it in 1801. Ceres holds about a third of the mass of the whole asteroid belt. It is a rocky, icy world with many craters, and it may have a layer of salty water below its surface.",
            dayLength: "About 9 hours",
            yearLabel: "YEAR LENGTH",
            yearLength: "About 4.6 Earth years",
            gravity: "0.28 m/s² (about 3% of Earth)",
            mass: "9.38 × 10²⁰ kg (about 1.3% of the Moon)",
            atmosphere: "No real atmosphere, only occasional traces of water vapour",
            composition: "A mix of rock and water ice with clays and carbonate salts",
            facts: [
                "The bright spots in Occator Crater are salt deposits left by briny water.",
                "Ahuna Mons is a mountain about 4 km tall that may be an ice volcano.",
                "In 2015 it became the first dwarf planet visited by a spacecraft.",
                "It was called a planet, then an asteroid, and since 2006 it has been a dwarf planet."
            ],
            missions: "Dawn (NASA) orbited Ceres from 2015 to 2018"
        },
        Mercury: {
            overview: "Mercury is the smallest planet in the Solar System and the closest to the Sun, only slightly larger than Earth's Moon. It has almost no atmosphere to trap heat, so its sunlit side reaches about 430°C while the night side drops to around -180°C, one of the largest temperature swings of any planet. Its surface is covered in craters and looks very much like the Moon.",
            dayLength: "59 Earth days (rotation); 176 Earth days sunrise to sunrise",
            yearLength: "88 Earth days",
            gravity: "3.7 m/s² (about 38% of Earth)",
            mass: "3.30 × 10²³ kg (5.5% of Earth)",
            atmosphere: "Extremely thin exosphere of oxygen, sodium, hydrogen, helium and potassium",
            composition: "Large iron core (about 85% of the planet's radius), rocky mantle and crust",
            facts: [
                "A year on Mercury is shorter than one of its own days from sunrise to sunrise.",
                "Despite being closest to the Sun, it is not the hottest planet. Venus is.",
                "Ice has been found in permanently shadowed craters near its poles.",
                "Its largest feature, the Caloris Basin, is about 1,550 km wide."
            ],
            missions: "Mariner 10 (1974–75), MESSENGER (orbited 2011–2015), BepiColombo (ESA/JAXA, arriving 2026)"
        },
        Venus: {
            overview: "Venus is Earth's closest planetary neighbour and nearly the same size, but it is a hellish world. A thick carbon dioxide atmosphere causes a runaway greenhouse effect, making the surface hot enough to melt lead. Dense clouds of sulfuric acid hide the surface, and the air pressure at the ground is about 90 times that of Earth.",
            dayLength: "243 Earth days (rotation, retrograde)",
            yearLength: "225 Earth days",
            gravity: "8.9 m/s² (about 90% of Earth)",
            mass: "4.87 × 10²⁴ kg (81.5% of Earth)",
            atmosphere: "About 96% carbon dioxide, 3.5% nitrogen, with clouds of sulfuric acid",
            composition: "Rocky planet with an iron core, a mantle and a volcanic crust",
            facts: [
                "Venus spins backwards, so the Sun rises in the west and sets in the east.",
                "A day on Venus (243 Earth days) is longer than its year (225 Earth days).",
                "It has more volcanoes than any other planet in the Solar System.",
                "It is the hottest planet, with a surface temperature of about 465°C."
            ],
            missions: "Venera series (USSR), Magellan (NASA, radar mapping), Akatsuki (Japan); DAVINCI and VERITAS (NASA) and EnVision (ESA) are planned"
        },
        Earth: {
            overview: "Earth is the third planet from the Sun and the only place in the universe known to support life. About 71% of its surface is covered by liquid water, and its atmosphere, magnetic field and moderate distance from the Sun keep conditions stable. Earth is also the densest planet in the Solar System and is still geologically active, with moving tectonic plates, volcanoes and earthquakes.",
            dayLength: "24 hours (23 h 56 min for one rotation)",
            yearLength: "365.25 days",
            gravity: "9.8 m/s²",
            mass: "5.97 × 10²⁴ kg",
            atmosphere: "About 78% nitrogen, 21% oxygen, plus argon, carbon dioxide and water vapour",
            composition: "Iron-nickel core, silicate mantle and a thin crust, with liquid water oceans",
            facts: [
                "Earth's magnetic field protects life from harmful solar wind and radiation.",
                "The Moon stabilises Earth's tilt and causes ocean tides.",
                "Earth is about 4.5 billion years old.",
                "Its rotation is gradually slowing, adding roughly 2 milliseconds to the day each century."
            ],
            missions: "Thousands of satellites, the International Space Station, and Earth-observation missions such as Landsat and Sentinel"
        },
        Mars: {
            overview: "Mars is the red planet, coloured by iron oxide (rust) in its dust and rocks. It is a cold, dry desert world with a thin atmosphere, yet it shows clear signs of an ancient wetter past, including dried-up river valleys and lake beds. Mars is home to Olympus Mons, the tallest volcano in the Solar System, and Valles Marineris, one of the largest canyon systems known.",
            dayLength: "24 hours 37 minutes",
            yearLength: "687 Earth days",
            gravity: "3.7 m/s² (about 38% of Earth)",
            mass: "6.42 × 10²³ kg (10.7% of Earth)",
            atmosphere: "About 95% carbon dioxide, with nitrogen and argon. Pressure is under 1% of Earth's",
            composition: "Rocky planet with an iron-rich core, a mantle and a basaltic crust",
            facts: [
                "Olympus Mons is about 22 km high, nearly three times the height of Mount Everest.",
                "Mars has two small moons, Phobos and Deimos, which may be captured asteroids.",
                "Water ice exists at its poles and under the surface.",
                "Dust storms can grow to cover the entire planet."
            ],
            missions: "Viking, Pathfinder, Spirit, Opportunity, Curiosity, Perseverance with the Ingenuity helicopter, Mangalyaan (India), Hope (UAE), Tianwen-1 (China)"
        },
        Jupiter: {
            overview: "Jupiter is the largest planet in the Solar System, more than twice as massive as all the other planets combined. It is a gas giant made mostly of hydrogen and helium, with no solid surface. Its swirling cloud bands and the Great Red Spot, a storm larger than Earth that has raged for centuries, make it one of the most striking planets.",
            dayLength: "About 9 hours 56 minutes (fastest rotation of any planet)",
            yearLength: "About 11.9 Earth years",
            gravity: "24.8 m/s² (about 2.5 times Earth)",
            mass: "1.90 × 10²⁷ kg (318 times Earth)",
            atmosphere: "About 90% hydrogen and 10% helium, with traces of methane, ammonia and water",
            composition: "Hydrogen and helium envelope around a dense core, with metallic hydrogen deeper inside",
            facts: [
                "Over 1,300 Earths could fit inside Jupiter.",
                "Its four large moons, Io, Europa, Ganymede and Callisto, were found by Galileo in 1610.",
                "Ganymede is the largest moon in the Solar System, bigger than Mercury.",
                "Europa is thought to hide a vast salty ocean beneath its icy crust."
            ],
            missions: "Pioneer, Voyager, Galileo, Juno (in orbit), and Europa Clipper and JUICE heading to its moons"
        },
        Saturn: {
            overview: "Saturn is the second-largest planet and the most famous for its spectacular ring system, made of billions of pieces of ice and rock ranging from tiny grains to house-sized chunks. Like Jupiter, it is a gas giant of hydrogen and helium. It is so light for its size that its average density is lower than water.",
            dayLength: "About 10 hours 33 minutes",
            yearLength: "About 29.5 Earth years",
            gravity: "10.4 m/s² (about 107% of Earth)",
            mass: "5.68 × 10²⁶ kg (95 times Earth)",
            atmosphere: "About 96% hydrogen and 3% helium, with traces of methane and ammonia",
            composition: "Hydrogen and helium envelope around a rocky and icy core",
            facts: [
                "Saturn's rings are only about 10 metres thick in places, though they span hundreds of thousands of kilometres.",
                "A giant hexagon-shaped storm sits at its north pole.",
                "Titan, its largest moon, has a thick atmosphere and lakes of liquid methane.",
                "Enceladus shoots plumes of water from an ocean under its ice."
            ],
            missions: "Pioneer 11, Voyager 1 and 2, Cassini–Huygens (2004–2017); Dragonfly (NASA) will fly to Titan"
        },
        Uranus: {
            overview: "Uranus is an ice giant that rotates on its side, tilted about 98 degrees, so its poles take turns pointing at the Sun during its long orbit. Its pale blue-green colour comes from methane in the atmosphere. It has faint rings and is one of the coldest planets, with a minimum temperature near -224°C.",
            dayLength: "About 17 hours 14 minutes (retrograde)",
            yearLength: "About 84 Earth years",
            gravity: "8.9 m/s² (about 89% of Earth)",
            mass: "8.68 × 10²⁵ kg (14.5 times Earth)",
            atmosphere: "About 83% hydrogen, 15% helium and 2% methane",
            composition: "Icy mantle of water, ammonia and methane around a small rocky core",
            facts: [
                "It was the first planet discovered with a telescope, by William Herschel in 1781.",
                "Its seasons last about 21 years each because of its extreme tilt.",
                "Its moons are named after characters from Shakespeare and Alexander Pope.",
                "Only one spacecraft, Voyager 2 (1986), has ever visited it."
            ],
            missions: "Voyager 2 (flyby in 1986). A dedicated Uranus orbiter is a top priority for future missions"
        },
        Neptune: {
            overview: "Neptune is the farthest known planet from the Sun, a dark, cold and windy ice giant. Its deep blue colour comes from methane in the atmosphere, along with another unknown component. Neptune has the fastest winds in the Solar System, reaching over 2,000 km/h, and it was the first planet found through mathematical prediction rather than observation.",
            dayLength: "About 16 hours 6 minutes",
            yearLength: "About 165 Earth years",
            gravity: "11.2 m/s² (about 114% of Earth)",
            mass: "1.02 × 10²⁶ kg (17 times Earth)",
            atmosphere: "About 80% hydrogen, 19% helium and 1% methane",
            composition: "Icy mantle of water, ammonia and methane around a rocky core",
            facts: [
                "Neptune was discovered in 1846 after its position was calculated from Uranus's orbit.",
                "It completed its first full orbit since discovery in 2011.",
                "Its largest moon, Triton, orbits backwards and is likely a captured Kuiper Belt object.",
                "The Great Dark Spot seen by Voyager 2 was a storm the size of Earth."
            ],
            missions: "Voyager 2 (flyby in 1989) is the only spacecraft to have visited Neptune"
        }
    };

    // ----------------------------------------
    // HTML ELEMENTS
    // ----------------------------------------

    const modal = document.getElementById("planet3DModal");
    const viewer = document.getElementById("planet3DViewer");
    const closeButton = document.getElementById("closePlanet3D");
    const title = document.getElementById("planet3DName");
    const description = document.getElementById("planet3DDescription");

    let renderer = null;
    let scene = null;
    let camera = null;
    let planetMesh = null;
    let animationId = null;
    let currentPlanet = null;
    let isDragging = false;
    let previousX = 0;
    let previousY = 0;

    // ----------------------------------------
    // PROCEDURAL PLANET TEXTURES
    // No external image downloads required
    // ----------------------------------------

    function createPlanetTexture(name, baseColor) {

        const canvas = document.createElement("canvas");
        canvas.width = 1024;
        canvas.height = 512;

        const ctx = canvas.getContext("2d");

        ctx.fillStyle = baseColor;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        if (name === "Earth") {

            ctx.fillStyle = "#287b42";

            const continents = [
                [220, 130, 120, 65],
                [350, 300, 90, 55],
                [600, 170, 170, 90],
                [780, 330, 110, 60],
                [120, 380, 70, 35]
            ];

            continents.forEach(c => {
                ctx.beginPath();
                ctx.ellipse(c[0], c[1], c[2], c[3], 0.2, 0, Math.PI * 2);
                ctx.fill();
            });

            ctx.fillStyle = "rgba(255,255,255,0.25)";

            for (let i = 0; i < 90; i++) {
                ctx.beginPath();
                ctx.ellipse(
                    Math.random() * 1024,
                    Math.random() * 512,
                    15 + Math.random() * 35,
                    3 + Math.random() * 8,
                    0, 0, Math.PI * 2
                );
                ctx.fill();
            }

        } else if (name === "Sun") {

            for (let i = 0; i < 1800; i++) {
                const x = Math.random() * 1024;
                const y = Math.random() * 512;
                const r = 6 + Math.random() * 26;
                const g = ctx.createRadialGradient(x, y, 0, x, y, r);
                const hot = Math.random() > 0.5;
                g.addColorStop(0, hot ? "rgba(255,245,170,0.55)" : "rgba(200,70,0,0.35)");
                g.addColorStop(1, "rgba(0,0,0,0)");
                ctx.fillStyle = g;
                ctx.fillRect(x - r, y - r, r * 2, r * 2);
            }

            for (let i = 0; i < 8; i++) {
                ctx.fillStyle = "rgba(80,25,0,0.55)";
                ctx.beginPath();
                ctx.ellipse(
                    Math.random() * 1024,
                    120 + Math.random() * 270,
                    6 + Math.random() * 12,
                    4 + Math.random() * 8,
                    0, 0, Math.PI * 2
                );
                ctx.fill();
            }

        } else if (name === "Moon") {

            ctx.fillStyle = "rgba(55,55,62,0.5)";
            [[300, 170, 120, 70], [470, 235, 90, 60], [650, 150, 75, 45], [190, 310, 85, 50], [800, 300, 100, 55]].forEach(m => {
                ctx.beginPath();
                ctx.ellipse(m[0], m[1], m[2], m[3], 0.3, 0, Math.PI * 2);
                ctx.fill();
            });

            for (let i = 0; i < 280; i++) {
                const r = 2 + Math.random() * 12;
                ctx.fillStyle = "rgba(60,60,66,0.35)";
                ctx.strokeStyle = "rgba(235,235,235,0.35)";
                ctx.lineWidth = 1.5;
                ctx.beginPath();
                ctx.arc(Math.random() * 1024, Math.random() * 512, r, 0, Math.PI * 2);
                ctx.fill();
                ctx.stroke();
            }

        } else if (name === "Europa") {

            for (let i = 0; i < 90; i++) {
                ctx.strokeStyle = "rgba(150,75,50," + (0.25 + Math.random() * 0.35) + ")";
                ctx.lineWidth = 1 + Math.random() * 3;
                ctx.beginPath();
                ctx.moveTo(Math.random() * 1024, Math.random() * 512);
                ctx.bezierCurveTo(
                    Math.random() * 1024, Math.random() * 512,
                    Math.random() * 1024, Math.random() * 512,
                    Math.random() * 1024, Math.random() * 512
                );
                ctx.stroke();
            }

            for (let i = 0; i < 25; i++) {
                ctx.fillStyle = "rgba(130,90,70,0.18)";
                ctx.beginPath();
                ctx.ellipse(Math.random() * 1024, Math.random() * 512, 30 + Math.random() * 50, 12 + Math.random() * 25, Math.random(), 0, Math.PI * 2);
                ctx.fill();
            }

        } else if (name === "Titan") {

            const haze = ctx.createLinearGradient(0, 0, 0, 512);
            haze.addColorStop(0, "#b9792a");
            haze.addColorStop(0.5, "#e5a44b");
            haze.addColorStop(1, "#b9792a");
            ctx.fillStyle = haze;
            ctx.fillRect(0, 0, 1024, 512);

            for (let i = 0; i < 40; i++) {
                ctx.fillStyle = "rgba(120,70,20,0.14)";
                ctx.beginPath();
                ctx.ellipse(Math.random() * 1024, Math.random() * 512, 40 + Math.random() * 80, 10 + Math.random() * 25, 0, 0, Math.PI * 2);
                ctx.fill();
            }

        } else if (name === "Io") {

            for (let i = 0; i < 70; i++) {
                const colors = ["rgba(255,250,200,0.35)", "rgba(230,120,30,0.3)", "rgba(255,255,255,0.25)"];
                ctx.fillStyle = colors[Math.floor(Math.random() * colors.length)];
                ctx.beginPath();
                ctx.ellipse(Math.random() * 1024, Math.random() * 512, 15 + Math.random() * 60, 10 + Math.random() * 35, Math.random(), 0, Math.PI * 2);
                ctx.fill();
            }

            for (let i = 0; i < 40; i++) {
                const x = Math.random() * 1024;
                const y = Math.random() * 512;
                ctx.fillStyle = "rgba(190,60,25,0.55)";
                ctx.beginPath();
                ctx.arc(x, y, 6 + Math.random() * 9, 0, Math.PI * 2);
                ctx.fill();
                ctx.fillStyle = "rgba(35,20,15,0.85)";
                ctx.beginPath();
                ctx.arc(x, y, 3 + Math.random() * 4, 0, Math.PI * 2);
                ctx.fill();
            }

        } else if (name === "Pluto") {

            for (let i = 0; i < 40; i++) {
                ctx.fillStyle = "rgba(90,55,45," + (0.15 + Math.random() * 0.25) + ")";
                ctx.beginPath();
                ctx.ellipse(Math.random() * 1024, Math.random() * 512, 30 + Math.random() * 70, 15 + Math.random() * 35, Math.random(), 0, Math.PI * 2);
                ctx.fill();
            }

            // heart-shaped plain (Tombaugh Regio)
            const cx = 640, cy = 250, size = 85;
            ctx.fillStyle = "rgba(246,236,222,0.88)";
            ctx.beginPath();
            ctx.moveTo(cx, cy + size * 0.9);
            ctx.bezierCurveTo(cx - size * 1.4, cy - size * 0.1, cx - size * 0.7, cy - size * 1.0, cx, cy - size * 0.35);
            ctx.bezierCurveTo(cx + size * 0.7, cy - size * 1.0, cx + size * 1.4, cy - size * 0.1, cx, cy + size * 0.9);
            ctx.fill();

        } else if (name === "Ceres") {

            for (let i = 0; i < 260; i++) {
                const r = 2 + Math.random() * 11;
                ctx.fillStyle = "rgba(45,43,42,0.35)";
                ctx.strokeStyle = "rgba(210,205,200,0.25)";
                ctx.lineWidth = 1.2;
                ctx.beginPath();
                ctx.arc(Math.random() * 1024, Math.random() * 512, r, 0, Math.PI * 2);
                ctx.fill();
                ctx.stroke();
            }

            // bright salt spots (Occator Crater)
            ctx.fillStyle = "rgba(255,255,255,0.9)";
            [[610, 250, 7], [622, 256, 5], [600, 262, 4]].forEach(p => {
                ctx.beginPath();
                ctx.arc(p[0], p[1], p[2], 0, Math.PI * 2);
                ctx.fill();
            });

        } else if (name === "Jupiter" || name === "Saturn") {

            const colors = name === "Jupiter"
                ? ["#d9b18a", "#a66d4b", "#f0d1a5", "#8e563e"]
                : ["#e2c99c", "#b99a6b", "#f0dfb7", "#c4a777"];

            for (let y = 0; y < 512; y += 22) {
                ctx.fillStyle = colors[Math.floor(Math.random() * colors.length)];
                ctx.fillRect(0, y, 1024, 12 + Math.random() * 15);
            }

            if (name === "Jupiter") {
                ctx.fillStyle = "#a9432e";
                ctx.beginPath();
                ctx.ellipse(650, 290, 85, 42, 0.1, 0, Math.PI * 2);
                ctx.fill();
            }

        } else if (name === "Mars") {

            ctx.fillStyle = "#d77b53";

            for (let i = 0; i < 100; i++) {
                ctx.beginPath();
                ctx.arc(
                    Math.random() * 1024,
                    Math.random() * 512,
                    2 + Math.random() * 14,
                    0, Math.PI * 2
                );
                ctx.fill();
            }

        } else if (name === "Venus") {

            for (let i = 0; i < 120; i++) {
                ctx.strokeStyle = "rgba(255,235,180,0.25)";
                ctx.lineWidth = 5 + Math.random() * 12;
                ctx.beginPath();
                ctx.moveTo(0, Math.random() * 512);
                ctx.bezierCurveTo(
                    300, Math.random() * 512,
                    700, Math.random() * 512,
                    1024, Math.random() * 512
                );
                ctx.stroke();
            }

        } else {

            for (let i = 0; i < 100; i++) {
                ctx.fillStyle = "rgba(255,255,255,0.12)";
                ctx.beginPath();
                ctx.arc(
                    Math.random() * 1024,
                    Math.random() * 512,
                    2 + Math.random() * 8,
                    0, Math.PI * 2
                );
                ctx.fill();
            }
        }

        const texture = new THREE.CanvasTexture(canvas);
        texture.colorSpace = THREE.SRGBColorSpace;

        return texture;
    }

    // ----------------------------------------
    // PLANET INFORMATION
    // ----------------------------------------

    function showPlanetInfo(name) {

        const data = planets[name];
        const extra = planetDetails[name] || {};

        if (!data) return;

        if (title) {
            title.textContent = name;
        }

        if (description) {

            const facts = (extra.facts || [])
                .map(fact => `<li>${fact}</li>`)
                .join("");

            description.innerHTML = `
                <p class="planet-overview">${extra.overview || data.description}</p>

                <div class="planet-facts">
                    <div><strong>DIAMETER</strong><span>${data.diameter}</span></div>
                    <div><strong>${data.distanceLabel || (data.isStar ? "DISTANCE FROM EARTH" : "DISTANCE FROM SUN")}</strong><span>${data.distance}</span></div>
                    <div><strong>AVG TEMPERATURE</strong><span>${data.temperature}</span></div>
                    <div><strong>PLANET TYPE</strong><span>${data.type}</span></div>
                    <div><strong>${data.isStar ? "PLANETS ORBITING" : "KNOWN MOONS"}</strong><span>${data.moons}</span></div>
                    <div><strong>DAY LENGTH</strong><span>${extra.dayLength || "--"}</span></div>
                    <div><strong>${extra.yearLabel || "YEAR LENGTH"}</strong><span>${extra.yearLength || "--"}</span></div>
                    <div><strong>GRAVITY</strong><span>${extra.gravity || "--"}</span></div>
                    <div><strong>MASS</strong><span>${extra.mass || "--"}</span></div>
                </div>

                <h4 class="planet-sub">ATMOSPHERE</h4>
                <p>${extra.atmosphere || "--"}</p>

                <h4 class="planet-sub">COMPOSITION</h4>
                <p>${extra.composition || "--"}</p>

                <h4 class="planet-sub">DID YOU KNOW?</h4>
                <ul class="planet-fact-list">${facts}</ul>

                <h4 class="planet-sub">MISSIONS</h4>
                <p>${extra.missions || "--"}</p>

                <p class="planet-hint">Drag to rotate · Scroll to zoom</p>
            `;
        }

        const info = document.getElementById("planet3DInfo");
        if (info) info.scrollTop = 0;
    }

    // ----------------------------------------
    // SATURN MULTIPLE RINGS
    // ----------------------------------------

    function addSaturnRings(planet) {

        const ringBands = [
            { inner: 1.18, outer: 1.38, color: "#b99a70", opacity: 0.85 },
            { inner: 1.40, outer: 1.58, color: "#e1cfaa", opacity: 0.95 },
            { inner: 1.60, outer: 1.72, color: "#8d7758", opacity: 0.75 },
            { inner: 1.76, outer: 1.95, color: "#d5bd91", opacity: 0.9 },
            { inner: 1.98, outer: 2.08, color: "#a48c68", opacity: 0.7 }
        ];

        ringBands.forEach(band => {

            const geometry = new THREE.RingGeometry(
                band.inner,
                band.outer,
                128
            );

            const material = new THREE.MeshBasicMaterial({
                color: band.color,
                side: THREE.DoubleSide,
                transparent: true,
                opacity: band.opacity,
                depthWrite: false
            });

            const ring = new THREE.Mesh(geometry, material);

            ring.rotation.x = Math.PI / 2.35;
            ring.rotation.z = 0.08;

            planet.add(ring);
        });
    }

    // ----------------------------------------
    // STOP AND CLEAN VIEWER
    // ----------------------------------------

    function stopViewer() {

        if (animationId !== null) {
            cancelAnimationFrame(animationId);
            animationId = null;
        }

        if (renderer) {
            renderer.dispose();

            if (renderer.forceContextLoss) renderer.forceContextLoss();

            if (renderer.domElement.parentNode) {
                renderer.domElement.parentNode.removeChild(renderer.domElement);
            }

            renderer = null;
        }

        if (scene) {
            scene.traverse(object => {
                if (object.geometry) {
                    object.geometry.dispose();
                }

                if (object.material) {
                    const materials = Array.isArray(object.material)
                        ? object.material
                        : [object.material];

                    materials.forEach(material => {
                        if (material.map) material.map.dispose();
                        material.dispose();
                    });
                }
            });
        }

        scene = null;
        camera = null;
        planetMesh = null;
        currentPlanet = null;
        isDragging = false;
    }

    // ----------------------------------------
    // REAL TEXTURES
    // Planets listed here use a photo texture from the assets folder.
    // Every other world keeps its generated surface. To add more,
    // put the image in assets/textures/ and add a line below.
    // ----------------------------------------

    const REAL_TEXTURES = {
        Earth: "assets/textures/earth_atmos_2048.jpg",
        Moon: "assets/textures/moon_1024.jpg"
        // Mars: "assets/textures/mars.jpg",
        // Jupiter: "assets/textures/jupiter.jpg",
        // Saturn: "assets/textures/saturn.jpg",
    };

    const CLOUD_TEXTURE = "assets/textures/earth_clouds_1024.png";
    const textureCache = {};

    function preloadTextures() {

        if (!window.THREE || !THREE.TextureLoader) return;

        const loader = new THREE.TextureLoader();

        Object.keys(REAL_TEXTURES).forEach(name => {
            loader.load(REAL_TEXTURES[name], texture => {
                textureCache[name] = texture;
            }, undefined, () => {});
        });

        loader.load(CLOUD_TEXTURE, texture => {
            textureCache.clouds = texture;
        }, undefined, () => {});
    }

    if (document.readyState === "complete") {
        preloadTextures();
    } else {
        window.addEventListener("load", preloadTextures);
    }

    function addEarthClouds(mesh) {

        function build(texture) {

            if (planetMesh !== mesh || mesh.userData.clouds) return;

            const clouds = new THREE.Mesh(
                new THREE.SphereGeometry(1.012, 96, 96),
                new THREE.MeshStandardMaterial({
                    map: texture,
                    transparent: true,
                    depthWrite: false,
                    roughness: 1
                })
            );

            mesh.add(clouds);
            mesh.userData.clouds = clouds;
        }

        if (textureCache.clouds) {
            build(textureCache.clouds);
            return;
        }

        new THREE.TextureLoader().load(CLOUD_TEXTURE, texture => {
            textureCache.clouds = texture;
            build(texture);
        }, undefined, () => {});
    }

    function applyRealTexture(name, mesh, material) {

        function apply(texture) {

            if (planetMesh !== mesh) return;

            if (material.map && material.map !== texture) {
                material.map.dispose();
            }

            material.map = texture;
            material.needsUpdate = true;

            if (name === "Earth") addEarthClouds(mesh);
        }

        if (textureCache[name]) {
            apply(textureCache[name]);
            return;
        }

        const file = REAL_TEXTURES[name];
        if (!file || !THREE.TextureLoader) return;

        new THREE.TextureLoader().load(file, texture => {
            textureCache[name] = texture;
            apply(texture);
        }, undefined, () => {
            console.warn("Texture not found, using the generated surface instead:", file);
        });
    }

    // ----------------------------------------
    // ZOOM TRANSITION
    // The viewer opens as a circle growing from the place that was
    // clicked, then the camera flies in towards the planet.
    // ----------------------------------------

    const prefersReducedMotion = !!(window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches);

    const INTRO_FROM = 9;
    const INTRO_TO = 3.8;
    const INTRO_MS = 1300;

    let lastClick = { x: 0, y: 0, time: 0 };
    let closeTimer = null;
    let introStart = 0;

    document.addEventListener("click", event => {
        lastClick = { x: event.clientX, y: event.clientY, time: performance.now() };
    }, true);

    // ----------------------------------------
    // OPEN 3D PLANET
    // ----------------------------------------

    function openPlanet(name) {

        const data = planets[name];

        if (!data) {
            console.error("Unknown planet:", name);
            return;
        }

        if (!modal || !viewer) {
            console.error("Planet modal or viewer element is missing.");
            return;
        }

        if (!window.THREE) {
            alert("Three.js could not load. Please check your internet connection.");
            console.error("Three.js library is missing.");
            return;
        }

        stopViewer();

        if (closeTimer) {
            clearTimeout(closeTimer);
            closeTimer = null;
        }

        modal.classList.remove("closing");

        const recentClick = performance.now() - lastClick.time < 800 && (lastClick.x || lastClick.y);
        const originX = recentClick ? lastClick.x : window.innerWidth / 2;
        const originY = recentClick ? lastClick.y : window.innerHeight / 2;

        modal.style.setProperty("--zoom-x", originX + "px");
        modal.style.setProperty("--zoom-y", originY + "px");

        currentPlanet = name;
        modal.classList.add("active");

        if (typeof orbitSound !== "undefined") orbitSound.whoosh();

        showPlanetInfo(name);
        viewer.innerHTML = "";

        const width = Math.max(viewer.clientWidth, 300);
        const height = Math.max(viewer.clientHeight, 300);

        scene = new THREE.Scene();

        camera = new THREE.PerspectiveCamera(
            45,
            width / height,
            0.1,
            100
        );

        camera.position.z = prefersReducedMotion ? INTRO_TO : INTRO_FROM;
        introStart = prefersReducedMotion ? 0 : performance.now();

        try {

            renderer = new THREE.WebGLRenderer({
                antialias: true,
                alpha: true
            });

            renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
            renderer.setSize(width, height);
            renderer.outputColorSpace = THREE.SRGBColorSpace;

            viewer.appendChild(renderer.domElement);

        } catch (error) {

            console.error("WebGL renderer error:", error);
            viewer.textContent = "3D viewer is not supported by this browser.";
            return;
        }

        // Planet sphere

        const geometry = new THREE.SphereGeometry(1, 96, 96);

        const texture = createPlanetTexture(name, data.color);

        const material = data.isStar
            ? new THREE.MeshBasicMaterial({ map: texture })
            : new THREE.MeshStandardMaterial({
                map: texture,
                roughness: 0.9,
                metalness: 0
            });

        planetMesh = new THREE.Mesh(geometry, material);
        scene.add(planetMesh);

        // Real photo texture (if one is available for this world)

        applyRealTexture(name, planetMesh, material);

        // Blue atmosphere glow for Earth

        if (name === "Earth") {
            planetMesh.add(new THREE.Mesh(
                new THREE.SphereGeometry(1.07, 64, 64),
                new THREE.MeshBasicMaterial({
                    color: 0x4aa3ff,
                    transparent: true,
                    opacity: 0.18,
                    side: THREE.BackSide,
                    blending: THREE.AdditiveBlending,
                    depthWrite: false
                })
            ));
        }

        // Glow around the Sun

        if (data.isStar) {
            const glow = new THREE.Mesh(
                new THREE.SphereGeometry(1.14, 64, 64),
                new THREE.MeshBasicMaterial({
                    color: 0xffa726,
                    transparent: true,
                    opacity: 0.2,
                    side: THREE.BackSide,
                    blending: THREE.AdditiveBlending,
                    depthWrite: false
                })
            );
            planetMesh.add(glow);
        }

        // Saturn rings

        if (name === "Saturn") {
            addSaturnRings(planetMesh);
        }

        // Lighting

        const sunlight = new THREE.DirectionalLight(0xffffff, 2.2);
        sunlight.position.set(4, 3, 5);
        scene.add(sunlight);

        const ambient = new THREE.AmbientLight(0xffffff, 0.65);
        scene.add(ambient);

        // Star background

        const starGeometry = new THREE.BufferGeometry();
        const starPositions = [];

        for (let i = 0; i < 500; i++) {
            starPositions.push(
                (Math.random() - 0.5) * 30,
                (Math.random() - 0.5) * 30,
                -2 - Math.random() * 20
            );
        }

        starGeometry.setAttribute(
            "position",
            new THREE.Float32BufferAttribute(starPositions, 3)
        );

        const starMaterial = new THREE.PointsMaterial({
            color: 0xffffff,
            size: 0.035
        });

        scene.add(new THREE.Points(starGeometry, starMaterial));

        // Drag rotation

        const canvas = renderer.domElement;
        canvas.style.cursor = "grab";
        canvas.style.touchAction = "none";

        canvas.addEventListener("pointerdown", event => {
            isDragging = true;
            previousX = event.clientX;
            previousY = event.clientY;
            canvas.style.cursor = "grabbing";
            canvas.setPointerCapture(event.pointerId);
        });

        canvas.addEventListener("pointermove", event => {

            if (!isDragging || !planetMesh) return;

            const dx = event.clientX - previousX;
            const dy = event.clientY - previousY;

            planetMesh.rotation.y += dx * 0.008;
            planetMesh.rotation.x += dy * 0.008;

            previousX = event.clientX;
            previousY = event.clientY;
        });

        function stopDragging() {
            isDragging = false;
            canvas.style.cursor = "grab";
        }

        canvas.addEventListener("pointerup", stopDragging);
        canvas.addEventListener("pointercancel", stopDragging);
        canvas.addEventListener("lostpointercapture", stopDragging);

        // Mouse wheel zoom

        canvas.addEventListener("wheel", event => {

            event.preventDefault();

            introStart = 0;
            camera.position.z += event.deltaY * 0.003;

            camera.position.z = Math.max(
                1.8,
                Math.min(8, camera.position.z)
            );

        }, { passive: false });

        // Animation

        function animate() {

            if (!renderer || !scene || !camera) return;

            animationId = requestAnimationFrame(animate);

            if (introStart) {
                const progress = Math.min((performance.now() - introStart) / INTRO_MS, 1);
                const eased = 1 - Math.pow(1 - progress, 3);

                camera.position.z = INTRO_FROM + (INTRO_TO - INTRO_FROM) * eased;

                if (progress >= 1) introStart = 0;
            }

            if (planetMesh && !isDragging) {
                planetMesh.rotation.y += 0.0025;

                if (planetMesh.userData.clouds) {
                    planetMesh.userData.clouds.rotation.y += 0.0008;
                }
            }

            renderer.render(scene, camera);
        }

        animate();

        console.log(name + " 3D Planet opened successfully.");
    }

    // ----------------------------------------
    // PLANET CARD CLICK HANDLER
    // Event delegation supports all planet cards
    // ----------------------------------------

    document.addEventListener("click", event => {

        const card = event.target.closest(".planet-card");

        if (!card) return;

        const name = card.dataset.name;

        if (name && planets[name]) {
            openPlanet(name);
        } else {
            console.error(
                "Planet card has missing or incorrect data-name:",
                card
            );
        }
    });

    // ----------------------------------------
    // SOLAR SYSTEM PLANETS (ENTER THE UNKNOWN)
    // Hover = show name, Click = open planet details
    // ----------------------------------------

    const solarSystem = document.getElementById("solarSystem");

    if (solarSystem) {

        // ----------------------------------------
        // REAL ORBITAL SPEEDS
        // Each planet turns in proportion to its real orbital
        // period (in Earth days). The slider sets how many
        // days pass every second.
        // ----------------------------------------

        const orbitData = [
            { selector: ".mercury-orbit", period: 87.97,   start: 20,  label: "88 days" },
            { selector: ".venus-orbit",   period: 224.7,   start: 140, label: "225 days" },
            { selector: ".earth-orbit",   period: 365.25,  start: 250, label: "365 days" },
            { selector: ".mars-orbit",    period: 687,     start: 60,  label: "687 days" },
            { selector: ".jupiter-orbit", period: 4332.6,  start: 310, label: "11.9 years" },
            { selector: ".saturn-orbit",  period: 10759,   start: 190, label: "29.5 years" },
            { selector: ".uranus-orbit",  period: 30687,   start: 95,  label: "84 years" },
            { selector: ".neptune-orbit", period: 60190,   start: 340, label: "165 years" }
        ];

        const orbitLabels = {};

        const orbits = orbitData.map(item => {
            const name = item.selector.slice(1).replace("-orbit", "");
            orbitLabels[name.charAt(0).toUpperCase() + name.slice(1)] = item.label;

            return {
                element: solarSystem.querySelector(item.selector),
                period: item.period,
                start: item.start
            };
        }).filter(item => item.element);

        const speedSlider = document.getElementById("speedSlider");
        const speedValue = document.getElementById("speedValue");
        const orbitPause = document.getElementById("orbitPause");
        const orbitToggle = document.getElementById("orbitToggle");
        const orbitClock = document.getElementById("orbitClock");

        let simulatedDays = 0;
        let daysPerSecond = 30;
        let userPaused = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        let lastFrame = performance.now();

        function sliderToSpeed(value) {
            // 0 -> 1 day/s, 100 -> about 3,162 days/s (logarithmic)
            return Math.pow(10, (value / 100) * 3.5);
        }

        function updateSpeedLabel() {
            const secondsPerYear = 365.25 / daysPerSecond;

            if (speedValue) {
                speedValue.textContent = secondsPerYear >= 10
                    ? "1 Earth year = " + secondsPerYear.toFixed(0) + " s"
                    : "1 Earth year = " + secondsPerYear.toFixed(1) + " s";
            }
        }

        function updatePauseLabel() {
            if (orbitPause) {
                orbitPause.textContent = userPaused ? "▶ Play" : "⏸ Pause";
            }
        }

        if (speedSlider) {
            daysPerSecond = sliderToSpeed(Number(speedSlider.value));

            speedSlider.addEventListener("input", () => {
                daysPerSecond = sliderToSpeed(Number(speedSlider.value));
                updateSpeedLabel();
            });
        }

        if (orbitPause) {
            orbitPause.addEventListener("click", () => {
                userPaused = !userPaused;
                updatePauseLabel();
            });
        }

        if (orbitToggle) {
            orbitToggle.addEventListener("change", () => {
                solarSystem.classList.toggle("hide-orbits", !orbitToggle.checked);
            });
        }

        updateSpeedLabel();
        updatePauseLabel();

        function animateOrbits(now) {

            const delta = Math.min((now - lastFrame) / 1000, 0.1);
            lastFrame = now;

            const hoverPaused = solarSystem.classList.contains("paused");

            if (!userPaused && !hoverPaused && !document.hidden) {
                simulatedDays += delta * daysPerSecond;
            }

            orbits.forEach(orbit => {
                const angle = (orbit.start + (simulatedDays / orbit.period) * 360) % 360;
                orbit.element.style.transform = "rotate(" + angle.toFixed(3) + "deg)";
            });

            if (orbitClock) {
                orbitClock.textContent =
                    "Time elapsed: " + (simulatedDays / 365.25).toFixed(2) + " Earth years";
            }

            requestAnimationFrame(animateOrbits);
        }

        requestAnimationFrame(animateOrbits);

        const tooltip = document.createElement("div");
        tooltip.className = "planet-tooltip";
        document.body.appendChild(tooltip);

        function moveTooltip(event) {
            tooltip.style.left = event.clientX + 16 + "px";
            tooltip.style.top = event.clientY + 16 + "px";
        }

        solarSystem.addEventListener("mouseover", event => {

            const planet = event.target.closest("[data-planet]");
            if (!planet) return;

            const name = planet.dataset.planet;
            const info = planets[name];

            tooltip.innerHTML =
                `<strong>${name}</strong>` +
                `<span>${info ? info.type : ""}${orbitLabels[name] ? " · Orbit: " + orbitLabels[name] : ""}</span>` +
                `<span>Click to explore</span>`;

            tooltip.classList.add("visible");
            solarSystem.classList.add("paused");
            moveTooltip(event);
        });

        solarSystem.addEventListener("mousemove", event => {
            if (tooltip.classList.contains("visible")) {
                moveTooltip(event);
            }
        });

        solarSystem.addEventListener("mouseout", event => {

            const planet = event.target.closest("[data-planet]");
            if (!planet) return;

            if (event.relatedTarget && planet.contains(event.relatedTarget)) return;

            tooltip.classList.remove("visible");
            solarSystem.classList.remove("paused");
        });

        solarSystem.addEventListener("click", event => {

            const planet = event.target.closest("[data-planet]");
            if (!planet) return;

            const name = planet.dataset.planet;

            if (name && planets[name]) {
                tooltip.classList.remove("visible");
                solarSystem.classList.remove("paused");
                openPlanet(name);
            }
        });
    }

    // ----------------------------------------
    // CLOSE VIEWER
    // ----------------------------------------

    function finishClose() {

        if (modal) {
            modal.classList.remove("active", "closing");
        }

        closeTimer = null;
        stopViewer();
    }

    function closePlanetViewer() {

        if (!modal) return;

        if (!modal.classList.contains("active")) {
            stopViewer();
            return;
        }

        if (modal.classList.contains("closing")) return;

        if (prefersReducedMotion) {
            finishClose();
            return;
        }

        modal.classList.add("closing");
        closeTimer = setTimeout(finishClose, 480);
    }

    if (closeButton) {
        closeButton.addEventListener("click", closePlanetViewer);
    }

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closePlanetViewer();
        }
    });

    // ----------------------------------------
    // RESPONSIVE VIEWER
    // ----------------------------------------

    window.addEventListener("resize", () => {

        if (!renderer || !camera || !viewer) return;

        const width = viewer.clientWidth;
        const height = viewer.clientHeight;

        if (!width || !height) return;

        camera.aspect = width / height;
        camera.updateProjectionMatrix();

        renderer.setSize(width, height);
    });

    // ----------------------------------------
    // SPACE LAB: TABS
    // ----------------------------------------

    const labTabs = document.querySelector(".lab-tabs");

    if (labTabs) {
        labTabs.addEventListener("click", event => {

            const tab = event.target.closest(".lab-tab");
            if (!tab) return;

            document.querySelectorAll(".lab-tab").forEach(item => {
                const active = item === tab;
                item.classList.toggle("active", active);
                item.setAttribute("aria-selected", active ? "true" : "false");
            });

            document.querySelectorAll(".lab-panel").forEach(panel => {
                panel.classList.toggle("active", panel.id === "tab-" + tab.dataset.tab);
            });
        });
    }

    // Numbers used by the comparison tool and the weight calculator
    // diameter in km, gravity in m/s², temperature in °C (average or surface)

    const bodyStats = {
        Sun:     { diameter: 1392700, gravity: 274,  temperature: 5500 },
        Mercury: { diameter: 4879,    gravity: 3.7,  temperature: 167 },
        Venus:   { diameter: 12104,   gravity: 8.9,  temperature: 464 },
        Earth:   { diameter: 12742,   gravity: 9.8,  temperature: 15 },
        Mars:    { diameter: 6779,    gravity: 3.7,  temperature: -65 },
        Jupiter: { diameter: 139820,  gravity: 24.8, temperature: -110 },
        Saturn:  { diameter: 116460,  gravity: 10.4, temperature: -140 },
        Uranus:  { diameter: 50724,   gravity: 8.9,  temperature: -195 },
        Neptune: { diameter: 49244,   gravity: 11.2, temperature: -200 },
        Moon:    { diameter: 3474,    gravity: 1.62, temperature: -20 },
        Europa:  { diameter: 3122,    gravity: 1.31, temperature: -160 },
        Titan:   { diameter: 5150,    gravity: 1.35, temperature: -179 },
        Io:      { diameter: 3643,    gravity: 1.8,  temperature: -130 },
        Pluto:   { diameter: 2377,    gravity: 0.62, temperature: -230 },
        Ceres:   { diameter: 940,     gravity: 0.28, temperature: -105 }
    };

    function displayName(name) {
        return name === "Moon" ? "The Moon" : name;
    }

    function formatRatio(value) {
        if (value >= 100) return Math.round(value).toLocaleString();
        if (value >= 10) return value.toFixed(0);
        if (value >= 1) return value.toFixed(1);
        return value.toFixed(2);
    }

    // ----------------------------------------
    // COMPARE TWO WORLDS
    // ----------------------------------------

    const compareA = document.getElementById("compareA");
    const compareB = document.getElementById("compareB");
    const compareStage = document.getElementById("compareStage");

    if (compareA && compareB && compareStage) {

        Object.keys(bodyStats).forEach(name => {
            [compareA, compareB].forEach(select => {
                const option = document.createElement("option");
                option.value = name;
                option.textContent = displayName(name);
                select.appendChild(option);
            });
        });

        compareA.value = "Earth";
        compareB.value = "Jupiter";

        function barRow(name, percent, valueText, color) {
            return `
                <div class="bar-row">
                    <span class="bar-name">${displayName(name)}</span>
                    <div class="bar"><i style="width:${Math.max(percent, 1.5)}%;background:${color}"></i></div>
                    <span class="bar-value">${valueText}</span>
                </div>`;
        }

        function renderCompare() {

            const nameA = compareA.value;
            const nameB = compareB.value;
            const A = bodyStats[nameA];
            const B = bodyStats[nameB];
            const colorA = (planets[nameA] && planets[nameA].color) || "#9275ff";
            const colorB = (planets[nameB] && planets[nameB].color) || "#45c9ff";

            const biggest = Math.max(A.diameter, B.diameter);
            const sizeOf = diameter => Math.max(8, Math.round(150 * diameter / biggest));

            const maxGravity = Math.max(A.gravity, B.gravity);
            const maxTemp = Math.max(A.temperature, B.temperature);

            // temperature bars start at absolute zero (-273°C)
            const tempPercent = t => ((t + 273) / (maxTemp + 273)) * 100;

            const sentences = [];

            if (nameA === nameB) {
                sentences.push("Pick two different worlds to see how they compare.");
            } else {

                const sizeRatio = A.diameter / B.diameter;

                if (sizeRatio > 0.95 && sizeRatio < 1.05) {
                    sentences.push(`${displayName(nameA)} and ${displayName(nameB)} are about the same width.`);
                } else if (sizeRatio > 1) {
                    sentences.push(`${displayName(nameA)} is ${formatRatio(sizeRatio)}× wider than ${displayName(nameB)}.`);
                } else {
                    sentences.push(`${displayName(nameB)} is ${formatRatio(1 / sizeRatio)}× wider than ${displayName(nameA)}.`);
                }

                const gravityRatio = A.gravity / B.gravity;

                if (gravityRatio > 0.95 && gravityRatio < 1.05) {
                    sentences.push("Their surface gravity is almost the same.");
                } else if (gravityRatio > 1) {
                    sentences.push(`Gravity on ${displayName(nameA)} is ${formatRatio(gravityRatio)}× stronger than on ${displayName(nameB)}.`);
                } else {
                    sentences.push(`Gravity on ${displayName(nameB)} is ${formatRatio(1 / gravityRatio)}× stronger than on ${displayName(nameA)}.`);
                }

                const difference = A.temperature - B.temperature;

                if (difference === 0) {
                    sentences.push("They have the same average temperature.");
                } else {
                    sentences.push(`${displayName(nameA)} is ${Math.abs(difference).toLocaleString()}°C ${difference > 0 ? "hotter" : "colder"} than ${displayName(nameB)}.`);
                }
            }

            compareStage.innerHTML = `
                <div class="compare-bodies">
                    <div class="compare-body">
                        <div class="compare-circle" style="width:${sizeOf(A.diameter)}px;height:${sizeOf(A.diameter)}px;background:radial-gradient(circle at 35% 35%, #ffffff55, ${colorA} 45%, #0b1024)"></div>
                        <strong>${displayName(nameA)}</strong>
                    </div>
                    <div class="compare-body">
                        <div class="compare-circle" style="width:${sizeOf(B.diameter)}px;height:${sizeOf(B.diameter)}px;background:radial-gradient(circle at 35% 35%, #ffffff55, ${colorB} 45%, #0b1024)"></div>
                        <strong>${displayName(nameB)}</strong>
                    </div>
                </div>
                <p class="lab-note center">Circles are drawn to the same scale.</p>

                <div class="compare-metric">
                    <h4>SIZE (DIAMETER)</h4>
                    ${barRow(nameA, (A.diameter / biggest) * 100, A.diameter.toLocaleString() + " km", colorA)}
                    ${barRow(nameB, (B.diameter / biggest) * 100, B.diameter.toLocaleString() + " km", colorB)}
                </div>

                <div class="compare-metric">
                    <h4>SURFACE GRAVITY</h4>
                    ${barRow(nameA, (A.gravity / maxGravity) * 100, A.gravity + " m/s² (" + formatRatio(A.gravity / 9.8) + "× Earth)", colorA)}
                    ${barRow(nameB, (B.gravity / maxGravity) * 100, B.gravity + " m/s² (" + formatRatio(B.gravity / 9.8) + "× Earth)", colorB)}
                </div>

                <div class="compare-metric">
                    <h4>AVERAGE TEMPERATURE</h4>
                    ${barRow(nameA, tempPercent(A.temperature), A.temperature.toLocaleString() + "°C", colorA)}
                    ${barRow(nameB, tempPercent(B.temperature), B.temperature.toLocaleString() + "°C", colorB)}
                    <p class="lab-note">Bars are measured from absolute zero (-273°C). The Sun's value is its surface.</p>
                </div>

                <ul class="compare-summary">
                    ${sentences.map(text => `<li>${text}</li>`).join("")}
                </ul>
            `;
        }

        compareA.addEventListener("change", renderCompare);
        compareB.addEventListener("change", renderCompare);
        renderCompare();
    }

    // ----------------------------------------
    // YOUR WEIGHT ON OTHER WORLDS
    // ----------------------------------------

    const weightInput = document.getElementById("weightInput");
    const weightUnit = document.getElementById("weightUnit");
    const weightResults = document.getElementById("weightResults");
    const weightMore = document.getElementById("weightMore");

    if (weightInput && weightUnit && weightResults) {

        const featuredWorlds = ["Moon", "Mars", "Jupiter"];
        const otherWorlds = ["Mercury", "Venus", "Saturn", "Uranus", "Neptune", "Pluto", "Sun"];
        let showAllWorlds = false;

        function weightCard(name, earthWeight, unit, featured) {

            const ratio = bodyStats[name].gravity / bodyStats.Earth.gravity;
            const value = earthWeight * ratio;
            const color = (planets[name] && planets[name].color) || "#9275ff";

            const compare = ratio < 1
                ? Math.round(ratio * 100) + "% of your Earth weight"
                : formatRatio(ratio) + "× your Earth weight";

            return `
                <div class="weight-card${featured ? " featured" : ""}">
                    <span class="weight-dot" style="background:${color}"></span>
                    <span class="weight-name">${displayName(name)}</span>
                    <strong>${value.toLocaleString(undefined, { maximumFractionDigits: 1 })} ${unit}</strong>
                    <span class="weight-compare">${compare}</span>
                </div>`;
        }

        function renderWeight() {

            const amount = parseFloat(weightInput.value);
            const unit = weightUnit.value;

            if (!amount || amount <= 0 || amount > 1000) {
                weightResults.innerHTML = `<p class="weight-empty">${
                    weightInput.value ? "Please enter a weight between 1 and 1000." : "Enter your weight to see it on other worlds."
                }</p>`;
                if (weightMore) weightMore.hidden = true;
                return;
            }

            const names = showAllWorlds ? featuredWorlds.concat(otherWorlds) : featuredWorlds;

            weightResults.innerHTML = names
                .map(name => weightCard(name, amount, unit, featuredWorlds.includes(name)))
                .join("");

            if (weightMore) {
                weightMore.hidden = false;
                weightMore.textContent = showAllWorlds ? "Show fewer worlds" : "Show all worlds";
            }
        }

        weightInput.addEventListener("input", renderWeight);
        weightUnit.addEventListener("change", renderWeight);

        if (weightMore) {
            weightMore.addEventListener("click", () => {
                showAllWorlds = !showAllWorlds;
                renderWeight();
            });
        }

        renderWeight();
    }

    // ----------------------------------------
    // SPACE QUIZ
    // The first option of each question is the correct one;
    // options are shuffled every time the question is shown.
    // ----------------------------------------

    const quizBox = document.getElementById("quizBox");

    if (quizBox) {

        const quizBank = [
            { q: "Which planet is closest to the Sun?", options: ["Mercury", "Venus", "Earth", "Mars"], why: "Mercury orbits the Sun at an average of about 58 million km." },
            { q: "Which planet is known as the Red Planet?", options: ["Mars", "Jupiter", "Mercury", "Venus"], why: "Iron oxide, or rust, in the dust and rocks gives Mars its red colour." },
            { q: "Which is the largest planet in the Solar System?", options: ["Jupiter", "Saturn", "Neptune", "Earth"], why: "More than 1,300 Earths could fit inside Jupiter." },
            { q: "Which planet is the hottest, even though Mercury is closer to the Sun?", options: ["Venus", "Mercury", "Mars", "Jupiter"], why: "Venus has a thick carbon dioxide atmosphere that traps heat, so its surface is about 465°C." },
            { q: "Which planet spins on its side, tilted about 98 degrees?", options: ["Uranus", "Neptune", "Saturn", "Mars"], why: "Uranus is tilted so far that its poles take turns facing the Sun during its 84-year orbit." },
            { q: "Which moon has more than 400 active volcanoes?", options: ["Io", "Europa", "Titan", "The Moon"], why: "Jupiter's tidal pull heats Io's interior and powers its volcanoes." },
            { q: "Which moon of Saturn has a thick atmosphere and lakes of liquid methane?", options: ["Titan", "Europa", "Io", "The Moon"], why: "Titan is the only moon with a dense atmosphere, and its lakes are made of methane and ethane." },
            { q: "Which spacecraft flew past Pluto in 2015?", options: ["New Horizons", "Voyager 2", "Cassini", "Dawn"], why: "New Horizons passed Pluto on 14 July 2015 and is still the only spacecraft to have visited it." },
            { q: "Which dwarf planet is the largest object in the asteroid belt?", options: ["Ceres", "Pluto", "Eris", "Haumea"], why: "Ceres lies between Mars and Jupiter and was visited by the Dawn spacecraft." },
            { q: "About how long does sunlight take to reach Earth?", options: ["About 8 minutes", "About 8 seconds", "About 8 hours", "About 1 day"], why: "Light travels 150 million km in roughly 8 minutes and 20 seconds." }
        ];

        const QUESTIONS_PER_ROUND = 8;
        const BEST_KEY = "orbitQuizBest";

        let round = [];
        let position = 0;
        let score = 0;
        let answered = false;
        let currentOptions = [];

        function shuffle(list) {
            const copy = list.slice();
            for (let i = copy.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [copy[i], copy[j]] = [copy[j], copy[i]];
            }
            return copy;
        }

        function readBest() {
            try {
                const value = localStorage.getItem(BEST_KEY);
                return value === null ? null : Number(value);
            } catch (error) {
                return null;
            }
        }

        function saveBest(value) {
            try {
                localStorage.setItem(BEST_KEY, String(value));
            } catch (error) {
                // storage can be blocked, the quiz still works
            }
        }

        function showStart() {

            const best = readBest();

            quizBox.innerHTML = `
                <div class="quiz-start">
                    <h3>Ready for a quick quiz?</h3>
                    <p>${QUESTIONS_PER_ROUND} questions about planets, moons and space. Questions and answers are shuffled every time.</p>
                    ${best !== null ? `<p class="quiz-best">Your best score: ${best} / ${QUESTIONS_PER_ROUND}</p>` : ""}
                    <button type="button" class="quiz-btn" data-quiz="start">Start Quiz</button>
                </div>`;
        }

        function showQuestion() {

            const item = round[position];
            answered = false;
            currentOptions = shuffle(item.options);

            quizBox.innerHTML = `
                <div class="quiz-progress">
                    <span>Question ${position + 1} of ${round.length}</span>
                    <span>Score: ${score}</span>
                </div>
                <div class="quiz-bar"><i style="width:${(position / round.length) * 100}%"></i></div>
                <h3 class="quiz-question">${item.q}</h3>
                <div class="quiz-options">
                    ${currentOptions.map((option, index) =>
                        `<button type="button" class="quiz-option" data-index="${index}">${option}</button>`
                    ).join("")}
                </div>
                <div class="quiz-feedback" id="quizFeedback" aria-live="polite"></div>`;
        }

        function chooseAnswer(button) {

            if (answered) return;
            answered = true;

            const item = round[position];
            const chosen = currentOptions[Number(button.dataset.index)];
            const correct = item.options[0];
            const isRight = chosen === correct;

            if (isRight) score++;

            quizBox.querySelectorAll(".quiz-option").forEach(optionButton => {
                const text = currentOptions[Number(optionButton.dataset.index)];
                optionButton.disabled = true;
                if (text === correct) optionButton.classList.add("correct");
                else if (optionButton === button) optionButton.classList.add("wrong");
            });

            const last = position === round.length - 1;

            document.getElementById("quizFeedback").innerHTML = `
                <p><strong>${isRight ? "Correct!" : "Not quite."}</strong> ${isRight ? "" : "The answer is " + correct + ". "}${item.why}</p>
                <button type="button" class="quiz-btn" data-quiz="next">${last ? "See my score" : "Next question"}</button>`;
        }

        function showResult() {

            const best = readBest();
            const isNewBest = best === null || score > best;
            if (isNewBest) saveBest(score);

            const percent = score / round.length;
            let title = "Houston, we have a problem!";
            let message = "Every astronaut starts somewhere. Explore the planets above and try again.";

            if (percent === 1) {
                title = "Perfect score! Mission commander!";
                message = "You answered every question correctly.";
            } else if (percent >= 0.75) {
                title = "Great work, astronaut!";
                message = "You know your way around the Solar System.";
            } else if (percent >= 0.5) {
                title = "Good flight, cadet!";
                message = "A bit more exploring and you will ace it.";
            }

            quizBox.innerHTML = `
                <div class="quiz-start">
                    <div class="quiz-score">${score}<span> / ${round.length}</span></div>
                    <h3>${title}</h3>
                    <p>${message}</p>
                    ${isNewBest ? '<p class="quiz-best">New best score!</p>' : `<p class="quiz-best">Your best score: ${best} / ${QUESTIONS_PER_ROUND}</p>`}
                    <button type="button" class="quiz-btn" data-quiz="start">Play Again</button>
                </div>`;
        }

        quizBox.addEventListener("click", event => {

            const optionButton = event.target.closest(".quiz-option");

            if (optionButton) {
                chooseAnswer(optionButton);
                return;
            }

            const action = event.target.closest("[data-quiz]");
            if (!action) return;

            if (action.dataset.quiz === "start") {
                round = shuffle(quizBank).slice(0, QUESTIONS_PER_ROUND);
                position = 0;
                score = 0;
                showQuestion();
            } else if (action.dataset.quiz === "next") {
                position++;
                if (position < round.length) showQuestion();
                else showResult();
            }
        });

        showStart();
    }

    // ----------------------------------------
    // SEARCH AND FILTER (planets, moons, dwarf planets)
    // ----------------------------------------

    const planetSearch = document.getElementById("planetSearch");
    const filterChips = document.getElementById("filterChips");
    const noResults = document.getElementById("noResults");

    if (planetSearch && filterChips) {

        let activeFilter = "all";

        function categoryOf(name) {
            const type = ((planets[name] && planets[name].type) || "").toLowerCase();

            if (type.startsWith("moon")) return "moon";
            return type;
        }

        function applyFilters() {

            const term = planetSearch.value.trim().toLowerCase();
            let totalVisible = 0;

            document.querySelectorAll(".planet-card").forEach(card => {

                const name = card.dataset.name || "";
                const info = planets[name] || {};

                const matchesText = !term
                    || name.toLowerCase().includes(term)
                    || displayName(name).toLowerCase().includes(term)
                    || (info.type || "").toLowerCase().includes(term)
                    || card.textContent.toLowerCase().includes(term);

                const matchesFilter = activeFilter === "all" || categoryOf(name) === activeFilter;
                const show = matchesText && matchesFilter;

                card.classList.toggle("is-hidden", !show);
                if (show) totalVisible++;
            });

            ["planetGrid", "bodyGrid"].forEach(id => {
                const grid = document.getElementById(id);
                if (!grid) return;

                const visible = grid.querySelectorAll(".planet-card:not(.is-hidden)").length;

                if (id === "planetGrid") {
                    grid.hidden = visible === 0;
                } else {
                    const section = document.getElementById("moons");
                    if (section) section.hidden = visible === 0;
                }
            });

            if (noResults) noResults.hidden = totalVisible !== 0;
        }

        planetSearch.addEventListener("input", applyFilters);

        filterChips.addEventListener("click", event => {

            const chip = event.target.closest(".chip");
            if (!chip) return;

            activeFilter = chip.dataset.filter;

            filterChips.querySelectorAll(".chip").forEach(item => {
                item.classList.toggle("active", item === chip);
            });

            applyFilters();
        });
    }

    // ----------------------------------------
    // AMBIENT SPACE SOUND
    // Generated live with the Web Audio API (no audio files needed).
    // It is off by default and starts only when the visitor turns it on.
    // ----------------------------------------

    const orbitSound = (function () {

        let ctx = null;
        let master = null;
        let noiseBuffer = null;
        let echoInput = null;
        let enabled = false;
        let shimmerTimer = null;
        let volume = 0.4;

        function createNoiseBuffer() {
            const length = ctx.sampleRate * 3;
            const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
            const data = buffer.getChannelData(0);
            let last = 0;

            for (let i = 0; i < length; i++) {
                last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02;
                data[i] = last * 3.5;
            }

            return buffer;
        }

        function build() {

            const AudioContextClass = window.AudioContext || window.webkitAudioContext;
            if (!AudioContextClass) return false;

            ctx = new AudioContextClass();

            master = ctx.createGain();
            master.gain.value = 0;
            master.connect(ctx.destination);

            // echo (gives the sound a feeling of space)
            echoInput = ctx.createGain();
            const delay = ctx.createDelay(2);
            delay.delayTime.value = 0.55;
            const feedback = ctx.createGain();
            feedback.gain.value = 0.5;
            const damp = ctx.createBiquadFilter();
            damp.type = "lowpass";
            damp.frequency.value = 1800;

            echoInput.connect(delay);
            delay.connect(damp);
            damp.connect(feedback);
            feedback.connect(delay);
            damp.connect(master);

            // deep drone
            const droneFilter = ctx.createBiquadFilter();
            droneFilter.type = "lowpass";
            droneFilter.frequency.value = 380;

            const droneGain = ctx.createGain();
            droneGain.gain.value = 0.22;
            droneFilter.connect(droneGain);
            droneGain.connect(master);

            [55, 82.41, 110].forEach((frequency, index) => {
                const osc = ctx.createOscillator();
                osc.type = "sine";
                osc.frequency.value = frequency;
                osc.detune.value = (index - 1) * 4;
                osc.connect(droneFilter);
                osc.start();
            });

            const filterLfo = ctx.createOscillator();
            const filterLfoGain = ctx.createGain();
            filterLfo.frequency.value = 0.06;
            filterLfoGain.gain.value = 120;
            filterLfo.connect(filterLfoGain);
            filterLfoGain.connect(droneFilter.frequency);
            filterLfo.start();

            // slow pad chord
            [220, 261.63, 329.63, 493.88].forEach((frequency, index) => {
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                const tremolo = ctx.createOscillator();
                const tremoloGain = ctx.createGain();

                osc.type = "sine";
                osc.frequency.value = frequency;
                gain.gain.value = 0.035;

                tremolo.frequency.value = 0.05 + index * 0.017;
                tremoloGain.gain.value = 0.02;
                tremolo.connect(tremoloGain);
                tremoloGain.connect(gain.gain);

                osc.connect(gain);
                gain.connect(master);
                gain.connect(echoInput);

                osc.start();
                tremolo.start();
            });

            // soft "air" noise
            noiseBuffer = createNoiseBuffer();

            const air = ctx.createBufferSource();
            air.buffer = noiseBuffer;
            air.loop = true;

            const airFilter = ctx.createBiquadFilter();
            airFilter.type = "lowpass";
            airFilter.frequency.value = 220;

            const airGain = ctx.createGain();
            airGain.gain.value = 0.05;

            air.connect(airFilter);
            airFilter.connect(airGain);
            airGain.connect(master);
            air.start();

            return true;
        }

        function shimmer() {

            if (!enabled || !ctx) return;

            const notes = [440, 523.25, 587.33, 659.25, 783.99, 880, 1046.5];
            const frequency = notes[Math.floor(Math.random() * notes.length)];
            const now = ctx.currentTime;

            const osc = ctx.createOscillator();
            const envelope = ctx.createGain();

            osc.type = "sine";
            osc.frequency.value = frequency;

            envelope.gain.setValueAtTime(0.0001, now);
            envelope.gain.linearRampToValueAtTime(0.05, now + 1.2);
            envelope.gain.exponentialRampToValueAtTime(0.0001, now + 5.5);

            osc.connect(envelope);
            envelope.connect(master);
            envelope.connect(echoInput);

            osc.start(now);
            osc.stop(now + 6);

            shimmerTimer = setTimeout(shimmer, 5000 + Math.random() * 7000);
        }

        async function enable() {

            if (!ctx && !build()) return false;

            try {
                if (ctx.state === "suspended") await ctx.resume();
            } catch (error) {
                return false;
            }

            enabled = true;
            master.gain.cancelScheduledValues(ctx.currentTime);
            master.gain.setTargetAtTime(volume, ctx.currentTime, 0.8);

            if (!shimmerTimer) shimmerTimer = setTimeout(shimmer, 1500);

            return true;
        }

        function disable() {

            enabled = false;

            if (shimmerTimer) {
                clearTimeout(shimmerTimer);
                shimmerTimer = null;
            }

            if (!ctx) return;

            master.gain.cancelScheduledValues(ctx.currentTime);
            master.gain.setTargetAtTime(0, ctx.currentTime, 0.25);

            setTimeout(() => {
                if (!enabled && ctx && ctx.state === "running") ctx.suspend();
            }, 1200);
        }

        function setVolume(value) {

            volume = value;

            if (enabled && ctx) {
                master.gain.setTargetAtTime(volume, ctx.currentTime, 0.1);
            }
        }

        function whoosh() {

            if (!enabled || !ctx || !noiseBuffer) return;

            const now = ctx.currentTime;

            const source = ctx.createBufferSource();
            source.buffer = noiseBuffer;

            const filter = ctx.createBiquadFilter();
            filter.type = "bandpass";
            filter.Q.value = 1.2;
            filter.frequency.setValueAtTime(200, now);
            filter.frequency.exponentialRampToValueAtTime(1800, now + 0.5);
            filter.frequency.exponentialRampToValueAtTime(400, now + 1.1);

            const gain = ctx.createGain();
            gain.gain.setValueAtTime(0.0001, now);
            gain.gain.linearRampToValueAtTime(0.5, now + 0.4);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.2);

            source.connect(filter);
            filter.connect(gain);
            gain.connect(master);

            source.start(now);
            source.stop(now + 1.3);
        }

        function pause() {
            if (enabled && ctx && ctx.state === "running") ctx.suspend();
        }

        function resume() {
            if (enabled && ctx && ctx.state === "suspended") ctx.resume();
        }

        return {
            enable,
            disable,
            setVolume,
            whoosh,
            pause,
            resume,
            isOn: () => enabled
        };

    })();

    const soundToggle = document.getElementById("soundToggle");
    const soundVolume = document.getElementById("soundVolume");

    if (soundToggle) {

        function readPref(key) {
            try {
                return localStorage.getItem(key);
            } catch (error) {
                return null;
            }
        }

        function savePref(key, value) {
            try {
                localStorage.setItem(key, value);
            } catch (error) {
                // storage can be blocked, sound still works
            }
        }

        function updateSoundButton() {
            const on = orbitSound.isOn();
            soundToggle.textContent = on ? "🔊" : "🔇";
            soundToggle.classList.toggle("on", on);
            soundToggle.setAttribute("aria-pressed", on ? "true" : "false");
            soundToggle.setAttribute("aria-label", on ? "Mute ambient sound" : "Turn ambient sound on");
        }

        async function toggleSound() {

            if (orbitSound.isOn()) {
                orbitSound.disable();
                savePref("orbitSound", "off");
            } else {
                const started = await orbitSound.enable();
                savePref("orbitSound", started ? "on" : "off");
            }

            updateSoundButton();
        }

        const savedVolume = parseInt(readPref("orbitVolume"), 10);

        if (soundVolume) {
            if (!isNaN(savedVolume)) soundVolume.value = savedVolume;

            orbitSound.setVolume(Number(soundVolume.value) / 100);

            soundVolume.addEventListener("input", () => {
                orbitSound.setVolume(Number(soundVolume.value) / 100);
                savePref("orbitVolume", soundVolume.value);
            });
        }

        soundToggle.addEventListener("click", toggleSound);

        document.addEventListener("keydown", event => {

            const typing = event.target.closest && event.target.closest("input, select, textarea");

            if (event.key.toLowerCase() === "m" && !typing && !event.ctrlKey && !event.metaKey && !event.altKey) {
                toggleSound();
            }
        });

        document.addEventListener("visibilitychange", () => {
            if (document.hidden) orbitSound.pause();
            else orbitSound.resume();
        });

        // browsers only allow sound after a click, so if the visitor left it on
        // last time, it starts again on their first click anywhere on the page
        if (readPref("orbitSound") === "on") {
            document.addEventListener("pointerdown", async event => {

                if (event.target.closest("#soundControl") || orbitSound.isOn()) return;

                await orbitSound.enable();
                updateSoundButton();

            }, { once: true });
        }

        updateSoundButton();
    }

    console.log("ORBIT Planet Explorer Ready!");

    // ----------------------------------------
    // NASA ASTRONOMY PICTURE OF THE DAY
    // Independent from planet viewer
    // ----------------------------------------

    async function loadNASAImage() {

        const nasaImage = document.getElementById("nasaImage");
        const nasaTitle = document.getElementById("nasaTitle");
        const nasaExplanation = document.getElementById("nasaExplanation");
        const nasaDate = document.getElementById("nasaDate");
        const nasaCredit = document.getElementById("nasaCredit");
        const nasaLoading = document.getElementById("nasaLoading");

        if (!nasaImage || !nasaTitle || !nasaExplanation) return;

        try {

            const response = await fetch(
                "https://api.nasa.gov/planetary/apod?api_key=DEMO_KEY"
            );

            if (!response.ok) {
                throw new Error("NASA API request failed: " + response.status);
            }

            const data = await response.json();

            nasaTitle.textContent = data.title || "NASA Daily Discovery";
            nasaExplanation.textContent = data.explanation || "";

            if (nasaDate) {
                nasaDate.textContent = data.date || "";
            }

            if (nasaCredit) {
                nasaCredit.textContent = data.copyright
                    ? "Image credit: " + data.copyright
                    : "Image credit: NASA";
            }

            if (data.media_type === "image" && data.url) {

                nasaImage.src = data.url;
                nasaImage.alt = data.title || "NASA Astronomy Picture";
                nasaImage.style.display = "block";

            } else {

                nasaImage.style.display = "none";
                nasaExplanation.textContent +=
                    " Today's discovery is not an image.";
            }

            if (nasaLoading) {
                nasaLoading.style.display = "none";
            }

        } catch (error) {

            console.error("NASA APOD error:", error);

            if (nasaLoading) {
                nasaLoading.textContent =
                    "NASA discovery is temporarily unavailable.";
            }
        }
    }

    loadNASAImage();

});