(() => {
    "use strict";

    const planets = {
        Mercury: {
            diameter: "4,879 km",
            distance: "57.9 million km",
            temperature: "167°C",
            type: "Terrestrial",
            moons: "0",
            description: "The smallest planet and closest to the Sun.",
            color: 0xaaa39b
        },
        Venus: {
            diameter: "12,104 km",
            distance: "108.2 million km",
            temperature: "464°C",
            type: "Terrestrial",
            moons: "0",
            description: "A hot world covered with thick clouds.",
            color: 0xd9a45e
        },
        Earth: {
            diameter: "12,756 km",
            distance: "149.6 million km",
            temperature: "15°C",
            type: "Terrestrial",
            moons: "1",
            description: "Our home planet, with oceans and continents.",
            color: 0x2476c7
        },
        Mars: {
            diameter: "6,792 km",
            distance: "228 million km",
            temperature: "-65°C",
            type: "Terrestrial",
            moons: "2",
            description: "The Red Planet, home to Olympus Mons.",
            color: 0xbd5738
        },
        Jupiter: {
            diameter: "142,984 km",
            distance: "778.5 million km",
            temperature: "-110°C",
            type: "Gas Giant",
            moons: "101",
            description: "The largest planet, famous for its Great Red Spot.",
            color: 0xc49a72
        },
        Saturn: {
            diameter: "120,536 km",
            distance: "1.432 billion km",
            temperature: "-140°C",
            type: "Gas Giant",
            moons: "285",
            description: "A gas giant with magnificent rings.",
            color: 0xd8c08e
        },
        Uranus: {
            diameter: "51,118 km",
            distance: "2.867 billion km",
            temperature: "-195°C",
            type: "Ice Giant",
            moons: "29",
            description: "An ice giant that rotates on its side.",
            color: 0x83cbd1
        },
        Neptune: {
            diameter: "49,528 km",
            distance: "4.515 billion km",
            temperature: "-200°C",
            type: "Ice Giant",
            moons: "16",
            description: "A distant blue planet with powerful winds.",
            color: 0x3156b5
        }
    };

    function loadThreeJS() {
        return new Promise((resolve, reject) => {
            if (window.THREE) {
                resolve();
                return;
            }

            const script = document.createElement("script");
            script.src = "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js";
            script.onload = resolve;
            script.onerror = () => reject(new Error("Three.js could not load. Check internet connection."));
            document.head.appendChild(script);
        });
    }

    function createViewerElements() {
        let modal = document.getElementById("planet3DModal");

        if (!modal) {
            modal = document.createElement("div");
            modal.id = "planet3DModal";
            modal.className = "planet-3d-modal";
            document.body.appendChild(modal);
        }

        modal.innerHTML = `
            <button id="closePlanet3D" aria-label="Close">×</button>
            <div id="planet3DViewer"></div>
            <div id="planet3DInfo">
                <span class="planet-info-tag">PLANET EXPLORER</span>
                <h2 id="planet3DName"></h2>
                <p id="planet3DDescription"></p>
                <div class="planet-stats">
                    <div class="planet-stat"><span>DIAMETER</span><h3 id="planetDiameter">--</h3></div>
                    <div class="planet-stat"><span>DISTANCE FROM SUN</span><h3 id="planetDistance">--</h3></div>
                    <div class="planet-stat"><span>AVERAGE TEMPERATURE</span><h3 id="planetTemperature">--</h3></div>
                    <div class="planet-stat"><span>PLANET TYPE</span><h3 id="planetType">--</h3></div>
                    <div class="planet-stat"><span>KNOWN MOONS</span><h3 id="planetMoons">--</h3></div>
                </div>
            </div>
        `;

        return {
            modal,
            viewer: modal.querySelector("#planet3DViewer")
        };
    }

    function createSurfaceTexture(name, color) {
        const canvas = document.createElement("canvas");
        canvas.width = 1024;
        canvas.height = 512;

        const ctx = canvas.getContext("2d");
        ctx.fillStyle = "#" + color.toString(16).padStart(6, "0");
        ctx.fillRect(0, 0, 1024, 512);

        if (["Jupiter", "Saturn", "Uranus", "Neptune"].includes(name)) {
            for (let y = 0; y < 512; y += 18) {
                ctx.fillStyle = `rgba(255,255,255,${Math.random() * 0.22})`;
                ctx.fillRect(0, y, 1024, 9);
            }
        }

        if (name === "Earth") {
            for (let i = 0; i < 45; i++) {
                ctx.fillStyle = "#329b58";
                ctx.beginPath();
                ctx.ellipse(
                    Math.random() * 1024,
                    Math.random() * 512,
                    15 + Math.random() * 55,
                    8 + Math.random() * 30,
                    Math.random() * 3,
                    0,
                    Math.PI * 2
                );
                ctx.fill();
            }
        }

        if (name === "Mars" || name === "Mercury") {
            for (let i = 0; i < 100; i++) {
                ctx.fillStyle = "rgba(40,25,15,0.16)";
                ctx.beginPath();
                ctx.arc(Math.random() * 1024, Math.random() * 512,
                    2 + Math.random() * 13, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        if (name === "Jupiter") {
            ctx.fillStyle = "#a94c32";
            ctx.beginPath();
            ctx.ellipse(700, 280, 65, 27, 0, 0, Math.PI * 2);
            ctx.fill();
        }

        const texture = new THREE.CanvasTexture(canvas);
        if (THREE.SRGBColorSpace) {
            texture.colorSpace = THREE.SRGBColorSpace;
        } else {
            texture.encoding = THREE.sRGBEncoding;
        }
        return texture;
    }

    function startExplorer() {
        const { modal, viewer } = createViewerElements();

        let renderer = null;
        let animationId = null;
        let currentPlanet = null;

        function closeViewer() {
            modal.classList.remove("active");

            if (animationId) {
                cancelAnimationFrame(animationId);
                animationId = null;
            }

            if (renderer) {
                renderer.dispose();
                renderer.domElement.remove();
                renderer = null;
            }
        }

        function openPlanet(name) {
            const data = planets[name];
            if (!data) return;

            if (animationId) cancelAnimationFrame(animationId);
            if (renderer) {
                renderer.dispose();
                renderer.domElement.remove();
                renderer = null;
            }

            viewer.innerHTML = "";
            modal.classList.add("active");

            modal.querySelector("#planet3DName").textContent = name;
            modal.querySelector("#planet3DDescription").textContent = data.description;
            modal.querySelector("#planetDiameter").textContent = data.diameter;
            modal.querySelector("#planetDistance").textContent = data.distance;
            modal.querySelector("#planetTemperature").textContent = data.temperature;
            modal.querySelector("#planetType").textContent = data.type;
            modal.querySelector("#planetMoons").textContent = data.moons;

            const scene = new THREE.Scene();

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
            const texture = createSurfaceTexture(name, data.color);

            const material = new THREE.MeshStandardMaterial({
                map: texture,
                roughness: 0.85
            });

            const planet = new THREE.Mesh(geometry, material);
            scene.add(planet);
            currentPlanet = planet;

            const light = new THREE.DirectionalLight(0xffffff, 2.2);
            light.position.set(4, 3, 5);
            scene.add(light);
            scene.add(new THREE.AmbientLight(0xffffff, 0.55));

            if (name === "Saturn") {
               if (name === "Saturn") {
    const ringGroup = new THREE.Group();

    const ringLayers = [
        { inner: 1.18, outer: 1.32, color: 0x8f7652, opacity: 0.85 },
        { inner: 1.34, outer: 1.48, color: 0xd8c49a, opacity: 0.95 },
        { inner: 1.50, outer: 1.57, color: 0x756044, opacity: 0.55 },
        { inner: 1.61, outer: 1.78, color: 0xc9b28a, opacity: 0.85 },
        { inner: 1.80, outer: 1.92, color: 0x9c8767, opacity: 0.65 }
    ];

    ringLayers.forEach(layer => {
        const ringGeometry = new THREE.RingGeometry(
            layer.inner,
            layer.outer,
            160
        );

        const ringMaterial = new THREE.MeshStandardMaterial({
            color: layer.color,
            side: THREE.DoubleSide,
            transparent: true,
            opacity: layer.opacity,
            roughness: 0.9,
            metalness: 0
        });

        const ringMesh = new THREE.Mesh(
            ringGeometry,
            ringMaterial
        );

        ringGroup.add(ringMesh);
    });

    ringGroup.rotation.x = Math.PI / 2.4;
    planet.add(ringGroup);
}

            let dragging = false;
            let previousX = 0;
            let previousY = 0;

            const canvas = renderer.domElement;
            canvas.style.touchAction = "none";
            canvas.style.cursor = "grab";

            canvas.addEventListener("pointerdown", event => {
                dragging = true;
                previousX = event.clientX;
                previousY = event.clientY;
                canvas.setPointerCapture(event.pointerId);
                canvas.style.cursor = "grabbing";
            });

            canvas.addEventListener("pointermove", event => {
                if (!dragging) return;
                planet.rotation.y += (event.clientX - previousX) * 0.008;
                planet.rotation.x += (event.clientY - previousY) * 0.008;
                previousX = event.clientX;
                previousY = event.clientY;
            });

            ["pointerup", "pointercancel"].forEach(type => {
                canvas.addEventListener(type, () => {
                    dragging = false;
                    canvas.style.cursor = "grab";
                });
            });

            canvas.addEventListener("wheel", event => {
                event.preventDefault();
                camera.position.z = Math.max(1.5, Math.min(7,
                    camera.position.z + event.deltaY * 0.003));
            }, { passive: false });

            function animate() {
                animationId = requestAnimationFrame(animate);
                if (!dragging) planet.rotation.y += 0.003;
                renderer.render(scene, camera);
            }

            animate();
        }

        modal.querySelector("#closePlanet3D").addEventListener("click", closeViewer);

        document.querySelectorAll(".planet-card").forEach(card => {
            card.addEventListener("click", () => {
                openPlanet(card.dataset.name);
            });
        });

        window.addEventListener("resize", () => {
            if (!renderer) return;
            const camera = renderer.__orbitCamera;
            if (camera) {
                camera.aspect = viewer.clientWidth / Math.max(viewer.clientHeight, 1);
                camera.updateProjectionMatrix();
            }
            renderer.setSize(viewer.clientWidth, viewer.clientHeight);
        });

        console.log("ORBIT Planet Explorer Ready!");
    }

    function init() {
        loadThreeJS()
            .then(startExplorer)
            .catch(error => {
                console.error(error);
                alert("3D library could not load. Please check your internet connection and refresh.");
            });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }

})();