/* Author: M1 | Purpose: safely render, search, and filter project ideas | Dependencies: js/data.js */
"use strict";

// R3: build the project library from data and filter it without injecting HTML.
function initProjectCards() {
  const projectGrid = document.querySelector("#project-grid");
  if (!projectGrid) return;

  const searchInput = document.querySelector("#project-search");
  const filterButtons = document.querySelectorAll("[data-filter]");
  const resultCount = document.querySelector("#results-count");
  const emptyState = document.querySelector("#empty-state");
  if (!searchInput || filterButtons.length === 0 || !resultCount || !emptyState) return;

  let activeFilter = "all";
  const allProjects = Array.isArray(projectsData) ? projectsData : [];

  const createProjectCard = (project) => {
    const card = document.createElement("article");
    card.className = "project-card";

    const top = document.createElement("div");
    top.className = "project-card-top";
    const language = document.createElement("span");
    language.className = "project-language";
    const languageMark = document.createElement("i");
    languageMark.textContent = project.language === "Assembly" ? "01" : project.language.slice(0, 2);
    const languageName = document.createElement("span");
    languageName.textContent = project.language;
    language.append(languageMark, languageName);

    const level = document.createElement("span");
    level.className = "project-level";
    level.textContent = project.level;
    top.append(language, level);

    const title = document.createElement("h3");
    title.textContent = project.title;
    const description = document.createElement("p");
    description.textContent = project.description;

    const footer = document.createElement("div");
    footer.className = "project-card-footer";
    const estimate = document.createElement("span");
    estimate.textContent = `${project.minutes} MIN · STARTER BUILD`;
    const link = document.createElement("a");
    link.href = project.page;
    link.textContent = "Explore ↗";
    link.setAttribute("aria-label", `Explore ${project.title} with ${project.language}`);
    footer.append(estimate, link);
    card.append(top, title, description, footer);
    return card;
  };

  const renderProjects = () => {
    const query = searchInput.value.trim().toLocaleLowerCase();
    const visibleProjects = allProjects.filter((project) => {
      const matchesCategory = activeFilter === "all" || project.language === activeFilter;
      const searchableText = `${project.title} ${project.language} ${project.level} ${project.description}`.toLocaleLowerCase();
      return matchesCategory && searchableText.includes(query);
    });

    const cards = visibleProjects.map(createProjectCard);
    projectGrid.replaceChildren(...cards);
    emptyState.hidden = visibleProjects.length > 0;
    resultCount.textContent = `Showing ${visibleProjects.length} of ${allProjects.length} projects`;
  };

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      activeFilter = button.dataset.filter ?? "all";
      filterButtons.forEach((item) => {
        const isActive = item === button;
        item.classList.toggle("is-active", isActive);
        item.setAttribute("aria-pressed", String(isActive));
      });
      renderProjects();
    });
  });

  searchInput.addEventListener("input", renderProjects);
  renderProjects();
}

initProjectCards();
