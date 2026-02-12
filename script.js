document.addEventListener("DOMContentLoaded", () => {
  // --- Mobile Menu Toggle ---
  const hamburger = document.querySelector(".hamburger");
  const navLinks = document.querySelector(".nav-links");

  hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    // Hamburger Animation
    const bars = document.querySelectorAll(".bar");
    if (navLinks.classList.contains("active")) {
      bars[0].style.transform = "rotate(-45deg) translate(-5px, 6px)";
      bars[1].style.opacity = "0";
      bars[2].style.transform = "rotate(45deg) translate(-5px, -6px)";
    } else {
      bars[0].style.transform = "none";
      bars[1].style.opacity = "1";
      bars[2].style.transform = "none";
    }
  });

  // Close menu when link is clicked
  document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
      if (navLinks.classList.contains("active")) {
        hamburger.click(); // Reuse toggle logic
      }
    });
  });

  // --- Keynote Slider Logic ---
  const keynoteTrack = document.querySelector(".keynote-track");
  if (keynoteTrack) {
    const cards = document.querySelectorAll(".keynote-card");
    const prevBtn = document.querySelector(".prev-btn-k");
    const nextBtn = document.querySelector(".next-btn-k");

    let cardWidth = cards[0].offsetWidth + 30; // Card width + gap
    let scrollAmount = 0;
    let maxScroll = keynoteTrack.scrollWidth - keynoteTrack.clientWidth;

    function autoSlide() {
      scrollAmount += cardWidth;
      if (scrollAmount > maxScroll) {
        scrollAmount = 0; // Loop back
      }
      keynoteTrack.style.transform = `translateX(-${scrollAmount}px)`;
    }

    let sliderInterval = setInterval(autoSlide, 4000); // Slide every 4s

    // Manual Navigation
    nextBtn.addEventListener("click", () => {
      clearInterval(sliderInterval);
      scrollAmount += cardWidth;
      if (scrollAmount > maxScroll) scrollAmount = 0;
      keynoteTrack.style.transform = `translateX(-${scrollAmount}px)`;
      sliderInterval = setInterval(autoSlide, 4000);
    });

    prevBtn.addEventListener("click", () => {
      clearInterval(sliderInterval);
      scrollAmount -= cardWidth;
      if (scrollAmount < 0) scrollAmount = maxScroll; // Loop to end
      keynoteTrack.style.transform = `translateX(-${scrollAmount}px)`;
      sliderInterval = setInterval(autoSlide, 4000);
    });

    // Recalculate on resize
    window.addEventListener("resize", () => {
      cardWidth = cards[0].offsetWidth + 30;
      maxScroll = keynoteTrack.scrollWidth - keynoteTrack.clientWidth;
    });
  }

  // --- Countdown Timer ---
  const countDownDate = new Date("Oct 10, 2026 09:00:00").getTime();

  const timer = setInterval(function () {
    const now = new Date().getTime();
    const distance = countDownDate - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor(
      (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
    );
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    const daysEl = document.getElementById("days");
    if (daysEl) {
      daysEl.innerText = days < 10 ? "0" + days : days;
      document.getElementById("hours").innerText =
        hours < 10 ? "0" + hours : hours;
      document.getElementById("minutes").innerText =
        minutes < 10 ? "0" + minutes : minutes;
      document.getElementById("seconds").innerText =
        seconds < 10 ? "0" + seconds : seconds;
    }

    if (distance < 0) {
      clearInterval(timer);
      document.getElementById("countdown").innerHTML =
        "<h2>Conference Started!</h2>";
    }
  }, 1000);
});
