const slider = document.querySelector(".slider"),
  track = slider.querySelector(".slider-container"),
  slides = [...track.querySelectorAll(".slide")],
  pucesContainer = document.querySelector(".puces"),
  prevBtn = document.querySelector(".arrow-left"),
  nextBtn = document.querySelector(".arrow-right"),
  header = document.querySelector("header");

partnersSlider();

window.addEventListener("scroll", () => {
  let scroll = window.scrollY;

  if (scroll > 0) {
    header.classList.add("scrolled");
  } else if (scroll === 0) {
    header.classList.remove("scrolled");
  }
});

function partnersSlider() {
  let index = 0;

  const puces = slides.map((_, i) => {
    const puce = document.createElement("button");
    puce.type = "button";
    puce.classList.add("puce");
    puce.setAttribute("aria-label", `Aller à la diapositive ${i + 1}`);
    puce.addEventListener("click", () => shiftSlide(i));
    return puce;
  });

  pucesContainer.append(...puces);

  function shiftSlide(target) {
    const last = slides.length - 1;

    if (target > last) index = 0;
    else if (target < 0) index = last;
    else index = target;

    const offset = slides[index].offsetLeft - slides[0].offsetLeft;
    track.style.transform = `translateX(-${offset}px)`;

    slides.forEach((slide, i) => {
      slide.inert = i !== index;
    });

    puces.forEach((puce, i) => {
      const isActive = i === index;
      puce.classList.toggle("active", isActive);
      if (isActive) puce.setAttribute("aria-current", "true");
      else puce.removeAttribute("aria-current");
    });
  }

  prevBtn.addEventListener("click", () => shiftSlide(index - 1));
  nextBtn.addEventListener("click", () => shiftSlide(index + 1));

  window.addEventListener("resize", () => shiftSlide(index));

  shiftSlide(0);
}

document.querySelectorAll(".slideshow").forEach((box) => {
  box.tabIndex = 0;

  const slides = [...box.querySelectorAll("img")];
  const delay = 1500;
  let index = 0;
  let timer = null;

  const show = (i) => {
    slides[index].classList.remove("active");
    index = i;
    slides[index].classList.add("active");
  };

  const next = () => show((index + 1) % slides.length);

  const start = () => {
    if (timer || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    next();
    timer = setInterval(next, delay);
  };

  const stop = () => {
    clearInterval(timer);
    timer = null;
    show(0);
  };

  box.addEventListener("mouseenter", start);
  box.addEventListener("mouseleave", stop);
  box.addEventListener("focus", start);
  box.addEventListener("blur", stop);
});
