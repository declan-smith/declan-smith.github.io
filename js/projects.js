const projects = [
    {
        title: "Mechatronics Application",
        description: "Multi object collection, sorting and storage enabled transporter. With Mecanum drive, QEI, and PID controls.",
        tags: ["Fusion360", "Embedded C"],
        image: "projects/fuel-harvester-transporter/transporter-preview.png",
        url: "projects/fuel-harvester-transporter/index.html",
        visible: true,
        order: 10
    },
    {
        title: "Introduction to Mechatronics",
        description: "Object collection and autonomous colour based sorting. Implementing compact and efficient design with sophisticated control algorithms for a high performance robot.",
        tags: ["Fusion360", "Python", "JavaScript"],
        image: "projects/fuel-harvester/harvester.png",
        url: "construction.html",
        visible: false,
        order: 20
    },
    {
        title: "Wall Following and Collision Detecting Rover",
        description: "Autonomous driving system developed under tight time constraints using real-time feedback to complete a circuit requiring a project budget and technical documentation produced concurrently.",
        tags: ["Excel", "Arduino", "Multi-discipline"],
        image: "",
        url: "construction.html",
        visible: false,
        order: 30
    },
    {
        title: "Ratcheting Screwdriver",
        description: "Personal Project to develop a 3D printed bi-directional ratcheting screwdriver with integrated excess bit storage",
        tags: ["Fusion360", "PrusaSlicer"],
        image: "projects/ratcheting-screwdriver/screwdriver-assembly.png",
        url: "construction.html",
        visible: false,
        order: 40
    }
];

function projectCard(project) {
    const preview = project.image
        ? `<img src="${project.image}" alt="${project.title}">`
        : '<div class="project-image">Project Image 3</div>';
    const tags = project.tags.map(tag => `<span class="tag">${tag}</span>`).join("");

    return `
        <a href="${project.url}" class="project-card">
            ${preview}
            <div class="project-content">
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <div class="project-tags">${tags}</div>
                <span class="see-more">See More →</span>
            </div>
        </a>`;
}

document.querySelector(".projects-grid").innerHTML = projects
    .filter(project => project.visible)
    .sort((a, b) => a.order - b.order)
    .map(projectCard)
    .join("");
