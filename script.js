const images = document.querySelectorAll(".gallery img");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
let currentIndex = 0;

images.forEach((img, index) => {
  img.addEventListener("click", () => {
    currentIndex = index;
    openLightbox(img.src);
  });
});

function openLightbox(src) {
  lightbox.style.display = "flex";
  lightboxImg.src = src;
}

function closeLightbox() {
  lightbox.style.display = "none";
}

function changeImage(direction) {
  currentIndex += direction;
  if (currentIndex < 0) currentIndex = images.length - 1;
  if (currentIndex >= images.length) currentIndex = 0;
  lightboxImg.src = images[currentIndex].src;
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowRight") changeImage(1);
  if (e.key === "ArrowLeft") changeImage(-1);
});

function filterImages(category) {
  images.forEach((img) => {
    // set width first
    if (window.innerWidth >= 950) {
      img.style.width = "60%";
      img.style.marginLeft = "20%";
      img.style.marginRight = "20%";
    } else if ((window.innerWidth = 669) && (window.innerWidth = 769)) {
      img.style.width = "60%";
      img.style.marginLeft = "25%";
      img.style.marginRight = "25%";
    } else if (window.innerWidth >= 320 && window.innerWidth <= 542) {
      img.style.width = "50%";
      img.style.marginLeft = "25%";
      img.style.marginRight = "30%";
    } else {
      img.style.width = "100%";
    }

    // filtering (always applied regardless of width)
    img.style.display =
      category === "all" || img.classList.contains(category) ? "block" : "none";
      if(category == "nature"){
        document.body.style.backgroundColor = "#95d5b2"
      }else if(category == "animals"){
         document.body.style.backgroundColor = "#e0afa0"
      }else if(category == "city"){
         document.body.style.backgroundColor = "#a4c3b2"
      }else if(category == "Interior-design"){
         document.body.style.backgroundColor = "#839788"
      }else if(category == "all"){
         document.body.style.backgroundColor = "#839788"
      }
  });
}
