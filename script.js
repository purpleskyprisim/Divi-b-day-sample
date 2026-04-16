document.addEventListener('DOMContentLoaded', () => {
    // --- Particles Animation ---
    createParticles();
    
    // --- Intersection Observer for Scroll Animations ---
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));


    // --- Envelope Interaction ---
    const envelopeWrapper = document.getElementById('envelope-wrapper');
    const envelope = document.getElementById('envelope');
    const mainContent = document.getElementById('main-content');
    const cardBtn = document.querySelector('.btn-glow.mt-4');
    let hasExploded = false;

    // We can open it via hover or click
    const openEnvelope = () => {
        if (!hasExploded) {
            envelopeWrapper.classList.add('opened');
            triggerConfetti();
            hasExploded = true;
            
            // Show main content and hide 'hidden' class with opacity transition
            mainContent.classList.remove('hidden');
            // Give layout unhide a tiny bit to process before triggering opacity
            setTimeout(() => {
                mainContent.style.opacity = '1';
                // Trigger observer for first visible elements
                document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));
            }, 50);
        }
    };

    envelopeWrapper.addEventListener('mouseenter', openEnvelope);
    envelope.addEventListener('click', openEnvelope);

    // Handle "See Details" click to skip down smoothly
    cardBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const detailsSection = document.getElementById('details');
        if(detailsSection) {
            detailsSection.scrollIntoView({ behavior: 'smooth' });
        }
    });

    // --- Countdown Timer ---
    // Set to some future date relative to now to always look good for the demo
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 14); // 14 days from now
    targetDate.setHours(19, 0, 0, 0); 
    
    function updateCountdown() {
        const now = new Date().getTime();
        const distance = targetDate.getTime() - now;

        if (distance < 0) return; // Time's up

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        document.getElementById('days').innerText = days < 10 ? '0' + days : days;
        document.getElementById('hours').innerText = hours < 10 ? '0' + hours : hours;
        document.getElementById('mins').innerText = minutes < 10 ? '0' + minutes : minutes;
        document.getElementById('secs').innerText = seconds < 10 ? '0' + seconds : seconds;
    }
    
    setInterval(updateCountdown, 1000);
    updateCountdown();

    // --- Confetti Engine ---
    function triggerConfetti() {
        const end = Date.now() + 2.5 * 1000; // 2.5 seconds burst
        const colors = ['#ff007f', '#00f0ff', '#ffd700', '#9d00ff'];

        (function frame() {
            confetti({
                particleCount: 8,
                angle: 60,
                spread: 70,
                origin: { x: 0, y: 0.8 },
                colors: colors,
                zIndex: 100 // ensure it overlaps everything
            });
            confetti({
                particleCount: 8,
                angle: 120,
                spread: 70,
                origin: { x: 1, y: 0.8 },
                colors: colors,
                zIndex: 100
            });

            if (Date.now() < end) {
                requestAnimationFrame(frame);
            }
        }());
    }

    // --- Wishes Form Submission ---
    const wishForm = document.getElementById('wishForm');
    const wishesContainer = document.querySelector('.wishes-container');

    wishForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = wishForm.querySelector('input');
        const text = input.value.trim();
        
        if(text !== '') {
            const newBubble = document.createElement('div');
            newBubble.className = 'wish-bubble right';
            newBubble.innerHTML = `${text} ✨ - You`;
            
            // Insert just before the form
            wishesContainer.insertBefore(newBubble, wishForm);
            
            // Smoothly scroll to the bottom to show the new wish
            wishesContainer.scrollTo({
                top: wishesContainer.scrollHeight,
                behavior: 'smooth'
            });
            
            input.value = '';
            
            // Mini confetti burst on sending wish
            const rect = wishForm.getBoundingClientRect();
            const originX = (rect.left + rect.width / 2) / window.innerWidth;
            const originY = (rect.top + rect.height / 2) / window.innerHeight;
            
            confetti({
                particleCount: 40,
                spread: 50,
                origin: { x: originX, y: originY },
                colors: ['#00f0ff', '#ff007f']
            });
        }
    });

    // --- RSVP Form Submission ---
    const rsvpForm = document.getElementById('rsvpForm');
    rsvpForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = rsvpForm.querySelector('button');
        const originalText = btn.innerHTML;
        
        btn.innerHTML = '<i class="fas fa-check"></i> RSVP Sent!';
        btn.style.background = 'linear-gradient(45deg, #25d366, #128c7e)';
        btn.style.boxShadow = '0 0 25px rgba(37, 211, 102, 0.6)';
        
        const isAttending = document.querySelector('input[name="attending"]:checked').value === 'yes';

        if (isAttending) {
            confetti({
                particleCount: 150,
                spread: 100,
                startVelocity: 40,
                origin: { y: 0.6 }
            });
        }

        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.style.background = '';
            btn.style.boxShadow = '';
            rsvpForm.reset();
        }, 3500);
    });

    // --- Music Toggle ---
    const musicBtn = document.getElementById('music-toggle');
    let isPlaying = false;
    
    musicBtn.addEventListener('click', () => {
        isPlaying = !isPlaying;
        if(isPlaying) {
            musicBtn.innerHTML = '<i class="fas fa-volume-up"></i>';
            musicBtn.style.color = '#ff007f';
            musicBtn.style.textShadow = '0 0 15px rgba(255, 0, 127, 0.8)';
            musicBtn.style.background = 'rgba(255, 0, 127, 0.1)';
            // Simulate music play with slight bouncing
            musicBtn.style.animation = 'pulseText 1s infinite alternate';
        } else {
            musicBtn.innerHTML = '<i class="fas fa-music"></i>';
            musicBtn.style.color = 'var(--accent-blue)';
            musicBtn.style.textShadow = 'none';
            musicBtn.style.background = 'var(--glass-bg)';
            musicBtn.style.animation = 'none';
        }
    });

    // --- Helper: Create Background Particles ---
    function createParticles() {
        const container = document.getElementById('particles-container');
        // Less particles on smaller screens to keep performance high
        const count = window.innerWidth < 768 ? 15 : 25;
        
        const colors = [
            'radial-gradient(circle, rgba(255,0,127,0.5) 0%, transparent 70%)',
            'radial-gradient(circle, rgba(0,240,255,0.5) 0%, transparent 70%)',
            'radial-gradient(circle, rgba(157,0,255,0.5) 0%, transparent 70%)',
            'radial-gradient(circle, rgba(255,215,0,0.5) 0%, transparent 70%)'
        ];

        for(let i=0; i<count; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            
            // Random properties
            const size = Math.random() * 100 + 30; // 30px to 130px
            const x = Math.random() * 100;
            const y = Math.random() * 100;
            const duration = Math.random() * 15 + 15; // 15s to 30s
            const delay = Math.random() * -20; // Negative delay so they are already moving
            
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            particle.style.left = `${x}vw`;
            particle.style.top = `${y}vh`;
            particle.style.animationDuration = `${duration}s`;
            particle.style.animationDelay = `${delay}s`;
            
            particle.style.background = colors[Math.floor(Math.random() * colors.length)];
            
            container.appendChild(particle);
        }
    }
});
