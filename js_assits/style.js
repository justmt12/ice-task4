// Accordion
const acc = document.getElementsByClassName("accordion-btn");

for (let i = 0; i < acc.length; i++) {
  acc[i].addEventListener("click", function() {
    this.classList.toggle("active");

    const panel = this.nextElementSibling;
    panel.style.display = (panel.style.display === "block") ? "none" : "block";
  });
}

// Lightbox
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const captionText = document.getElementById("caption");
const closeBtn = document.getElementsByClassName("close")[0];

document.querySelectorAll(".thumbnail").forEach(img => {
  img.addEventListener("click", function() {
    lightbox.style.display = "block";
    lightboxImg.src = this.getAttribute("data-large");
    captionText.textContent = this.alt;
  });
});

// Close when clicking the close button
closeBtn.onclick = function() {
  lightbox.style.display = "none";
};

// Close when clicking outside the image
lightbox.onclick = function(event) {
  if (event.target === lightbox) {
    lightbox.style.display = "none";
  }
};
