window.addEventListener('scroll', () => {
    // Calculate how far the user has scrolled in percentage (0 to 1)
    const scrollPercent = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);

    const car = document.getElementById('wedding-car');
    const title = document.getElementById('main-title');

    // 1. Move the car across the screen based on scroll %
    // We move it from -150px (off screen left) to 110% (off screen right)
    car.style.left = (-20 + (scrollPercent * 140)) + '%';

    // 2. Fade the title out as we scroll down
    title.style.opacity = 1 - (scrollPercent * 3);
    
    // 3. Move title up slightly as it fades (Parallax effect)
    title.style.transform = `translateY(-${scrollPercent * 100}px)`;
});