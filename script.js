// ===== Terminal typing effect =====
const lines = [
  { type: "cmd", text: "whoami" },
  { type: "out", text: "nicholas_mckinney" },
  { type: "cmd", text: "cat role.txt" },
  { type: "out", text: "Aspiring Cybersecurity Professional" },
  { type: "cmd", text: "cat education.txt" },
  { type: "out", text: "B.S. Information Technology — Cybersecurity\nMiddle Georgia State University (May 2027)" },
  { type: "cmd", text: "ls certs/" },
  { type: "out", text: "TestOut_Security_Pro" },
  { type: "cmd", text: "echo $STATUS" },
  { type: "out", text: "Open to entry-level IT & security roles ✔" },
];

const typedEl = document.getElementById("typed");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function escapeHTML(str) {
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

async function typeTerminal() {
  let html = "";
  for (const line of lines) {
    if (line.type === "cmd") {
      html += '<span class="prompt">$ </span>';
      if (reduceMotion) {
        html += escapeHTML(line.text);
      } else {
        for (const ch of line.text) {
          html += escapeHTML(ch);
          typedEl.innerHTML = html;
          await sleep(55 + Math.random() * 40);
        }
      }
      html += "\n";
      typedEl.innerHTML = html;
      if (!reduceMotion) await sleep(250);
    } else {
      html += `<span class="out">${escapeHTML(line.text)}</span>\n`;
      typedEl.innerHTML = html;
      if (!reduceMotion) await sleep(400);
    }
  }
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

typeTerminal();

// ===== Mobile nav toggle =====
const toggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

toggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  toggle.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", open);
});

navLinks.querySelectorAll("a").forEach((link) =>
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    toggle.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  })
);

// ===== Reveal on scroll =====
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

// ===== Highlight active nav link =====
const sections = document.querySelectorAll("main section[id]");
const navAnchors = document.querySelectorAll(".nav-links a");

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navAnchors.forEach((a) =>
          a.classList.toggle("active", a.getAttribute("href") === `#${entry.target.id}`)
        );
      }
    });
  },
  { rootMargin: "-45% 0px -50% 0px" }
);
sections.forEach((s) => sectionObserver.observe(s));

// ===== Footer year =====
document.getElementById("year").textContent = new Date().getFullYear();