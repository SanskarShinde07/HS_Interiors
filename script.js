document.addEventListener('DOMContentLoaded', () => {
    
    // --- Phase 1: Preloader Handshake Engine ---
    const preloader = document.getElementById('preloader');
    window.addEventListener('load', () => {
        setTimeout(() => {
            if(preloader) {
                preloader.classList.add('fade-out');
            }
            revealOnScroll();
            animateCounters();
        }, 600);
    });

    // --- Phase 2: Navigation Scroll & Sticky Intersections ---
    const header = document.getElementById('siteHeader');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        const backToTop = document.getElementById('backToTop');
        if (window.scrollY > 600) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });

    // --- Phase 3: Mobile Sidebar Navigation Overlay Toggle ---
    const mobileToggle = document.getElementById('mobileToggle');
    const mainNav = document.getElementById('mainNav');
    const navLinksArray = document.querySelectorAll('.nav-link');

    if(mobileToggle && mainNav) {
        mobileToggle.addEventListener('click', () => {
            mobileToggle.classList.toggle('active');
            mainNav.classList.toggle('active');
            document.body.style.overflow = mainNav.classList.contains('active') ? 'hidden' : '';
        });

        navLinksArray.forEach(link => {
            link.addEventListener('click', () => {
                mobileToggle.classList.remove('active');
                mainNav.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    // --- Phase 4: Native Scroll Reveal System via Intersection Observers ---
    const revealItems = document.querySelectorAll('.scroll-reveal');
    
    const revealOnScroll = () => {
        const observerOptions = {
            root: null,
            threshold: 0.1,
            rootMargin: '0px 0px -40px 0px'
        };

        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if(entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        revealItems.forEach(item => observer.observe(item));
    };

    // --- Phase 5: High-End Automated Statistics Counters ---
    const animateCounters = () => {
        const counters = document.querySelectorAll('.counter-number');
        
        const counterObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if(entry.isIntersecting) {
                    const targetCounter = entry.target;
                    const finalLimit = parseInt(targetCounter.getAttribute('data-target'), 10);
                    let currentCount = 0;
                    const trackingDuration = 2000;
                    const steppingInterval = Math.ceil(finalLimit / (trackingDuration / 16));

                    const clockUpdate = setInterval(() => {
                        currentCount += steppingInterval;
                        if(currentCount >= finalLimit) {
                            targetCounter.textContent = finalLimit;
                            clearInterval(clockUpdate);
                        } else {
                            targetCounter.textContent = currentCount;
                        }
                    }, 16);

                    observer.unobserve(targetCounter);
                }
            });
        }, { threshold: 0.5 });

        counters.forEach(counter => counterObserver.observe(counter));
    };

    // --- Phase 6: Interactive Category Filter Engine ---
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            filterButtons.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');

            const selectedScope = e.target.getAttribute('data-filter');

            galleryItems.forEach(item => {
                const itemCategory = item.getAttribute('data-category');
                if(selectedScope === 'all' || itemCategory === selectedScope) {
                    item.classList.remove('hide');
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 10);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.95)';
                    setTimeout(() => item.classList.add('hide'), 400);
                }
            });
        });
    });

    // --- Phase 7: Localized Immersive Project Lightbox Implementation ---
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCaption = document.getElementById('lightboxCaption');
    const closeLightboxBtn = document.getElementById('lightboxClose');
    const prevLightboxBtn = document.getElementById('lightboxPrev');
    const nextLightboxBtn = document.getElementById('lightboxNext');
    
    let workingActiveGallerySet = [];
    let stateTrackingIndex = 0;

    const initializeLightboxTriggers = () => {
        const structuralWrappers = document.querySelectorAll('.gallery-img-wrapper');
        
        structuralWrappers.forEach((wrapper) => {
            wrapper.addEventListener('click', () => {
                const activeVisibleItems = Array.from(galleryItems).filter(item => !item.classList.contains('hide'));
                workingActiveGallerySet = activeVisibleItems.map(item => {
                    return {
                        src: item.querySelector('.gallery-img').getAttribute('src'),
                        caption: item.querySelector('h4').textContent,
                        cat: item.querySelector('.item-cat').textContent
                    };
                });

                const structuralImgSrc = wrapper.querySelector('.gallery-img').getAttribute('src');
                stateTrackingIndex = workingActiveGallerySet.findIndex(item => item.src === structuralImgSrc);

                launchLightboxMode();
            });
        });
    };

    const launchLightboxMode = () => {
        if(stateTrackingIndex === -1) return;
        const structuralPayload = workingActiveGallerySet[stateTrackingIndex];
        
        lightboxImg.setAttribute('src', structuralPayload.src);
        lightboxCaption.innerHTML = `<span style="color: #d4af37; font-size: 0.8rem; display: block; margin-bottom: 4px; text-transform: uppercase; letter-spacing: 1px;">${structuralPayload.cat}</span>${structuralPayload.caption}`;
        
        lightbox.classList.add('active');
        lightbox.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    };

    const killLightboxMode = () => {
        lightbox.classList.remove('active');
        lightbox.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    };

    const advanceLightboxSlideNext = () => {
        stateTrackingIndex = (stateTrackingIndex + 1) % workingActiveGallerySet.length;
        launchLightboxMode();
    };

    const regressLightboxSlidePrev = () => {
        stateTrackingIndex = (stateTrackingIndex - 1 + workingActiveGallerySet.length) % workingActiveGallerySet.length;
        launchLightboxMode();
    };

    if(lightbox) {
        closeLightboxBtn.addEventListener('click', killLightboxMode);
        nextLightboxBtn.addEventListener('click', advanceLightboxSlideNext);
        prevLightboxBtn.addEventListener('click', regressLightboxSlidePrev);
        
        lightbox.addEventListener('click', (e) => {
            if(e.target === lightbox) killLightboxMode();
        });

        document.addEventListener('keydown', (e) => {
            if (!lightbox.classList.contains('active')) return;
            if (e.key === 'Escape') killLightboxMode();
            if (e.key === 'ArrowRight') advanceLightboxSlideNext();
            if (e.key === 'ArrowLeft') regressLightboxSlidePrev();
        });

        initializeLightboxTriggers();
    }

    // --- Phase 8: Back-To-Top Event Registration ---
    const backToTopBtn = document.getElementById('backToTop');
    if(backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // --- Phase 9: Active Nav Highlighter Engine ---
    const sectionElements = document.querySelectorAll('section[id]');
    
    window.addEventListener('scroll', () => {
        const verticalScrollPosition = window.pageYOffset + 120;
        
        sectionElements.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop;
            const sectionId = section.getAttribute('id');
            
            if (verticalScrollPosition > sectionTop && verticalScrollPosition <= sectionTop + sectionHeight) {
                document.querySelector('.nav-link[href*=' + sectionId + ']')?.classList.add('active');
            } else {
                document.querySelector('.nav-link[href*=' + sectionId + ']')?.classList.remove('active');
            }
        });
    });
});