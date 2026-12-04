document.addEventListener("DOMContentLoaded", () => {
  const button = document.getElementById("cta-btn");
  const message = document.getElementById("greeting-msg");

  button.addEventListener("click", () => {
    message.textContent = "Thanks for visiting! Your JavaScript is working properly.";
    message.classList.remove("hidden");
  });
});