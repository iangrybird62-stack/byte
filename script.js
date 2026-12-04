// ==========================================
// ORBIT - EXPLORE THE UNIVERSE
// JAVASCRIPT
// ==========================================


// 1. MOBILE NAVIGATION

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("show");

    menuBtn.textContent = navLinks.classList.contains("show")
        ? "✕"
        : "☰";
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("show");
        menuBtn.textContent = "☰";
    });
});


// 2. PLANET INFORMATION DATABASE

const planets = {

    Mercury: {
        diameter: "4,879 km",
        day: "58.6 Earth days",
        moons: "0",
        description:
            "Mercury is the smallest planet in our solar system and the closest to the Sun. Its surface is covered with craters, similar to our Moon."
    },

    Venus: {
        diameter: "12,104 km",
        day: "243 Earth days",
        moons: "0",
        description:
            "Venus is the hottest planet in our solar system. Its thick atmosphere traps heat, creating extreme surface temperatures."
    },

    Earth: {
        diameter: "12,742 km",
        day: "24 hours",
        moons: "1",
        description:
            "Earth is our home planet. It is the only known world to support life and has liquid water on its surface."
    },

    Mars: {
        diameter: "6,779 km",
        day: "24.6 hours",
        moons: "2",
        description:
            "Mars is known as the Red Planet because of iron-rich dust on its surface. Scientists study it as a possible destination for future human exploration."
    },

    Jupiter: {
        diameter: "139,820 km",
        day: "9.9 hours",
        moons: "95",
        description:
            "Jupiter is the largest planet in our solar system. It is famous for its Great Red Spot, a giant storm that has lasted for centuries."
    },

    Saturn: {
        diameter: "116,460 km",
        day: "10.7 hours",
        moons: "274",
        description:
            "Saturn is a gas giant famous for its spectacular rings made mainly of ice and rocky particles."
    },

    Uranus: {
        diameter: "50,724 km",
        day: "17.2 hours",
        moons: "28",
        description:
            "Uranus is an ice giant that rotates on its side. Its atmosphere contains methane, giving it a beautiful blue-green appearance."
    },

    Neptune: {
        diameter: "49,244 km",
        day: "16.1 hours",
        moons: "16",
        description:
            "Neptune is the most distant planet from the Sun. It is an extremely cold world with some of the fastest winds in the solar system."
    }

};


// 3. PLANET MODAL ELEMENTS

const modal = document.getElementById("planetModal");
const closeModal = document.getElementById("closeModal");

const modalName = document.getElementById("modalName");
const modalDescription = document.getElementById("modalDescription");

const modalDiameter = document.getElementById("modalDiameter");
const modalDay = document.getElementById("modalDay");
const modalMoons = document.getElementById("modalMoons");

const modalPlanet = document.getElementById("modalPlanet");


// Planet color themes

const planetColors = {
    Mercury: "radial-gradient(circle at 30% 30%, #c8bcb2, #77706a)",
    Venus: "radial-gradient(circle at 30% 30%, #f7d39a, #a56d3e)",
    Earth: "radial-gradient(circle at 30% 30%, #8ce8ff, #1767d1)",
    Mars: "radial-gradient(circle at 30% 30%, #ffae73, #a63e27)",
    Jupiter: "radial-gradient(circle at 30% 30%, #f3c89c, #a65e3c)",
    Saturn: "radial-gradient(circle at 30% 30%, #e3c795, #9c805c)",
    Uranus: "radial-gradient(circle at 30% 30%, #d1ffff, #69c5d0)",
    Neptune: "radial-gradient(circle at 30% 30%, #7eabff, #2546b6)"
};


// 4. OPEN PLANET DETAILS

function openPlanet(planetName) {

    const planet = planets[planetName];

    if (!planet) return;

    modalName.textContent = planetName;

    modalDescription.textContent = planet.description;

    modalDiameter.textContent = planet.diameter;

    modalDay.textContent = planet.day;

    modalMoons.textContent = planet.moons;

    modalPlanet.style.background = planetColors[planetName];

    modal.classList.add("show");

    document.body.style.overflow = "hidden";
}


// 5. CLOSE PLANET DETAILS

function hideModal() {

    modal.classList.remove("show");

    document.body.style.overflow = "";

}

closeModal.addEventListener("click", hideModal);


// Close modal by clicking outside

modal.addEventListener("click", (event) => {

    if (event.target === modal) {
        hideModal();
    }

});


// Close modal with Escape key

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {
        hideModal();
    }

});


// 6. PLANET CARD BUTTONS

document.querySelectorAll(".explore-planet").forEach(button => {

    button.addEventListener("click", () => {

        const planetName = button.dataset.planet;

        openPlanet(planetName);

    });

});


// 7. INTERACTIVE SOLAR SYSTEM PLANETS

document.querySelectorAll(".planet").forEach(planet => {

    planet.addEventListener("click", () => {

        const planetName = planet.dataset.planet;

        openPlanet(planetName);

    });

});


// 8. PLANET CARD CLICK EFFECT

document.querySelectorAll(".planet-card").forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transition = "all 0.3s ease";

    });

});


// 9. NAVBAR SCROLL EFFECT

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        navbar.style.background = "rgba(5, 8, 22, 0.95)";

    } else {

        navbar.style.background = "rgba(5, 8, 22, 0.78)";

    }

});


// 10. ACTIVE NAVIGATION LINK

const sections = document.querySelectorAll("main section[id]");

const navItems = document.querySelectorAll(".nav-links a");

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            navItems.forEach(link => {

                link.classList.remove("active");

                if (link.getAttribute("href") === "#" + entry.target.id) {

                    link.classList.add("active");

                }

            });

        }

    });

}, {
    threshold: 0.35
});

sections.forEach(section => {

    observer.observe(section);

});


// 11. REVEAL ANIMATIONS ON SCROLL

const revealElements = document.querySelectorAll(
    ".section-heading, .planet-card, .mission-card, .solar-info"
);

revealElements.forEach(element => {

    element.style.opacity = "0";

    element.style.transform = "translateY(30px)";

    element.style.transition = "opacity 0.8s ease, transform 0.8s ease";

});

const revealObserver = new IntersectionObserver((entries, observer) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";

            entry.target.style.transform = "translateY(0)";

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.15
});

revealElements.forEach(element => {

    revealObserver.observe(element);

});


// 12. SOLAR SYSTEM PAUSE ON HOVER

const solarSystem = document.getElementById("solarSystem");

solarSystem.addEventListener("mouseenter", () => {

    solarSystem.querySelectorAll(".planet-orbit").forEach(orbit => {

        orbit.style.animationPlayState = "paused";

    });

});

solarSystem.addEventListener("mouseleave", () => {

    solarSystem.querySelectorAll(".planet-orbit").forEach(orbit => {

        orbit.style.animationPlayState = "running";

    });

});


// 13. WELCOME MESSAGE

console.log(
    "%c ✦ WELCOME TO ORBIT ✦ ",
    "background: #8062ed; color: white; font-size: 20px; padding: 12px;"
);

console.log(
    "%c Explore the universe. Discover the unknown.",
    "color: #55c9ff; font-size: 13px;"
);
// ==========================================
// ORBIT - NASA API INTEGRATION
// Astronomy Picture of the Day
// ==========================================

const NASA_API_KEY = "DEMO_KEY";

const NASA_API_URL =
    `https://api.nasa.gov/planetary/apod?api_key=${NASA_API_KEY}`;


// HTML ELEMENTS

const nasaImage = document.getElementById("nasaImage");
const nasaTitle = document.getElementById("nasaTitle");
const nasaDate = document.getElementById("nasaDate");
const nasaExplanation = document.getElementById("nasaExplanation");
const nasaCredit = document.getElementById("nasaCredit");
const nasaLoading = document.getElementById("nasaLoading");


// LOAD NASA DATA

async function loadNASAData() {

    try {

        nasaLoading.textContent = "CONNECTING TO NASA...";

        const response = await fetch(NASA_API_URL);

        if (!response.ok) {
            throw new Error("NASA API connection failed.");
        }

        const data = await response.json();

        // TITLE
        nasaTitle.textContent = data.title || "Space Discovery";

        // DATE
        nasaDate.textContent = data.date || "Date unavailable";

        // EXPLANATION
        nasaExplanation.textContent =
            data.explanation || "No description available.";

        // CREDIT
        nasaCredit.textContent = data.copyright
            ? `Image Credit: ${data.copyright}`
            : "Image Credit: NASA";

        // IMAGE OR VIDEO
        if (data.media_type === "image" && data.url) {

            nasaImage.onload = () => {
                nasaImage.classList.add("loaded");
                nasaLoading.style.display = "none";
            };

            nasaImage.onerror = () => {
                nasaLoading.textContent =
                    "NASA image could not be loaded.";
            };

            nasaImage.src = data.url;

        } else if (data.media_type === "video" && data.url) {

            nasaImage.classList.remove("loaded");
            nasaLoading.textContent =
                "Today's NASA discovery is a video. ";

            const videoLink = document.createElement("a");
            videoLink.href = data.url;
            videoLink.target = "_blank";
            videoLink.rel = "noopener noreferrer";
            videoLink.textContent = "Watch NASA Video";
            videoLink.style.color = "#b9aaff";

            nasaLoading.appendChild(videoLink);

        } else {

            nasaLoading.textContent =
                "NASA image is currently unavailable.";

        }

        console.log("NASA data loaded successfully!", data);

    }

    catch (error) {

        console.error("NASA API Error:", error);

        nasaLoading.textContent =
            "Unable to connect to NASA. Please try again later.";

    }

}


// START NASA API

loadNASAData();
// ORBIT 3D PLANET EXPLORER


// ORBIT - REALISTIC 3D PLANET EXPLORER

const planetData = {
    Mercury: "The smallest planet, closest to the Sun.",
    Venus: "A hot world covered with thick clouds.",
    Earth: "Our beautiful home planet.",
    Mars: "The Red Planet, home to Olympus Mons.",
    Jupiter: "The largest planet, famous for its Great Red Spot.",
    Saturn: "A gas giant with magnificent rings.",
    Uranus: "An ice giant that rotates on its side.",
    Neptune: "A distant blue world with powerful winds."
};

const planetTextures = {
    Mercury: "https://cloud.solarsystemscope.com/textures/download/2k_mercury.jpg",
    Venus: "https://cloud.solarsystemscope.com/textures/download/2k_venus_surface.jpg",
    Earth: "https://cloud.solarsystemscope.com/textures/download/2k_earth_daymap.jpg",
    Mars: "https://cloud.solarsystemscope.com/textures/download/2k_mars.jpg",
    Jupiter: "https://cloud.solarsystemscope.com/textures/download/2k_jupiter.jpg",
    Saturn: "https://cloud.solarsystemscope.com/textures/download/2k_saturn.jpg",
    Uranus: "https://cloud.solarsystemscope.com/textures/download/2k_uranus.jpg",
    Neptune: "https://cloud.solarsystemscope.com/textures/download/2k_neptune.jpg"
};

let planetRenderer = null;
let planetAnimation = null;
let activePlanet = null;

function openPlanet3D(name) {
    const modal = document.getElementById("planet3DModal");
    const viewer = document.getElementById("planet3DViewer");

    if (!modal || !viewer || !window.THREE) {
        console.error("3D viewer or Three.js is missing.");
        return;
    }

    modal.classList.add("active");

    document.getElementById("planet3DName").textContent = name;
    document.getElementById("planet3DDescription").textContent =
        planetData[name] || "Explore this planet.";

    if (planetAnimation) {
        cancelAnimationFrame(planetAnimation);
    }

    if (planetRenderer) {
        planetRenderer.dispose();
        planetRenderer.domElement.remove();
        planetRenderer = null;
    }

    viewer.innerHTML = "";

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
        45,
        viewer.clientWidth / viewer.clientHeight,
        0.1,
        100
    );

    camera.position.z = 3.2;

    planetRenderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true
    });

    planetRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    planetRenderer.setSize(viewer.clientWidth, viewer.clientHeight);
    viewer.appendChild(planetRenderer.domElement);

    const geometry = new THREE.SphereGeometry(1, 96, 96);

    const material = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        roughness: 0.9
    });

    const planet = new THREE.Mesh(geometry, material);
    scene.add(planet);
    activePlanet = planet;

    const loader = new THREE.TextureLoader();

    loader.load(
        planetTextures[name],
        function (texture) {
            texture.colorSpace = THREE.SRGBColorSpace;
            material.map = texture;
            material.color.set(0xffffff);
            material.needsUpdate = true;
        },
        undefined,
        function (error) {
            console.error("Planet texture failed to load:", error);
        }
    );

    const sunlight = new THREE.DirectionalLight(0xffffff, 2.5);
    sunlight.position.set(4, 3, 5);
    scene.add(sunlight);

    scene.add(new THREE.AmbientLight(0xffffff, 0.45));

    let dragging = false;
    let previousX = 0;
    let previousY = 0;
    let rotationSpeed = 0.003;

    const canvas = planetRenderer.domElement;

    canvas.addEventListener("pointerdown", function (event) {
        dragging = true;
        previousX = event.clientX;
        previousY = event.clientY;
        canvas.setPointerCapture(event.pointerId);
    });

    canvas.addEventListener("pointermove", function (event) {
        if (!dragging) return;

        const dx = event.clientX - previousX;
        const dy = event.clientY - previousY;

        planet.rotation.y += dx * 0.008;
        planet.rotation.x += dy * 0.008;

        previousX = event.clientX;
        previousY = event.clientY;
    });

    canvas.addEventListener("pointerup", function () {
        dragging = false;
    });

    canvas.addEventListener("pointercancel", function () {
        dragging = false;
    });

    canvas.addEventListener("wheel", function (event) {
        event.preventDefault();

        camera.position.z += event.deltaY * 0.003;
        camera.position.z = Math.max(1.5, Math.min(7, camera.position.z));
    }, { passive: false });

    function animate() {
        planetAnimation = requestAnimationFrame(animate);

        if (!dragging) {
            planet.rotation.y += rotationSpeed;
        }

        planetRenderer.render(scene, camera);
    }

    animate();
}

document.querySelectorAll(".planet-card").forEach(function (card) {
    card.addEventListener("click", function () {
        const name = card.dataset.name;
        openPlanet3D(name);
    });
});

const closeButton = document.getElementById("closePlanet3D");

if (closeButton) {
    closeButton.addEventListener("click", function () {
        document.getElementById("planet3DModal").classList.remove("active");

        if (planetAnimation) {
            cancelAnimationFrame(planetAnimation);
            planetAnimation = null;
        }
    });
}

console.log("ORBIT 3D Planet Explorer Ready!");