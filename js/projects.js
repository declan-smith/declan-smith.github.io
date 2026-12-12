const projects = [
    {
        category: "Mechatronics Application",
        title: "Fuel Harvester Transporter",
        description: "A competition robot that collects, sorts and stores canisters and fuel deposits using a Mecanum drive, encoder feedback (QEI) and PID control.",
        tags: ["Fusion 360", "Embedded C", "PID Control"],
        image: "projects/fuel-harvester-transporter/images/transporter-preview.png",
        url: "projects/fuel-harvester-transporter/index.html",
        visible: true,
        order: 10
    },
    {
        category: "Introduction to Mechatronics",
        title: "Ore Harvester Transporter",
        description: "A competition robot that collects and sorts ore by colour using a rotating drum, an Archimedes screw and a servo-operated chute.",
        tags: ["Fusion 360", "Colour Sensing", "3D Printing"],
        image: "projects/ore-harvester-transporter/images/ore-harvester.png",
        url: "projects/ore-harvester-transporter/index.html",
        visible: true,
        order: 20
    },
    {
        category: "Sustainable Energy Systems Design",
        title: "Pelton Wheel Hoist",
        description: "A water-powered hoist that lifted 4.54 kg through 30 cm in 2.2 seconds using a single-jet Pelton wheel and a 4:1 pulley system.",
        tags: ["Fluid Mechanics", "MATLAB", "3D Printing"],
        image: "projects/pelton-wheel-hoist/images/hoist-assembly.jpg",
        url: "projects/pelton-wheel-hoist/index.html",
        visible: true,
        order: 30
    },
    {
        title: "Wall Following and Collision Detecting Rover",
        description: "Autonomous driving system developed under tight time constraints using real-time feedback to complete a circuit requiring a project budget and technical documentation produced concurrently.",
        tags: ["Excel", "Arduino", "Multi-discipline"],
        image: "",
        url: "construction.html",
        visible: false,
        order: 40
    },
    {
        title: "Ratcheting Screwdriver",
        description: "Personal Project to develop a 3D printed bi-directional ratcheting screwdriver with integrated excess bit storage",
        tags: ["Fusion360", "PrusaSlicer"],
        image: "projects/ratcheting-screwdriver/images/screwdriver-assembly.png",
        url: "construction.html",
        visible: false,
        order: 50
    }
];

function projectCard(project) {
    const preview = project.image
        ? `<div class="project-preview"><img src="${project.image}" alt=""></div>`
        : "";
    const category = project.category ? `<p class="category">${project.category}</p>` : "";
    const tags = project.tags.map(tag => `<span class="tag">${tag}</span>`).join("");

    return `
        <a href="${project.url}" class="project-card" aria-label="View project: ${project.title}">
            ${preview}
            <div class="project-content">
                ${category}
                <h3>${project.title}</h3>
                <p class="description">${project.description}</p>
                <div class="project-tags">${tags}</div>
                <span class="view-project">
                    View project
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16m-7-7 7 7-7 7"/></svg>
                </span>
            </div>
        </a>`;
}

function renderProjectNavigation(published) {
    const path = location.pathname.replace(/\/$/, "/index.html");
    const current = published.findIndex(project => new URL(project.url, portfolioUrl).pathname === path);
    const count = published.length;
    if (current < 0 || count < 2) return;

    const previous = published[(current + count - 1) % count];
    const next = published[(current + 1) % count];
    document.querySelector("main").insertAdjacentHTML("beforeend", `
        <nav class="project-navigation" aria-label="Project navigation">
            <a class="arrow-link" rel="prev" href="${new URL(previous.url, portfolioUrl)}">
                ${navigationArrow}
                <span>Previous Project<strong>${previous.title}</strong></span>
            </a>
            <a class="arrow-link" rel="next" href="${new URL(next.url, portfolioUrl)}">
                <span>Next Project<strong>${next.title}</strong></span>
                ${navigationArrow}
            </a>
        </nav>`);
}

const publishedProjects = projects
    .filter(project => project.visible)
    .sort((a, b) => a.order - b.order);

const projectGrid = document.querySelector(".projects-grid");
if (projectGrid) {
    projectGrid.innerHTML = publishedProjects.map(projectCard).join("");
} else {
    renderProjectNavigation(publishedProjects);
}
