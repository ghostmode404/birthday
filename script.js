document.addEventListener('DOMContentLoaded', () => {
    const countdownSec = document.getElementById('countdown-section');
    const revealSec = document.getElementById('reveal-section');
    const messageSec = document.getElementById('message-section');
    const startBtn = document.getElementById('start-btn');
    const bgMusic = document.getElementById('bg-music');

    // Timer elements
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');

    // Reveal elements
    const revealTitle = document.getElementById('reveal-title');
    const revealSubtext = document.getElementById('reveal-subtext');
    const bgFrame = document.getElementById('image-frame-bg');

    let countdownInterval;
    let frameInterval;
    let timeLeft = 10; // 10 seconds for demo, can be adjusted

    // Image Frame Setup
    const frames = [];
    const preloadedImages = [];
    for (let i = 1; i <= 59; i++) {
        const num = i.toString().padStart(3, '0');
        const src = `ezgif-frame-${num}.jpg`;
        frames.push(src);

        // Preload
        const img = new Image();
        img.src = src;
        preloadedImages.push(img);
    }

    let currentFrame = 0;
    function cycleFrames() {
        bgFrame.style.backgroundImage = `url('${frames[currentFrame]}')`;
        currentFrame = (currentFrame + 1) % frames.length;
    }

    function updateTimer() {
        const h = Math.floor(timeLeft / 3600);
        const m = Math.floor((timeLeft % 3600) / 60);
        const s = timeLeft % 60;

        hoursEl.textContent = h.toString().padStart(2, '0');
        minutesEl.textContent = m.toString().padStart(2, '0');
        secondsEl.textContent = s.toString().padStart(2, '0');

        if (timeLeft <= 0) {
            clearInterval(countdownInterval);
            launchReveal();
        }
        timeLeft--;
    }

    function launchReveal() {
        // Soft confetti animation
        const duration = 5 * 1000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

        function randomInRange(min, max) {
            return Math.random() * (max - min) + min;
        }

        const interval = setInterval(function () {
            const timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            const particleCount = 50 * (timeLeft / duration);
            confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
            confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
        }, 250);

        // Transition visuals
        // Removed: document.body.style.background = '#000'; 
        countdownSec.style.opacity = '0';
        setTimeout(() => {
            countdownSec.classList.add('hidden');
            revealSec.classList.remove('hidden');
            revealSec.style.opacity = '1';

            // Start background cycling ("GIF")
            frameInterval = setInterval(cycleFrames, 100); // 10 fps

            // Typing Animation
            typeWriter("Happy Birthday, Pretty Lady 💓💓", revealTitle, () => {
                revealSubtext.textContent = "Today isn’t just a date, it’s the day the world got a little more beautiful ✨";
                revealSubtext.classList.add('fade-in');
                messageSec.classList.remove('hidden');
                messageSec.style.opacity = '1';
            });
        }, 1000);
    }

    function typeWriter(text, element, callback) {
        let i = 0;
        element.textContent = '';
        function type() {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                setTimeout(type, 100);
            } else if (callback) {
                callback();
            }
        }
        type();
    }

    startBtn.addEventListener('click', () => {
        startBtn.style.display = 'none';
        bgMusic.volume = 0.3;
        bgMusic.play().catch(e => console.log("Audio play failed", e));

        countdownInterval = setInterval(updateTimer, 1000);
        updateTimer();
    });
});
