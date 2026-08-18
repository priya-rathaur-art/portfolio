// 3D Background with Three.js
console.log("Script.js loaded - starting initialization");

document.addEventListener('DOMContentLoaded', function() {
    console.log("DOM Content Loaded - initializing...");
    
    // Resilient initialization of Three.js background
    try {
        if (typeof THREE !== 'undefined') {
            initThreeJS();
            animateParticles();
            console.log("Three.js background initialized successfully");
        } else {
            console.warn("Three.js not found - skipping 3D background initialization.");
        }
    } catch (e) {
        console.error("Error during Three.js initialization:", e);
    }

    // Populate galleries
    try {
        populateGalleries();
    } catch (e) {
        console.error("Error during populateGalleries:", e);
    }

    // Initialize contact form handling
    try {
        initForm();
    } catch (e) {
        console.error("Error during initForm:", e);
    }

    // Initialize scroll animation observer
    try {
        initScrollAnimations();
    } catch (e) {
        console.error("Error during initScrollAnimations:", e);
    }

    // Initialize image lightbox popups
    try {
        initLightbox();
    } catch (e) {
        console.error("Error during initLightbox:", e);
    }

    // Initialize portfolio filters
    try {
        initGalleryFilter();
    } catch (e) {
        console.error("Error during initGalleryFilter:", e);
    }

    // Add cursor follower for extra interactivity
    try {
        const cursorFollower = document.createElement('div');
        cursorFollower.className = 'cursor-follower';
        cursorFollower.style.pointerEvents = 'none'; // Ensure it doesn't intercept clicks
        document.body.appendChild(cursorFollower);

        document.addEventListener('mousemove', (e) => {
            cursorFollower.style.left = e.clientX + 'px';
            cursorFollower.style.top = e.clientY + 'px';
        });
    } catch (e) {
        console.error("Error during cursor follower initialization:", e);
    }

    // Add pulse animation to logo for subtle interaction
    try {
        const logo = document.querySelector('.logo h1');
        if (logo) {
            logo.classList.add('pulse');
            console.log("Logo pulse added");
        }
    } catch (e) {
        console.error("Error adding logo pulse:", e);
    }
});

let scene, camera, renderer;
let particles = [];

function initThreeJS() {
    // Scene
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x18181B); // Using design system primary color

    // Camera
    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 30;

    // Renderer
    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    document.getElementById('three-container').appendChild(renderer.domElement);

    // Create particles using design system colors
    const particleGeometry = new THREE.SphereGeometry(0.1, 8, 8);
    const particleMaterial = new THREE.MeshBasicMaterial({
        color: 0xec4899, // Accent color from design system
        transparent: true,
        opacity: 0.8
    });

    for (let i = 0; i < 150; i++) {
        const particle = new THREE.Mesh(particleGeometry, particleMaterial);
        particle.position.set(
            (Math.random() - 0.5) * 100,
            (Math.random() - 0.5) * 100,
            (Math.random() - 0.5) * 100
        );
        particle.velocity = {
            x: (Math.random() - 0.5) * 0.5,
            y: (Math.random() - 0.5) * 0.5,
            z: (Math.random() - 0.5) * 0.5
        };
        scene.add(particle);
        particles.push(particle);
    }

    // Add some larger particles for variety
    const largeParticleGeometry = new THREE.IcosahedronGeometry(0.3, 0);
    const largeParticleMaterial = new THREE.MeshBasicMaterial({
        color: 0x3f3f46, // Secondary color from design system
        transparent: true,
        opacity: 0.6,
        wireframe: true
    });

    for (let i = 0; i < 20; i++) {
        const particle = new THREE.Mesh(largeParticleGeometry, largeParticleMaterial);
        particle.position.set(
            (Math.random() - 0.5) * 150,
            (Math.random() - 0.5) * 150,
            (Math.random() - 0.5) * 150
        );
        particle.rotationSpeed = {
            x: Math.random() * 0.02,
            y: Math.random() * 0.02,
            z: Math.random() * 0.02
        };
        scene.add(particle);
        particles.push(particle);
    }

    // Lights
    const ambientLight = new THREE.AmbientLight(0x404040, 0.5);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.5);
    directionalLight.position.set(10, 20, 10);
    scene.add(directionalLight);

    // Handle window resize
    window.addEventListener('resize', onWindowResize);
}

function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

function animateParticles() {
    requestAnimationFrame(animateParticles);

    // Update particles
    particles.forEach(particle => {
        // Move particles
        particle.position.x += particle.velocity.x;
        particle.position.y += particle.velocity.y;
        particle.position.z += particle.velocity.z;

        // Wrap around
        if (particle.position.x > 50) particle.position.x = -50;
        if (particle.position.x < -50) particle.position.x = 50;
        if (particle.position.y > 50) particle.position.y = -50;
        if (particle.position.y < -50) particle.position.y = 50;
        if (particle.position.z > 50) particle.position.z = -50;
        if (particle.position.z < -50) particle.position.z = 50;

        // Rotate larger particles
        if (particle.rotationSpeed) {
            particle.rotation.x += particle.rotationSpeed.x;
            particle.rotation.y += particle.rotationSpeed.y;
            particle.rotation.z += particle.rotationSpeed.z;
        }
    });

    // Slowly rotate camera
    camera.position.x = Math.sin(Date.now() * 0.0003) * 20;
    camera.position.z = Math.cos(Date.now() * 0.0003) * 20;
    camera.lookAt(0, 0, 0);

    renderer.render(scene, camera);
}

// Populate galleries with actual images
function populateGalleries() {
    console.log("Starting gallery population...");

    // Check DOM elements immediately
    const certificationsGrid = document.getElementById('certifications-grid');
    console.log("Certifications grid element:", certificationsGrid);

    // Populate Certifications Gallery
    if (certificationsGrid) {
        console.log('Certifications grid found:', certificationsGrid);

        // Clear grid
        certificationsGrid.innerHTML = '';

        // Get all image files from the certificates directory (only professional certificates)
        const certImages = [
            'certificate_pot_decoration.jpg',
            'certificate_glass_painting.jpg',
            'certificate_virtuoso_workshop.jpg',
            'certificate_fevicryl_workshop.jpg',
            'certificate_saree_wearing.jpg',
            'certificate_fine_arts_contribution.jpg'
        ];

        const certTitles = {
            'certificate_pot_decoration.jpg': 'Certificate of Participation in Pot Decoration Competition',
            'certificate_glass_painting.jpg': 'Certificate of Participation in Glass Painting Competition',
            'certificate_virtuoso_workshop.jpg': 'Certificate of Participation in Virtuoso Workshop & Exhibition',
            'certificate_fevicryl_workshop.jpg': 'Certificate of Completion in Fevicryl Hobby Ideas Workshop',
            'certificate_saree_wearing.jpg': 'Certificate of Participation in Saree Wearing Competition',
            'certificate_fine_arts_contribution.jpg': 'Certificate of Commendable Contribution in Fine Arts'
        };

        console.log(`Attempting to load ${certImages.length} professional certification images`);

        // Add styled card boxes to certifications grid
        certImages.forEach((imageName, index) => {
            const cardElement = document.createElement('div');
            cardElement.className = 'gallery-item certification-item';

            const imgElement = document.createElement('img');
            imgElement.src = `Professional_Certificates/${imageName}`;
            imgElement.alt = certTitles[imageName] || `Professional Certificate ${index + 1}`;
            imgElement.loading = 'lazy';

            // Add error handling for missing images
            imgElement.onerror = function() {
                console.warn(`Failed to load certification image: Professional_Certificates/${imageName}`);
                this.src = 'images/photo.png'; // Fallback to profile image
                this.alt = 'Certification (Image not available)';
            };

            imgElement.onload = function() {
                console.log(`Loaded certification ${index + 1}: ${imageName}`);
            };

            const overlayElement = document.createElement('div');
            overlayElement.className = 'gallery-overlay certification-overlay';
            
            const titleElement = document.createElement('h3');
            titleElement.textContent = certTitles[imageName] || `Professional Certificate ${index + 1}`;
            
            overlayElement.appendChild(titleElement);
            cardElement.appendChild(imgElement);
            cardElement.appendChild(overlayElement);

            certificationsGrid.appendChild(cardElement);
        });

        console.log(`Certifications grid now has ${certificationsGrid.children.length} boxes`);
    } else {
        console.error('Certifications grid element not found');
    }

    console.log('Gallery population completed');
}
// Form handling
function initForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;
    form.addEventListener('submit', function(e) {
        e.preventDefault();

        // Get form values using element IDs
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;

        // For now, we'll just show an alert and reset the form
        alert(`Thank you ${name}! Your message has been sent. I'll get back to you shortly.`);
        form.reset();
    });
}

// Initialize Scroll Animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
                // Add delay classes based on index
                const allAnimated = document.querySelectorAll('.fade-in-up');
                allAnimated.forEach((el, index) => {
                    el.classList.add(`delay-${((index % 4) + 1)}`);
                });
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe sections and key elements
    document.querySelectorAll('section, .hero-text, .hero-image, .skill-category, .experience-item, .education-item, .gallery-item, .certification-item, .contact-form, .contact-info').forEach(el => {
        observer.observe(el);
    });
}

// Lightbox functionality
function initLightbox() {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxClose = document.querySelector('.lightbox-close');
    const prevBtn = document.getElementById('lightbox-prev');
    const nextBtn = document.getElementById('lightbox-next');

    if (!lightbox || !lightboxImg || !lightboxClose) {
        console.error('Lightbox elements not found');
        return;
    }

    let currentGalleryImages = [];
    let currentImageIndex = -1;

    function updateLightboxImage(index) {
        if (index < 0 || index >= currentGalleryImages.length) return;
        currentImageIndex = index;
        const targetItem = currentGalleryImages[index];
        const img = targetItem.querySelector('img') || targetItem;
        const overlay = targetItem.querySelector('.gallery-overlay, .certification-overlay');
        
        let title = '';
        let desc = '';
        
        if (overlay) {
            title = overlay.querySelector('h3') ? overlay.querySelector('h3').textContent : '';
            desc = overlay.querySelector('p') ? overlay.querySelector('p').textContent : '';
        }

        // Avoid duplication by using the title if available, otherwise alt text
        const captionText = title ? (desc ? title + ' - ' + desc : title) : img.alt;

        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightboxCaption.textContent = captionText;
    }

    // Add click handlers to all gallery items
    document.querySelectorAll('.gallery-item, .certification-item').forEach(item => {
        item.style.cursor = 'pointer';
        item.addEventListener('click', function() {
            // Determine active gallery items based on item category
            const isCertificate = this.classList.contains('certification-item');
            if (isCertificate) {
                currentGalleryImages = Array.from(document.querySelectorAll('.certification-item'));
            } else {
                // Get all visible gallery items (exclude certificates and hidden ones)
                currentGalleryImages = Array.from(document.querySelectorAll('.gallery-item:not(.hidden):not(.certification-item)'));
            }

            currentImageIndex = currentGalleryImages.indexOf(this);
            updateLightboxImage(currentImageIndex);

            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });

    // Close lightbox on close button click
    lightboxClose.addEventListener('click', function(e) {
        e.stopPropagation();
        closeLightbox();
    });

    // Prev button click
    if (prevBtn) {
        prevBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            if (currentGalleryImages.length <= 1) return;
            let prevIndex = currentImageIndex - 1;
            if (prevIndex < 0) prevIndex = currentGalleryImages.length - 1;
            updateLightboxImage(prevIndex);
        });
    }

    // Next button click
    if (nextBtn) {
        nextBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            if (currentGalleryImages.length <= 1) return;
            let nextIndex = currentImageIndex + 1;
            if (nextIndex >= currentGalleryImages.length) nextIndex = 0;
            updateLightboxImage(nextIndex);
        });
    }

    // Close lightbox on background click
    lightbox.addEventListener('click', function(e) {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    // Close lightbox on Escape, navigate on Arrow keys
    document.addEventListener('keydown', function(e) {
        if (lightbox.classList.contains('active')) {
            if (e.key === 'Escape') {
                closeLightbox();
            } else if (e.key === 'ArrowLeft') {
                if (currentGalleryImages.length <= 1) return;
                let prevIndex = currentImageIndex - 1;
                if (prevIndex < 0) prevIndex = currentGalleryImages.length - 1;
                updateLightboxImage(prevIndex);
            } else if (e.key === 'ArrowRight') {
                if (currentGalleryImages.length <= 1) return;
                let nextIndex = currentImageIndex + 1;
                if (nextIndex >= currentGalleryImages.length) nextIndex = 0;
                updateLightboxImage(nextIndex);
            }
        }
    });

    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Gallery filter functionality
function initGalleryFilter() {
    const categoryBtns = document.querySelectorAll('.category-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    const sectionTitles = document.querySelectorAll('.gallery-section-title');

    categoryBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const category = this.getAttribute('data-category');

            // Update active button
            categoryBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');

            // Filter gallery items
            galleryItems.forEach(item => {
                if (category === 'all' || item.getAttribute('data-category') === category) {
                    item.classList.remove('hidden');
                } else {
                    item.classList.add('hidden');
                }
            });

            // Show/hide section titles
            sectionTitles.forEach(title => {
                if (category === 'all' || title.getAttribute('data-section') === category) {
                    title.classList.remove('hidden');
                } else {
                    title.classList.add('hidden');
                }
            });
        });
    });
}