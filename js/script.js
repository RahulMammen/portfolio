const projects = [
  {
    id: 1,
    title: "EventHub",
    category: "web",
    categoryLabel: "FULL-STACK WEB",
    image: "images/eventhub.svg",
    description: "A full-stack MERN event management platform for end-to-end event creation, registration and management. REST APIs are backed by MongoDB and validated through Postman, with a responsive React interface.",
    tags: ["React.js", "Node.js", "Express.js", "MongoDB", "Postman"],
    link: "https://github.com/RahulMammen"
  },
  {
    id: 2,
    title: "Wearable Silent Alarm",
    category: "iot",
    categoryLabel: "IOT / CLOUD",
    image: "images/wearable.svg",
    description: "An IoT safety wearable using ESP8266 and MAX30102 to monitor vitals and trigger discreet emergency alerts, with device telemetry connected to AWS Cloud and ThingSpeak.",
    tags: ["ESP8266", "AWS", "ThingSpeak", "MAX30102", "IoT"],
    link: "https://github.com/RahulMammen"
  },
  {
    id: 3,
    title: "Musify",
    category: "mobile",
    categoryLabel: "MOBILE / UI",
    image: "images/musify.svg",
    description: "A Flutter/Dart music management front end focused on browsing and playback, responsive screens and Material Design principles, developed iteratively with Git.",
    tags: ["Flutter", "Dart", "Material Design", "Git"],
    link: "https://github.com/RahulMammen"
  },
  {
    id: 4,
    title: "Litter Detection System",
    category: "ai",
    categoryLabel: "COMPUTER VISION",
    image: "images/litter.svg",
    description: "A team-built CCTV waste-detection system using YOLOv11 object detection, with a Vision-Language Model integrated for semantic verification and auto-generated descriptions.",
    tags: ["YOLOv11", "VLM", "Python", "Computer Vision"],
    link: "https://github.com/RahulMammen"
  },
  {
    id: 5,
    title: "Activity Points Tracker",
    category: "web",
    categoryLabel: "WEB DASHBOARD",
    image: "images/activity.svg",
    description: "A collaborative dashboard for tracking student activity points across events and certifications, contributing to grading workflows that streamline teacher certificate review.",
    tags: ["Web", "Dashboard", "Workflow"],
    link: "https://github.com/RahulMammen"
  },
  {
    id: 6,
    title: "AR Navigation System",
    category: "ar",
    categoryLabel: "AUGMENTED REALITY",
    image: "images/ar-nav.svg",
    description: "Phase I of a team-built Unity AR navigation solution using animated pointers to guide users toward a destination.",
    tags: ["Unity", "AR", "Navigation"],
    link: "https://github.com/RahulMammen"
  }
];

const skillGroups = [
  { title: "LANGUAGES", items: ["Java", "Python", "C", "C++", "JavaScript", "Dart"] },
  { title: "WEB", items: ["HTML", "CSS", "React.js", "Node.js", "Express.js", "Tailwind CSS"] },
  { title: "MOBILE", items: ["React Native", "Flutter", "Dart", "Material Design"] },
  { title: "DATA", items: ["MongoDB", "MySQL", "REST APIs", "Postman"] },
  { title: "CLOUD & TOOLS", items: ["AWS", "Git", "GitHub", "Postman"] },
  { title: "CORE / AI", items: ["DSA", "OOP", "DBMS", "Operating Systems", "AI", "Machine Learning"] }
];

const projectCore = document.getElementById("projectCore");
const skillLayers = document.getElementById("skillLayers");
const filters = document.querySelectorAll(".filter");
const modal = document.getElementById("projectModal");
const modalImage = document.getElementById("modalImage");
const modalCategory = document.getElementById("modalCategory");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const modalTags = document.getElementById("modalTags");
const modalActions = document.getElementById("modalActions");

const renderSkills = () => {
  skillLayers.innerHTML = skillGroups.map(({ title, items }, index) => `
    <article class="skill-layer">
      <span class="skill-layer-number">LAYER ${String(index + 1).padStart(2, "0")}</span>
      <h3>${title}</h3>
      <ul class="skill-list">
        ${items.map(skill => `<li>${skill}</li>`).join("")}
      </ul>
    </article>
  `).join("");
};

const renderProjects = (filter = "all") => {
  const visibleProjects = filter === "all"
    ? projects
    : projects.filter(({ category }) => category === filter);

  projectCore.innerHTML = visibleProjects.map((project, index) => `
    <article class="project-card">
      <img class="project-image" src="${project.image}" alt="${project.title} project visual">
      <div class="project-overlay">
        <span class="project-number">CORE SAMPLE / ${String(project.id).padStart(2, "0")}</span>
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <div class="project-meta">
          <div class="tags">
            ${project.tags.slice(0, 4).map(tag => `<span class="tag">${tag}</span>`).join("")}
          </div>
          <button class="project-open" type="button" data-project-id="${project.id}">EXTRACT ↗</button>
        </div>
      </div>
    </article>
  `).join("") || `<p class="section-note">No samples found in this layer.</p>`;
};

const openProject = (project) => {
  modalImage.src = project.image;
  modalImage.alt = `${project.title} project visual`;
  modalCategory.textContent = project.categoryLabel;
  modalTitle.textContent = project.title;
  modalDescription.textContent = project.description;
  modalTags.innerHTML = project.tags.map(tag => `<span class="tag">${tag}</span>`).join("");
  modalActions.innerHTML = `
    <a class="button button-primary" href="${project.link}" target="_blank" rel="noopener">OPEN GITHUB ↗</a>
  `;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
};

const closeProject = () => {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
};

renderSkills();
renderProjects();

filters.forEach(filter => {
  filter.addEventListener("click", () => {
    filters.forEach(button => button.classList.remove("active"));
    filter.classList.add("active");
    renderProjects(filter.dataset.filter);
  });
});

projectCore.addEventListener("click", event => {
  const button = event.target.closest("[data-project-id]");
  if (!button) return;
  const project = projects.find(({ id }) => id === Number(button.dataset.projectId));
  if (project) openProject(project);
});

document.getElementById("modalClose").addEventListener("click", closeProject);
document.querySelector("[data-close-modal]").addEventListener("click", closeProject);

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && modal.classList.contains("open")) closeProject();
});

const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

navToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

const themeToggle = document.getElementById("themeToggle");
const themeLabel = document.getElementById("themeLabel");

const setTheme = theme => {
  document.body.classList.toggle("light", theme === "light");
  themeLabel.textContent = theme === "light" ? "DARK MODE" : "LIGHT MODE";
  localStorage.setItem("portfolio-theme", theme);
};

const savedTheme = localStorage.getItem("portfolio-theme");
setTheme(savedTheme || "dark");

themeToggle.addEventListener("click", () => {
  const nextTheme = document.body.classList.contains("light") ? "dark" : "light";
  setTheme(nextTheme);
});

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

const validationRules = {
  name: {
    regex: /^[A-Za-z][A-Za-z .'-]{1,39}$/,
    error: "Please enter a valid name (2–40 characters)."
  },
  email: {
    regex: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
    error: "Please enter a valid email address."
  },
  message: {
    regex: /^[\s\S]{15,1000}$/,
    error: "Message must be between 15 and 1000 characters."
  }
};

const validateField = (fieldName) => {
  const field = document.getElementById(fieldName);
  const error = document.getElementById(`${fieldName}Error`);
  const value = field.value.trim();
  const rule = validationRules[fieldName];
  const valid = rule.regex.test(value);

  field.classList.toggle("invalid", !valid);
  error.textContent = valid ? "" : rule.error;
  return valid;
};

Object.keys(validationRules).forEach(fieldName => {
  document.getElementById(fieldName).addEventListener("input", () => validateField(fieldName));
});

contactForm.addEventListener("submit", event => {
  event.preventDefault();
  const valid = Object.keys(validationRules).every(validateField);

  if (!valid) {
    formStatus.textContent = "CHECK THE HIGHLIGHTED FIELDS";
    formStatus.className = "error";
    return;
  }

  formStatus.textContent = "SIGNAL VALIDATED — THANK YOU";
  formStatus.className = "success";
  contactForm.reset();
  document.querySelectorAll(".field-error").forEach(error => error.textContent = "");
  document.querySelectorAll(".contact-form input, .contact-form textarea").forEach(field => field.classList.remove("invalid"));
});

const backTop = document.getElementById("backTop");
const scrollProgress = document.getElementById("scrollProgress");

window.addEventListener("scroll", () => {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  scrollProgress.style.width = `${progress}%`;
  backTop.classList.toggle("show", window.scrollY > 600);
}, { passive: true });

backTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// Subtle cursor depth effect on the hero core. Disabled for touch devices.
const coreWrap = document.querySelector(".core-wrap");
if (window.matchMedia("(pointer:fine)").matches) {
  coreWrap.addEventListener("pointermove", event => {
    const rect = coreWrap.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    coreWrap.style.transform = `rotate(${3 + x * 4}deg) translate(${x * 8}px, ${y * 8}px)`;
  });
  coreWrap.addEventListener("pointerleave", () => {
    coreWrap.style.transform = "rotate(3deg)";
  });
}
