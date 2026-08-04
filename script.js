/**
 * HEY ARUSHI JI ❤️ | A Small Book Of Beautiful Memories
 * Crayon Shin-chan Inspired Playful Friendship JavaScript Engine
 */

document.addEventListener('DOMContentLoaded', () => {
  initToyXylophone();
  initDoodleCanvas();
  initSmoothScroll();
  initScrollObserver();
  initPlayfulTilt();
  initSpiralBookDiary();
  initEmojiFireworks();
});

/* ==========================================================================
   1. TOY XYLOPHONE / HAPPY CARTOON TUNE (Web Audio API)
   ========================================================================== */
function initToyXylophone() {
  const musicToggle = document.getElementById('music-toggle');
  const musicText = musicToggle ? musicToggle.querySelector('.music-text') : null;
  const musicIcon = musicToggle ? musicToggle.querySelector('.music-icon') : null;
  if (!musicToggle) return;

  let audioCtx = null;
  let isPlaying = false;
  let loopInterval = null;

  // Cheerful buoyant major scale frequencies (Toy Xylophone vibe)
  const notes = [523.25, 587.33, 659.25, 698.46, 783.99, 880.00, 1046.50, 1174.66];

  function playXylophoneNote(freq, delay, duration = 0.4) {
    if (!audioCtx || !isPlaying) return;

    setTimeout(() => {
      if (!isPlaying) return;
      
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      const now = audioCtx.currentTime;

      // Triangle wave provides a cheerful, bright chime/glockenspiel tone
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);

      // Crisp xylophone percussive strike
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.2, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start(now);
      osc.stop(now + duration + 0.1);
    }, delay);
  }

  function runHappyMelodyLoop() {
    if (!isPlaying) return;
    
    // Play a bouncy 4-note cheerful arpeggio
    const n1 = notes[Math.floor(Math.random() * notes.length)];
    const n2 = notes[Math.floor(Math.random() * notes.length)];
    const n3 = notes[Math.floor(Math.random() * notes.length)];
    const n4 = notes[Math.floor(Math.random() * notes.length)];

    playXylophoneNote(n1, 0);
    playXylophoneNote(n2, 280);
    playXylophoneNote(n3, 560);
    playXylophoneNote(n4, 840, 0.7);
  }

  musicToggle.addEventListener('click', () => {
    if (!isPlaying) {
      if (!audioCtx) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        audioCtx = new AudioContextClass();
      }
      if (audioCtx.state === 'suspended') {
        audioCtx.resume();
      }

      isPlaying = true;
      musicToggle.classList.add('playing');
      if (musicText) musicText.textContent = "Happy Tune: On";
      if (musicIcon) musicIcon.textContent = "🥳";
      
      runHappyMelodyLoop();
      loopInterval = setInterval(runHappyMelodyLoop, 2600);
    } else {
      isPlaying = false;
      clearInterval(loopInterval);
      musicToggle.classList.remove('playing');
      if (musicText) musicText.textContent = "Happy Tune: Off";
      if (musicIcon) musicIcon.textContent = "🎶";
    }
  });
}

/* ==========================================================================
   2. WELCOME DOODLE CANVAS ENGINE
   ========================================================================== */
function initDoodleCanvas() {
  const canvas = document.getElementById('doodles-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = document.getElementById('welcome').offsetHeight || window.innerHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = document.getElementById('welcome').offsetHeight || window.innerHeight;
  });

  const doodleIcons = ['⭐', '💖', '🌸', '✨', '💛', '🎈', '🍬', '💫'];
  const particles = [];
  const particleCount = width < 600 ? 25 : 55;

  class Doodle {
    constructor() {
      this.reset(true);
    }

    reset(initial = false) {
      this.x = Math.random() * width;
      this.y = initial ? Math.random() * height : height + 30;
      this.size = Math.random() * 20 + 14;
      this.speedY = -(Math.random() * 1.2 + 0.5);
      this.speedX = Math.random() * 1 - 0.5;
      this.angle = Math.random() * 360;
      this.spinSpeed = (Math.random() * 2 - 1) * 1.5;
      this.icon = doodleIcons[Math.floor(Math.random() * doodleIcons.length)];
      this.opacity = Math.random() * 0.7 + 0.3;
    }

    update() {
      this.y += this.speedY;
      this.x += Math.sin(this.y * 0.015) * 0.5 + this.speedX;
      this.angle += this.spinSpeed;

      if (this.y < -40 || this.x < -40 || this.x > width + 40) {
        this.reset();
      }
    }

    draw() {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate((this.angle * Math.PI) / 180);
      ctx.globalAlpha = this.opacity;
      ctx.font = `${this.size}px Fredoka, sans-serif`;
      ctx.fillText(this.icon, -this.size / 2, -this.size / 2);
      ctx.restore();
    }
  }

  for (let i = 0; i < particleCount; i++) {
    particles.push(new Doodle());
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    requestAnimationFrame(animate);
  }

  animate();
}

/* ==========================================================================
   3. SMOOTH SCROLL FOR BUTTONS
   ========================================================================== */
function initSmoothScroll() {
  const openBookBtn = document.getElementById('open-book-btn');
  const timelineSection = document.getElementById('timeline');

  if (openBookBtn && timelineSection) {
    openBookBtn.addEventListener('click', () => {
      timelineSection.scrollIntoView({ behavior: 'smooth' });
    });
  }
}

/* ==========================================================================
   4. SCROLL OBSERVER FOR COMIC PANELS
   ========================================================================== */
function initScrollObserver() {
  const animatedElements = document.querySelectorAll('.fade-on-scroll, .fade-in-element');
  if (!animatedElements.length) return;

  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -70px 0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry, idx) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, (idx % 3) * 100); // Staggered reveal for smoothness
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  animatedElements.forEach(el => observer.observe(el));
}

/* ==========================================================================
   5. PLAYFUL 3D TILT ON CARDS (DESKTOP ONLY)
   ========================================================================== */
function initPlayfulTilt() {
  const items = document.querySelectorAll('.tilt-item');
  if (!items.length || window.innerWidth < 768) return;

  items.forEach(item => {
    item.addEventListener('mousemove', e => {
      const rect = item.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = ((y - centerY) / centerY) * -10;
      const rotateY = ((x - centerX) / centerX) * 10;

      item.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale(1.04)`;
    });

    item.addEventListener('mouseleave', () => {
      // Restore initial angle if it had one from CSS
      item.style.transform = '';
      item.style.transition = 'transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)';
    });

    item.addEventListener('mouseenter', () => {
      item.style.transition = 'none';
    });
  });
}

/* ==========================================================================
   6. SPIRAL MEMORY BOOK & TYPING ENGINE
   ========================================================================== */
function initSpiralBookDiary() {
  const cover = document.getElementById('book-cover');
  const readBtn = document.getElementById('read-memories-btn');
  const pages = document.getElementById('book-pages');
  const outputEl = document.getElementById('typed-diary-text');
  const replayBtn = document.getElementById('replay-typing-btn');
  const closeBtn = document.getElementById('close-book-btn');

  if (!cover || !readBtn || !pages || !outputEl) return;

  const diaryText = `Dear Arushi Ji ❤️

Some moments in life become truly special simply because of the wonderful person you share them with.

From our very first friendly chats to smiling across voice and video calls, every single milestone has brought genuine happiness.

Thank you for being such a bright, amazing part of this story!`;

  let typingTimeout = null;

  function typeText(text, index = 0) {
    if (index === 0) {
      outputEl.textContent = '';
    }

    if (index < text.length) {
      outputEl.textContent += text.charAt(index);
      let delay = 35;
      
      const char = text.charAt(index);
      if (char === ',' || char === '.') delay = 250;
      if (char === '\n') delay = 350;

      typingTimeout = setTimeout(() => typeText(text, index + 1), delay);
    }
  }

  function openDiary() {
    if (typingTimeout) clearTimeout(typingTimeout);
    
    cover.classList.add('opened');
    setTimeout(() => {
      pages.classList.add('active');
      setTimeout(() => typeText(diaryText), 350);
    }, 450);
  }

  function closeDiary() {
    if (typingTimeout) clearTimeout(typingTimeout);
    
    pages.classList.remove('active');
    setTimeout(() => {
      cover.classList.remove('opened');
    }, 300);
  }

  readBtn.addEventListener('click', openDiary);

  if (replayBtn) {
    replayBtn.addEventListener('click', () => {
      if (typingTimeout) clearTimeout(typingTimeout);
      typeText(diaryText, 0);
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', closeDiary);
  }
}

/* ==========================================================================
   7. EMOJI CANDY FIREWORKS (SURPRISE SECTION)
   ========================================================================== */
function initEmojiFireworks() {
  const surpriseSection = document.getElementById('surprise');
  const container = document.getElementById('fireworks-container');
  if (!surpriseSection || !container) return;

  function spawnEmojiBurst(x, y, count = 7) {
    const emojis = ['🌟', '🍬', '🍫', '🌸', '🎉', '💖', '⭐', '😊', '🎈'];
    
    for (let i = 0; i < count; i++) {
      setTimeout(() => {
        const span = document.createElement('span');
        const icon = emojis[Math.floor(Math.random() * emojis.length)];
        
        span.textContent = icon;
        span.style.position = 'absolute';
        span.style.left = `${x + (Math.random() * 60 - 30)}px`;
        span.style.top = `${y + (Math.random() * 60 - 30)}px`;
        span.style.fontSize = `${Math.random() * 1.8 + 1.2}rem`;
        span.style.pointerEvents = 'none';
        span.style.userSelect = 'none';
        span.style.transform = 'translate(-50%, -50%) scale(0)';
        span.style.transition = 'transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 1.1s ease, top 1.1s cubic-bezier(0.25, 1, 0.5, 1)';
        span.style.filter = 'drop-shadow(2px 2px 0px rgba(0,0,0,0.25))';
        
        container.appendChild(span);

        requestAnimationFrame(() => {
          span.style.transform = `translate(-50%, -50%) scale(1.3) rotate(${Math.random() * 80 - 40}deg)`;
          setTimeout(() => {
            span.style.top = `${y - (Math.random() * 150 + 60)}px`;
            span.style.opacity = '0';
            span.style.transform = `translate(-50%, -50%) scale(0.5) rotate(${Math.random() * 180 - 90}deg)`;
            
            setTimeout(() => {
              if (span.parentNode === container) {
                container.removeChild(span);
              }
            }, 1100);
          }, 250);
        });
      }, i * 60);
    }
  }

  // Click handler anywhere in surprise section
  surpriseSection.addEventListener('click', e => {
    const rect = surpriseSection.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    spawnEmojiBurst(x, y, 9);
  });

  // Automatic celebration when scrolling down to surprise section
  const observer = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      const rect = surpriseSection.getBoundingClientRect();
      const centerX = rect.width / 2;
      const centerY = rect.height / 3;
      
      setTimeout(() => spawnEmojiBurst(centerX - 120, centerY, 6), 300);
      setTimeout(() => spawnEmojiBurst(centerX + 120, centerY, 6), 600);
      setTimeout(() => spawnEmojiBurst(centerX, centerY - 40, 8), 900);
      observer.unobserve(surpriseSection);
    }
  }, { threshold: 0.4 });

  observer.observe(surpriseSection);
}
