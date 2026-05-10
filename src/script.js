// Initialize Lucide Icons
        lucide.createIcons();

        // Preloader
        window.addEventListener('load', () => {
            setTimeout(() => {
                document.getElementById('preloader').classList.add('hidden');
                initTyping();
            }, 1500);
        });

        // Typing Animation
        const phrases = ['Textile Engineer', 'Innovation Enthusiast', 'Sustainability Advocate', 'Researcher'];
        let phraseIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typingElement = null;

        function initTyping() {
            typingElement = document.getElementById('typingText');
            typeEffect();
        }

        function typeEffect() {
            const currentPhrase = phrases[phraseIndex];
            if (isDeleting) {
                typingElement.textContent = currentPhrase.substring(0, charIndex - 1);
                charIndex--;
            } else {
                typingElement.textContent = currentPhrase.substring(0, charIndex + 1);
                charIndex++;
            }

            let typeSpeed = isDeleting ? 50 : 100;
            if (!isDeleting && charIndex === currentPhrase.length) {
                typeSpeed = 2000;
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                phraseIndex = (phraseIndex + 1) % phrases.length;
                typeSpeed = 500;
            }

            setTimeout(typeEffect, typeSpeed);
        }

        // Mobile Menu
        function toggleMenu() {
            const burger = document.getElementById('burger');
            const menu = document.getElementById('mobMenu');
            burger.classList.toggle('active');
            menu.classList.toggle('open');
            document.body.style.overflow = menu.classList.contains('open') ? 'hidden' : '';
        }

        // Scroll to Top
        function scrollToTop() {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        const scrollTopBtn = document.getElementById('scrollTop');
        window.addEventListener('scroll', () => {
            if (window.scrollY > 500) {
                scrollTopBtn.classList.add('vis');
            } else {
                scrollTopBtn.classList.remove('vis');
            }

            // Navbar background
            const navbar = document.getElementById('navbar');
            if (window.scrollY > 50) {
                navbar.classList.add('glass-s');
            } else {
                navbar.classList.remove('glass-s');
            }
        });

        // Timeline Toggle
        function toggleTimeline(card) {
            const allCards = document.querySelectorAll('.timeline-c');
            allCards.forEach(c => {
                if (c !== card) c.classList.remove('expanded');
            });
            card.classList.toggle('expanded');
        }

        // Scroll Reveal with Intersection Observer
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.1
        };

        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');

                    // Animate progress bars
                    const progressBars = entry.target.querySelectorAll('.prog-b');
                    progressBars.forEach(bar => {
                        const width = bar.getAttribute('data-width');
                        setTimeout(() => {
                            bar.style.width = width + '%';
                        }, 300);
                    });

                    // Animate timeline line
                    const timelineLine = entry.target.querySelector('.timeline-l');
                    if (timelineLine) {
                        gsap.to(timelineLine, { scaleY: 1, duration: 1.5, ease: 'power2.out' });
                    }
                }
            });
        }, observerOptions);

        document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

        // Active Nav Link
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');

        window.addEventListener('scroll', () => {
            let current = '';
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;
                if (scrollY >= sectionTop - 200) {
                    current = section.getAttribute('id');
                }
            });

            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === '#' + current) {
                    link.classList.add('active');
                }
            });
        });

        // Contact Form Validation
        function handleSubmit(e) {
            e.preventDefault();
            const form = e.target;
            const hp = form.querySelector('input[name="website"]');

            // HoneyPot check
            if (hp.value) {
                console.log('Bot detected');
                return false;
            }

            const name = form.querySelector('input[name="name"]');
            const email = form.querySelector('input[name="email"]');
            const subject = form.querySelector('input[name="subject"]');
            const message = form.querySelector('textarea[name="message"]');

            let isValid = true;

            // Validate name
            if (!name.value.trim()) {
                name.classList.add('err');
                name.nextElementSibling.classList.add('vis');
                isValid = false;
            } else {
                name.classList.remove('err');
                name.nextElementSibling.classList.remove('vis');
            }

            // Validate email
            // const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            // if (!emailRegex.test(email.value)) {
            //     email.classList.add('err');
            //     email.nextElementSibling.classList.add('vis');
            //     isValid = false;
            // } else {
            //     email.classList.remove('err');
            //     email.nextElementSibling.classList.remove('vis');
            // }

            // Validate subject
            if (!subject.value.trim()) {
                subject.classList.add('err');
                subject.nextElementSibling.classList.add('vis');
                isValid = false;
            } else {
                subject.classList.remove('err');
                subject.nextElementSibling.classList.remove('vis');
            }

            // Validate message
            if (!message.value.trim()) {
                message.classList.add('err');
                message.nextElementSibling.classList.add('vis');
                isValid = false;
            } else {
                message.classList.remove('err');
                message.nextElementSibling.classList.remove('vis');
            }

            if (isValid) {
                // Show success
                document.getElementById('submitBtn').classList.add('hidden');
                document.getElementById('successMsg').classList.remove('hidden');
                lucide.createIcons();

                // Reset form after delay
                setTimeout(() => {
                    form.reset();
                    document.getElementById('submitBtn').classList.remove('hidden');
                    document.getElementById('successMsg').classList.add('hidden');
                }, 3000);
            }

            return false;
        }

        // Certificate Modal Functions
        function showCert(e) {
            e.stopPropagation();
            const modal = document.getElementById('certModal');
            modal.classList.remove('hidden');
            modal.classList.add('flex');
            document.body.style.overflow = 'hidden';
            lucide.createIcons();
        }

        function closeCertModal(e) {
            if (e.target === e.currentTarget) {
                closeCertModalDirect();
            }
        }

        function closeCertModalDirect() {
            const modal = document.getElementById('certModal');
            modal.classList.add('hidden');
            modal.classList.remove('flex');
            document.body.style.overflow = '';
        }

        // Project Modal Functions
        function showProjModal(e) {
            e.stopPropagation();
            const modal = document.getElementById('projModal');
            modal.classList.remove('hidden');
            modal.classList.add('flex');
            document.body.style.overflow = 'hidden';
            lucide.createIcons();
        }

        function closeProjModal() {
            const modal = document.getElementById('projModal');
            modal.classList.add('hidden');
            modal.classList.remove('flex');
            document.body.style.overflow = '';
        }

        function closeProjModalOuter(e) {
            if (e.target === e.currentTarget) {
                closeProjModal();
            }
        }

        // Close modals with Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                closeCertModalDirect();
                closeProjModal();
            }
        });

        // // Download CV
        // function downloadCV(e) {
        //     e.preventDefault();
        //     alert('CV download functionality will be implemented. Please contact me directly for my complete CV.');
        // }


        // Download CV - Updated function
function downloadCV(e) {
    e.preventDefault();
    
    // Path to your CV file in the assets folder
    const cvPath = 'assets/faiZan.pdf'; // Change this to your actual CV filename
    const cvFileName = 'Faizan_Shahbaz_Anwar_CV.pdf'; // The name for the downloaded file
    
    // Create a temporary anchor element
    const link = document.createElement('a');
    link.href = cvPath;
    link.download = cvFileName;
    
    // Trigger the download
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    // Optional: Show a brief notification
    showDownloadNotification();
}

// Optional: Show a toast notification when download starts
function showDownloadNotification() {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'fixed bottom-8 left-1/2 -translate-x-1/2 z-50 glass rounded-xl px-6 py-3 flex items-center gap-3 shadow-lg border border-white/10 modal-enter';
    notification.innerHTML = `
        <div class="w-8 h-8 rounded-lg bg-green-500/20 flex items-center justify-center">
            <i data-lucide="check-circle" class="w-4 h-4 text-green-400"></i>
        </div>
        <div>
            <p class="text-white font-medium text-sm">Download Started</p>
            <p class="text-slate-400 text-xs">Your CV is being downloaded...</p>
        </div>
        <button onclick="this.parentElement.remove()" class="ml-4 text-slate-500 hover:text-white transition-colors">
            <i data-lucide="x" class="w-4 h-4"></i>
        </button>
    `;
    
    document.body.appendChild(notification);
    lucide.createIcons();
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.style.opacity = '0';
            notification.style.transition = 'opacity 0.3s ease';
            setTimeout(() => {
                if (notification.parentElement) {
                    notification.remove();
                }
            }, 300);
        }
    }, 3000);
}
        // GSAP Animations
        gsap.registerPlugin(ScrollTrigger);

        // Hero animation
        gsap.from('#hero h1', {
            opacity: 0,
            y: 50,
            duration: 1,
            delay: 0.5,
            ease: 'power3.out'
        });

        gsap.from('#hero p', {
            opacity: 0,
            y: 30,
            duration: 1,
            delay: 0.8,
            ease: 'power3.out'
        });

        gsap.from('#hero .btn-p, #hero .btn-s', {
            opacity: 0,
            y: 20,
            duration: 0.8,
            delay: 1.2,
            stagger: 0.2,
            ease: 'power3.out'
        });

        // Smooth scroll for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // Re-initialize icons after dynamic content
        setTimeout(() => {
            lucide.createIcons();
        }, 100);