// This script will handle the dynamic loading of fashion images
document.addEventListener('DOMContentLoaded', function() {
    // Path to the fashion images folder
    const fashionImagesPath = '/images/fashion/';
    
    // Try to load images dynamically
    function loadFashionImages() {
        // Get all fashion slide elements
        const fashionSlides = document.querySelectorAll('.fashion-slide');
        
        // Exit if no slides found
        if (!fashionSlides.length) return;
        
        // Try to load images for each slide
        fashionSlides.forEach((slide, index) => {
            // Create image element to test loading
            const img = new Image();
            const imgSrc = `${fashionImagesPath}slide${index + 1}.jpg`;
            
            img.onload = function() {
                // If image loads successfully, set it as background
                slide.style.backgroundImage = `url('${imgSrc}')`;
            };
            
            img.onerror = function() {
                // If loading fails, set fallback gradient background
                console.log(`Fashion image ${imgSrc} failed to load, using fallback`);
                if (index === 0) {
                    slide.style.backgroundImage = 'linear-gradient(to right, #d6ad60, #a0722e)';
                } else if (index === 1) {
                    slide.style.backgroundImage = 'linear-gradient(to right, #b88746, #8d6429)';
                } else {
                    slide.style.backgroundImage = 'linear-gradient(to right, #8d6429, #614114)';
                }
            };
            
            // Start loading the image
            img.src = imgSrc;
        });
    }
    
    // Call the function to load images
    loadFashionImages();
});
