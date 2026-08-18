// Simple test to check if DOMContentLoaded works and paths are correct
console.log("Simple test script loaded");

document.addEventListener('DOMContentLoaded', function() {
    console.log("DOM Content Loaded in simple test");

    // Check if gallery elements exist
    const artGallery = document.getElementById('art-gallery');
    const certGrid = document.getElementById('certifications-grid');

    console.log("Art gallery element:", artGallery);
    console.log("Certifications grid element:", certGrid);

    if (artGallery) {
        console.log("Art gallery found, adding test image");
        artGallery.innerHTML = ''; // Clear any existing content

        // Test with one known image
        const testImg = document.createElement('img');
        testImg.src = 'images/Art/1-Tanjaur_Mural_Paniting-Krishna_Arjuna.jpg';
        testImg.alt = 'Test Image';
        testImg.style.width = '150px';
        testImg.style.height = '150px';
        testImg.style.objectFit = 'cover';

        testImg.onload = function() {
            console.log('Test image loaded successfully');
            artGallery.appendChild(this);
        };

        testImg.onerror = function(e) {
            console.error('Test image failed to load:', e.target.src);
            artGallery.innerHTML = '<p style="color: red;">Failed to load test image</p>';
        };
    } else {
        console.error('Art gallery element NOT found');
    }

    if (certGrid) {
        console.log("Certifications grid found, adding test image");
        certGrid.innerHTML = ''; // Clear any existing content

        // Test with one known image
        const testImg = document.createElement('img');
        testImg.src = 'images/certificates/03f90a1e-35a7-435d-8d76-3eaf3f4064f3.JPG';
        testImg.alt = 'Test Certification';
        testImg.style.width = '150px';
        testImg.style.height = '150px';
        testImg.style.objectFit = 'cover';

        testImg.onload = function() {
            console.log('Test certification image loaded successfully');
            certGrid.appendChild(this);
        };

        testImg.onerror = function(e) {
            console.error('Test certification image failed to load:', e.target.src);
            certGrid.innerHTML = '<p style="color: red;">Failed to load test certification image</p>';
        };
    } else {
        console.error('Certifications grid element NOT found');
    }
});