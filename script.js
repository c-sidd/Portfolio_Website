'use strict';

// Element toggle function
const elementToggleFunc = function (elem) { elem.classList.toggle("active"); }

// Sidebar toggle functionality for mobile
const sidebar = document.querySelector("[data-sidebar]");
const sidebarBtn = document.querySelector("[data-sidebar-btn]");

if (sidebarBtn) {
  sidebarBtn.addEventListener("click", function () { elementToggleFunc(sidebar); });
}

// Contact form variables
const form = document.querySelector("[data-form]");
const formInputs = document.querySelectorAll("[data-form-input]");
const formBtn = document.querySelector("[data-form-btn]");

// Add event to all form input field
for (let i = 0; i < formInputs.length; i++) {
  formInputs[i].addEventListener("input", function () {

    // check form validation
    if (form.checkValidity()) {
      formBtn.removeAttribute("disabled");
    } else {
      formBtn.setAttribute("disabled", "");
    }

  });
}

// Page navigation functionality
// (Removed SPA navigation logic as this is a Multi-Page Application)

// Add simple fade-in animation on load
document.addEventListener("DOMContentLoaded", () => {
  const mainContent = document.querySelector(".content");
  mainContent.style.opacity = 0;
  mainContent.style.transform = "translateY(20px)";
  mainContent.style.transition = "opacity 0.5s ease, transform 0.5s ease";

  setTimeout(() => {
    mainContent.style.opacity = 1;
    mainContent.style.transform = "translateY(0)";
  }, 100);
});
