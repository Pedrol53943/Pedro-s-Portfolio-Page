/* Small progressive-enhancement script for the gallery and contact form. */
document.addEventListener("DOMContentLoaded", () => {
  // Gallery: native <dialog> provides Escape-key handling and modal focus behavior.
  const dialog = document.querySelector("#image-dialog");
  const dialogImage = document.querySelector("#dialog-image");
  const dialogCaption = document.querySelector("#dialog-caption");
  const closeButton = document.querySelector(".lightbox-close");
  const galleryButtons = document.querySelectorAll(".gallery-trigger");

  if (dialog && dialogImage && closeButton && galleryButtons.length) {
    let lastTrigger = null;

    galleryButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const imageUrl = button.dataset.full;
        if (!imageUrl) return;

        lastTrigger = button;
        dialogImage.src = imageUrl;
        dialogImage.alt = button.dataset.alt || "";
        dialogCaption.textContent = button.dataset.alt || "";

        if (typeof dialog.showModal === "function") {
          dialog.showModal();
          closeButton.focus();
        } else {
          // Fallback for older browsers that do not support HTMLDialogElement.
          window.open(imageUrl, "_blank", "noopener");
        }
      });
    });

    const closeDialog = () => {
      if (dialog.open) dialog.close();
    };

    closeButton.addEventListener("click", closeDialog);
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) closeDialog();
    });
    dialog.addEventListener("close", () => {
      dialogImage.removeAttribute("src");
      if (lastTrigger) lastTrigger.focus();
    });
  }

  // The form intentionally does not pretend to send data without a server endpoint.
  const contactForm = document.querySelector("#contact-form");
  const formStatus = document.querySelector("#form-status");

  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!contactForm.reportValidity()) return;
      formStatus.textContent = "Your entries passed the browser checks. Nothing has been sent because this form still needs to be connected to a form service or server.";
      formStatus.classList.add("form-status-notice");
    });
  }
});
