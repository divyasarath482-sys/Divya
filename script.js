// Set footer year dynamically
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("year").textContent = new Date().getFullYear();
});

// Simple contact form feedback
function showAlert() {
  alert("Thanks! Your message is not sent yet — backend not connected.");
}