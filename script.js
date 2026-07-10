document.addEventListener('DOMContentLoaded', () => {
    
    const body = document.body;
    const windowWidth = window.innerWidth;
    
    // --- 1. Weather Setup (Rain & Particles) ---
    const rainLayer = document.getElementById('rain-layer');
    const particlesLayer = document.getElementById('particles-layer');

    // Create elegant minimal rain
    const rainDropsCount = 40;
    for (let i = 0; i < rainDropsCount; i++) {
        const drop = document.createElement('div');
        drop.classList.add('drop');
        drop.style.left = `${Math.random() * 100}vw`;
        drop.style.animationDuration = `${Math.random() * 0.8 + 0.6}s`;
        drop.style.animationDelay = `${Math.random() * 2}s`;
        drop.style.opacity = Math.random() * 0.3 + 0.1;
        rainLayer.appendChild(drop);
    }

    // Create sun particles (Ghibli dust)
    const particleCount = 30;
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        const size = Math.random() * 4 + 2;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${Math.random() * 100}vw`;
        particle.style.top = `${Math.random() * 100}vh`;
        particle.style.setProperty('--duration', `${Math.random() * 4 + 3}s`);
        particle.style.animationDelay = `${Math.random() * 5}s`;
        particlesLayer.appendChild(particle);
    }

    // --- 2. Intersection Observer (Fade Animations) ---
    function initScrollAnimations() {
        const fadeElements = document.querySelectorAll('.fade-up');
        
        const observer = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15, rootMargin: "0px 0px -50px 0px" });

        fadeElements.forEach(el => observer.observe(el));
    }
    
    // Initialize immediately to track elements when scrolled
    initScrollAnimations();

    // --- 3. Journey Transition Logic ---
    const beginBtn = document.getElementById('begin-journey-btn');
    const introPanel = document.querySelector('.intro-panel');
    const firstSection = document.getElementById('first-flower');

    beginBtn.addEventListener('click', () => {
        // Change weather theme
        body.classList.add('sunny');
        
        // Fade layers
        rainLayer.style.opacity = '0';
        setTimeout(() => {
            particlesLayer.style.opacity = '1';
        }, 1000);

        // Hide opening text
        introPanel.classList.add('fade-out');

        // Unlock scrolling
        body.classList.remove('locked-scroll');
        
        // Smooth scroll to first story element after short delay
        setTimeout(() => {
            const yOffset = -50; 
            const y = firstSection.getBoundingClientRect().top + window.pageYOffset + yOffset;
            window.scrollTo({ top: y, behavior: 'smooth' });
        }, 800);
    });

    // --- 4. Butterfly Garden Generator ---
    const butterflyContainer = document.getElementById('butterfly-container');
    const bMessageContainer = document.getElementById('butterfly-message');
    const bMessageText = document.getElementById('b-msg-text');
    
    const butterflyMessages = [
        "You are stronger than you know.",
        "Every day is a gentle new beginning.",
        "Resting is a vital part of growing.",
        "Your light is resting, never gone.",
        "Take a deep breath. You are doing wonderfully."
    ];

    const butterflyPositions = [
        { left: '15%', top: '20%', delay: '0s' },
        { left: '45%', top: '65%', delay: '1.2s' },
        { left: '75%', top: '25%', delay: '0.5s' },
        { left: '85%', top: '70%', delay: '2s' },
        { left: '25%', top: '80%', delay: '0.8s' }
    ];

    const butterflySVG = `
        <svg class="premium-butterfly" viewBox="0 0 100 100">
            <path class="wing wing-left" d="M 50 50 C 30 10 10 30 45 45 C 20 60 40 90 50 50 Z"/>
            <path class="wing wing-right" d="M 50 50 C 70 10 90 30 55 45 C 80 60 60 90 50 50 Z"/>
            <rect x="48.5" y="35" width="3" height="30" rx="1.5" fill="#5a4c3f"/>
        </svg>
    `;

    butterflyPositions.forEach((pos, index) => {
        const wrapper = document.createElement('div');
        wrapper.style.position = 'absolute';
        wrapper.style.left = pos.left;
        wrapper.style.top = pos.top;
        wrapper.style.animationDelay = pos.delay;
        wrapper.innerHTML = butterflySVG;

        const b = wrapper.firstElementChild;
        b.style.animationDelay = pos.delay;

        b.addEventListener('click', () => {
            bMessageText.textContent = butterflyMessages[index];
            bMessageContainer.classList.add('show');
            
            b.style.transform = 'scale(1.3) translateY(-10px)';
            setTimeout(() => b.style.transform = '', 600);

            clearTimeout(b.msgTimeout);
            b.msgTimeout = setTimeout(() => {
                bMessageContainer.classList.remove('show');
            }, 4000);
        });

        butterflyContainer.appendChild(wrapper);
    });

    // --- 5. Memory Tree Logic ---
    const leavesContainer = document.getElementById('leaves-container');
    const lMessageContainer = document.getElementById('leaf-message');
    const lMessageText = document.getElementById('l-msg-text');

    const treeAppreciations = [
        "Your gentle soul",
        "Your contagious laugh",
        "How you care for others",
        "Your incredible resilience",
        "Your endless kindness",
        "Your creative spirit",
        "The warmth you bring"
    ];

    // Hand-picked coordinates to align with the SVG branches (200x250 grid)
    const leafCoords = [
        { x: 90, y: 70 }, { x: 110, y: 50 }, { x: 40, y: 80 },
        { x: 60, y: 120 }, { x: 140, y: 80 }, { x: 160, y: 50 },
        { x: 130, y: 30 }
    ];

    treeAppreciations.forEach((text, i) => {
        const leaf = document.createElement('div');
        leaf.className = 'tree-leaf';
        leaf.style.left = `${leafCoords[i].x}px`;
        leaf.style.top = `${leafCoords[i].y}px`;
        leaf.style.animationDelay = `${Math.random() * 2}s`;

        leaf.addEventListener('click', () => {
            // Reset others
            document.querySelectorAll('.tree-leaf').forEach(l => l.classList.remove('active'));
            leaf.classList.add('active');

            lMessageText.textContent = text;
            lMessageContainer.classList.add('show');

            clearTimeout(leaf.msgTimeout);
            leaf.msgTimeout = setTimeout(() => {
                lMessageContainer.classList.remove('show');
                leaf.classList.remove('active');
            }, 3000);
        });

        leavesContainer.appendChild(leaf);
    });

    // --- 6. Generate Elegant Sunflowers ---
    const sfRow = document.querySelector('.sunflower-row');
    const sfSVG = `
        <svg class="sunflower-svg" viewBox="0 0 100 150">
            <path d="M 50 150 Q 55 100 50 50" fill="none" stroke="#8c9e82" stroke-width="2"/>
            <path d="M 50 100 Q 70 85 75 110 Q 60 115 50 100" fill="#a3b19b"/>
            <!-- Petals -->
            <g transform="translate(50, 50)">
                ${Array.from({length: 12}).map((_, i) => 
                    `<ellipse cx="0" cy="-18" rx="4" ry="12" fill="#eecf84" transform="rotate(${i * 30})" />`
                ).join('')}
                <circle cx="0" cy="0" r="10" fill="#6d5843"/>
            </g>
        </svg>
    `;

    for(let i=0; i<3; i++) {
        sfRow.insertAdjacentHTML('beforeend', sfSVG);
    }
});