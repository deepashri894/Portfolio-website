/* ==========================================================================
   DEEPASHREE N.G - PORTFOLIO INTERACTIVE JAVASCRIPT
   ========================================================================== */

// Global state for Algorithm Visualizer
let algoArray = [45, 20, 75, 30, 90, 15, 60, 50];
let isSorting = false;

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize Lucide Icons
  if (window.lucide) {
    lucide.createIcons();
  }

  // 2. Sticky Navbar & ScrollSpy
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      if (navbar) navbar.classList.add('scrolled');
    } else {
      if (navbar) navbar.classList.remove('scrolled');
    }

    let currentSectionId = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSectionId}`) {
        link.classList.add('active');
      }
    });
  });

  // 3. Mobile Navigation Menu Toggle
  const mobileToggle = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      mobileToggle.classList.toggle('active');
      navMenu.classList.toggle('active');
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileToggle.classList.remove('active');
        navMenu.classList.remove('active');
      });
    });
  }

  // 4. Profile Photo Setup & Upload Preview
  const profileImgPreview = document.getElementById('profile-img-preview');
  const profileAvatarPlaceholder = document.getElementById('profile-avatar-placeholder');
  const profileUploadInput = document.getElementById('profile-upload-input');

  if (profileImgPreview) {
    profileImgPreview.src = 'profile.png';
    profileImgPreview.style.display = 'block';
    if (profileAvatarPlaceholder) {
      profileAvatarPlaceholder.style.display = 'none';
    }
  }

  if (profileUploadInput) {
    profileUploadInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = function(event) {
          if (profileImgPreview) {
            profileImgPreview.src = event.target.result;
            profileImgPreview.style.display = 'block';
          }
          if (profileAvatarPlaceholder) {
            profileAvatarPlaceholder.style.display = 'none';
          }
          showToast('Profile photo updated!');
        };
        reader.readAsDataURL(file);
      }
    });
  }

  // 5. Scroll Fade-in Intersection Observer
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        scrollObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  const animatableElements = document.querySelectorAll('.highlight-card, .experience-card, .project-card, .skill-category-card, .edu-card, .cert-card, .contact-method-item');
  animatableElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(25px)';
    el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    scrollObserver.observe(el);
  });

  // Initialize Algorithm Visualizer Canvas & Animated Sky Background
  initAlgoCanvas();
  initSkyParticles();
});

/* ==========================================================================
   ALGORITHM VISUALIZER LOGIC (PROJECT 1 DEMO)
   ========================================================================== */
function initAlgoCanvas() {
  const container = document.getElementById('algo-bars-container');
  if (!container) return;
  
  container.innerHTML = '';
  algoArray.forEach(val => {
    const bar = document.createElement('div');
    bar.className = 'algo-bar';
    bar.style.height = `${val * 1.8}px`;
    bar.innerText = val;
    container.appendChild(bar);
  });
}

function randomizeAlgoArray() {
  if (isSorting) return;
  algoArray = Array.from({ length: 8 }, () => Math.floor(Math.random() * 75) + 15);
  initAlgoCanvas();
  showToast('Array shuffled!');
}

async function startBubbleSort() {
  if (isSorting) return;
  isSorting = true;
  const bars = document.querySelectorAll('.algo-bar');
  const n = algoArray.length;

  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      if (bars[j] && bars[j + 1]) {
        bars[j].classList.add('active');
        bars[j + 1].classList.add('active');

        await new Promise(resolve => setTimeout(resolve, 350));

        if (algoArray[j] > algoArray[j + 1]) {
          let temp = algoArray[j];
          algoArray[j] = algoArray[j + 1];
          algoArray[j + 1] = temp;

          bars[j].style.height = `${algoArray[j] * 1.8}px`;
          bars[j].innerText = algoArray[j];
          bars[j + 1].style.height = `${algoArray[j + 1] * 1.8}px`;
          bars[j + 1].innerText = algoArray[j + 1];
        }

        bars[j].classList.remove('active');
        bars[j + 1].classList.remove('active');
      }
    }
    if (bars[n - i - 1]) bars[n - i - 1].classList.add('sorted');
  }
  if (bars[0]) bars[0].classList.add('sorted');
  isSorting = false;
  showToast('Sorting completed!');
}

/* ==========================================================================
   MODAL CONTROLLER FUNCTIONS (EXPOSED TO WINDOW FOR INLINE ONCLICK)
   ========================================================================== */
window.openAlgoModal = function() {
  const modal = document.getElementById('algo-modal');
  if (modal) {
    modal.classList.add('active');
    initAlgoCanvas();
  }
};

window.openOcrModal = function() {
  const modal = document.getElementById('ocr-modal');
  if (modal) {
    modal.classList.add('active');
  }
};

window.openLinkModal = function(title) {
  const modal = document.getElementById('link-modal');
  const modalHeading = document.getElementById('link-modal-heading');
  const modalText = document.getElementById('link-modal-text');

  if (modal) {
    if (modalHeading) modalHeading.innerText = title;
    if (modalText) {
      modalText.innerText = `The URL for "${title}" is set to a clean placeholder as specified in your resume. You can easily add your exact profile/repository link here!`;
    }
    modal.classList.add('active');
  }
};

window.closeModal = function(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove('active');
  }
};

window.startBubbleSort = startBubbleSort;
window.randomizeAlgoArray = randomizeAlgoArray;

// Close modals when clicking overlay background
document.addEventListener('click', (e) => {
  if (e.target.classList && e.target.classList.contains('modal-overlay')) {
    e.target.classList.remove('active');
  }
});

/* ==========================================================================
   CONTACT FORM & TOAST NOTIFICATION HANDLERS
   ========================================================================== */
window.handleFormSubmit = function(e) {
  e.preventDefault();
  const nameEl = document.getElementById('contact-name');
  const emailEl = document.getElementById('contact-email');

  const name = nameEl ? nameEl.value : '';
  const email = emailEl ? emailEl.value : '';

  if (name && email) {
    showToast(`Thank you, ${name}! Your message has been recorded.`);
    const form = document.getElementById('contact-form');
    if (form) form.reset();
  }
};

window.showToast = function(message) {
  const toast = document.getElementById('toast');
  const toastMessage = document.getElementById('toast-message');

  if (toast && toastMessage) {
    toastMessage.innerText = message;
    toast.classList.add('show');

    setTimeout(() => {
      toast.classList.remove('show');
    }, 3500);
  }
};

/* ==========================================================================
   INTERACTIVE SKY BLUE PARTICLES BACKGROUND SYSTEM
   ========================================================================== */
function initSkyParticles() {
  const canvas = document.getElementById('sky-particles-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  const particles = [];
  const particleCount = Math.min(Math.floor(width / 18), 75);

  const mouse = { x: null, y: null, radius: 140 };

  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  window.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
  });

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  class Particle {
    constructor() {
      this.reset();
    }

    reset() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.size = Math.random() * 2.5 + 1;
      this.speedX = (Math.random() - 0.5) * 0.45;
      this.speedY = -Math.random() * 0.4 - 0.15;
      this.opacity = Math.random() * 0.6 + 0.2;
      this.color = ['#0ea5e9', '#38bdf8', '#06b6d4', '#60a5fa'][Math.floor(Math.random() * 4)];
      this.pulse = Math.random() * 0.02;
    }

    update() {
      this.x += this.speedX;
      this.y += this.speedY;

      // Pulse opacity
      this.opacity += Math.sin(Date.now() * 0.002) * 0.005;

      // Mouse interactivity push
      if (mouse.x !== null && mouse.y !== null) {
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < mouse.radius) {
          const force = (mouse.radius - dist) / mouse.radius;
          const angle = Math.atan2(dy, dx);
          this.x -= Math.cos(angle) * force * 2.5;
          this.y -= Math.sin(angle) * force * 2.5;
        }
      }

      // Wrap boundaries
      if (this.y < -10) this.y = height + 10;
      if (this.x < -10) this.x = width + 10;
      if (this.x > width + 10) this.x = -10;
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.globalAlpha = Math.max(0.1, Math.min(0.8, this.opacity));
      ctx.shadowBlur = 10;
      ctx.shadowColor = this.color;
      ctx.fill();
      ctx.shadowBlur = 0;
    }
  }

  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  function connectParticles() {
    for (let a = 0; a < particles.length; a++) {
      for (let b = a + 1; b < particles.length; b++) {
        const dx = particles[a].x - particles[b].x;
        const dy = particles[a].y - particles[b].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 115) {
          const alpha = (1 - dist / 115) * 0.22;
          ctx.beginPath();
          ctx.strokeStyle = `rgba(14, 165, 233, ${alpha})`;
          ctx.lineWidth = 0.85;
          ctx.moveTo(particles[a].x, particles[a].y);
          ctx.lineTo(particles[b].x, particles[b].y);
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach((p) => {
      p.update();
      p.draw();
    });
    connectParticles();
    requestAnimationFrame(animate);
  }

  animate();
}
