const galleryImages = document.querySelectorAll(".gallery-item img");
const lightbox = document.querySelector(".lightbox");
const lightboxImg = document.querySelector(".lightbox-img");

const closeBtn = document.querySelector(".close");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

let currentIndex = 0;

/* Open Lightbox */

galleryImages.forEach((img, index) => {
    img.addEventListener("click", () => {
        currentIndex = index;
        showImage();
        lightbox.classList.add("show");
    });
});

function showImage() {
    lightboxImg.src = galleryImages[currentIndex].src;
}

/* Next Image */

nextBtn.addEventListener("click", () => {
    currentIndex++;
    
    if(currentIndex >= galleryImages.length){
        currentIndex = 0;
    }

    showImage();
});

/* Previous Image */

prevBtn.addEventListener("click", () => {
    currentIndex--;

    if(currentIndex < 0){
        currentIndex = galleryImages.length - 1;
    }

    showImage();
});

/* Close */

closeBtn.addEventListener("click", () => {
    lightbox.classList.remove("show");
});

lightbox.addEventListener("click", (e) => {
    if(e.target === lightbox){
        lightbox.classList.remove("show");
    }
});

/* Filter */

const filterBtns = document.querySelectorAll(".filters button");
const items = document.querySelectorAll(".gallery-item");

filterBtns.forEach(btn => {

    btn.addEventListener("click", () => {

        filterBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        const filter = btn.dataset.filter;

        items.forEach(item => {

            if(filter === "all" ||
               item.classList.contains(filter))
            {
                item.style.display = "block";
            }
            else{
                item.style.display = "none";
            }
        });
    });

});