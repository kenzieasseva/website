document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. BANNER AUTO SLIDER (SETIAP 3 DETIK) ---
    const bannerSlides = document.querySelectorAll('.slider .slide');
    let currentBannerIndex = 0;

    function startBannerSlider() {
        if (bannerSlides.length > 0) {
            setInterval(() => {
                bannerSlides[currentBannerIndex].classList.remove('active');
                currentBannerIndex = (currentBannerIndex + 1) % bannerSlides.length;
                bannerSlides[currentBannerIndex].classList.add('active');
            }, 3000);
        }
    }

    // --- 2. CATEGORY SLIDER (LOGIKA GESER MANUAL) ---
    const catTrack = document.getElementById('catTrack');
    const catNext = document.getElementById('catNext');
    const catPrev = document.getElementById('catPrev');
    let catPositionIndex = 0;

    function moveCategorySlider() {
        if (!catTrack) return;
        const firstItem = document.querySelector('.cat-item');
        if (firstItem) {
            const itemWidth = firstItem.offsetWidth + 20; // 20px adalah gap
            catTrack.style.transform = `translateX(-${catPositionIndex * itemWidth}px)`;
        }
    }

    if (catNext && catPrev) {
        catNext.addEventListener('click', () => {
            const items = document.querySelectorAll('.cat-item');
            const visibleItems = window.innerWidth <= 768 ? 3 : 5;
            
            if (catPositionIndex < items.length - visibleItems) {
                catPositionIndex++;
            } else {
                catPositionIndex = 0; 
            }
            moveCategorySlider();
        });

        catPrev.addEventListener('click', () => {
            if (catPositionIndex > 0) {
                catPositionIndex--;
            } else {
                const items = document.querySelectorAll('.cat-item');
                const visibleItems = window.innerWidth <= 768 ? 3 : 5;
                catPositionIndex = items.length - visibleItems;
            }
            moveCategorySlider();
        });
    }

    // --- 3. FITUR BARU: DARK MODE TOGGLE ---
    const darkModeToggle = document.getElementById('darkModeToggle');
    const body = document.body;

    // Cek Local Storage saat dimuat
    if (localStorage.getItem('theme') === 'dark') {
        body.classList.add('dark-mode');
        if(darkModeToggle) darkModeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }

    if(darkModeToggle) {
        darkModeToggle.addEventListener('click', () => {
            body.classList.toggle('dark-mode');
            
            if (body.classList.contains('dark-mode')) {
                localStorage.setItem('theme', 'dark');
                darkModeToggle.innerHTML = '<i class="fas fa-sun"></i>';
            } else {
                localStorage.setItem('theme', 'light');
                darkModeToggle.innerHTML = '<i class="fas fa-moon"></i>';
            }
        });
    }

    // --- 4. FITUR BARU: BACK TO TOP BUTTON ---
    const backToTopBtn = document.getElementById('backToTop');
    
    if(backToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                backToTopBtn.style.display = 'block';
            } else {
                backToTopBtn.style.display = 'none';
            }
        });

        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // --- INISIALISASI ---
    startBannerSlider();
    
    window.addEventListener('resize', () => {
        catPositionIndex = 0;
        moveCategorySlider();
    });
});