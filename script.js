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

// ===== Terminal Python: escribe y borra cada frase dentro de print() =====
const terminalCode = document.querySelector("#terminal-code");

const terminalPhrases = [
  "Una idea, una vision.",
  "Si puedes imaginarlo, puedes programarlo.",
  "El limite fue hecho para romperse.",
  "Feliz ultimo mes del año!"
];
let terminalPhraseIndex = 0;
let terminalPhraseLength = 0;
let terminalDeleting = false;

// Escribe o elimina un carácter por ciclo sin alterar el texto ni el diseño.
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
  terminalCode.textContent = 'print("Una idea, una vision.")';
}

const year = document.querySelector("#year");
if (year) {
  year.textContent = new Date().getFullYear();
}
