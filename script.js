// window.onscroll = () => {

//     if (window.scrollY > 80) {
//         document.querySelector(' header .container').classList.add('active');
//     } else {
//         document.querySelector(' header .container').classList.remove('active');
//     }

// }

// window.onload = () => {

//     if (window.scrollY > 80) {
//         document.querySelector(' header .container').classList.add('active');
//     } else {
//         document.querySelector(' header .container').classList.remove('active');
//     }

// }

// let currentIndex = 0;

// function moveSlide(direction) {
//     const slides = document.querySelectorAll('.box');
//     const totalSlides = slides.length;

//     currentIndex += direction;

//     if (currentIndex < 0) {
//         currentIndex = totalSlides - 1; // Loop to last slide
//     } else if (currentIndex >= totalSlides) {
//         currentIndex = 0; // Loop to first slide
//     }

//     const wrapper = document.querySelector('.wrapper');
//     const offset = -currentIndex * 100; // Move to the current slide
//     wrapper.style.transform = `translateX(${offset}%)`;
// }
