const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");

menuToggle.addEventListener("click", function () {
    const isOpen = mobileMenu.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
});

mobileMenu.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
        mobileMenu.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
    });
});

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxClose = document.getElementById("lightboxClose");

function closeLightbox() {
    lightbox.classList.remove("open");
    lightboxImage.src = "";
}

document.querySelectorAll(".gallery-item").forEach(function (item) {
    item.addEventListener("click", function () {
        const image = item.querySelector("img");
        lightboxImage.src = item.dataset.full;
        lightboxImage.alt = image.alt;
        lightbox.classList.add("open");
    });
});

lightboxImage.addEventListener("click", closeLightbox);
lightboxClose.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", function (event) {
    if (event.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeLightbox();
});