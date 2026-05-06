
// SCROLL REVEAL ANIMATION

const scrollRevealElements = document.querySelectorAll(`
    .gallery-hero-content,
    .gallery-intro-content,
    .gallery-card,
    .experience-image,
    .experience-content,
    .experience-feature,
    .video-content,
    .stat-box,
    .gallery-cta-content,
    .footer-grid > div
`);

const revealOnScroll = () => {

    scrollRevealElements.forEach((element) => {

        const elementTop = element.getBoundingClientRect().top;

        const windowHeight = window.innerHeight;

        if (elementTop < windowHeight - 100) {

            element.classList.add("show-scroll");

        } else {

            element.classList.remove("show-scroll");

        }

    });

};

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();