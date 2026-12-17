/* ==========================================
   ORBIT - EXPLORE THE UNIVERSE
   Complete and self-contained JavaScript
   ========================================== */

document.addEventListener("DOMContentLoaded", () => {

    // ----------------------------------------
    // PLANET DATA
    // ----------------------------------------

    const planets = {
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
                    <div><strong>DISTANCE FROM SUN</strong><span>${data.distance}</span></div>
                    <div><strong>AVG TEMPERATURE</strong><span>${data.temperature}</span></div>
                    <div><strong>PLANET TYPE</strong><span>${data.type}</span></div>
                    <div><strong>KNOWN MOONS</strong><span>${data.moons}</span></div>
                    <div><strong>DAY LENGTH</strong><span>${extra.dayLength || "--"}</span></div>
                    <div><strong>YEAR LENGTH</strong><span>${extra.yearLength || "--"}</span></div>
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

        currentPlanet = name;
        modal.classList.add("active");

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

        camera.position.z = 3.8;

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

        const material = new THREE.MeshStandardMaterial({
            map: texture,
            roughness: 0.9,
            metalness: 0
        });

        planetMesh = new THREE.Mesh(geometry, material);
        scene.add(planetMesh);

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

            if (planetMesh && !isDragging) {
                planetMesh.rotation.y += 0.0025;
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

        const tooltip = document.createElement("div");
        tooltip.className = "planet-tooltip";
        document.body.appendChild(tooltip);

        function moveTooltip(event) {
            tooltip.style.left = event.clientX + 16 + "px";
            tooltip.style.top = event.clientY + 16 + "px";
        }

        solarSystem.addEventListener("mouseover", event => {

            const planet = event.target.closest(".planet");
            if (!planet) return;

            const name = planet.dataset.planet;
            const info = planets[name];

            tooltip.innerHTML =
                `<strong>${name}</strong>` +
                `<span>${info ? info.type : ""} · Click to explore</span>`;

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

            const planet = event.target.closest(".planet");
            if (!planet) return;

            if (event.relatedTarget && planet.contains(event.relatedTarget)) return;

            tooltip.classList.remove("visible");
            solarSystem.classList.remove("paused");
        });

        solarSystem.addEventListener("click", event => {

            const planet = event.target.closest(".planet");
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

    function closePlanetViewer() {

        if (modal) {
            modal.classList.remove("active");
        }

        stopViewer();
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

});;