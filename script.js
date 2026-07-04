function callNow(){
  window.location.href = "tel:9822275405";
}

function whatsapp(){
  window.open("https://wa.me/919822275405","_blank");
}

function bookNow(){
  showPopup("Booking request received. We will contact you soon.");
}

function showPopup(msg){
  document.getElementById("popup").style.display="block";
  document.getElementById("popupText").innerText=msg;
}

function closePopup(){
  document.getElementById("popup").style.display="none";
}

function submitForm(e){
  e.preventDefault();
  showPopup("Enquiry submitted successfully!");
}

/* LANGUAGE */
function changeLang(){
  let lang=document.getElementById("lang").value;

  if(lang==="hi"){
    document.getElementById("title").innerText="पल यादों में बदल जाते हैं";
    document.getElementById("subtitle").innerText="शादी और बड़े समारोह";
  }

  if(lang==="mr"){
    document.getElementById("title").innerText="क्षण आठवणी बनतात";
    document.getElementById("subtitle").innerText="लग्न आणि मोठे सोहळे";
  }

  if(lang==="en"){
    location.reload();
  }
}

/* ================= LOADING SCREEN ================= */

window.addEventListener("load", function(){

    setTimeout(function(){

        document.getElementById("loader").classList.add("loader-hide");

    },2000);

});

// ===== Premium Gallery =====

const galleryImages = Array.from(document.querySelectorAll(".gallery img"));

let currentIndex = 0;

function openImage(imageSrc) {
    currentIndex = galleryImages.findIndex(img => img.src === imageSrc);

    document.getElementById("lightbox").style.display = "flex";
    document.getElementById("lightbox-img").src = imageSrc;
}

function closeImage() {
    document.getElementById("lightbox").style.display = "none";
}

function nextImage() {
    currentIndex = (currentIndex + 1) % galleryImages.length;
    document.getElementById("lightbox-img").src = galleryImages[currentIndex].src;
}

function prevImage() {
    currentIndex = (currentIndex - 1 + galleryImages.length) % galleryImages.length;
    document.getElementById("lightbox-img").src = galleryImages[currentIndex].src;
}

// Keyboard Support
document.addEventListener("keydown", function(e) {
    const lightbox = document.getElementById("lightbox");

    if (lightbox.style.display === "flex") {
        if (e.key === "ArrowRight") nextImage();
        if (e.key === "ArrowLeft") prevImage();
        if (e.key === "Escape") closeImage();
    }
});

// Swipe Support
let startX = 0;

document.getElementById("lightbox").addEventListener("touchstart", function(e) {
    startX = e.touches[0].clientX;
});

document.getElementById("lightbox").addEventListener("touchend", function(e) {
    let endX = e.changedTouches[0].clientX;

    if (startX - endX > 50) {
        nextImage();
    } else if (endX - startX > 50) {
        prevImage();
    }
});

// ===== Star Rating =====

const stars = document.querySelectorAll(".rating .star");
let selectedRating = 0;

stars.forEach((star) => {
    star.addEventListener("click", () => {
        selectedRating = star.getAttribute("data-value");

        stars.forEach((s) => s.classList.remove("active"));

        for (let i = 0; i < selectedRating; i++) {
            stars[i].classList.add("active");
        }
    });
});