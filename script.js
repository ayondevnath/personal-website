// ===== SCROLL REVEAL ANIMATION =====

const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, { threshold: 0.15 });

sections.forEach(section => {
    section.classList.add("hidden");
    observer.observe(section);
});


// ===== NAVBAR BACKGROUND CHANGE ON SCROLL =====

const header = document.querySelector("header");

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        header.style.background = "rgba(4,7,14,0.97)";
        header.style.boxShadow = "0 2px 20px rgba(0,0,0,0.8)";
    } else {
        header.style.background = "rgba(6,10,18,0.85)";
        header.style.boxShadow = "0 2px 20px rgba(0,0,0,0.5)";
    }
});


// ===== ACTIVE NAV LINK ON SCROLL =====

const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach(section => {
        if (window.scrollY >= section.offsetTop - 150) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href").includes(current)) {
            link.classList.add("active");
        }
    });
});


// TYPING TEXT ANIMATION 

const words = [
    "Full Stack Developer",
    "Fontend Developer",
    "Backend Developer",
    "JavaScript Developer",
    "Responsive Web Designer",
    "UI Developer"
];

let wordIndex = 0;
let charIndex = 0;

const typingElement = document.getElementById("typing");

function typeEffect() {
    if (charIndex < words[wordIndex].length) {
        typingElement.textContent += words[wordIndex].charAt(charIndex);
        charIndex++;
        setTimeout(typeEffect, 100);
    } else {
        setTimeout(deleteEffect, 1600);
    }
}

function deleteEffect() {
    if (charIndex > 0) {
        typingElement.textContent = words[wordIndex].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(deleteEffect, 50);
    } else {
        wordIndex++;
        if (wordIndex >= words.length) wordIndex = 0;
        setTimeout(typeEffect, 300);
    }
}

typeEffect();


// ===== MOBILE MENU TOGGLE =====

const menu = document.querySelector(".menu-toggle");
const nav  = document.querySelector(".nav-links");

menu.addEventListener("click", () => {
    nav.classList.toggle("open");
});

// Close menu when a nav link is clicked
navLinks.forEach(link => {
    link.addEventListener("click", () => {
        nav.classList.remove("open");
    });
});


// ===== SKILL BAR ANIMATION (triggers once when skills section is visible) =====

let skillsDone = false;
const skillsSection = document.getElementById("skills");

const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !skillsDone) {
            skillsDone = true;
            document.querySelectorAll(".progress").forEach(bar => {
                bar.style.width = bar.getAttribute("data-width");
            });
        }
    });
}, { threshold: 0.3 });

skillObserver.observe(skillsSection);