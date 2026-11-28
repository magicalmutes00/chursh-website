(function ($) {
    "use strict";
    
    // Dropdown on mouse hover
    $(document).ready(function () {
        function toggleNavbarMethod() {
            if ($(window).width() > 992) {
                $('.navbar .dropdown').on('mouseover', function () {
                    $('.dropdown-toggle', this).trigger('click');
                }).on('mouseout', function () {
                    $('.dropdown-toggle', this).trigger('click').blur();
                });
            } else {
                $('.navbar .dropdown').off('mouseover').off('mouseout');
            }
        }
        toggleNavbarMethod();
        $(window).resize(toggleNavbarMethod);
    });


    // Date and time picker
    $('.date').datetimepicker({
        format: 'L'
    });
    $('.time').datetimepicker({
        format: 'LT'
    });
    
    
    // Back to top button (with smooth native scrolling fallback)
    $(window).scroll(function () {
        if ($(this).scrollTop() > 300) {
            $('.back-to-top').fadeIn('slow');
        } else {
            $('.back-to-top').fadeOut('slow');
        }
    });
    $('.back-to-top').click(function () {
        $('html, body').animate({scrollTop: 0}, 800, 'easeInOutExpo');
        return false;
    });


    // Price carousel
    $(".price-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 1000,
        margin: 45,
        dots: false,
        loop: true,
        nav : true,
        navText : [
            '<i class="bi bi-arrow-left"></i>',
            '<i class="bi bi-arrow-right"></i>'
        ],
        responsive: {
            0:{
                items:1
            },
            992:{
                items:2
            },
            1200:{
                items:3
            }
        }
    });


    // Team carousel
    $(".team-carousel, .related-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 1000,
        margin: 45,
        dots: false,
        loop: true,
        nav : true,
        navText : [
            '<i class="bi bi-arrow-left"></i>',
            '<i class="bi bi-arrow-right"></i>'
        ],
        responsive: {
            0:{
                items:1
            },
            992:{
                items:2
            }
        }
    });


    // Testimonials carousel
    $(".testimonial-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 1000,
        items: 1,
        dots: true,
        loop: true,
    });
    
})(jQuery);

// Contact form AJAX submission with improved UX
document.addEventListener("DOMContentLoaded", function() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener("submit", function(event) {
            event.preventDefault();
            
            const submitBtn = document.getElementById('submitBtn');
            const formMessage = document.getElementById('formMessage');
            const formData = new FormData(contactForm);
            
            // Disable button during submission
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Sending...';
            formMessage.classList.add('d-none');
            
            fetch(contactForm.action, {
                method: 'POST',
                body: formData,
                headers: {
                    'X-Requested-With': 'XMLHttpRequest'
                }
            })
            .then(response => response.json())
            .then(data => {
                formMessage.classList.remove('d-none', 'alert-success', 'alert-danger');
                
                if (data.success) {
                    formMessage.classList.add('alert-success');
                    formMessage.textContent = data.message;
                    contactForm.reset();
                } else {
                    formMessage.classList.add('alert-danger');
                    formMessage.textContent = data.message || 'An error occurred. Please try again.';
                }
            })
            .catch(error => {
                console.error('Error:', error);
                formMessage.classList.remove('d-none');
                formMessage.classList.add('alert-danger');
                formMessage.textContent = 'Unable to connect to server. Please try again later.';
            })
            .finally(() => {
                submitBtn.disabled = false;
                submitBtn.innerHTML = 'Send Message';
            });
        });
    }
});



/* ---------- UI/UX Enhancements (progressive, no dependencies) ---------- */
(function () {
    "use strict";

    document.addEventListener("DOMContentLoaded", function () {

        // 1. Inject a Back-to-Top button if the page doesn't have one
        if (!document.querySelector('.back-to-top')) {
            var btn = document.createElement('a');
            btn.href = '#';
            btn.className = 'btn btn-lg btn-primary btn-lg-square back-to-top';
            btn.setAttribute('aria-label', 'Back to top');
            btn.innerHTML = '<i class="bi bi-arrow-up"></i>';
            document.body.appendChild(btn);
            btn.addEventListener('click', function (e) {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
            window.addEventListener('scroll', function () {
                btn.style.display = window.scrollY > 300 ? 'block' : 'none';
            }, { passive: true });
        }

        // 2. Lazy-load all images for faster perceived performance
        document.querySelectorAll('img:not([loading])').forEach(function (img) {
            img.setAttribute('loading', 'lazy');
        });

        // 3. Add alt attributes to images that lack them (accessibility)
        document.querySelectorAll('img:not([alt])').forEach(function (img) {
            var name = (img.src.split('/').pop() || 'image').replace(/\.[^.]+$/, '').replace(/[-_]/g, ' ');
            img.setAttribute('alt', name.charAt(0).toUpperCase() + name.slice(1));
        });

        // 4. Scroll-reveal animation on major content sections
        var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (!prefersReduced && 'IntersectionObserver' in window) {
            var targets = document.querySelectorAll('.container-fluid .row > .col-lg-6, .container-fluid .row > .col-lg-5, .container-fluid .row > .col-lg-7, .service-item, .blog-item, .team-item, .card');
            var io = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        io.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.12 });
            targets.forEach(function (el) {
                el.classList.add('reveal');
                io.observe(el);
            });
        }

        // 5. Close mobile navbar after clicking a link (better phone UX)
        document.querySelectorAll('.navbar-nav a.nav-link, .navbar-nav .dropdown-item').forEach(function (link) {
            link.addEventListener('click', function () {
                var collapse = document.getElementById('navbarCollapse');
                if (collapse && collapse.classList.contains('show') && window.innerWidth < 992) {
                    var toggler = document.querySelector('.navbar-toggler');
                    if (toggler) toggler.click();
                }
            });
        });

        // 6. Highlight the current page in the navbar automatically
        var page = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
        document.querySelectorAll('.navbar-nav a[href]').forEach(function (a) {
            var href = (a.getAttribute('href') || '').replace(/^\.\//, '').toLowerCase();
            if (href === page) { a.classList.add('active'); }
        });
    });
})();
