/* ==========================================================================
   Shared header and footer, added to every page.
   Edit this file to change the menu or footer on all pages at once.
   The menu item for the current page is highlighted automatically.
   ========================================================================== */
(() => {
  const PAGES = [
    ["index.html", "Home"],
    ["about.html", "About"],
    ["skills.html", "Skills"],
    ["projects.html", "Projects"],
    ["experience.html", "Experience"],
    ["education.html", "Education"],
    ["certificates.html", "Certificates"],
    ["resume.html", "Resume"],
    ["contact.html", "Contact"]
  ];
  const current = document.body.dataset.page + ".html";

  const links = PAGES.map(([href, label]) =>
    `<a href="${href}"${href === current ? ' class="active" aria-current="page"' : ""}>${label}</a>`
  ).join("");

  document.getElementById("site-header").innerHTML = `
  <header>
   <div class="date-bar"><span id="today"></span></div>
   <div class="wrap nav">
    <a href="index.html" class="brand" aria-label="Home">
     <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 6l-5 6 5 6M16 6l5 6-5 6M13.5 4l-3 16"/></svg>
     <span data-bind="name"></span>
    </a>
    <div class="nav-right">
     <nav id="nav" aria-label="Main">${links}</nav>
     <button id="theme-toggle" class="theme-toggle" aria-label="Switch to light theme">
      <svg class="icon-moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>
      <svg class="icon-sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
     </button>
     <button id="menu" aria-label="Open menu" aria-expanded="false">&#9776;</button>
    </div>
   </div>
  </header>`;

  document.getElementById("site-footer").innerHTML = `
  <footer>
   <div class="wrap foot">
    <div><strong data-bind="name"></strong><br><span data-bind="title"></span></div>
    <nav aria-label="Footer">
     <a href="about.html">About</a>
     <a href="projects.html">Projects</a>
     <a href="experience.html">Experience</a>
     <a href="contact.html">Contact</a>
    </nav>
    <div class="socials">
     <a class="btn ghost small" data-link="github">GitHub</a>
     <a class="btn ghost small" data-link="linkedin">LinkedIn</a>
     <a class="btn ghost small" data-link="email">Email</a>
    </div>
    <p>&copy; <span id="year"></span> <span data-bind="name"></span></p>
    <a class="btn ghost small" href="#top">Back to Top</a>
   </div>
  </footer>`;
})();
