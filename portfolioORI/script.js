// EmailJS Integration
(function() {
    emailjs.init("hYfkWpcQGR8ghOtGV");
})();

document.getElementById('contact-form').addEventListener('submit', function(event) {
    event.preventDefault();
    const submitBtn = this.querySelector('button[type="submit"]');
    const originalBtnText = submitBtn.textContent;
    submitBtn.textContent = "Envoi en cours...";
    submitBtn.disabled = true;

    emailjs.sendForm('service', 'template_deev85t', this)
        .then(function() {
            alert('Message envoyé avec succès !');
            document.getElementById('contact-form').reset();
        }, function(error) {
            alert('Erreur lors de l\'envoi : ' + JSON.stringify(error));
        })
        .finally(function() {
            submitBtn.textContent = originalBtnText;
            submitBtn.disabled = false;
        });
});

// Evaluation Handling
document.getElementById('submit-evaluation').addEventListener('click', function() {
    const evaluationText = document.getElementById('evaluation-select').options[document.getElementById('evaluation-select').selectedIndex].text;
    alert('Merci pour votre évaluation : ' + evaluationText);
});

// Smooth Scrolling
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const sectionId = this.getAttribute('href');
        document.querySelector(sectionId).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Scroll Reveal Animation
const revealElements = document.querySelectorAll("section");
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
        }
    });
}, { threshold: 0.1 });

revealElements.forEach(el => {
    el.classList.add("reveal");
    revealObserver.observe(el);
});

// Header scroll effect
window.addEventListener("scroll", () => {
    const header = document.querySelector("header");
    if (window.scrollY > 50) {
        header.style.padding = "0.5rem 5%";
        header.style.background = "rgba(15, 23, 42, 0.95)";
    } else {
        header.style.padding = "1rem 5%";
        header.style.background = "rgba(30, 41, 59, 0.85)";
    }
});

// Typewriter Animation
const sloganElement = document.getElementById("slogan");
const phrases = [
    "Étudiant passionné par le Web.",
    "Apprenti en Maintenance Informatique.",
    "Futur expert en technologies.",
    "Curieux et prêt à apprendre."
];

let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typeSpeed = 100;

function type() {
    const currentPhrase = phrases[phraseIndex];
    
    if (isDeleting) {
        sloganElement.textContent = currentPhrase.substring(0, charIndex - 1);
        charIndex--;
        typeSpeed = 50;
    } else {
        sloganElement.textContent = currentPhrase.substring(0, charIndex + 1);
        charIndex++;
        typeSpeed = 100;
    }

    if (!isDeleting && charIndex === currentPhrase.length) {
        isDeleting = true;
        typeSpeed = 2000; // Pause at the end
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        typeSpeed = 500;
    }

    setTimeout(type, typeSpeed);
}

document.addEventListener("DOMContentLoaded", type);
