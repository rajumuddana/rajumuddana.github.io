const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

document.getElementById("experience-list").innerHTML = profile.experience.map(e => `
  <div class="item">
    <h4>${esc(e.role)} · ${esc(e.company)}</h4>
    <p class="meta">${esc(e.period)}</p>
    <p>${esc(e.summary)}</p>
  </div>`).join("");

document.getElementById("project-list").innerHTML = profile.projects.map(p => `
  <article class="card">
    <h4>${p.link ? `<a href="${esc(p.link)}" target="_blank" rel="noopener">${esc(p.name)}</a>` : esc(p.name)}</h4>
    <p>${esc(p.description)}</p>
    <div class="tags">${p.tags.map(esc).join(" · ")}</div>
  </article>`).join("");

document.getElementById("skill-list").innerHTML = profile.skills.map(s => `<li>${esc(s)}</li>`).join("");
document.getElementById("year").textContent = new Date().getFullYear();

// Dark mode (remembers choice, defaults to system preference)
const root = document.documentElement;
const saved = localStorage.getItem("theme");
root.dataset.theme = saved || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
document.getElementById("theme-toggle").onclick = () => {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  localStorage.setItem("theme", root.dataset.theme);
};
