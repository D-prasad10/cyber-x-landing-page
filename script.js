// --- LOADING SCREEN DISMISSAL ---
window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    loader.style.opacity = '0';
    setTimeout(() => loader.style.display = 'none', 500);
    startTypingEffect();
});

// --- MOBILE NAV HAMBURGER SYSTEM ---
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// --- NAVIGATION BAR STICKY GLOW SCROLL SCROLL ---
window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (window.scrollY > 50) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});

// --- HERO SECTION INTERACTIVE TYPING EFFECT ---
const typingTextElement = document.getElementById('typing-text');
const phrase = "THE FUTURE IS HUMAN. THE FUTURE IS MACHINE.";
let letterIndex = 0;

function startTypingEffect() {
    if (letterIndex < phrase.length) {
        typingTextElement.innerHTML += phrase.charAt(letterIndex);
        letterIndex++;
        setTimeout(startTypingEffect, 60);
    }
}

// --- DYNAMIC BACKGROUND PARTICLE ENGINE ---
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 0.5;
        this.speedX = (Math.random() - 0.5) * 0.5;
        this.speedY = (Math.random() - 0.5) * 0.5;
        this.color = Math.random() > 0.5 ? 'rgba(0, 242, 254, 0.3)' : 'rgba(79, 172, 254, 0.2)';
    }
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.x > canvas.width) this.x = 0;
        if (this.x < 0) this.x = canvas.width;
        if (this.y > canvas.height) this.y = 0;
        if (this.y < 0) this.y = canvas.height;
    }
    draw() {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

function initParticles() {
    particles = [];
    const count = Math.min(80, window.innerWidth / 15);
    for (let i = 0; i < count; i++) {
        particles.push(new Particle());
    }
}
initParticles();

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
        p.update();
        p.draw();
    });
    requestAnimationFrame(animateParticles);
}
animateParticles();

// --- CUSTOM GLOWING INTERACTIVE CURSOR ---
const cursor = document.getElementById('custom-cursor');
document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
});

document.querySelectorAll('a, button, .feature-card, .about-card').forEach(item => {
    item.addEventListener('mouseenter', () => {
        cursor.style.width = '40px';
        cursor.style.height = '40px';
        cursor.style.borderColor = 'var(--neon-purple)';
    });
    item.addEventListener('mouseleave', () => {
        cursor.style.width = '20px';
        cursor.style.height = '20px';
        cursor.style.borderColor = 'var(--neon-cyan)';
    });
});

// --- SCROLL REVEAL ENGINE & STATISTICS COUNTER SYSTEM ---
const revealElements = document.querySelectorAll('.reveal');
const counters = document.querySelectorAll('.counter');
let counterTriggered = false;

const observerOptions = {
    root: null,
    threshold: 0.15,
    rootMargin: '0px'
};

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            
            // Trigger counters specifically when the technology container element reveals
            if (!counterTriggered && (entry.target.id === 'technology' || entry.target.querySelector('.counter'))) {
                triggerCounters();
            }
        }
    });
}, observerOptions);

revealElements.forEach(el => revealObserver.observe(el));

function triggerCounters() {
    counterTriggered = true;
    counters.forEach(counter => {
        const target = parseFloat(counter.getAttribute('data-target'));
        const isDecimal = target % 1 !== 0;
        const duration = 2000; // Animation length in ms
        const stepTime = 30;
        const steps = duration / stepTime;
        const increment = target / steps;
        let current = 0;

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                counter.innerText = isDecimal ? target.toFixed(1) + '%' : formatCounterValue(target) + '+';
                clearInterval(timer);
            } else {
                counter.innerText = isDecimal ? current.toFixed(1) + '%' : formatCounterValue(Math.floor(current));
            }
        }, stepTime);
    });
}

function formatCounterValue(val) {
    if (val >= 1000000) return (val / 1000000).toFixed(0) + 'M';
    return val;
}

// Native event wireframes
const ctaBtn = document.getElementById('cta-btn');
if(ctaBtn) {
    ctaBtn.addEventListener('click', () => {
        alert('System initialization update: Integration sequence queued.');
    });
}