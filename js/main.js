// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("active");
        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.textContent = isOpen ? "✕" : "☰";
    });

    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.textContent = "☰";
        });
    });
}

// DISPLAY PROJECTS

const projectsGrid = document.getElementById("projectsGrid");

if (projectsGrid && typeof projects !== "undefined") {
    projectsGrid.innerHTML = projects.map(project => 
        <article class="project-card">
            <span class="project-category">${project.category}</span>

            <h3>${project.title}</h3>

            <p>${project.description}</p>

            <div class="project-tags">
                ${project.technologies.map(tech =>
                    <span>${tech}</span>
                ).join("")}
            </div>

            <a href="${project.link}">Explore project ↗</a>
        </article>
    ).join("");
}

// SIMPLE SCROLL REVEAL

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

document.querySelectorAll(
    ".section-heading, .about-card, .skill-card, .project-card, .contact-card"
).forEach(element => {
    element.classList.add("reveal");
    observer.observe(element);
});