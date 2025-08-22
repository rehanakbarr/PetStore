// Mobile menu toggle
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Get modal elements
const modal = document.getElementById("productModal");
const modalImage = document.getElementById("modalImage");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const modalPrice = document.getElementById("modalPrice");
const closeBtn = document.querySelector(".close-btn");

// Product Data (can be dynamic in real backend)
const products = [
    {
        title: "Organic Dog Food",
        description: "Nutritious food for strong bones and shiny coats.",
        price: "$25",
        image: "https://images.unsplash.com/photo-1714068691210-073dc52c6c1d?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        title: "Interactive Cat Toy",
        description: "Interactive toy mouse to keep your cat playful.",
        price: "$15",
        image: "https://images.unsplash.com/photo-1585837575652-267c041d77d4?q=80&w=895&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },

    {
        title: "Bird Cage",
        description: "Spacious cage for small birds with perches included.",
        price: "$45",
        image: "https://images.unsplash.com/photo-1718085875421-b8597dab6403?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fG1vZGVybiUyMGJpcmQlMjBjYWdlfGVufDB8fDB8fHww"
    },
    {
        title: "Pet Bed",
        description: "Stylish and comfortable bed for all pets.",
        price: "$30",
        image: "https://images.unsplash.com/photo-1573682127988-f67136e7f12a?q=80&w=874&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    }
];

// Attach click listeners to buttons
document.querySelectorAll(".cta-btn2").forEach((btn, index) => {
    btn.addEventListener("click", () => {
        modal.style.display = "flex";
        modalImage.src = products[index].image;
        modalTitle.textContent = products[index].title;
        modalDescription.textContent = products[index].description;
        modalPrice.textContent = products[index].price;

        // Update Contact Button link
        const contactBtn = document.getElementById("contactBtn");
        contactBtn.href = `mailto:store@example.com?subject=Inquiry about ${encodeURIComponent(products[index].title)}&body=Hello, I am interested in buying the ${(products[index].title)},.Please provide more details.`;

    });
});

// Close modal
closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
});

// Close on outside click
window.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.style.display = "none";
    }
});

const avatars = document.querySelectorAll('.testimonial-avatars img');
const photo = document.getElementById('testimonial-photo');
const quote = document.getElementById('testimonial-quote');
const meta = document.getElementById('testimonial-meta');
const spotlight = document.getElementById('testimonial-spotlight');

let currentIndex = 0;
let autoSlideInterval;

// Update testimonial with fade animation
function updateTestimonial(avatar) {
    avatars.forEach(a => a.classList.remove('active'));
    avatar.classList.add('active');

    // fade out
    spotlight.classList.remove('show');

    setTimeout(() => {
        photo.src = avatar.src;
        quote.textContent = avatar.dataset.quote;
        meta.textContent = avatar.dataset.meta;

        // fade in
        spotlight.classList.add('show');
    }, 150);

    currentIndex = [...avatars].indexOf(avatar);
}

// Auto slide through testimonials
function startAutoSlide() {
    autoSlideInterval = setInterval(() => {
        currentIndex = (currentIndex + 1) % avatars.length;
        updateTestimonial(avatars[currentIndex]);
    }, 2500); // every 4s
}

// Manual click override
avatars.forEach(avatar => {
    avatar.addEventListener('click', () => {
        clearInterval(autoSlideInterval);
        updateTestimonial(avatar);
        startAutoSlide(); // restart auto slide
    });
});

// Init first testimonial
updateTestimonial(avatars[0]);
spotlight.classList.add('show');
startAutoSlide();

// About us Section

// ---------- About Section Interactions ---------- //
document.addEventListener('DOMContentLoaded', function () {
    // timeline / steps
    const aboutSteps = document.querySelectorAll('.about-step');
    const storyTitle = document.getElementById('storyTitle');
    const storyText = document.getElementById('storyText');
    const storyDetail = document.getElementById('storyDetail');

    function setActiveStep(stepBtn) {
        aboutSteps.forEach(s => {
            s.classList.remove('active');
            s.setAttribute('aria-pressed', 'false');
        });
        stepBtn.classList.add('active');
        stepBtn.setAttribute('aria-pressed', 'true');

        // Animate detail fade
        storyDetail.classList.remove('visible');
        setTimeout(() => {
            storyTitle.textContent = stepBtn.dataset.title;
            storyText.textContent = stepBtn.dataset.text;
            storyDetail.classList.add('visible');
        }, 150);
    }

    aboutSteps.forEach(btn => {
        btn.addEventListener('click', () => setActiveStep(btn));
    });

    // ---------- Fun Facts (count up when in view) ----------
    const facts = document.querySelectorAll('.fact .num');
    let factsStarted = false;
    if ('IntersectionObserver' in window && facts.length) {
        const obs = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !factsStarted) {
                    factsStarted = true;
                    facts.forEach(startCounter);
                    observer.disconnect();
                }
            });
        }, { root: null, threshold: 0.45 });
        obs.observe(document.querySelector('#about'));
    } else {
        // fallback: start immediately
        facts.forEach(startCounter);
    }

    function startCounter(elem) {
        const target = +elem.dataset.target || 0;
        const duration = 1400;
        let start = 0;
        const stepTime = Math.max(20, Math.floor(duration / (target || 1)));
        const inc = Math.ceil(target / (duration / stepTime));
        const timer = setInterval(() => {
            start += inc;
            if (start >= target) {
                elem.textContent = target;
                clearInterval(timer);
            } else {
                elem.textContent = start;
            }
        }, stepTime);
    }
});


// CONTACT: mailto-based submit (no backend)
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('c-name').value.trim();
        const email = document.getElementById('c-email').value.trim();
        const topic = document.getElementById('c-topic').value;
        const message = document.getElementById('c-message').value.trim();

        const to = 'hello@petstore.example'; // ← replace with your real inbox
        const subject = `Website inquiry: ${topic} — from ${name}`;
        const body =
            `Hi PetStore,

${message}

—
From: ${name}
Email: ${email}`;

        window.location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

        const feedback = document.getElementById('contact-feedback');
        if (feedback) {
            feedback.textContent = "Opening your email app… If it didn't open, email us at " + to;
        }
    });
}


// Footer: dynamic year
(function(){
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();

// Newsletter pseudo-submit (mailto) — no backend
(function(){
  const form = document.getElementById('newsletter-form');
  if (!form) return;
  form.addEventListener('submit', function(e){
    e.preventDefault();
    const email = document.getElementById('nl-email').value.trim();
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!re.test(email)){ alert('Please enter a valid email.'); return; }
    const to = 'hello@petstore.example'; // ← replace with your inbox
    const subject = 'Newsletter subscribe';
    const body = `Please subscribe this email: ${email}`;
    window.location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
})();

// Back-to-top reveal + smooth scroll
(function(){
  const btn = document.getElementById('backToTop');
  if (!btn) return;
  const onScroll = () => {
    if (window.scrollY > 600) { btn.style.display = 'grid'; }
    else { btn.style.display = 'none'; }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  onScroll();
})();







