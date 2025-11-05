import { initAuth } from "./auth.js";

document.addEventListener("DOMContentLoaded", async () => {
    await initAuth();
});



const slides = document.querySelectorAll(".hero-content");
let current = 0;
const totalSlides = slides.length;

function nextSlide() {
    slides.forEach(slide => slide.classList.remove("active", "exit-left"));

    slides[current].classList.add("exit-left");

    current = (current + 1) % totalSlides;

    slides[current].classList.add("active");
}

setInterval(nextSlide, 6000);