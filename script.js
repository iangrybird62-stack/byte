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
            moons: "28"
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

        if (!data) return;

        if (title) {
            title.textContent = name;
        }

        if (description) {
            description.innerHTML = `
                <p>${data.description}</p>

                <div class="planet-facts">
                    <p><strong>DIAMETER</strong><br>${data.diameter}</p>
                    <p><strong>DISTANCE FROM SUN</strong><br>${data.distance}</p>
                    <p><strong>AVERAGE TEMPERATURE</strong><br>${data.temperature}</p>
                    <p><strong>PLANET TYPE</strong><br>${data.type}</p>
                    <p><strong>KNOWN MOONS</strong><br>${data.moons}</p>
                </div>
            `;
        }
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

});;;