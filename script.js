document.addEventListener('DOMContentLoaded', () => {
    const yesBtn = document.getElementById('yesBtn');
    const noBtn = document.getElementById('noBtn');
    const question = document.querySelector('.question');
    const buttonsContainer = document.querySelector('.buttons');
    const message = document.getElementById('message');
    const container = document.querySelector('.container');
    const floatingElements = document.getElementById('floating-elements');

    let moved = false;

    // "No" Button Interaction - Moves away on hover/click
    const moveNoButton = (e) => {
        // Prevent default click behavior if it happens
        if (e.type === 'click' || e.type === 'touchstart') {
            e.preventDefault();
        }

        if (!moved) {
            // First time moving: set to fixed
            noBtn.style.position = 'fixed';
            moved = true;
        }

        const btnWidth = noBtn.offsetWidth;
        const btnHeight = noBtn.offsetHeight;
        
        // Calculate safe boundaries within the viewport
        // Ensure it doesn't go off-screen
        const maxX = window.innerWidth - btnWidth - 20;
        const maxY = window.innerHeight - btnHeight - 20;

        // Generate random positions
        const randomX = Math.max(10, Math.random() * maxX);
        const randomY = Math.max(10, Math.random() * maxY);

        noBtn.style.left = randomX + 'px';
        noBtn.style.top = randomY + 'px';
        noBtn.style.zIndex = '1000'; // Ensure it's on top
        
        // Add a little wobble animation
        noBtn.animate([
            { transform: 'rotate(0deg)' },
            { transform: 'rotate(-10deg)' },
            { transform: 'rotate(10deg)' },
            { transform: 'rotate(0deg)' }
        ], {
            duration: 200
        });
    };

    noBtn.addEventListener('mouseover', moveNoButton);
    noBtn.addEventListener('click', moveNoButton);
    noBtn.addEventListener('touchstart', moveNoButton); // Better for mobile

    // "Yes" Button Interaction
    yesBtn.addEventListener('click', () => {
        // Hide question and buttons
        question.style.display = 'none';
        buttonsContainer.style.display = 'none';
        
        // Remove the No button entirely
        noBtn.remove();
        
        // Show success message
        message.classList.remove('hidden');
        message.style.display = 'block';
        
        // Fade in message
        setTimeout(() => {
            message.style.opacity = '1';
        }, 50);

        // Add celebrate class for background effects
        document.body.classList.add('celebrate');

        // Trigger effects
        if (typeof confetti === 'function') {
            triggerConfetti();
        }
        startFloatingElements();
    });

    function triggerConfetti() {
        const duration = 5 * 1000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 999 };

        const randomInRange = (min, max) => Math.random() * (max - min) + min;

        const interval = setInterval(function() {
            const timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            const particleCount = 50 * (timeLeft / duration);
            
            confetti(Object.assign({}, defaults, { 
                particleCount,
                origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }
            }));
            confetti(Object.assign({}, defaults, { 
                particleCount,
                origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }
            }));
        }, 250);
        
        // Initial blast
        confetti({
            particleCount: 150,
            spread: 100,
            origin: { y: 0.6 },
            zIndex: 999
        });
    }

    function startFloatingElements() {
        const emojis = ['❤️', '💖', '🎈', '🥰', '🌹', '🎉', '💍', '💘'];
        
        const createFloater = () => {
            const el = document.createElement('div');
            el.classList.add('floater');
            el.innerText = emojis[Math.floor(Math.random() * emojis.length)];
            
            // Random horizontal position
            el.style.left = Math.random() * 95 + 'vw';
            
            // Randomize animation speed and delay slightly
            const duration = Math.random() * 3 + 4; // 4-7s
            el.style.animationDuration = duration + 's';
            el.style.fontSize = (Math.random() * 2 + 1.5) + 'rem';
            
            floatingElements.appendChild(el);

            // Clean up
            setTimeout(() => {
                el.remove();
            }, duration * 1000);
        };

        // Create initial batch
        for(let i=0; i<30; i++) {
            setTimeout(createFloater, Math.random() * 2000);
        }

        // Continuous stream
        const intervalId = setInterval(createFloater, 200);
        
        // Stop after 30 seconds to save resources
        setTimeout(() => clearInterval(intervalId), 30000);
    }
});
