// ---------- MOBILE NAVIGATION ----------
const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

if (menuToggle && navbar) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navbar.classList.toggle("active");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "✕" : "☰";
  });

  navbar.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navbar.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.textContent = "☰";
    });
  });
}

// ---------- CURRENT YEAR ----------
const currentYear = document.getElementById("currentYear");
if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

// ---------- CONTACT FORM TO WHATSAPP ----------
const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("customerName").value.trim();
    const phone = document.getElementById("customerPhone").value.trim();
    const service = document.getElementById("customerService").value;
    const message = document.getElementById("customerMessage").value.trim();

    const phonePattern = /^[0-9+\-\s()]{7,20}$/;

    if (!name || !phone || !service) {
      alert("Please fill in your name, phone number and service.");
      return;
    }

    if (!phonePattern.test(phone)) {
      alert("Please enter a valid phone number.");
      return;
    }

    const whatsappMessage =
      `Hello Blooming Buds 01!\n\n` +
      `I would like to make an enquiry.\n\n` +
      `Name: ${name}\n` +
      `Phone: ${phone}\n` +
      `Service: ${service}\n` +
      `Message: ${message || "No additional message"}`;

    const whatsappURL =
      `https://wa.me/918720983011?text=${encodeURIComponent(whatsappMessage)}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
  });
}


// ---------- OPEN THE SELECTED BOUQUET GALLERY ----------
document.querySelectorAll(".bouquet-gallery-toggle").forEach((button) => {
  button.addEventListener("click", () => {
    const galleryId = button.getAttribute("aria-controls");
    const gallery = document.getElementById(galleryId);
    if (!gallery) return;

    const willOpen = gallery.hidden;
    gallery.hidden = !willOpen;
    button.setAttribute("aria-expanded", String(willOpen));
    button.textContent = willOpen
      ? "Hide Photos"
      : (galleryId === "handBouquetGallery"
          ? "View Hand Bouquet Photos"
          : "View Basket Floral Bouquet Photos");
  });
});


// ---------- BOUQUET PHOTO VIEWER (CLOSE WITH X OR ESCAPE) ----------
const imageLightbox = document.getElementById("imageLightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxClose = document.getElementById("lightboxClose");

function closeBouquetViewer() {
  if (!imageLightbox) return;
  imageLightbox.classList.remove("is-open");
  imageLightbox.setAttribute("aria-hidden", "true");
  lightboxImage.removeAttribute("src");
  document.body.style.overflow = "";
}

document.querySelectorAll(".additional-service-images .bouquet-photo-link").forEach((photoLink) => {
  photoLink.addEventListener("click", (event) => {
    event.preventDefault();
    const photo = photoLink.querySelector("img");
    if (!photo || !imageLightbox || !lightboxImage) return;
    lightboxImage.src = photoLink.href;
    lightboxImage.alt = photo.alt || "Bouquet photo";
    imageLightbox.classList.add("is-open");
    imageLightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    lightboxClose.focus();
  });
});

if (lightboxClose) lightboxClose.addEventListener("click", closeBouquetViewer);
if (imageLightbox) {
  imageLightbox.addEventListener("click", (event) => {
    if (event.target === imageLightbox) closeBouquetViewer();
  });
}
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeBouquetViewer();
});
