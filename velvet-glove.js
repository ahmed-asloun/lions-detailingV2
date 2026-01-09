// ===================================
// MOBILE MENU FUNCTIONALITY
// ===================================

const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const mobileMenu = document.querySelector('.mobile-menu');

mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');
});

const mobileLinks = document.querySelectorAll('.mobile-menu-links a');
mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
    });
});

// ===================================
// TESTIMONIAL SLIDER
// ===================================

const track = document.querySelector('.testimonial-track');
const slides = Array.from(document.querySelectorAll('.testimonial-card'));
const nav = document.querySelector('.testimonial-nav');

let currentSlide = 0;
let slideWidth = 0;
let dots = [];
let slideInterval;

if (track && slides.length && nav) {
  // Build dots dynamically (1 dot per review)
  nav.innerHTML = '';
  slides.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.className = 'testimonial-dot' + (i === 0 ? ' active' : '');
    dot.addEventListener('click', () => moveToSlide(i));
    nav.appendChild(dot);
  });
  dots = Array.from(nav.querySelectorAll('.testimonial-dot'));

  const setSlidePositions = () => {
    slideWidth = slides[0].getBoundingClientRect().width;
    slides.forEach((slide, index) => {
      slide.style.left = `${slideWidth * index}px`;
    });
    // Keep the current slide aligned after resize
    track.style.transform = `translateX(-${slideWidth * currentSlide}px)`;
  };

  const moveToSlide = (index) => {
    currentSlide = (index + slides.length) % slides.length;
    track.style.transform = `translateX(-${slideWidth * currentSlide}px)`;

    dots.forEach(dot => dot.classList.remove('active'));
    if (dots[currentSlide]) dots[currentSlide].classList.add('active');
  };

  const startAutoplay = () => {
    clearInterval(slideInterval);
    slideInterval = setInterval(() => {
      moveToSlide(currentSlide + 1);
    }, 5000);
  };

  // Initial layout
  setSlidePositions();
  startAutoplay();

  // Pause on hover
  track.addEventListener('mouseenter', () => clearInterval(slideInterval));
  track.addEventListener('mouseleave', startAutoplay);

  // Recalc on resize
  window.addEventListener('resize', setSlidePositions);
}


// ===================================
// FAQ ACCORDION
// ===================================

const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');

    question.addEventListener('click', () => {
        faqItems.forEach(otherItem => {
            if (otherItem !== item) {
                otherItem.classList.remove('active');
            }
        });

        item.classList.toggle('active');
    });
});

// ===================================
// BACK TO TOP BUTTON
// ===================================

const backToTop = document.querySelector('.back-to-top');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        backToTop.classList.add('visible');
    } else {
        backToTop.classList.remove('visible');
    }
});

backToTop.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ===================================
// SMOOTH SCROLLING FOR ANCHOR LINKS
// ===================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();

        const targetId = this.getAttribute('href');
        if (targetId === '#') return;

        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// ===================================
// SCROLL ANIMATIONS
// ===================================

const animateOnScroll = () => {
    const elements = document.querySelectorAll('.scroll-animate, .scroll-animate-left, .scroll-animate-right, .scroll-animate-scale');

    elements.forEach(element => {
        const elementPosition = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;

        if (elementPosition < windowHeight - 100) {
            element.classList.add('animate-show');
        }
    });
};

window.addEventListener('load', animateOnScroll);
window.addEventListener('scroll', animateOnScroll);

// ===================================
// PACKAGE SELECTION
// ===================================

function selectPackage(packageName) {
    document.getElementById('message').value = `I'm interested in the ${packageName}. Please contact me to schedule an appointment.`;

    document.querySelector('#contact').scrollIntoView({
        behavior: 'smooth'
    });
}

// ===================================
// CONTACT FORM SUBMISSION (GOOGLE FORMS)
// ===================================

// Contact form submission functionality
function initContactForm() {
    const contactForm = document.getElementById("contactForm");
    if (contactForm) {
        contactForm.addEventListener("submit", (event) => {
            event.preventDefault();

            const name = encodeURIComponent(document.getElementById("name").value);
            const email = encodeURIComponent(document.getElementById("email").value);
            const phone = encodeURIComponent(document.getElementById("phone").value || "");
            const company = encodeURIComponent(document.getElementById("vehicle").value || "");
            const message = encodeURIComponent(document.getElementById("message").value);

            // Replace entry.X with your Google Form field entry IDs
            const googleFormURL = `https://docs.google.com/forms/d/e/1FAIpQLSdMo4hVRjiz-WDl9YVBr_9jEdNUXMYEWy8MMKUcLM383st8og/formResponse?usp=pp_url&entry.1122505124=${name}&entry.1811852338=${email}&entry.1985023103=${phone}&entry.976276727=${vehicle}&entry.1226935710=${message}`;

            fetch(googleFormURL, {
                method: "GET",
                mode: "no-cors",
            })
            .then(() => {
                window.location.href = 'thank-you.html?from=form';
            })
            .catch(() => {
                alert("Error submitting form. Please try again.");
            });
        });
    }
}
// Run after DOM is ready
window.addEventListener("DOMContentLoaded", initContactForm);



// ===================================
// GALLERY LIGHTBOX
// ===================================

const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');

const galleryImgs = Array.from(document.querySelectorAll('img[data-lightbox="gallery"]'));
let lightboxIndex = 0;

function openLightbox(index) {
  lightboxIndex = index;

  const img = galleryImgs[lightboxIndex];
  lightboxImg.src = img.src;
  lightboxImg.alt = img.alt || 'Gallery image';
  lightboxCaption.textContent = img.alt || '';

  lightbox.classList.add('is-open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.classList.remove('is-open');
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  lightboxImg.src = '';
}

function showPrev() {
  lightboxIndex = (lightboxIndex - 1 + galleryImgs.length) % galleryImgs.length;
  openLightbox(lightboxIndex);
}

function showNext() {
  lightboxIndex = (lightboxIndex + 1) % galleryImgs.length;
  openLightbox(lightboxIndex);
}

// Open on click
galleryImgs.forEach((img, index) => {
  img.style.cursor = 'zoom-in';
  img.addEventListener('click', () => openLightbox(index));
});

// Close handlers
lightbox.querySelectorAll('[data-lightbox-close]').forEach(el => {
  el.addEventListener('click', closeLightbox);
});

// Nav buttons
const prevBtn = lightbox.querySelector('.lightbox__nav--prev');
const nextBtn = lightbox.querySelector('.lightbox__nav--next');

prevBtn.addEventListener('click', showPrev);
nextBtn.addEventListener('click', showNext);

// Keyboard controls
document.addEventListener('keydown', (e) => {
  if (!lightbox.classList.contains('is-open')) return;

  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') showPrev();
  if (e.key === 'ArrowRight') showNext();
});

// Form submission handling
const starterForm = document.getElementById('starter-order-form');

if (starterForm) {
  starterForm.addEventListener('submit', function (e) {
    e.preventDefault();
    handleFormSubmission(this);
  });
}

// Form submission handler
function handleFormSubmission(form) {
    const submitButton = form.querySelector('button[type="submit"]');
    const originalText = submitButton.innerHTML;
    
    // Show loading state
    submitButton.classList.add('btn-loading');
    submitButton.disabled = true;
    
    // Simulate form processing (replace with actual form submission logic)
    setTimeout(() => {
        // Reset button state
        submitButton.classList.remove('btn-loading');
        submitButton.disabled = false;
        submitButton.innerHTML = originalText;
        
        // Show success message (you can customize this)
        showSuccessMessage();
        
        // Reset form
        form.reset();
    }, 2000);
}