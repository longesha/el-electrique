const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");
const header = document.querySelector(".site-header");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Fermer le menu" : "Ouvrir le menu");
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navigation.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Ouvrir le menu");
    });
  });
}

// Header discreetly changes appearance while scrolling.
const updateHeader = () => {
  if (header) header.classList.toggle("is-scrolled", window.scrollY > 12);
};
window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

// Reveal content progressively as it enters the viewport.
const revealItems = document.querySelectorAll(
  ".intro-main, .intro-detail, .section-heading, .service-card, .statement-inner, .values-layout, .contact-inner"
);

if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.documentElement.classList.add("js-ready");
  revealItems.forEach((item) => item.setAttribute("data-reveal", ""));
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });
  revealItems.forEach((item) => revealObserver.observe(item));
}

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();


// Prepare a quote request in the visitor's email application.
const quoteForm = document.querySelector("#quote-form");
if (quoteForm) {
  quoteForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!quoteForm.reportValidity()) return;
    const data = new FormData(quoteForm);
    const subject = encodeURIComponent("Demande de devis — LG Engineering Group");
    const body = encodeURIComponent(
      "Nouvelle demande de devis\n\n" +
      "Nom : " + data.get("name") + "\n" +
      "E-mail : " + data.get("email") + "\n" +
      "Téléphone : " + data.get("phone") + "\n" +
      "Département : " + data.get("department") + "\n\n" +
      "Description du projet :\n" + data.get("message")
    );
    window.location.href = "mailto:longeshaandy@gmail.com?subject=" + subject + "&body=" + body;
  });
}
