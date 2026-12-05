document.addEventListener("DOMContentLoaded", () => {
    const planets = {
        Mercury: {
            color: "#888078",
            type: "rock",
            description: "The smallest planet, closest to the Sun."
        },
        Venus: {
            color: "#d9a45e",
            type: "cloud",
            description: "A hot world covered with thick clouds."
        },
        Earth: {
            color: "#2476c7",
            type: "earth",
            description: "Our home planet, with oceans and continents."
        },
        Mars: {
            color: "#bd5738",
            type: "rock",
            description: "The Red Planet, home to Olympus Mons."
        },
        Jupiter: {
            color: "#c49a72",
            type: "bands",
            description: "The largest planet, famous for its Great Red Spot."
        },
        Saturn: {
            color: "#d8c08e",
            type: "bands",
            description: "A gas giant with magnificent rings."
        },
        Uranus: {
            color: "#83cbd1",
            type: "bands",
            description: "An ice giant that rotates on its side."
        },
        Neptune: {
            color: "#3156b5",
            type: "bands",
            description: "A distant blue world with powerful winds."
        }
    };

    const modal = document.getElementById("planet3DModal");
    const viewer = document.getElementById("planet3DViewer");
    const closeButton = document.getElementById("closePlanet3D");
    const title = document.getElementById("planet3DName");
    const description = document.getElementById("planet3DDescription");

    if (!modal || !viewer || !closeButton || !window.THREE) {
        console.error("ORBIT: Check the 3D modal HTML and Three.js script.");
        return;
    }

    let renderer, scene, camera, sphere, animationId;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;

    function makeTexture(name) {
        const info = planets[name];
        const canvas = document.createElement("canvas");
        canvas.width = 1024;
        canvas.height = 512;

        const ctx = canvas.getContext("2d");
        const base = info.color;

        ctx.fillStyle = base;
        ctx.fillRect(0, 0, 1024, 512);

        if (info.type === "earth") {
            ctx.fillStyle = "#237a45";
            for (let i = 0; i < 28; i++) {
                const x = Math.random() * 1024;
                const y = Math.random() * 512;
                ctx.beginPath();
                ctx.ellipse(x, y, 15 + Math.random() * 55,
                    8 + Math.random() * 30, Math.random() * 3, 0,
                    Math.PI * 2);
                ctx.fill();
            }
            ctx.fillStyle = "rgba(255,255,255,0.65)";
            for (let i = 0; i < 80; i++) {
                ctx.beginPath();
                ctx.arc(Math.random() * 1024,
                    Math.random() * 512, Math.random() * 4, 0,
                    Math.PI * 2);
                ctx.fill();
            }
        }

        if (info.type === "bands") {
            for (let y = 0; y < 512; y += 12 + Math.random() * 25) {
                ctx.fillStyle = `rgba(255,255,255,${Math.random() * 0.3})`;
                ctx.fillRect(0, y, 1024, 5 + Math.random() * 22);
                ctx.fillStyle = `rgba(0,0,0,${Math.random() * 0.18})`;
                ctx.fillRect(0, y + 5, 1024, 4 + Math.random() * 12);
            }

            if (name === "Jupiter") {
                ctx.fillStyle = "#a64c32";
                ctx.beginPath();
                ctx.ellipse(690, 285, 65, 28, -0.15, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        if (info.type === "rock" || info.type === "cloud") {
            for (let i = 0; i < 1000; i++) {
                ctx.fillStyle = Math.random() > 0.5
                    ? "rgba(255,255,255,0.12)"
                    : "rgba(0,0,0,0.13)";
                ctx.beginPath();
                ctx.arc(Math.random() * 1024,
                    Math.random() * 512, 1 + Math.random() * 9,
                    0, Math.PI * 2);
                ctx.fill();
            }
        }

        return new THREE.CanvasTexture(canvas);
    }

    function cleanup() {
        if (animationId) cancelAnimationFrame(animationId);
        if (renderer) {
            renderer.dispose();
            renderer.domElement.remove();
        }
        if (scene) {
            scene.traverse(obj => {
                if (obj.geometry) obj.geometry.dispose();
                if (obj.material) {
                    const mats = Array.isArray(obj.material)
                        ? obj.material : [obj.material];
                    mats.forEach(mat => {
                        if (mat.map) mat.map.dispose();
                        mat.dispose();
                    });
                }
            });
        }
        renderer = scene = camera = sphere = null;
        animationId = null;
        viewer.innerHTML = "";
    }

    function openPlanet(name) {
        if (!planets[name]) return;

        cleanup();
        modal.classList.add("active");
        title.textContent = name;
        description.textContent = planets[name].description;

        scene = new THREE.Scene();

        camera = new THREE.PerspectiveCamera(
            45,
            viewer.clientWidth / viewer.clientHeight,
            0.1,
            100
        );
        camera.position.z = 3.4;

        renderer = new THREE.WebGLRenderer({
            antialias: true,
            alpha: true
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setSize(viewer.clientWidth, viewer.clientHeight);
        viewer.appendChild(renderer.domElement);

        const geometry = new THREE.SphereGeometry(1, 96, 96);
        const texture = makeTexture(name);

        const material = new THREE.MeshStandardMaterial({
            map: texture,
            roughness: 0.9
        });

        sphere = new THREE.Mesh(geometry, material);
        scene.add(sphere);

        if (name === "Saturn") {
            const ring = new THREE.Mesh(
                new THREE.RingGeometry(1.25, 1.8, 100),
                new THREE.MeshStandardMaterial({
                    color: "#cdbb91",
                    side: THREE.DoubleSide,
                    transparent: true,
                    opacity: 0.8
                })
            );
            ring.rotation.x = Math.PI / 2.4;
            sphere.add(ring);
        }

        const light = new THREE.DirectionalLight(0xffffff, 2.2);
        light.position.set(4, 3, 5);
        scene.add(light);
        scene.add(new THREE.AmbientLight(0xffffff, 0.55));

        const canvas = renderer.domElement;
        canvas.style.touchAction = "none";
        canvas.style.cursor = "grab";

        canvas.addEventListener("pointerdown", e => {
            dragging = true;
            lastX = e.clientX;
            lastY = e.clientY;
            canvas.setPointerCapture(e.pointerId);
            canvas.style.cursor = "grabbing";
        });

        canvas.addEventListener("pointermove", e => {
            if (!dragging || !sphere) return;
            sphere.rotation.y += (e.clientX - lastX) * 0.008;
            sphere.rotation.x += (e.clientY - lastY) * 0.008;
            lastX = e.clientX;
            lastY = e.clientY;
        });

        function release() {
            dragging = false;
            canvas.style.cursor = "grab";
        }

        canvas.addEventListener("pointerup", release);
        canvas.addEventListener("pointercancel", release);

        canvas.addEventListener("wheel", e => {
            e.preventDefault();
            camera.position.z = Math.max(1.6,
                Math.min(7, camera.position.z + e.deltaY * 0.003));
        }, { passive: false });

        function animate() {
            animationId = requestAnimationFrame(animate);
            if (!dragging && sphere) sphere.rotation.y += 0.003;
            renderer.render(scene, camera);
        }

        animate();
    }

    document.querySelectorAll(".planet-card").forEach(card => {
        card.addEventListener("click", () => {
            openPlanet(card.dataset.name);
        });
    });

    closeButton.addEventListener("click", () => {
        modal.classList.remove("active");
        cleanup();
    });

    document.addEventListener("keydown", e => {
        if (e.key === "Escape" && modal.classList.contains("active")) {
            modal.classList.remove("active");
            cleanup();
        }
    });

    window.addEventListener("resize", () => {
        if (!renderer || !camera) return;
        const w = Math.max(viewer.clientWidth, 300);
        const h = Math.max(viewer.clientHeight, 300);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
    });

    console.log("ORBIT Planet Explorer Ready!");
});