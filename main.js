const serviceTitles = document.querySelectorAll(".services-title");
const toggle = document.querySelector(".menu-icon");
const menu = document.querySelector(".mobile-menu");

const track = document.querySelector(".slider-track");
const slides = Array.from(track.children);

const nextButton = document.querySelector(".btn-right");
const prevButton = document.querySelector(".btn-left");

let currentIndex = 0;

toggle.addEventListener("click", () => {
  menu.classList.toggle("active");
});

serviceTitles.forEach((title) => {
  title.addEventListener("click", () => {
    // Toggle active class on the clicked title
    title.classList.toggle("active");

    // Optional: close other accordions when one opens (uncomment if desired)
    /*
    serviceTitles.forEach(otherTitle => {
      if (otherTitle !== title) {
        otherTitle.classList.remove('active');
      }
    });
    */
  });
});
// slides functionality

//arrange the slides next to each other
// Move slider to specific index
const moveToSlide = (index) => {
  track.style.transform = `translateX(-${index * 100}%)`;

  slides.forEach((slide) => slide.classList.remove("current-slide"));
  slides[index].classList.add("current-slide");
};

// Next button
nextButton.addEventListener("click", () => {
  if (currentIndex === slides.length - 1) return; // stop at end

  currentIndex++;
  moveToSlide(currentIndex);
});

prevButton.addEventListener("click", () => {
  // stop if already on the first slide
  if (currentIndex === 0) return;

  // move index back
  currentIndex--;

  // move the track
  track.style.transform = `translateX(-${currentIndex * 100}%)`;

  // update active class
  slides.forEach((slide) => slide.classList.remove("current-slide"));
  slides[currentIndex].classList.add("current-slide");
});

const updateButtons = () => {
  //hide button on last slide

  if (currentIndex === slides.length - 1) {
    nextButton.style.display = "none";
  } else {
    nextButton.style.display = "block";
  }

  if (currentIndex === 0) {
    prevButton.style.display = "none";
  } else {
    prevButton.style.display = "block";
  }
};
updateButtons();
