window.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("newsletter-form");
  const emailInput = document.getElementById("email");
  const message = document.getElementById("message");

  // Fade-in effect
  document.querySelectorAll(".fade-in").forEach(el => {
    el.classList.add("show");
  });

  if (!form) {
    console.error("Form not found");
    return;
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = emailInput.value.trim();

    if (email === "") {
      message.textContent = "Email is required.";
      message.style.color = "red";
      return;
    }

    message.textContent = "You're on the list.";
    message.style.color = "green";
    emailInput.value = "";
  });
});