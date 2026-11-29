const searchInput = document.querySelector("#destination-search");
const destinationCards = document.querySelectorAll(".destination-card");
const noResultsMessage = document.querySelector("#no-results");
const enquiryForm = document.querySelector("#enquiry-form");
const formMessage = document.querySelector("#form-message");
const menuToggle = document.querySelector(".menu-toggle");
const navigationLinks = document.querySelector("#primary-menu");

searchInput.addEventListener("input", () => {
  const searchTerm = searchInput.value.trim().toLowerCase();
  let visibleCards = 0;

  destinationCards.forEach((card) => {
    const matches = card.dataset.search.toLowerCase().includes(searchTerm);
    card.hidden = !matches;
    if (matches) visibleCards += 1;
  });

  noResultsMessage.hidden = visibleCards > 0;
});

enquiryForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formMessage.textContent = "";

  if (!enquiryForm.checkValidity()) {
    enquiryForm.reportValidity();
    return;
  }

  const travellerName = enquiryForm.elements.name.value.trim();
  formMessage.textContent = `Thanks, ${travellerName}! Your enquiry is ready. We’ll be in touch soon.`;
  enquiryForm.reset();
});

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation menu" : "Close navigation menu");
  navigationLinks.classList.toggle("is-open", !isExpanded);
});

navigationLinks.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    navigationLinks.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
  }
});
