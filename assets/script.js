"use strict";

const filterControls = document.querySelector("[data-filter-controls]");

if (filterControls) {
  const buttons = [...filterControls.querySelectorAll("[data-filter]")];
  const cards = [...document.querySelectorAll("[data-category]")];
  const status = filterControls.querySelector("[data-filter-status]");

  function showCategory(activeButton) {
    const category = activeButton.dataset.filter;
    let visibleCount = 0;

    for (const card of cards) {
      const matches = category === "all" || card.dataset.category.split(" ").includes(category);
      card.hidden = !matches;
      visibleCount += Number(matches);
    }

    for (const button of buttons) {
      button.setAttribute("aria-pressed", String(button === activeButton));
    }

    const itemLabel = visibleCount === 1 ? "feature" : "features";
    const categoryLabel = category === "all" ? "" : ` in ${activeButton.textContent}`;
    status.textContent = `${visibleCount} ${itemLabel}${categoryLabel}`;
  }

  for (const button of buttons) {
    button.addEventListener("click", () => showCategory(button));
  }

  // Reveal the linked feature if the selected category has hidden it.
  window.addEventListener("hashchange", () => {
    const linkedCard = cards.find((card) => `#${card.id}` === location.hash);
    if (linkedCard?.hidden) {
      showCategory(buttons[0]);
      linkedCard.scrollIntoView();
    }
  });

  showCategory(buttons[0]);
  filterControls.hidden = false;
}
