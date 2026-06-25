// =========================
// TYPING ANIMATION
// =========================

const textArray = [
    "Future Full Stack Developer",
    "Content Creator",
    "DSA Enthusiast",
    "Web Developer",
    "Writer"
];

let textIndex = 0;
let charIndex = 0;

const typingElement = document.getElementById("typing");

function typeText() {

    if (charIndex < textArray[textIndex].length) {

        typingElement.textContent +=
            textArray[textIndex].charAt(charIndex);

        charIndex++;

        setTimeout(typeText, 100);

    } else {

        setTimeout(eraseText, 1500);

    }
}

function eraseText() {

    if (charIndex > 0) {

        typingElement.textContent =
            textArray[textIndex].substring(0, charIndex - 1);

        charIndex--;

        setTimeout(eraseText, 50);

    } else {

        textIndex++;

        if (textIndex >= textArray.length) {
            textIndex = 0;
        }

        setTimeout(typeText, 500);
    }
}

document.addEventListener("DOMContentLoaded", () => {
    typeText();
});


// =========================
// ACTIVE NAVBAR LINK
// =========================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".navbar a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.clientHeight;

        if (pageYOffset >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") === "#" + current
        ) {
            link.classList.add("active");
        }
    });
});


// =========================
// SCROLL REVEAL EFFECT
// =========================

const revealElements = document.querySelectorAll(
    ".project-card, .cert-card, .edu-card, .skill, .about-content"
);

function revealOnScroll() {

    revealElements.forEach(element => {

        const windowHeight = window.innerHeight;

        const revealTop =
            element.getBoundingClientRect().top;

        if (revealTop < windowHeight - 100) {

            element.style.opacity = "1";
            element.style.transform = "translateY(0px)";

        }
    });
}

revealElements.forEach(element => {

    element.style.opacity = "0";
    element.style.transform = "translateY(40px)";
    element.style.transition = "all 0.8s ease";

});

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();


// =========================
// CONTACT FORM MESSAGE
// =========================

const form = document.querySelector("form");

if (form) {

    form.addEventListener("submit", function (e) {

        e.preventDefault();

        alert(
            "Thank You! Your message has been submitted successfully."
        );

        form.reset();

    });
}


// =========================
// PAGE LOADING EFFECT
// =========================

window.addEventListener("load", () => {

    document.body.style.opacity = "0";

    setTimeout(() => {

        document.body.style.transition =
            "opacity 1s ease";

        document.body.style.opacity = "1";

    }, 100);

});


// =========================
// GLOW EFFECT ON LOGO
// =========================

const logo = document.querySelector(".logo");

if (logo) {

    setInterval(() => {

        logo.style.textShadow =
            "0 0 20px #0ef";

        setTimeout(() => {

            logo.style.textShadow =
                "0 0 5px #0ef";

        }, 500);

    }, 1500);
}

const circles =
document.querySelectorAll(".circle");

circles.forEach(circle => {

    const percent =
    circle.getAttribute("data-percent");

    circle.style.setProperty(
        "--percent",
        percent
    );

});