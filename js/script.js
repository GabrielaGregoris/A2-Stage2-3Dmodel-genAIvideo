// Scroll-based PNG sequence animation
document.addEventListener('DOMContentLoaded', function() {
    const animationImage = document.getElementById('animation-image');
    const heroSection = document.querySelector('.hero-section');
    const totalFrames = 50; // frame_0000.png to frame_0049
    const animationSpeed = 1.5; // increase value to slow down playback

    if (!animationImage || !heroSection) {
        return;
    }
    
    function updateAnimation() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const heroTop = heroSection.offsetTop;
        const heroHeight = heroSection.offsetHeight;
        const windowHeight = window.innerHeight;
        
        // Calculate scroll progress through hero section (0 to 1)
        const scrollStart = heroTop;
        const scrollEnd = heroTop + heroHeight - windowHeight;
        const rawProgress = Math.max(0, Math.min(1, (scrollTop - scrollStart) / (scrollEnd - scrollStart || 1)));
        const scrollProgress = Math.pow(rawProgress, animationSpeed);
        
        // Map scroll progress to frame number (0 to 49)
        const frameNumber = Math.floor(scrollProgress * (totalFrames - 1));
        const paddedFrame = String(frameNumber).padStart(4, '0');
        
        // Update image source
        animationImage.src = `assets/cake_sequence_png/frame_${paddedFrame}.png`;
    }
    
    // Update on scroll
    window.addEventListener('scroll', updateAnimation);
    
    // Initial update
    updateAnimation();
});




