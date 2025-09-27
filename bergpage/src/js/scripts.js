// Slideshow
const slideshowSlides = document.querySelectorAll('.slide');
let currentSlideIndex = 0;

function showSlideshow(index) {
    slideshowSlides.forEach(slide => slide.classList.remove('active'));
    slideshowSlides[index].classList.add('active');
}

function nextSlideshow() {
    currentSlideIndex = (currentSlideIndex + 1) % slideshowSlides.length;
    showSlideshow(currentSlideIndex);
}

// Change slide every 5 seconds
setInterval(nextSlideshow, 5000);

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Form submission
const form = document.querySelector('.contact-form');
if (form) {
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        alert('Mensagem enviada com sucesso! Entraremos em contato em breve.');
        form.reset();
    });
}

// Animation for About Section
function isElementInViewport(el) {
    if (!el) return false;
    const rect = el.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

function handleScrollAnimations() {
    const aboutImage = document.querySelector('.about-image');
    const aboutContent = document.querySelector('.about-content');
    const certificates = document.querySelectorAll('.certificate');
    const statItems = document.querySelectorAll('.stat-item');
    const statNumbers = document.querySelectorAll('.stat-number');

    if (aboutImage && isElementInViewport(aboutImage)) {
        aboutImage.classList.add('visible');
        if (aboutContent) aboutContent.classList.add('visible');
        
        certificates.forEach((cert, index) => {
            setTimeout(() => {
                cert.classList.add('visible');
            }, index * 200);
        });

        statItems.forEach((stat, index) => {
            if (statNumbers[index]) {
                setTimeout(() => {
                    stat.classList.add('visible');
                    statNumbers[index].classList.add('visible');
                }, index * 200);
            }
        });
    }
}

function showAboutSection() {
    // Seleciona os elementos da seção About
    const aboutImage = document.querySelector('.about-image');
    const aboutContent = document.querySelector('.about-content');

    // Adiciona a classe 'visible' para iniciar a animação
    aboutImage.classList.add('visible');
    aboutContent.classList.add('visible');
}

// Add scroll event listener for animations with throttling
let scrollTimeout;
window.addEventListener('scroll', () => {
    if (!scrollTimeout) {
        scrollTimeout = setTimeout(() => {
            handleScrollAnimations();
            scrollTimeout = null;
        }, 100);
    }
});

// Initial check for animations
document.addEventListener('DOMContentLoaded', () => {
    // Trigger the About section animation on page load
    handleScrollAnimations();
});

// Carrossel de testemunhos
const testimonialSlides = document.querySelectorAll('.testimonial-slide');
let currentTestimonialIndex = 0;
const totalTestimonials = testimonialSlides.length;

function showTestimonial(index) {
    testimonialSlides.forEach((slide, i) => {
        slide.classList.remove('active');
        if (i === index) {
            slide.classList.add('active');
        }
    });
}

function autoRotateTestimonials() {
    if (totalTestimonials > 0) {
        currentTestimonialIndex = (currentTestimonialIndex + 1) % totalTestimonials;
        showTestimonial(currentTestimonialIndex);
    }
}

if (testimonialSlides.length > 0) {
    setInterval(autoRotateTestimonials, 5000);
}

// QRcode-botton
const btnToggler = document.querySelector('.btn-toggler');
const qrcodeModal = document.querySelector('.qrcode-modal');
const overlay = document.querySelector('.overlay');

// Função para abrir e fechar o modal com QR Code
btnToggler.addEventListener('click', () => {
    const isModalVisible = qrcodeModal.style.display === 'block';

    qrcodeModal.style.display = isModalVisible ? 'none' : 'block';
    overlay.style.display = isModalVisible ? 'none' : 'block';

    setTimeout(() => {
        qrcodeModal.style.opacity = isModalVisible ? '0' : '1';
    }, 10);
});

// Função para fechar o modal clicando no fundo (overlay)
overlay.addEventListener('click', () => {
    qrcodeModal.style.display = 'none';
    overlay.style.display = 'none';
    qrcodeModal.style.opacity = '0';
});


//rolar para cima
// Obtenha o botão
const scrollToTopBtn = document.getElementById("scrollToTopBtn");

// Mostra o botão quando o usuário rolar para baixo
window.onscroll = function() {
    if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
        scrollToTopBtn.style.display = "block";
    } else {
        scrollToTopBtn.style.display = "none";
    }
};

// Função para rolar até o topo
scrollToTopBtn.addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
