const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("visible");
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));

const glow = document.querySelector(".cursor-glow");
window.addEventListener("pointermove", (event) => {
  if (!glow) return;
  glow.style.left = `${event.clientX}px`;
  glow.style.top = `${event.clientY}px`;
});

const toolFilters = document.querySelectorAll(".tool-filter");
const toolCards = document.querySelectorAll(".tool-card");

toolFilters.forEach((filter) => {
  filter.addEventListener("click", () => {
    toolFilters.forEach((item) => item.classList.remove("active"));
    filter.classList.add("active");
    const selected = filter.dataset.filter;

    toolCards.forEach((card) => {
      const categories = card.dataset.category.split(" ");
      card.classList.toggle(
        "hidden",
        selected !== "all" && !categories.includes(selected)
      );
    });
  });
});

const typedName = document.querySelector("#typed-name");
const nameCursor = document.querySelector(".terminal-name i");
const name = "ankit_kumar_gupta";

if (typedName) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    typedName.textContent = name;
    if (nameCursor) nameCursor.style.display = "none";
  } else {
    let characterIndex = 0;
    const typeName = () => {
      typedName.textContent = name.slice(0, characterIndex);
      characterIndex += 1;

      if (characterIndex <= name.length) {
        window.setTimeout(typeName, 85);
      } else {
        window.setTimeout(() => {
          if (nameCursor) nameCursor.style.display = "none";
        }, 900);
      }
    };
    window.setTimeout(typeName, 450);
  }
}
