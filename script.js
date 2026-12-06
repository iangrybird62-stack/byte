/* ==========================================
   ORBIT - EXPLORE THE UNIVERSE
   Complete JavaScript
   ========================================== */

document.addEventListener("DOMContentLoaded", () => {

    const planets = {
        Mercury: {
            color: "#888078",
            texture: "https://www.solarsystemscope.com/textures/download/2k_mercury.jpg",
            description: "The smallest planet and closest to the Sun.",
            diameter: "4,879 km",
            distance: "57.9 million km",
            temperature: "167°C",
            type: "Terrestrial",
            moons: "0"
        },
        Venus: {
            color: "#d9a45e",
            texture: "https://www.solarsystemscope.com/textures/download/2k_venus_surface.jpg",
            description: "A hot world covered with thick clouds.",
            diameter: "12,104 km",
            distance: "108.2 million km",
            temperature: "464°C",
            type: "Terrestrial",
            moons: "0"
        },
        Earth: {
            color: "#2476c7",
            texture: "https://www.solarsystemscope.com/textures/download/2k_earth_daymap.jpg",
            description: "Our home planet, with oceans and continents.",
            diameter: "12,742 km",
            distance: "149.6 million km",
            temperature: "15°C",
            type: "Terrestrial",
            moons: "1"
        },
        Mars: {
            color: "#bd5738",
            texture: "https://www.solarsystemscope.com/textures/download/2k_mars.jpg",
            description: "The Red Planet, home to Olympus Mons.",
            diameter: "6,779 km",
            distance: "227.9 million km",
            temperature: "-65°C",
            type: "Terrestrial",
            moons: "2"
        },
        Jupiter: {
            color: "#c49a72",
            texture: "https://www.solarsystemscope.com/textures/download/2k_jupiter.jpg",
            description: "The largest planet, famous for its Great Red Spot.",
            diameter: "139,820 km",
            distance: "778.5 million km",
            temperature: "-110°C",
            type: "Gas Giant",
            moons: "95"
        },
        Saturn: {
            color: "#d8c08e",
            texture: "https://www.solarsystemscope.com/textures/download/2k_saturn.jpg",
            description: "A gas giant with magnificent rings.",
            diameter: "120,536 km",
            distance: "1.432 billion km",
            temperature: "-140°C",
            type: "Gas Giant",
            moons: "285"
        },
        Uranus: {
            color: "#83cbd1",
            texture: "https://www.solarsystemscope.com/textures/download/2k_uranus.jpg",
            description: "An ice giant that rotates on its side.",
            diameter: "50,724 km",
            distance: "2.871 billion km",
            temperature: "-195°C",
            type: "Ice Giant",
            moons: "28"
        },
        Neptune: {
            color: "#3156b5",
            texture: "https://www.solarsystemscope.com/textures/download/2k_neptune.jpg",
            description: "A distant blue world with powerful winds.",
            diameter: "49,244 km",
            distance: "4.495 billion km",
            temperature: "-200°C",
            type: "Ice Giant",
            moons: "16"
        }
    };

    const modal = document.getElementById("planet3DModal");
    const viewer = document.getElementById("planet3DViewer");
    const closeButton = document.getElementById("closePlanet3D");
    const title = document.getElementById("planet3DName");
    const description = document.getElementById("planet3DDescription");

    let renderer = null;
    let animationId = null;
    let activePlanet = null;
    let activeRing = null;
    let activeScene = null;
    let activeCamera = null;
    let isDragging = false;
    let previousX = 0;
    let previousY = 0;

    function addPlanetDetails(name) {
        const data = planets[name];
        if (!data || !description) return;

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

    function stopViewer() {
        if (animationId) {
            cancelAnimationFrame(animationId);
            animationId = null;
        }

        if (renderer) {
            renderer.dispose();
            renderer.domElement.remove();
            renderer = null;
        }

        activePlanet = null;
        activeRing = null;
        activeScene = null;
        activeCamera = null;
    }

    function openPlanet(name) {
        const data = planets[name];

        if (!data || !modal || !viewer || !window.THREE) {
            console.error("Planet viewer elements or Three.js are missing.");
            return;
        }

        stopViewer();

        modal.classList.add("active");

        if (title) title.textContent = name;
        addPlanetDetails(name);

        viewer.innerHTML = "";

        const width = viewer.clientWidth || window.innerWidth;
        const height = viewer.clientHeight || window.innerHeight * 0.55;

        const scene = new THREE.Scene();
        activeScene = scene;

        const camera = new THREE.PerspectiveCamera(
            45,
            width / height,
            0.1,
            100
        );

        camera.position.z = 3.5;
        activeCamera = camera;

        renderer = new THREE.WebGLRenderer({
            antialias: true,
            alpha: true
        });

        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setSize(width, height);

        if ("outputEncoding" in renderer) {
            renderer.outputEncoding = THREE.sRGBEncoding;
        }

        viewer.appendChild(renderer.domElement);

        const geometry = new THREE.SphereGeometry(1, 96, 96);

        const material = new THREE.MeshStandardMaterial({
            color: data.color,
            roughness: 0.85
        });

        const planet = new THREE.Mesh(geometry, material);
        scene.add(planet);
        activePlanet = planet;

        const loader = new THREE.TextureLoader();
        loader.setCrossOrigin("anonymous");

        loader.load(
            data.texture,
            texture => {
                if (activePlanet !== planet) {
                    texture.dispose();
                    return;
                }

                texture.encoding = THREE.sRGBEncoding;
                material.map = texture;
                material.color.set("#ffffff");
                material.needsUpdate = true;
            },
            undefined,
            error => {
                console.warn("Texture could not load for " + name, error);
            }
        );

        const sunlight = new THREE.DirectionalLight(0xffffff, 2.2);
        sunlight.position.set(4, 3, 5);
        scene.add(sunlight);

        scene.add(new THREE.AmbientLight(0xffffff, 0.55));

        // Saturn's tilted rings
        if (name === "Saturn") {
            const ringGeometry = new THREE.RingGeometry(1.22, 1.95, 160);

            const ringMaterial = new THREE.MeshStandardMaterial({
                color: 0xc8b68c,
                side: THREE.DoubleSide,
                transparent: true,
                opacity: 0.88,
                roughness: 1,
                depthWrite: false
            });

            const ring = new THREE.Mesh(ringGeometry, ringMaterial);

            ring.rotation.x = Math.PI / 2.35;
            ring.rotation.z = 0.08;

            planet.add(ring);
            activeRing = ring;
        }

        // Mouse and touch rotation
        const canvas = renderer.domElement;
        canvas.style.touchAction = "none";
        canvas.style.cursor = "grab";

        canvas.addEventListener("pointerdown", event => {
            isDragging = true;
            previousX = event.clientX;
            previousY = event.clientY;
            canvas.style.cursor = "grabbing";
            canvas.setPointerCapture(event.pointerId);
        });

        canvas.addEventListener("pointermove", event => {
            if (!isDragging || !activePlanet) return;

            const dx = event.clientX - previousX;
            const dy = event.clientY - previousY;

            activePlanet.rotation.y += dx * 0.008;
            activePlanet.rotation.x += dy * 0.008;

            previousX = event.clientX;
            previousY = event.clientY;
        });

        function stopDragging() {
            isDragging = false;
            canvas.style.cursor = "grab";
        }

        canvas.addEventListener("pointerup", stopDragging);
        canvas.addEventListener("pointercancel", stopDragging);

        // Zoom using mouse wheel
        canvas.addEventListener("wheel", event => {
            event.preventDefault();

            camera.position.z += event.deltaY * 0.003;
            camera.position.z = Math.max(
                1.6,
                Math.min(7, camera.position.z)
            );
        }, { passive: false });

        function animate() {
            animationId = requestAnimationFrame(animate);

            if (activePlanet && !isDragging) {
                activePlanet.rotation.y += 0.003;
            }

            renderer.render(scene, camera);
        }

        animate();
    }

    // Connect all planet cards
    document.querySelectorAll(".planet-card").forEach(card => {
        card.addEventListener("click", () => {
            const name = card.dataset.name;
            openPlanet(name);
        });
    });

    // Close planet viewer
    if (closeButton) {
        closeButton.addEventListener("click", () => {
            modal.classList.remove("active");
            stopViewer();
        });
    }

    // Close using Escape key
    document.addEventListener("keydown", event => {
        if (event.key === "Escape" && modal) {
            modal.classList.remove("active");
            stopViewer();
        }
    });

    // Keep 3D viewer responsive
    window.addEventListener("resize", () => {
        if (!renderer || !activeCamera || !viewer) return;

        const width = viewer.clientWidth;
        const height = viewer.clientHeight;

        if (!width || !height) return;

        activeCamera.aspect = width / height;
        activeCamera.updateProjectionMatrix();
        renderer.setSize(width, height);
    });

    console.log("ORBIT Planet Explorer Ready!");

    // NASA Astronomy Picture of the Day
    const nasaImage = document.getElementById("nasaImage");
    const nasaTitle = document.getElementById("nasaTitle");
    const nasaExplanation = document.getElementById("nasaExplanation");
    const nasaDate = document.getElementById("nasaDate");
    const nasaCredit = document.getElementById("nasaCredit");
    const nasaLoading = document.getElementById("nasaLoading");

    async function loadNASAImage() {
        if (!nasaImage || !nasaTitle || !nasaExplanation) return;

        try {
            const response = await fetch(
                "https://api.nasa.gov/planetary/apod?api_key=DEMO_KEY"
            );

            if (!response.ok) {
                throw new Error("NASA service unavailable");
            }

            const data = await response.json();

            nasaTitle.textContent = data.title || "NASA Daily Discovery";
            nasaExplanation.textContent = data.explanation || "";

            if (nasaDate) nasaDate.textContent = data.date || "";
            if (nasaCredit) {
                nasaCredit.textContent = data.copyright
                    ? "Image credit: " + data.copyright
                    : "Image credit: NASA";
            }

            if (data.media_type === "image") {
                nasaImage.src = data.url;
                nasaImage.alt = data.title || "NASA Astronomy Picture";
                nasaImage.style.display = "block";
            } else {
                nasaExplanation.textContent +=
                    " Today's NASA discovery is not an image.";
            }

            if (nasaLoading) nasaLoading.style.display = "none";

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