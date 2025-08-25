new Swiper(".slider-hero", {
  loop: true,
  allowTouchMove: true,
  autoplay: false,
  pagination: {
    el: ".slider-hero .swiper-pagination",
    clickable: true,
  },
  keyboard: true,
});

new Swiper(".slider-products", {
  slidesPerView: 1.1,
  spaceBetween: 16,
  loop: true,
  allowTouchMove: true,
  keyboard: true,
  navigation: {
    nextEl: ".slider-products .swiper-button-next",
    prevEl: ".slider-products .swiper-button-prev",
  },
  breakpoints: {
    768: {
      slidesPerView: 2.5,
      spaceBetween: 24,
    },
    1280: {
      slidesPerView: 4,
      spaceBetween: 24,
    },
  },
});

document.querySelectorAll(".section-card").forEach((card) => {
  const main = card.querySelector(".swiper.main");
  const priceElem = card.querySelector(".card-info-price");
  const colorImages = card.querySelectorAll(".card-info-images img");
  const sizeItems = card.querySelectorAll(".tabs-item");

  const initThumbsSwiper = () => {
    const width = window.innerWidth;
    const isMobile = width <= 768;
    const isTablet = width > 768 && width <= 1279;

    return new Swiper(".thumbs", {
      direction: isMobile || isTablet ? "horizontal" : "vertical",
      spaceBetween: 12,
      slidesPerView: 5,
      freeMode: true,
      watchSlidesProgress: true,
    });
  };

  let swiperThumbs = initThumbsSwiper();

  const swiperMain = new Swiper(main, {
    spaceBetween: 10,
    thumbs: { swiper: swiperThumbs },
  });

  window.addEventListener("resize", () => {
    swiperThumbs.destroy(true, true);
    swiperThumbs = initThumbsSwiper();
    swiperMain.thumbs.swiper = swiperThumbs;
  });

  colorImages.forEach((img) => {
    img.addEventListener("click", () => {
      colorImages.forEach((item) => item.classList.remove("active"));
      img.classList.add("active");

      const color = img.dataset.color;
      const targetSlide = Array.from(swiperThumbs.slides).findIndex(
        (slide) => slide.dataset.color === color
      );
      if (targetSlide >= 0) {
        swiperMain.slideTo(targetSlide);
        priceElem.textContent = `$${swiperThumbs.slides[targetSlide].dataset.price}.00`;
      }
    });
  });

  sizeItems.forEach((item) => {
    item.addEventListener("click", () => {
      sizeItems.forEach((item) => item.classList.remove("active"));
      item.classList.add("active");
    });
  });

  swiperThumbs.slides.forEach((slide, index) => {
    slide.addEventListener("click", () => {
      swiperMain.slideTo(index);
      const color = slide.dataset.color;
      colorImages.forEach((item) =>
        item.classList.toggle("active", item.dataset.color === color)
      );
      priceElem.textContent = `$${slide.dataset.price}.00`;
    });
  });
});
