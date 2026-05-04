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
