// Dark and light mode:
const themeToggle = document.getElementById("themeToggle");

if (themeToggle) {
  const themeIcon = themeToggle.querySelector("i");

  function setTheme(theme) {
    // localStorage saves the theme in the browser.
    localStorage.setItem("theme", theme);
    const isDark = theme === "dark";

    document.documentElement.setAttribute("data-bs-theme", theme);
    themeToggle.setAttribute(
      "aria-label",
      isDark ? "Switch to light mode" : "Switch to dark mode",
    );
    themeIcon.className = isDark ? "bi bi-sun-fill" : "bi bi-moon-fill";
  }

  const initialTheme = localStorage.getItem("theme") || "light";
  setTheme(initialTheme);

  themeToggle.addEventListener("click", function () {
    const currentTheme = document.documentElement.getAttribute("data-bs-theme");
    setTheme(currentTheme === "dark" ? "light" : "dark");
  });
}

//Button backToTop:

const backToTop = document.getElementById("backToTop");

if (backToTop) {
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  const syncButton = () => {
    backToTop.classList.toggle("is-visible", window.scrollY > 200);
  };

  window.addEventListener("scroll", syncButton, { passive: true });

  backToTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  });

  syncButton();
}

// Form validation:

const contactForm = document.getElementById("contactForm");
const contactToast = document.getElementById("contactToast");
const toastName = document.getElementById("toastName");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!contactForm.checkValidity()) {
    event.stopPropagation();
    contactForm.classList.add("was-validated");
    return;
  }

  const submittedName = document.getElementById("name").value.trim();
  if (toastName) {
    toastName.textContent = submittedName;
  }

  const toast = bootstrap.Toast.getOrCreateInstance(contactToast);
  toast.show();
  contactForm.reset();
  contactForm.classList.remove("was-validated");
});
