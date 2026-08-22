// ===============================
// Sticky Navigation
// ===============================

const navbar = document.querySelector(".navbar");


window.addEventListener("scroll", function () {

    if (window.scrollY > 80) {

        navbar.classList.add("sticky");

    } else {

        navbar.classList.remove("sticky");

    }

});
// ===============================
// Animated Achievement Counters
// ===============================

const counters = document.querySelectorAll(".counter");
let counterStarted = false;

function startCounters() {

    if (counterStarted) return;

    const achievementSection = document.querySelector(".achievement-section");

    const sectionTop = achievementSection.getBoundingClientRect().top;

    if (sectionTop < window.innerHeight - 100) {

        counterStarted = true;

        counters.forEach(counter => {

            const target = +counter.dataset.target;

            let count = 0;

            const speed = target / 80;

            const updateCounter = () => {

                count += speed;

                if (count < target) {

                    counter.innerText = Math.ceil(count);

                    requestAnimationFrame(updateCounter);

                } else {

                    counter.innerText = target + "+";

                }

            };

            updateCounter();

        });

    }

}

window.addEventListener("scroll", startCounters);

// ===============================
// Gallery Lightbox
// ===============================

const galleryItems = document.querySelectorAll(".gallery-item img");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const closeLightbox = document.querySelector(".close-lightbox");

galleryItems.forEach(image => {

    image.addEventListener("click", () => {

        lightbox.classList.add("active");
        lightboxImage.src = image.src;

    });

});

closeLightbox.addEventListener("click", () => {

    lightbox.classList.remove("active");

});

lightbox.addEventListener("click", (e) => {

    if (e.target === lightbox) {

        lightbox.classList.remove("active");

    }

});

document.addEventListener("keydown", (e) => {

    if (e.key === "Escape") {

        lightbox.classList.remove("active");

    }

});
// ===============================
// MOBILE NAVIGATION
// ===============================

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});

// Close menu after clicking a link

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

    });

});
// ===============================
// Scroll Reveal Animation
// ===============================

const revealElements = document.querySelectorAll(
    ".about, .coach-section, .achievement-section, .training-section, .gallery-section, .contact-section"
);


revealElements.forEach(element => {
    element.classList.add("reveal");
});


const revealOnScroll = () => {

    revealElements.forEach(element => {

        const windowHeight = window.innerHeight;

        const elementTop = element.getBoundingClientRect().top;


        if(elementTop < windowHeight - 150){

            element.classList.add("active");

        }

    });

};




window.addEventListener("scroll", revealOnScroll);
// ===============================
// SSSA Admission Form → WhatsApp
// ===============================

const enquiryButton = document.getElementById("submitEnquiry");

if (enquiryButton) {

    enquiryButton.addEventListener("click", function () {

        const studentName = document.getElementById("studentName").value.trim();
        const age = document.getElementById("age").value.trim();
        const parentName = document.getElementById("parentName").value.trim();
        const mobile = document.getElementById("mobile").value.trim();
        const program = document.getElementById("program").value;
        const branch = document.getElementById("branch").value;

        // Validation
        if (
            studentName === "" ||
            age === "" ||
            parentName === "" ||
            mobile === "" ||
            program === "Select Training Program" ||
            branch === "Select Preferred Branch"
        ) {
            alert("Please fill in all the fields.");
            return;
        }

        // Mobile number validation
        if (!/^[6-9]\d{9}$/.test(mobile)) {
            alert("Please enter a valid 10-digit mobile number.");
            return;
        }

        const whatsappNumber = "918610969661";

        const message =
`Hello SSSA,

I would like to enquire about skating admissions.

Student Name: ${studentName}
Age: ${age}
Parent Name: ${parentName}
Mobile Number: ${mobile}
Training Program: ${program}
Preferred Branch: ${branch}

Please contact me regarding admissions. Thank you!`;

        const whatsappURL =
`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

        window.open(whatsappURL, "_blank");

    });

}


const slides = document.querySelectorAll(".slide");

let currentSlide = 0;

setInterval(() => {

  slides[currentSlide].classList.remove("active");

  currentSlide++;

  if (currentSlide >= slides.length) {
    currentSlide = 0;
  }

  slides[currentSlide].classList.add("active");

}, 3000);

document.addEventListener("DOMContentLoaded", function () {

    const btn = document.getElementById("readMoreBtn");
    const text = document.getElementById("aboutText");

    btn.addEventListener("click", function () {

        if (text.classList.contains("collapsed")) {
            text.classList.remove("collapsed");
            text.classList.add("expanded");
            btn.textContent = "Read Less";
        } else {
            text.classList.remove("expanded");
            text.classList.add("collapsed");
            btn.textContent = "Read More";
        }

    });

});

document.querySelectorAll('.bio-toggle-btn').forEach(button => {

    button.addEventListener('click', function () {

        const bio = this.previousElementSibling;

        if (bio.classList.contains('collapsed')) {

            bio.classList.remove('collapsed');
            bio.classList.add('expanded');
            this.textContent = 'Read Less';

        } else {

            bio.classList.remove('expanded');
            bio.classList.add('collapsed');
            this.textContent = 'Read More';

        }
    });

});

document.querySelectorAll('.leader-bio').forEach(bio => {

    const btn = bio.nextElementSibling;

    if (bio.scrollHeight <= 140) {
        btn.style.display = 'none';
    }

});

document.addEventListener("DOMContentLoaded", () => {

    const container = document.querySelector(".centres-grid");
    const cards = document.querySelectorAll(".centre-card");
    const dots = document.querySelectorAll(".dot");

    // Click on dots
    dots.forEach((dot, index) => {

        dot.addEventListener("click", () => {

            cards[index].scrollIntoView({
                behavior: "smooth",
                inline: "center"
            });

            dots.forEach(d => d.classList.remove("active"));
            dot.classList.add("active");
        });

    });

    // Update active dot while swiping
    container.addEventListener("scroll", () => {

        let current = 0;

        cards.forEach((card, index) => {
            const rect = card.getBoundingClientRect();

            if (rect.left >= 0 && rect.left < window.innerWidth / 2) {
                current = index;
            }
        });

        dots.forEach(d => d.classList.remove("active"));

        if (dots[current]) {
            dots[current].classList.add("active");
        }

    });

});