/* =========================================
   ORBIT - COMPLETE 3D PLANET EXPLORER
   ========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const planetData = {
        Mercury: {
            description: "The smallest planet and closest to the Sun.",
            texture: "assets/planets/mercury.png"
        },
        Venus: {
            description: "A hot planet covered by thick clouds.",
            texture: "assets/planets/venus.png"
        },
        Earth: {
            description: "Our home planet, filled with life and oceans.",
            texture: "assets/planets/earth.png"
        },
        Mars: {
            description: "The Red Planet, home to Olympus Mons.",
            texture: "assets/planets/mars.png"
        },
        Jupiter: {
            description: "The largest planet, famous for its Great Red Spot.",
            texture: "assets/planets/jupiter.png"
        },
        Saturn: {
            description: "A gas giant famous for its magnificent rings.",
            texture: "assets/planets/saturn.png"
        },
        Uranus: {
            description: "An icy planet that rotates on its side.",
            texture: "assets/planets/uranus.png"
        },
        Neptune: {
            description: "A distant blue planet with powerful winds.",
            texture: "assets/planets/neptune.png"
        }
    };

    const colors = {
        Mercury: 0x999999,
        Venus: 0xd9ad76,
        Earth: 0x2878d0,
        Mars: 0xc65332,
        Jupiter: 0xc99a72,
        Saturn: 0xd9c18b,
        Uranus: 0x83d9df,
        Neptune: 0x3155d9
    };

    const modal = document.getElementById("planet3DModal");
    const viewer = document.getElementById("planet3DViewer");
    const closeButton = document.getElementById("closePlanet3D");
    const nameElement = document.getElementById("planet3DName");
    const descriptionElement = document.getElementById("planet3DDescription");

    if (!modal || !viewer || !closeButton) {
        console.error("ORBIT: Planet viewer HTML elements are missing.");
        return;
    }

    if (!window.THREE) {
        console.error("ORBIT: Three.js library is not loaded.");
        return;
    }

    let renderer = null;
    let animationId = null;
    let currentScene = null;
    let currentPlanet = null;
    let currentCamera = null;
    let currentMaterial = null;
    let currentRing = null;
    let dragging = false;
    let previousX = 0;
    let previousY = 0;

    const textureLoader = new THREE.TextureLoader();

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

        if (currentScene) {
            currentScene.traverse((object) => {
                if (object.geometry) object.geometry.dispose();

                if (object.material) {
                    const materials = Array.isArray(object.material)
                        ? object.material
                        : [object.material];

                    materials.forEach((material) => {
                        if (material.map) material.map.dispose();
                        material.dispose();
                    });
                }
            });
        }

        currentScene = null;
        currentPlanet = null;
        currentCamera = null;
        currentMaterial = null;
        currentRing = null;
        viewer.innerHTML = "";
    }

    function openPlanet3D(name) {
        const data = planetData[name];

        if (!data) return;

        stopViewer();

        modal.classList.add("active");

        nameElement.textContent = name;
        descriptionElement.textContent = data.description;

        const width = Math.max(viewer.clientWidth, 300);
        const height = Math.max(viewer.clientHeight, 300);

        currentScene = new THREE.Scene();

        currentCamera = new THREE.PerspectiveCamera(
            45,
            width / height,
            0.1,
            100
        );

        currentCamera.position.z = 3.4;

        renderer = new THREE.WebGLRenderer({
            antialias: true,
            alpha: true
        });

        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setSize(width, height);
        renderer.outputEncoding = THREE.sRGBEncoding;

        viewer.appendChild(renderer.domElement);

        const geometry = new THREE.SphereGeometry(1, 96, 96);

        currentMaterial = new THREE.MeshStandardMaterial({
            color: colors[name],
            roughness: 0.9,
            metalness: 0
        });

        currentPlanet = new THREE.Mesh(geometry, currentMaterial);
        currentScene.add(currentPlanet);

        const sunlight = new THREE.DirectionalLight(0xffffff, 2.5);
        sunlight.position.set(4, 3, 5);
        currentScene.add(sunlight);

        currentScene.add(new THREE.AmbientLight(0xffffff, 0.65));

        // Load local planet texture
        textureLoader.load(
            data.texture,
            (texture) => {
                texture.encoding = THREE.sRGBEncoding;
                currentMaterial.map = texture;
                currentMaterial.color.set(0xffffff);
                currentMaterial.needsUpdate = true;
            },
            undefined,
            (error) => {
                console.error(name + " texture could not load:", error);
                descriptionElement.textContent =
                    data.description + " (Texture unavailable - check image path.)";
            }
        );

        // Saturn rings
        if (name === "Saturn") {
            const ringGeometry = new THREE.RingGeometry(1.25, 1.85, 96);

            const ringMaterial = new THREE.MeshStandardMaterial({
                color: 0xcbb58b,
                side: THREE.DoubleSide,
                transparent: true,
                opacity: 0.85
            });

            currentRing = new THREE.Mesh(ringGeometry, ringMaterial);
            currentRing.rotation.x = Math.PI / 2.4;
            currentPlanet.add(currentRing);
        }

        // Drag to rotate
        const canvas = renderer.domElement;

        canvas.style.cursor = "grab";
        canvas.style.touchAction = "none";

        canvas.addEventListener("pointerdown", (event) => {
            dragging = true;
            previousX = event.clientX;
            previousY = event.clientY;
            canvas.style.cursor = "grabbing";
            canvas.setPointerCapture(event.pointerId);
        });

        canvas.addEventListener("pointermove", (event) => {
            if (!dragging || !currentPlanet) return;

            const dx = event.clientX - previousX;
            const dy = event.clientY - previousY;

            currentPlanet.rotation.y += dx * 0.008;
            currentPlanet.rotation.x += dy * 0.008;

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
        canvas.addEventListener("wheel", (event) => {
            event.preventDefault();

            currentCamera.position.z += event.deltaY * 0.003;

            currentCamera.position.z = Math.max(
                1.6,
                Math.min(7, currentCamera.position.z)
            );
        }, { passive: false });

        // Automatic rotation
        function animate() {
            animationId = requestAnimationFrame(animate);

            if (currentPlanet && !dragging) {
                currentPlanet.rotation.y += 0.003;
            }

            renderer.render(currentScene, currentCamera);
        }

        animate();
    }

    // Planet card click events
    document.querySelectorAll(".planet-card").forEach((card) => {
        card.addEventListener("click", () => {
            const name = card.dataset.name;
            openPlanet3D(name);
        });
    });

    // Close viewer
    closeButton.addEventListener("click", () => {
        modal.classList.remove("active");
        stopViewer();
    });

    // Close with Escape key
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && modal.classList.contains("active")) {
            modal.classList.remove("active");
            stopViewer();
        }
    });

    // Resize viewer
    window.addEventListener("resize", () => {
        if (!renderer || !currentCamera) return;

        const width = Math.max(viewer.clientWidth, 300);
        const height = Math.max(viewer.clientHeight, 300);

        currentCamera.aspect = width / height;
        currentCamera.updateProjectionMatrix();

        renderer.setSize(width, height);
    });

    console.log("ORBIT 3D Planet Explorer Ready!");
});