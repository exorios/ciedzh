import { SKILL_GROUPS, NEUROSENSE, HIGHLIGHTS, OTHERSIDE_ITEMS, SITE } from "./data.js";

export function renderNav(container) {
  if (!container) return;
  container.innerHTML = `
    <a href="/"><strong>SZH</strong></a>
    <nav class="nav-links">
      <a href="/skills/">Skills</a>
      <a href="/projects/">Projects</a>
      <a href="/research/">Research</a>
      <a href="/work-experience/">Experience</a>
      <a href="/education/">Education</a>
      <a href="/certificates/">Certificates</a>
      <a href="/otherside/">OtherSide</a>
    </nav>
  `;
}

export function renderFooter(container) {
  if (!container) return;
  container.innerHTML = `
    <span>© 2026 ${SITE.name}</span>
    <span>${SITE.credit}</span>
  `;
}

export function renderSkills(container, limitGroups = null) {
  if (!container) return;
  const groups = limitGroups ? SKILL_GROUPS.slice(0, limitGroups) : SKILL_GROUPS;
  container.innerHTML = groups
    .map(
      (g) => `
      <article class="card">
        <h3>${g.group}</h3>
        ${g.skills
          .map(
            (s) =>
              `<span class="chip chip--${s.tier}" title="${s.evidence}">${s.name} · ${s.tier}</span>`
          )
          .join("")}
      </article>
    `
    )
    .join("");
}

export function renderHomeSections() {
  const skillsEl = document.getElementById("skills-grid");
  renderSkills(skillsEl, 2);

  const nsEl = document.getElementById("neurosense-card");
  if (nsEl) {
    nsEl.innerHTML = `
      <span class="eyebrow">One Case to Study</span>
      <h2>${NEUROSENSE.title}</h2>
      <p>${NEUROSENSE.summary}</p>
      <a href="${NEUROSENSE.link}">Read project details →</a>
    `;
  }

  const hiEl = document.getElementById("highlights-grid");
  if (hiEl) {
    hiEl.innerHTML = HIGHLIGHTS.map(
      (h) => `<a class="card" href="${h.href}"><h3>${h.title}</h3><p>${h.detail}</p></a>`
    ).join("");
  }
}

export function renderOtherSide(container) {
  if (!container) return;
  container.innerHTML = OTHERSIDE_ITEMS.map(
    (item) => `<article class="card"><h3>${item.title}</h3><p>${item.detail}</p></article>`
  ).join("");
}
