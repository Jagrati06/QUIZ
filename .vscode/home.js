// home.js

// Optional: Show a welcome toast or console message
console.log("✅ Welcome to Techno Quiz Pro");

// Optional: Add smooth scroll or button animations
document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".btn");

  buttons.forEach((btn) => {
    btn.addEventListener("mouseover", () => {
      btn.style.transform = "scale(1.05)";
    });

    btn.addEventListener("mouseout", () => {
      btn.style.transform = "scale(1)";
    });
  });
});
