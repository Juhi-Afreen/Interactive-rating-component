const ratingButtons = document.querySelectorAll(".rating-button");
const submitBtn = document.querySelector(".submit-btn");
const ratingState = document.querySelector(".rating-state");
const thankYouState = document.querySelector(".thank-you-state");
const ratingValue = document.querySelector(".selected-rating");
const card = document.querySelector(".card");

let selectedRating = 0;

// Handle rating button clicks
ratingButtons.forEach((button) => {
  button.addEventListener("click", () => {
    // Remove selected class from all buttons
    ratingButtons.forEach((btn) => btn.classList.remove("selected"));

    // Add selected class to clicked button
    button.classList.add("selected");

    // Store the selected rating
    selectedRating = parseInt(button.dataset.rating);
  });
});

// Handle submit button click
submitBtn.addEventListener("click", (e) => {
  e.preventDefault();

  if (selectedRating > 0) {
    // Update the rating value in thank you state
    ratingValue.textContent = selectedRating;

    // Switch states
    ratingState.classList.remove("active");
    thankYouState.classList.add("active");
    card.classList.add("thank-you");
  }
});

// Handle keyboard navigation
ratingButtons.forEach((button, index) => {
  button.setAttribute("tabindex", "0");
  button.setAttribute("role", "radio");
  button.setAttribute("aria-checked", "false");

  button.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      button.click();
      button.setAttribute("aria-checked", "true");
    }
  });
});
