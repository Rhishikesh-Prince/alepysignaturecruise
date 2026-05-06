// SCROLL REVEAL ANIMATION

const scrollElements = document.querySelectorAll(`
    .contact-hero-content,
    .contact-info,
    .contact-form-box,
    .contact-card,
    .experience-image,
    .experience-content,
    .experience-feature,
    .map-top,
    .map-box,
    .contact-cta-content,
    .footer-grid > div
`);

const elementInView = (el, dividend = 1.15) => {
    return (
        el.getBoundingClientRect().top <=
        (window.innerHeight || document.documentElement.clientHeight) / dividend
    );
};

const displayScrollElement = (element) => {
    element.classList.add("scrolled");
};

const hideScrollElement = (element) => {
    element.classList.remove("scrolled");
};

const handleScrollAnimation = () => {
    scrollElements.forEach((el) => {
        if (elementInView(el, 1.15)) {
            displayScrollElement(el);
        } else {
            hideScrollElement(el);
        }
    });
};

window.addEventListener("scroll", () => {
    handleScrollAnimation();
});

// INITIAL CHECK
handleScrollAnimation();