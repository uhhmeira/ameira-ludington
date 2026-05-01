const revealItems = document.querySelectorAll(
  ".section, .featured-project, .project-card, .contact-section, .skims-deck"
);

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 }
);

revealItems.forEach((item) => {
  item.classList.add("reveal");
  observer.observe(item);
});

document.querySelectorAll("[data-pitch]").forEach((deck) => {
  const slides = Array.from(deck.querySelectorAll(".pitch-slide"));
  const counter = deck.querySelector("[data-pitch-count]");
  const previous = deck.querySelector("[data-pitch-prev]");
  const next = deck.querySelector("[data-pitch-next]");
  let current = 0;

  const showSlide = (index) => {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, slideIndex) => {
      slide.classList.toggle("is-active", slideIndex === current);
    });
    if (counter) {
      counter.textContent = `${String(current + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;
    }
  };

  previous?.addEventListener("click", () => showSlide(current - 1));
  next?.addEventListener("click", () => showSlide(current + 1));
});
