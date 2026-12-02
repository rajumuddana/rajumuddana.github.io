const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const list = items => `<ul class="bullets">${items.map(i => `<li>${esc(i)}</li>`).join("")}</ul>`;

// ---- language: ?lang= > saved choice > EU visitor (timezone + browser language) > browser language > English
// No IP lookup or third-party call: the visitor's own timezone is used as a privacy-friendly region hint.
const supported = Object.keys(profiles);
const tzDefault = {
  "Europe/Brussels": "nl", "Europe/Amsterdam": "nl",
  "Europe/Paris": "fr", "Europe/Luxembourg": "fr", "Europe/Monaco": "fr"
};
function detectLang() {
  const q = new URLSearchParams(location.search).get("lang");
  if (supported.includes(q)) return q;
  const saved = localStorage.getItem("lang");
  if (supported.includes(saved)) return saved;
  const browser = (navigator.language || "en").slice(0, 2).toLowerCase();
  let tz = "";
  try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (e) {}
  if (tz.startsWith("Europe/")) {
    if (browser === "nl" || browser === "fr") return browser;
    if (tzDefault[tz]) return tzDefault[tz];
  }
  return supported.includes(browser) ? browser : "en";
}

function render(lang) {
  const p = profiles[lang];
  const ex = p.experience;
  document.documentElement.lang = p.htmlLang;
  document.title = p.pageTitle;
  document.getElementById("footer-text").textContent = p.footer;
  document.getElementById("year").textContent = new Date().getFullYear();
  document.querySelectorAll(".lang button").forEach(b => b.classList.toggle("active", b.dataset.lang === lang));

  // EN (India) leads with skills after the summary; NL/FR follow the Europass order.
  const order = lang === "en"
    ? ["summary", "skills", "experience", "accelerators", "achievements", "contact"]
    : ["summary", "experience", "skills", "achievements", "accelerators", "contact"];

  const sections = {
    summary: `<section id="summary"><h3>${esc(p.summary.heading)}</h3>${list(p.summary.points)}</section>`,
    skills: `<section id="skills"><h3>${esc(p.skills.heading)}</h3>
      ${Object.keys(skillGroups).map(k => `
        <div class="skill-row"><h4>${esc(p.skills.labels[k])}</h4>
        <ul class="chips">${skillGroups[k].map(s => `<li>${esc(s)}</li>`).join("")}</ul></div>`).join("")}
    </section>`,
    experience: `<section id="experience"><h3>${esc(ex.heading)}</h3><div class="timeline">
      ${ex.jobs.map(j => `
        <div class="item">
          <h4>${esc(j.role)} · ${esc(j.company)}${j.eu ? ` <span class="badge">🇪🇺 ${esc(p.euBadge)}</span>` : ""}</h4>
          <p class="meta">${esc(j.period)}</p>
          ${j.projects.map(pr => `<div class="project"><strong>${esc(pr.name)}</strong>${list(pr.points)}</div>`).join("")}
        </div>`).join("")}
    </div></section>`,
    accelerators: `<section id="accelerators"><h3>${esc(p.accelerators.heading)}</h3>${list(p.accelerators.points)}</section>`,
    achievements: `<section id="achievements"><h3>${esc(p.achievements.heading)}</h3><div class="grid">
      ${p.achievements.items.map(a => `<article class="card"><h4>${esc(a.label)}</h4><p>${esc(a.text)}</p></article>`).join("")}
    </div></section>`,
    contact: `<section id="contact"><h3>${esc(p.contact.heading)}</h3>
      <p>${esc(p.contact.location)}: ${esc(person.location)}</p>
      <p>${esc(p.contact.email)}: <a href="mailto:${esc(person.email)}">${esc(person.email)}</a></p>
      <p><a href="${esc(person.portfolio)}" target="_blank" rel="noopener">${esc(p.contact.portfolio)}</a> ·
         <a href="${esc(person.linkedin)}" target="_blank" rel="noopener">${esc(p.contact.linkedin)}</a> ·
         <a href="${esc(person.blog)}" target="_blank" rel="noopener">${esc(p.contact.blog)}</a></p>
    </section>`
  };

  const stats = p.stats.length
    ? `<div class="stats">${p.stats.map(s => `<div><strong>${esc(s.value)}</strong><span>${esc(s.label)}</span></div>`).join("")}</div>`
    : "";

  document.getElementById("nav-links").innerHTML =
    order.filter(k => p.nav[k]).map(k => `<a href="#${k}">${esc(p.nav[k])}</a>`).join("");

  document.getElementById("app").innerHTML = `
    <section id="home" class="hero">
      <p class="eyebrow">${esc(p.hero.hello)}</p>
      <h1>${esc(person.name)}</h1>
      <h2>${esc(p.hero.title)}</h2>
      <p class="lead">${esc(p.hero.lead)}</p>
      <div class="cta">
        <a class="btn" href="#experience">${esc(p.cta.work)}</a>
        <a class="btn ghost" href="#contact">${esc(p.cta.contact)}</a>
      </div>
      ${stats}
      <aside class="eu-callout"><strong>🇪🇺 ${esc(p.euHighlight.title)}</strong><p>${esc(p.euHighlight.text)}</p></aside>
    </section>
    ${order.map(k => sections[k]).join("")}`;
}

function setLang(lang) {
  localStorage.setItem("lang", lang);
  render(lang);
}
document.querySelectorAll(".lang button").forEach(b => b.onclick = () => setLang(b.dataset.lang));
render(detectLang());

// Dark mode (remembers choice, defaults to system preference)
const root = document.documentElement;
const savedTheme = localStorage.getItem("theme");
root.dataset.theme = savedTheme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
document.getElementById("theme-toggle").onclick = () => {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  localStorage.setItem("theme", root.dataset.theme);
};

// Mobile hamburger menu
const menuBtn = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");
function setMenu(open) {
  navLinks.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", String(open));
}
menuBtn.onclick = () => setMenu(!navLinks.classList.contains("open"));
navLinks.addEventListener("click", e => { if (e.target.closest("a")) setMenu(false); });
document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });
