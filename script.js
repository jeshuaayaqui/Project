// ===== Navegación móvil: abre y cierra el menú de secciones =====
const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");

menuButton?.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

navLinks?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
  });
});

// ===== Terminal Python: escribe el perfil de forma automática =====
const terminalCode = document.querySelector("#terminal-code");

const terminalPhrases = [
  "Hola, soy Jeshua",
  "Desarrollo soluciones",
  "IT y desarrollo web"
];
let terminalPhraseIndex = 0;
let terminalPhraseLength = 0;
let terminalDeleting = false;

function cyclePythonPrint() {
  if (!terminalCode) return;
  const phrase = terminalPhrases[terminalPhraseIndex];

  if (!terminalDeleting) {
    terminalPhraseLength += 1;
    terminalCode.textContent = `print("${phrase.slice(0, terminalPhraseLength)}")`;
    if (terminalPhraseLength === phrase.length) {
      terminalDeleting = true;
      window.setTimeout(cyclePythonPrint, 900);
      return;
    }
  } else {
    terminalPhraseLength -= 1;
    terminalCode.textContent = `print("${phrase.slice(0, terminalPhraseLength)}")`;
    if (terminalPhraseLength === 0) {
      terminalDeleting = false;
      terminalPhraseIndex = (terminalPhraseIndex + 1) % terminalPhrases.length;
    }
  }

  window.setTimeout(cyclePythonPrint, terminalDeleting ? 35 : 55);
}

// ===== Aparición discreta al entrar en cada sección =====
const observedElements = document.querySelectorAll(".hero-copy, .python-terminal, .section-content, .skill-group");
observedElements.forEach((element) => element.classList.add("reveal"));

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  observedElements.forEach((element) => revealObserver.observe(element));
} else {
  observedElements.forEach((element) => element.classList.add("visible"));
}

// ===== Navegación activa según la sección visible =====
const sectionLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll(".section-observe");

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      sectionLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    });
  }, { rootMargin: "-35% 0px -55%", threshold: 0 });

  sections.forEach((section) => sectionObserver.observe(section));
}

// ===== Inicio automático de la terminal y año del pie =====
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  window.setTimeout(cyclePythonPrint, 350);
} else if (terminalCode) {
  terminalCode.textContent = 'print("Hola, soy Jeshua")';
}

const year = document.querySelector("#year");
if (year) {
  year.textContent = new Date().getFullYear();
}
