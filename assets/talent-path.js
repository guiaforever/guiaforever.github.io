(() => {
  "use strict";

  const DATA_URL = "../assets/talent-path-builds.json";
  const ICON_ROOT = "https://cdn.mobalytics.gg/cdn-cgi/image/format=auto,width=80,height=80/assets/wow-forever/icons/talents/";
  const WOWHEAD_ICON_ROOT = "https://wow.zamimg.com/images/wow/icons/large/";

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function iconSource(talent) {
    if (talent.iconData) return talent.iconData;
    if (talent.iconName) return ICON_ROOT + talent.iconName + ".webp";
    return "";
  }

  function render(root, route) {
    if (root.dataset.ready === "true") return;
    root.dataset.ready = "true";

    const heading = element("div", "talent-path-heading");
    const title = element("h4", "", "Ruta de talentos");
    const subtitle = element("span", "", route.class + " · Build " + route.build + (route.tree ? " · " + route.tree : ""));
    heading.append(title, subtitle);

    const grid = element("div", "talent-path-grid");
    grid.setAttribute("aria-label", "Ruta de talentos del nivel 10 al 60");

    const tooltip = element("div", "talent-path-tooltip");
    tooltip.setAttribute("role", "tooltip");
    tooltip.hidden = true;
    tooltip.id = "talent-path-tooltip-" + Math.random().toString(36).slice(2, 10);

    const tooltipTitle = element("div", "talent-tip-title");
    const tooltipIcon = document.createElement("img");
    tooltipIcon.alt = "";
    const tooltipName = element("span", "", "");
    tooltipTitle.append(tooltipIcon, tooltipName);

    const tooltipMeta = element("div", "talent-tip-meta");
    const tooltipLevel = element("div", "talent-tip-meta");
    const tooltipDescription = element("p", "talent-tip-description");
    const tooltipDetails = element("div", "talent-tip-details");
    tooltip.append(tooltipTitle, tooltipMeta, tooltipLevel, tooltipDescription, tooltipDetails);

    function closeTooltip() {
      tooltip.hidden = true;
    }

    function positionTooltip(button) {
      const rect = button.getBoundingClientRect();
      const width = Math.min(320, window.innerWidth - 24);
      tooltip.style.width = width + "px";
      tooltip.style.left = Math.max(12, Math.min(rect.left + rect.width / 2 - width / 2, window.innerWidth - width - 12)) + "px";
      const tooltipHeight = tooltip.offsetHeight;
      const roomBelow = window.innerHeight - rect.bottom;
      const placeAbove = roomBelow < tooltipHeight + 18 && rect.top > tooltipHeight + 18;
      tooltip.style.top = (placeAbove ? rect.top - 10 : rect.bottom + 10) + "px";
      tooltip.style.transform = placeAbove ? "translateY(-100%)" : "none";
    }

    function showTooltip(button, talent, rank, level) {
      tooltipName.textContent = talent.name;
      tooltipIcon.onerror = () => {
        tooltipIcon.onerror = null;
        if (talent.iconName) tooltipIcon.src = WOWHEAD_ICON_ROOT + talent.iconName + ".jpg";
        else tooltipIcon.hidden = true;
      };
      tooltipIcon.hidden = false;
      tooltipIcon.src = iconSource(talent);
      tooltipMeta.textContent = talent.tree + " · Rango " + rank + "/" + talent.maxRank;
      tooltipLevel.textContent = "Aprendido en el nivel " + level;
      const description = talent.descriptions || [];
      tooltipDescription.textContent = description[rank - 1] || description[description.length - 1] || "Descripción no disponible.";
      tooltipDetails.textContent = talent.details || "";
      tooltipDetails.hidden = !talent.details;
      tooltip.hidden = false;
      positionTooltip(button);
    }

    for (const talent of route.talents) {
      for (let level = talent.start; level <= talent.end; level += 1) {
        const rank = talent.startRank + (level - talent.start);
        const button = element("button", "talent-path-point");
        button.type = "button";
        button.setAttribute("aria-label", talent.name + ", nivel " + level + ", rango " + rank + " de " + talent.maxRank);
        button.setAttribute("aria-describedby", tooltip.id);
        button.dataset.talent = talent.name;
        button.dataset.level = String(level);

        const icon = document.createElement("img");
        icon.src = iconSource(talent);
        icon.alt = "";
        icon.loading = "lazy";
        icon.width = 48;
        icon.height = 48;
        icon.onerror = () => {
          icon.onerror = null;
          if (talent.iconName) icon.src = WOWHEAD_ICON_ROOT + talent.iconName + ".jpg";
          else icon.classList.add("talent-icon-missing");
        };

        const levelBadge = element("span", "talent-path-level", String(level));
        button.append(icon, levelBadge);

        button.addEventListener("mouseenter", () => showTooltip(button, talent, rank, level));
        button.addEventListener("focus", () => showTooltip(button, talent, rank, level));
        button.addEventListener("click", () => showTooltip(button, talent, rank, level));
        button.addEventListener("mouseleave", () => {
          if (document.activeElement !== button) closeTooltip();
        });
        button.addEventListener("blur", closeTooltip);
        grid.appendChild(button);
      }
    }

    root.append(heading, grid, tooltip);
    root.addEventListener("keydown", event => {
      if (event.key === "Escape") closeTooltip();
    });
    document.addEventListener("pointerdown", event => {
      if (!root.contains(event.target)) closeTooltip();
    });
    window.addEventListener("scroll", closeTooltip, { passive: true });
    window.addEventListener("resize", closeTooltip);
  }

  async function init() {
    const roots = Array.from(document.querySelectorAll("[data-talent-path]"));
    if (!roots.length) return;

    try {
      const response = await fetch(DATA_URL, { cache: "no-cache" });
      if (!response.ok) throw new Error("No se pudo cargar el catálogo de talentos.");
      const data = await response.json();

      for (const root of roots) {
        const route = data.routes[root.dataset.talentPath];
        if (route) render(root, route);
        else root.textContent = "Ruta de talentos no encontrada.";
      }
    } catch (error) {
      roots.forEach(root => {
        root.textContent = "No se pudo cargar la ruta de talentos. Recarga la página para intentarlo de nuevo.";
      });
      console.error("Guía Forever talent path:", error);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();