// This runs in the browser. It asks OUR backend (server.js) for the list
// of projects, which the backend fetched from MongoDB.

const statusEl = document.getElementById("projects-status");
const gridEl = document.getElementById("projects-grid");

// Fallback projects shown if the database is empty or not reachable yet,
// so the page never looks broken while you're still setting up MongoDB.
const fallbackProjects = [
  {
    title: "This Portfolio Website",
    description: "A full-stack portfolio: plain HTML/CSS/JS frontend, Express backend, and MongoDB Atlas storing the project data you're looking at right now.",
    techStack: ["HTML", "CSS", "JavaScript", "Node.js", "Express", "MongoDB"],
    githubLink: "",
    liveLink: ""
  },
  {
    title: "Add Your Own Project",
    description: "Use the POST /api/projects endpoint (see README) to add real projects — they'll appear here automatically.",
    techStack: ["Your", "Tech", "Stack"],
    githubLink: "",
    liveLink: ""
  }
];

function renderProjects(projects) {
  gridEl.innerHTML = "";

  projects.forEach((project) => {
    const card = document.createElement("div");
    card.className = "project-card";

    const techTags = (project.techStack || [])
      .map((tech) => `<span class="tech-tag">${tech}</span>`)
      .join("");

    const links = [];
    if (project.githubLink) {
      links.push(`<a href="${project.githubLink}" target="_blank">GitHub →</a>`);
    }
    if (project.liveLink) {
      links.push(`<a href="${project.liveLink}" target="_blank">Live Site →</a>`);
    }

    card.innerHTML = `
      <h3>${project.title}</h3>
      <p>${project.description}</p>
      <div class="tech-list">${techTags}</div>
      <div class="project-links">${links.join("")}</div>
    `;

    gridEl.appendChild(card);
  });
}

async function loadProjects() {
  try {
    const response = await fetch("/api/projects");
    if (!response.ok) throw new Error("Server responded with an error");

    const projects = await response.json();

    if (projects.length === 0) {
      statusEl.textContent = "no projects in the database yet — showing examples below";
      renderProjects(fallbackProjects);
    } else {
      statusEl.textContent = `loaded ${projects.length} project(s) from MongoDB`;
      renderProjects(projects);
    }
  } catch (err) {
    // This happens if the backend isn't running yet, or before deployment.
    statusEl.textContent = "backend not connected — showing example projects";
    renderProjects(fallbackProjects);
  }
}

loadProjects();
