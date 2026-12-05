document.addEventListener("DOMContentLoaded", () => {

    // ORBIT - COMPLETE 3D PLANET EXPLORER

    const planets = {
        Mercury: {
            description: "The smallest planet and closest to the Sun.",
            diameter: "4,879 km",
            distance: "57.9 million km",
            temperature: "167°C",
            type: "Terrestrial",
            moons: "0",
            color: 0xaaa39b
        },
        Venus: {
            description: "A hot world covered with thick clouds.",
            diameter: "12,104 km",
            distance: "108.2 million km",
            temperature: "464°C",
            type: "Terrestrial",
            moons: "0",
            color: 0xd9a45e
        },
        Earth: {
            description: "Our home planet, with oceans and continents.",
            diameter: "12,756 km",
            distance: "149.6 million km",
            temperature: "15°C",
            type: "Terrestrial",
            moons: "1",
            color: 0x2476c7
        },
        Mars: {
            description: "The Red Planet, home to Olympus Mons.",
            diameter: "6,792 km",
            distance: "228 million km",
            temperature: "-65°C",
            type: "Terrestrial",
            moons: "2",
            color: 0xbd5738
        },
        Jupiter: {
            description: "The largest planet, famous for its Great Red Spot.",
            diameter: "142,984 km",
            distance: "778.5 million km",
            temperature: "-110°C",
            type: "Gas Giant",
            moons: "101",
            color: 0xc49a72
        },
        Saturn: {
            description: "A gas giant with magnificent rings.",
            diameter: "120,536 km",
            distance: "1.432 billion km",
            temperature: "-140°C",
            type: "Gas Giant",
            moons: "285",
            color: 0xd8c08e
        },
        Uranus: {
            description: "An ice giant that rotates on its side.",
            diameter: "51,118 km",
            distance: "2.867 billion km",
            temperature: "-195°C",
            type: "Ice Giant",
            moons: "29",
            color: 0x83cbd1
        },
        Neptune: {
            description: "A distant blue planet with powerful winds.",
            diameter: "49,528 km",
            distance: "4.515 billion km",
            temperature: "-200°C",
            type: "Ice Giant",
            moons: "16",
            color: 0x3156b5
        }
    };

    const modal = document.getElementById("planet3DModal");
    const viewer = document.getElementById("planet3DViewer");
    const closeButton = document.getElementById("closePlanet3D");

    const title = document.getElementById("planet3DName");
    const description = document.getElementById("planet3DDescription");

    const diameter = document.getElementById("planetDiameter");
    const distance = document.getElementById("planetDistance");
    const temperature = document.getElementById("planetTemperature");
    const planetType = document.getElementById("planetType");
    const moons = document.getElementById("planetMoons");

    let renderer = null;
    let animationId = null;
    let activePlanet = null;
    let activeScene = null;
    let activeMaterial = null;

    function showPlanetInfo(name) {
        const data = planets[name];
        if (!data) return;

        title.textContent = name;
        description.textContent = data.description;

        diameter.textContent = data.diameter;
        distance.textContent = data.distance;
        temperature.textContent = data.temperature;
        planetType.textContent = data.type;
        moons.textContent = data.moons;
    }

    function openPlanet(name) {
        if (!planets[name] || !modal || !viewer || !window.THREE) {
            console.error("Planet viewer elements or Three.js are missing.");
            return;
        }

        modal.classList.add("active");
        showPlanetInfo(name);

        if (animationId) {
            cancelAnimationFrame(animationId);
            animationId = null;
        }

        if (renderer) {
            renderer.dispose();
            renderer.domElement.remove();
            renderer = null;
        }

        if (activeMaterial && activeMaterial.map) {
            activeMaterial.map.dispose();
        }

        viewer.innerHTML = "";

        const scene = new THREE.Scene();
        activeScene = scene;

        const camera = new THREE.PerspectiveCamera(
            45,
            viewer.clientWidth / Math.max(viewer.clientHeight, 1),
            0.1,
            100
        );

        camera.position.z = 3.2;

        renderer = new THREE.WebGLRenderer({
            antialias: true,
            alpha: true
        });

        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setSize(viewer.clientWidth, viewer.clientHeight);
        viewer.appendChild(renderer.domElement);

        const geometry = new THREE.SphereGeometry(1, 96, 96);

        const material = new THREE.MeshStandardMaterial({
            color: planets[name].color,
            roughness: 0.9
        });

        activeMaterial = material;

        const planet = new THREE.Mesh(geometry, material);
        scene.add(planet);
        activePlanet = planet;

        // Local planet texture. If unavailable, use the planet's own color.
        const texturePath = `assets/planets/${name.toLowerCase()}.png`;
        const loader = new THREE.TextureLoader();

        loader.load(
            texturePath,
            texture => {
                if (activeMaterial !== material) {
                    texture.dispose();
                    return;
                }

                if (THREE.SRGBColorSpace) {
                    texture.colorSpace = THREE.SRGBColorSpace;
                } else if (THREE.sRGBEncoding) {
                    texture.encoding = THREE.sRGBEncoding;
                }

                material.map = texture;
                material.color.set(0xffffff);
                material.needsUpdate = true;
            },
            undefined,
            () => {
                console.warn(`${name} texture unavailable. Showing planet color instead.`);
            }
        );

        const sunlight = new THREE.DirectionalLight(0xffffff, 2.2);
        sunlight.position.set(4, 3, 5);
        scene.add(sunlight);

        scene.add(new THREE.AmbientLight(0xffffff, 0.55));

        // Saturn rings
        if (name === "Saturn") {
            const ringGeometry = new THREE.RingGeometry(1.25, 1.8, 96);
            const ringMaterial = new THREE.MeshBasicMaterial({
                color: 0xcbb68c,
                side: THREE.DoubleSide,
                transparent: true,
                opacity: 0.8
            });

            const ring = new THREE.Mesh(ringGeometry, ringMaterial);
            ring.rotation.x = Math.PI / 2.4;
            planet.add(ring);
        }

        // Mouse and touch rotation
        let dragging = false;
        let previousX = 0;
        let previousY = 0;

        const canvas = renderer.domElement;

        canvas.style.cursor = "grab";
        canvas.style.touchAction = "none";

        canvas.addEventListener("pointerdown", event => {
            dragging = true;
            previousX = event.clientX;
            previousY = event.clientY;
            canvas.style.cursor = "grabbing";
            canvas.setPointerCapture(event.pointerId);
        });

        canvas.addEventListener("pointermove", event => {
            if (!dragging) return;

            const dx = event.clientX - previousX;
            const dy = event.clientY - previousY;

            planet.rotation.y += dx * 0.008;
            planet.rotation.x += dy * 0.008;

            previousX = event.clientX;
            previousY = event.clientY;
        });

        function stopDragging() {
            dragging = false;
            canvas.style.cursor = "grab";
        }

        canvas.addEventListener("pointerup", stopDragging);
        canvas.addEventListener("pointercancel", stopDragging);

        // Zoom with mouse wheel
        canvas.addEventListener("wheel", event => {
            event.preventDefault();
            camera.position.z += event.deltaY * 0.003;
            camera.position.z = Math.max(1.5, Math.min(7, camera.position.z));
        }, { passive: false });

        function animate() {
            animationId = requestAnimationFrame(animate);

            if (!dragging) {
                planet.rotation.y += 0.003;
            }

            renderer.render(scene, camera);
        }

        animate();
    }

    // Connect all planet cards
    document.querySelectorAll(".planet-card").forEach(card => {
        card.addEventListener("click", () => {
            openPlanet(card.dataset.name);
        });
    });

    // Close viewer
    if (closeButton) {
        closeButton.addEventListener("click", () => {
            modal.classList.remove("active");

            if (animationId) {
                cancelAnimationFrame(animationId);
                animationId = null;
            }
        });
    }

    // Close when clicking outside the viewer
    if (modal) {
        modal.addEventListener("click", event => {
            if (event.target === modal) {
                modal.classList.remove("active");

                if (animationId) {
                    cancelAnimationFrame(animationId);
                    animationId = null;
                }
            }
        });
    }

    // Resize viewer
    window.addEventListener("resize", () => {
        if (!renderer || !activeScene) return;

        const camera = renderer.__orbitCamera;
        if (!camera) return;

        camera.aspect = viewer.clientWidth / Math.max(viewer.clientHeight, 1);
        camera.updateProjectionMatrix();
        renderer.setSize(viewer.clientWidth, viewer.clientHeight);
    });

    console.log("ORBIT Planet Explorer Ready!");
});