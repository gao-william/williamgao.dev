const root = document.documentElement;
const themeToggle = document.querySelector("#theme-toggle");
let savedTheme;
try { savedTheme = localStorage.getItem("william-portfolio-theme"); } catch {}

// Dark is always the first-visit default. Only an explicit choice overrides it.
if (savedTheme === "light" || savedTheme === "dark") {
  root.dataset.theme = savedTheme;
}

function updateThemeControl() {
  const darkModeIsOn = root.dataset.theme === "dark";
  themeToggle.textContent = darkModeIsOn ? "Light" : "Dark";
  themeToggle.setAttribute(
    "aria-label",
    darkModeIsOn ? "Switch to light mode" : "Switch to dark mode",
  );
}

themeToggle.addEventListener("click", () => {
  const newTheme = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = newTheme;
  try { localStorage.setItem("william-portfolio-theme", newTheme); } catch {}
  updateThemeControl();
});

// Keep project pages in display order. Adding an entry enables the appropriate
// previous/next link on neighboring project pages without showing dead buttons.
const projectPages = [
  {slug:"vendor-questionnaire-automation",title:"Secure vendor questionnaire automation",href:"vendor-questionnaire-automation.html"},
  {slug:"hr-knowledge-assistant",title:"HR knowledge assistant",href:"hr-knowledge-assistant.html"},
  {slug:"it-project-intake",title:"IT project intake automation",href:"it-project-intake.html"},
  {
    slug: "detection-engineering-ir-homelab",
    title: "Detection engineering homelab",
    href: "detection-engineering-ir-homelab.html",
  },
  {
    slug: "systembc-malware-analysis",
    title: "SystemBC malware analysis",
    href: "systembc-malware-analysis.html",
  },
  {
    slug: "stack-buffer-overflow",
    title: "Stack-based buffer overflow",
    href: "stack-buffer-overflow.html",
  },
  {
    slug: "file-metadata-ledger",
    title: "File metadata ledger CLI",
    href: "file-metadata-ledger.html",
  },
  {
    slug: "windows-domain-automation",
    title: "Windows domain services",
    href: "windows-domain-automation.html",
  },
  {
    slug: "systems-security-scripting",
    title: "Systems & security scripting",
    href: "systems-security-scripting.html",
  },
  {
    slug: "vulnerability-assessment",
    title: "Brick Wall Cyber",
    href: "vulnerability-assessment.html",
  },
];

const projectNavigation = document.querySelector("[data-project-pagination]");
const currentProject = document.body.dataset.project;

if (projectNavigation && currentProject) {
  const currentIndex = projectPages.findIndex((project) => project.slug === currentProject);
  const previousProject = currentIndex >= 0 ? projectPages[currentIndex - 1] : null;
  const nextProject = currentIndex >= 0 ? projectPages[currentIndex + 1] : null;

  if (previousProject) {
    const previousLink = document.createElement("a");
    previousLink.href = previousProject.href;
    previousLink.className = "previous";
    previousLink.textContent = `← ${previousProject.title}`;
    previousLink.setAttribute("aria-label", `Previous project: ${previousProject.title}`);
    projectNavigation.append(previousLink);
  }

  if (nextProject) {
    const nextLink = document.createElement("a");
    nextLink.href = nextProject.href;
    nextLink.className = "next";
    nextLink.textContent = `${nextProject.title} →`;
    nextLink.setAttribute("aria-label", `Next project: ${nextProject.title}`);
    projectNavigation.append(nextLink);
  }
}

updateThemeControl();

/* Mobile navigation, project discovery, and reduced-motion-aware transitions. */
const navLinks = document.querySelector(".nav-links");
if (navLinks) {
  const media = matchMedia("(max-width:800px)");
  const menu = document.createElement("button");
  menu.type = "button"; menu.className = "nav-menu-toggle"; menu.textContent = "Menu";
  navLinks.id = "site-navigation"; menu.setAttribute("aria-controls", navLinks.id);
  navLinks.before(menu);
  function setMenu(open) {
    navLinks.dataset.collapsed = String(!open);
    menu.setAttribute("aria-expanded", String(open));
    menu.textContent = open ? "Close" : "Menu";
  }
  function adaptMenu() { setMenu(!media.matches); }
  menu.addEventListener("click", () => setMenu(navLinks.dataset.collapsed === "true"));
  media.addEventListener("change", adaptMenu); adaptMenu();
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && media.matches && navLinks.dataset.collapsed === "false") {
      setMenu(false); menu.focus();
    }
  });
}
const projectTools = document.querySelector(".project-tools");
if (projectTools) {
  projectTools.hidden = false;
  const input = document.querySelector("#project-search");
  const cards = Array.from(document.querySelectorAll(".redesigned-list .project-preview"));
  const filters = Array.from(projectTools.querySelectorAll("[data-filter]"));
  let category = "all";
  function filterProjects() {
    const terms = input.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    let count = 0;
    for (const card of cards) {
      const matches = (category === "all" || card.dataset.category.split(" ").includes(category))
        && terms.every(term => card.textContent.toLowerCase().includes(term));
      card.hidden = !matches;
      if (matches) count++;
    }
    document.querySelector("#project-count").textContent = count + " of " + cards.length + " projects";
    document.querySelector("#no-projects").hidden = count !== 0;
  }
  for (const button of filters) {
    button.addEventListener("click", () => {
      category = button.dataset.filter;
      filters.forEach(item => item.setAttribute("aria-pressed", String(item === button)));
      filterProjects();
    });
  }
  input.addEventListener("input", filterProjects);
  document.querySelector("#clear-search").addEventListener("click", () => {
    input.value = ""; filters[0].click(); input.focus();
  });
  filterProjects();
}
if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("reveal-enter");
        observer.unobserve(entry.target);
      }
    }
  }, { threshold:0.12 });
  document.querySelectorAll(".feature-card,.skill-card,.experience-card").forEach(el => observer.observe(el));
}
