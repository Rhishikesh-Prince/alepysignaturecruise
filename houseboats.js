// NAVBAR SCROLL

const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {

    if (window.scrollY > 60) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

});


// MOBILE MENU

const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {

    hamburger.classList.toggle('open');

    mobileMenu.classList.toggle('open');

});


// CLOSE MENU WHEN LINK CLICKED

const mobileLinks = mobileMenu.querySelectorAll('a');

mobileLinks.forEach(link => {

    link.addEventListener('click', () => {

        hamburger.classList.remove('open');

        mobileMenu.classList.remove('open');

    });

});


// FOOTER SOCIAL HOVER

const socialButtons = document.querySelectorAll('.social-btn');

socialButtons.forEach(button => {

    button.addEventListener('mouseenter', () => {
        button.style.transform = 'translateY(-3px)';
    });

    button.addEventListener('mouseleave', () => {
        button.style.transform = 'translateY(0)';
    });

});



// SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(`
    .hero-content,
    .filter-box,
    .section-header,
    .boat-card,
    .featured-image,
    .featured-content,
    .featured-features div,
    .cta-content,
    .footer-grid > div
`);

function revealOnScroll() {

    revealElements.forEach((element) => {

        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {

            element.classList.add("active-scroll");

        } else {

            element.classList.remove("active-scroll");

        }

    });

}

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();