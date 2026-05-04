//Form validation:

const contactForm = document.getElementById("contactForm");
const contactToast = document.getElementById("contactToast");
const toastName = document.getElementById("toastName");

if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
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
}
