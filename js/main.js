/* ==========================================================================
   Main script: fills each page from content.js and adds interactivity.
   Load order: content.js, layout.js, main.js.
   Each block checks that its element exists, so every page runs only what it needs.
   ========================================================================== */

const $ = selector => document.querySelector(selector);
const put = (id, html) => { const el = document.getElementById(id); if (el) el.innerHTML = html; };
const chip = text => `<span class="chip">${text}</span>`;
const skillIcon = slug => slug
  ? `<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${slug}/${slug}-original.svg" alt="" loading="lazy" onerror="this.remove()">`
  : "";

/* ---------- Text from content.js (name, title, email) ---------- */
document.querySelectorAll("[data-bind]").forEach(el => { el.textContent = SITE[el.dataset.bind]; });

/* ---------- Date and year ---------- */
put("today", new Date().toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" }));
put("year", new Date().getFullYear());

/* ---------- Home: stats ---------- */
const uniqueSkills = new Set(SITE.skills.flatMap(([, items]) => items.map(([name]) => name))).size;
put("stats-grid", [
  [SITE.projects.length, "Projects Completed"],
  [uniqueSkills, "Technical Skills"],
  [SITE.certs.length, "Certifications"],
  [SITE.experience.length, "Internships"]
].map(([count, label]) =>
  `<div class="card stat reveal"><b class="grad" data-count="${count}">0</b><span>${label}</span></div>`).join(""));

/* ---------- Skills, projects, experience, education, certificates ---------- */
put("skills-grid", SITE.skills.map(([category, items]) => `
  <div class="card reveal"><h3>${category}</h3>
    <div class="chips">${items.map(([name, slug]) => `<span class="chip">${skillIcon(slug)}${name}</span>`).join("")}</div>
  </div>`).join(""));

put("projects-grid", SITE.projects.map(p => `
  <article class="card project reveal">
    <div class="thumb"><span>${p.name}</span><img src="${p.img}" alt="${p.name} screenshot" loading="lazy" onerror="this.remove()"></div>
    <h3>${p.name}</h3>
    <p>${p.desc}</p>
    <div class="chips">${p.tech.map(chip).join("")}</div>
    <div class="actions">
      <a class="btn ghost small" href="${p.repo}" target="_blank" rel="noopener">GitHub Repo</a>
      ${p.live ? `<a class="btn primary small" href="${p.live}" target="_blank" rel="noopener">Live Demo</a>` : ""}
    </div>
  </article>`).join(""));

/* ---------- Experience timeline cards ---------- */
put("exp-list", SITE.experience.map((e, i) => {
  const words = e.org.split(/\s+/).filter(w => /^[A-Za-z]/.test(w));
  const initials = (words.length > 1 ? words.map(w => w[0]).join("") : e.org.slice(0, 2)).toUpperCase().slice(0, 3);
  const place = e.location ? ` • ${e.location}` : "";
  const desc = e.description ? `<p class="exp-desc">${e.description}</p>` : "";
  const points = e.points.map((p, b) => {
    const [head, ...rest] = p.split(":");
    const text = rest.length ? `<strong>${head}</strong>:${rest.join(":")}` : p;
    return `<li style="--b:${b}">${text}</li>`;
  }).join("");
  const chips = e.tech.map((t, c) => `<span class="chip" style="--c:${c}">${t}</span>`).join("");
  return `
  <div class="tl-item reveal" style="--i:${i}">
    <article class="card exp-card">
      <div class="exp-top">
        <div>
          <h3 class="exp-role">${e.role}</h3>
          <div class="exp-company">
            <span class="exp-logo"><b>${initials}</b>${e.logo ? `<img src="${e.logo}" alt="${e.org} logo" onerror="this.remove()">` : ""}</span>
            <p class="exp-org">${e.org}</p>
          </div>
        </div>
        <span class="exp-date">${e.period}${place}</span>
      </div>
      ${desc}
      <p class="exp-sec">Technologies</p>
      <div class="chips">${chips}</div>
      <p class="exp-sec">Key Projects</p>
      <ul class="exp-points">${points}</ul>
    </article>
  </div>`;
}).join(""));

/* ---------- Education timeline cards ---------- */
put("edu-list", SITE.education.map((e, i) => {
  const title = e.degree || e.diploma || e.course;
  const spec = e.course && e.course !== title ? `<p class="edu-spec">${e.course}</p>` : "";
  const grade = e.pointer || e.percentage || "";
  const skip = ["of", "and", "the", "for", "in", "at"];
  const initials = e.school.split(/\s+/).filter(w => /^[A-Za-z]/.test(w) && !skip.includes(w.toLowerCase())).map(w => w[0]).join("").slice(0, 4).toUpperCase();
  return `
  <div class="tl-item reveal" style="--i:${i}">
    <article class="card edu-card">
      <div class="edu-top">
        <div>
          <h3 class="edu-degree">${title}</h3>
          ${spec}
        </div>
        <div class="edu-meta">
          <span class="edu-date">${e.period}</span>
          ${grade ? `<span class="edu-grade">${grade}</span>` : ""}
        </div>
      </div>
      <div class="edu-school">
        <span class="edu-logo"><b>${initials}</b>${e.logo ? `<img src="${e.logo}" alt="${e.school} logo" onerror="this.remove()">` : ""}</span>
        <div>
          <p class="edu-name">${e.school}</p>
          <p class="edu-loc">${e.location || ""}</p>
        </div>
      </div>
    </article>
  </div>`;
}).join(""));

put("cert-grid", SITE.certs.map(c => `
  <article class="card cert reveal">
    <div class="thumb"><span>Certificate</span><img src="${c.img}" alt="${c.title}" loading="lazy" onerror="this.remove()"></div>
    <h3>${c.title}</h3>
    <p class="meta">${c.org}</p>
    <p class="meta">Issued ${c.date}</p>
    <a class="btn ghost small" href="${c.pdf}" target="_blank" rel="noopener">View Certificate</a>
  </article>`).join(""));

/* ---------- Home: business card ---------- */
const cardFields = [["name", SITE.name], ["title", SITE.title], ["email", SITE.email], ["link", SITE.website]];
const cardLines = [
  `<span class="biz-pun">{</span>`,
  ...cardFields.map(([key, value], i) =>
    `  <span class="biz-key">"${key}"</span><span class="biz-pun">:</span> <span class="biz-str">"${value}"</span>` +
    (i < cardFields.length - 1 ? `<span class="biz-pun">,</span>` : "")),
  `<span class="biz-pun">}</span>`
];
put("biz-card", `
  <div class="biz-window">
    <div class="biz-bar"><i class="biz-dot"></i><i class="biz-dot"></i><i class="biz-dot"></i><span class="biz-title">BusinessCard.json</span></div>
    <div class="biz-code">${cardLines.map((line, i) =>
      `<div class="biz-row"><span class="biz-ln">${i + 1}</span><span>${line}</span></div>`).join("")}</div>
  </div>`);

/* ---------- Home: typing effect ---------- */
if (document.getElementById("typed")) {
  let roleIndex = 0, charIndex = 0, deleting = false;
  (function type() {
    const word = SITE.roles[roleIndex];
    charIndex += deleting ? -1 : 1;
    document.getElementById("typed").textContent = word.slice(0, charIndex);
    let delay = deleting ? 35 : 80;
    if (!deleting && charIndex === word.length) { deleting = true; delay = 1800; }
    else if (deleting && charIndex === 0) { deleting = false; roleIndex = (roleIndex + 1) % SITE.roles.length; delay = 350; }
    setTimeout(type, delay);
  })();
}

/* ---------- Reveal on scroll and count-up numbers ---------- */
const countUp = el => {
  const end = +el.dataset.count, start = performance.now();
  const step = now => {
    const progress = Math.min((now - start) / 1200, 1);
    el.textContent = Math.round(end * progress);
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
};
const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
  if (!entry.isIntersecting) return;
  entry.target.classList.add("show");
  entry.target.querySelectorAll("[data-count]").forEach(countUp);
  revealObserver.unobserve(entry.target);
}), { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

/* ---------- Header background and mobile menu ---------- */
const header = document.querySelector("header");
addEventListener("scroll", () => header.classList.toggle("scrolled", scrollY > 40), { passive: true });

const menuButton = $("#menu"), nav = $("#nav");
menuButton.onclick = () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
};

/* ---------- Light and dark theme (choice saved in the browser) ---------- */
const root = document.documentElement, themeButton = $("#theme-toggle");
const applyTheme = theme => {
  if (theme === "light") root.setAttribute("data-theme", "light");
  else root.removeAttribute("data-theme");
  themeButton.setAttribute("aria-label", theme === "light" ? "Switch to dark theme" : "Switch to light theme");
};
applyTheme(root.getAttribute("data-theme") === "light" ? "light" : "dark");
themeButton.onclick = () => {
  const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
  applyTheme(next);
  try { localStorage.setItem("theme", next); } catch (e) {}
};

/* ---------- Links and brand icons ---------- */
const links = {
  github: SITE.github,
  linkedin: SITE.linkedin,
  email: "mailto:" + SITE.email,
  resume: SITE.resume,
  cv: SITE.cv,
  allprojects: SITE.github + "?tab=repositories"
};

const ICONS = {
  github: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>`,
  linkedin: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>`,
  email: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M0 3v18h24V3H0zm21.518 2L12 12.713 2.482 5h19.036zM2 19V7.183l10 8.104 10-8.104V19H2z"/></svg>`
};

document.querySelectorAll("[data-link]").forEach(a => {
  const key = a.dataset.link;
  a.href = links[key];
  if (["github", "linkedin", "allprojects"].includes(key)) { a.target = "_blank"; a.rel = "noopener"; }
  if (ICONS[key]) a.insertAdjacentHTML("afterbegin", ICONS[key]);
});

/* ---------- Contact form: opens the visitor's mail app with the message filled in ---------- */
const form = document.getElementById("contact-form");
if (form) form.addEventListener("submit", event => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  const body = `From: ${data.name} (${data.email})\n\n${data.message}`;
  location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(body)}`;
});



/* ---------- Doors on the home page: open the door, close the curtain, then go to the page ---------- */
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
document.querySelectorAll("[data-door]").forEach(door => {
  door.addEventListener("click", event => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) return; // allow opening in a new tab
    event.preventDefault();
    if (document.querySelector(".door.opening")) return;
    const target = door.getAttribute("href");
    if (reduceMotion) { location.href = target; return; }
    door.classList.add("opening");
    setTimeout(() => {
      sessionStorage.setItem("doorEntry", "1");
      document.documentElement.classList.add("door-exit");
    }, 950);
    setTimeout(() => { location.href = target; }, 1700);
  });
});

/* Coming back with the Back button must not leave the curtain or the door in the wrong state */
addEventListener("pageshow", event => {
  if (!event.persisted) return;
  document.documentElement.classList.remove("door-exit");
  document.querySelectorAll(".door.opening").forEach(d => d.classList.remove("opening"));
});


