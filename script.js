// ============================================================
//  SHOWS — edit this list to update your gig dates.
//  date: "YYYY-MM-DD". Past dates are hidden automatically.
//  status: "tickets" | "soldout" | "free"
// ============================================================
const shows = [
  // Example — copy this line, remove the // and fill it in:
  // { date: "2027-01-24", venue: "The Joiners", city: "Southampton", status: "tickets", link: "https://..." },
];

// ---------- render shows ----------
const list = document.getElementById("show-list");
const today = new Date(); today.setHours(0, 0, 0, 0);
const upcoming = shows
  .filter(s => new Date(s.date) >= today)
  .sort((a, b) => new Date(a.date) - new Date(b.date));

if (upcoming.length > 0) {
  document.getElementById("shows-title").textContent = "Upcoming shows";
  document.getElementById("shows-note").textContent = "Merch coming soon. Follow us to hear first.";
}

upcoming.forEach(s => {
  const d = new Date(s.date);
  const day = d.toLocaleDateString("en-GB", { day: "2-digit" });
  const month = d.toLocaleDateString("en-GB", { month: "short" });
  const year = d.getFullYear();
  const label = { tickets: "Tickets", soldout: "Sold out", free: "Free entry" }[s.status] || "Info";

  const li = document.createElement("li");
  li.className = "show reveal";
  li.innerHTML = `
    <div class="show__date">${day} ${month}<small>${year}</small></div>
    <div>
      <div class="show__venue"></div>
      <div class="show__city"></div>
    </div>
    <a class="btn btn--ghost show__ticket ${s.status === "soldout" ? "is-soldout" : ""}"
       href="${s.link}" target="_blank" rel="noopener">${label}</a>`;
  li.querySelector(".show__venue").textContent = s.venue;
  li.querySelector(".show__city").textContent = s.city;
  list.appendChild(li);
});

// ---------- nav: background on scroll + mobile menu ----------
const nav = document.querySelector(".nav");
const toggle = document.querySelector(".nav__toggle");
const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 40);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

const setMenu = open => {
  nav.classList.toggle("is-open", open);
  toggle.setAttribute("aria-expanded", open);
  toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  document.body.style.overflow = open ? "hidden" : "";
};
toggle.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
document.querySelectorAll(".nav__links a").forEach(a => a.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && nav.classList.contains("is-open")) { setMenu(false); toggle.focus(); }
});

// ---------- highlight the nav link for the section on screen ----------
const navLinks = [...document.querySelectorAll(".nav__links a")];
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    navLinks.forEach(a => a.classList.toggle("is-active", a.getAttribute("href") === "#" + e.target.id));
  });
}, { rootMargin: "-45% 0px -50% 0px" });
document.querySelectorAll("main section[id]").forEach(s => sectionObserver.observe(s));
window.addEventListener("scroll", () => {
  if (window.scrollY < 200) navLinks.forEach(a => a.classList.remove("is-active"));
}, { passive: true });

// ---------- reveal on scroll ----------
document.querySelectorAll(".section .container > *, .member")
  .forEach(el => el.classList.add("reveal"));
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); }
  });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

document.getElementById("year").textContent = new Date().getFullYear();

// ---------- logo: back to home (smooth scroll to top when already on the home page) ----------
document.querySelector(".nav__logo").addEventListener("click", e => {
  if (location.pathname === "/" || location.pathname.endsWith("/index.html")) {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
    history.replaceState(null, "", location.pathname);
  }
});

// ---------- header background wall (built here so the repeated name isn't in the page text) ----------
const wall = document.querySelector(".hero__wall");
if (wall) {
  const row = '<div class="hero__wall-row">' + "<span>Aurora Dawn</span>".repeat(6) + "</div>";
  wall.innerHTML = row.repeat(16);
}

// ---------- YouTube: load the player only when someone presses play ----------
document.querySelectorAll(".yt-facade").forEach(btn => {
  btn.addEventListener("click", () => {
    const f = document.createElement("iframe");
    f.src = `https://www.youtube-nocookie.com/embed/${btn.dataset.id}?rel=0&autoplay=1`;
    f.title = "Aurora Dawn - Final Warning (Official Lyric Video)";
    f.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    f.referrerPolicy = "strict-origin-when-cross-origin";
    f.allowFullscreen = true;
    btn.replaceWith(f);
  });
});

// ---------- copy email ----------
document.querySelectorAll(".copy-email").forEach(btn => {
  const status = document.querySelector(".copy-email__status");
  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.email);
      btn.textContent = "Copied!";
      status.textContent = "Email address copied";
    } catch {
      status.textContent = btn.dataset.email;
    }
    setTimeout(() => { btn.textContent = "Copy email"; status.textContent = ""; }, 2500);
  });
});
