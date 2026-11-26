// Magnetic Cursor Ring (Desktop Fine Pointer Only)
const cursor = document.getElementById('cursor');
const ring = document.getElementById('cursorRing');
let mx = -100, my = -100, rx = -100, ry = -100;

if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  document.addEventListener('mousemove', e => {
    mx = e.clientX;
    my = e.clientY;
    cursor.style.left = mx + 'px';
    cursor.style.top = my + 'px';
  });

  function animateRing() {
    rx += (mx - rx) * 0.14;
    ry += (my - ry) * 0.14;
    ring.style.left = rx + 'px';
    ring.style.top = ry + 'px';
    requestAnimationFrame(animateRing);
  }
  animateRing();

  const hoverTargets = 'a, button, input, textarea, .skill-item, .interest-row, .contact-link, .project-card';
  document.querySelectorAll(hoverTargets).forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.classList.add('hovering');
      ring.classList.add('hovering');
    });
    el.addEventListener('mouseleave', () => {
      cursor.classList.remove('hovering');
      ring.classList.remove('hovering');
    });
  });
}

// Interactive Hero Grid Spotlight
const heroSection = document.getElementById('hero');
const heroGridGlow = document.getElementById('heroGridGlow');

if (heroSection && heroGridGlow) {
  heroSection.addEventListener('mousemove', e => {
    const rect = heroSection.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    heroGridGlow.style.setProperty('--mx', `${x}px`);
    heroGridGlow.style.setProperty('--my', `${y}px`);
  });

  heroSection.addEventListener('mouseleave', () => {
    heroGridGlow.style.opacity = '0';
  });

  heroSection.addEventListener('mouseenter', () => {
    heroGridGlow.style.opacity = '1';
  });
}

// Mobile Navigation Drawer
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileDrawer = document.getElementById('mobileDrawer');

mobileMenuBtn.addEventListener('click', () => {
  mobileDrawer.classList.toggle('open');
});

function closeMobileMenu() {
  mobileDrawer.classList.remove('open');
}

// Scroll Reveal Observer
const observer = new IntersectionObserver(entries => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('visible'), i * 70);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Tech Stack Category Filter
const skillsGrid = document.getElementById('skillsGrid');

document.querySelectorAll('.filter-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    const filter = tab.dataset.filter;

    document.querySelectorAll('.skill-item').forEach(item => {
      if (filter === 'all' || item.dataset.cat.includes(filter)) {
        item.classList.remove('hidden');
      } else {
        item.classList.add('hidden');
      }
    });

    skillsGrid.scrollTo({ left: 0, behavior: 'smooth' });
  });
});

// Horizontal Click-and-Drag + Arrow Navigation for Skills Row
let isDown = false;
let startX = 0;
let scrollStart = 0;

skillsGrid.addEventListener('mousedown', e => {
  isDown = true;
  skillsGrid.classList.add('dragging');
  startX = e.pageX - skillsGrid.offsetLeft;
  scrollStart = skillsGrid.scrollLeft;
});

window.addEventListener('mouseup', () => {
  isDown = false;
  skillsGrid.classList.remove('dragging');
});

skillsGrid.addEventListener('mousemove', e => {
  if (!isDown) return;
  e.preventDefault();
  const x = e.pageX - skillsGrid.offsetLeft;
  const walk = (x - startX) * 1.4;
  skillsGrid.scrollLeft = scrollStart - walk;
});

document.getElementById('skillsPrev').addEventListener('click', () => {
  skillsGrid.scrollBy({ left: -320, behavior: 'smooth' });
});

document.getElementById('skillsNext').addEventListener('click', () => {
  skillsGrid.scrollBy({ left: 320, behavior: 'smooth' });
});

// Project Architecture Modal Data
const projectDetails = {
  carrental: {
    tag: '// 01 — Full-Stack & Time-Series Forecasting',
    title: 'Triple R & A Car Rental',
    liveUrl: 'https://tripleranda.vercel.app/',
    overview: 'A comprehensive vehicle rental and fleet operations platform built to streamline customer onboarding, booking approvals, billing documentation, and fleet capacity planning.',
    highlights: [
      '<strong>Security & Identity Verification:</strong> Role-based JWT authentication paired with customer KYC (Know Your Customer) license and ID document verification.',
      '<strong>Automated Billing & Receipts:</strong> Instant server-side PDF invoice and rental receipt generation upon booking confirmation.',
      '<strong>ARIMA Demand Forecasting:</strong> Python time-series modeling analyzing historical reservation volume to forecast peak rental periods and optimize fleet availability.',
      '<strong>Responsive Fleet Catalog:</strong> Real-time vehicle availability filtering, booking lifecycle tracking, and admin revenue dashboards.'
    ],
    architecture: 'React Frontend ──▶ Express / Node.js API ──▶ MongoDB Atlas\n                        │\n                        ├──▶ JWT Auth & KYC Document Pipeline\n                        ├──▶ Automated PDF Receipt Generator\n                        └──▶ Python ARIMA Forecasting Module'
  },
  retainify: {
    tag: '// 02 — ML & Academic Analytics',
    title: 'Retainify',
    liveUrl: 'https://pe-3-system-deployed-1.onrender.com/',
    overview: 'Retainify helps university faculty and academic advisors identify students at risk of academic attrition before final grades are locked in, combining predictive ML models with actionable intervention workflows.',
    highlights: [
      '<strong>Dual ML Inference Pipeline:</strong> Python FastAPI service running a Random Forest classifier for attrition risk tiering (Low / Moderate / High) alongside Linear Regression for semester GPA forecasting.',
      '<strong>AI-Assisted Academic Advising:</strong> Integrated Gemini AI to synthesize student performance metrics into personalized study and intervention recommendations.',
      '<strong>Automated Alert Workflows:</strong> Connected Brevo transactional email APIs to notify advisors and students when risk thresholds are triggered.',
      '<strong>Full-Stack MERN Dashboard:</strong> Interactive React analytics views backed by Node.js, Express, and MongoDB.'
    ],
    architecture: 'React Client ──▶ Node.js / Express REST API ──▶ MongoDB\n                        │\n                        ├──▶ Python FastAPI ML Service (Random Forest + Linear Regression)\n                        ├──▶ Gemini AI Advisory Engine\n                        └──▶ Brevo Email Alert Service'
  },
  rizzume: {
    tag: '// 03 — Full-Stack & Interactive UI',
    title: 'Rizzume',
    liveUrl: 'https://aet-finals-production.up.railway.app/',
    overview: 'An interactive swipe-based team portfolio and developer matching platform engineered with Java Spring Boot and vanilla JavaScript, turning traditional developer profiles into an engaging, real-time discovery experience.',
    highlights: [
      '<strong>Gesture-Driven Swipe Engine:</strong> Custom touch and pointer physics in vanilla JavaScript enabling smooth card-stack swiping, match triggers, and interactive profile inspection.',
      '<strong>Real-Time Communication &amp; WebRTC:</strong> Integrated instant messaging and peer-to-peer WebRTC video calling for live developer networking.',
      '<strong>QR-Verified Developer Passes &amp; Discovery:</strong> Generates scannable QR digital developer passes alongside city-level location discovery and session-backed profile customization.',
      '<strong>Spring Boot Backend &amp; Cloud Deployment:</strong> RESTful Java Spring Boot architecture deployed on Railway for reliable production hosting.'
    ],
    architecture: 'Client UI (JS + Tailwind CSS) ──▶ Java Spring Boot REST API ──▶ Session & Profile Store\n             │                                  │\n             ├──▶ WebRTC Peer Video & Chat      └──▶ QR Pass Verification Engine\n             └──▶ Railway Cloud Runtime'
  }
};

function openProjectModal(key) {
  const data = projectDetails[key];
  if (!data) return;
  document.getElementById('pmTag').textContent = data.tag;
  document.getElementById('pmTitle').textContent = data.title;
  document.getElementById('pmBody').innerHTML = `
    <p>${data.overview}</p>
    <h4>Key Engineering Highlights</h4>
    <ul>${data.highlights.map(h => `<li>${h}</li>`).join('')}</ul>
    <h4>System Architecture</h4>
    <div class="arch-box">${data.architecture}</div>
    <div style="margin-top: 1.5rem; display: flex; justify-content: flex-end;">
      <a href="${data.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn-primary">Launch Live App ↗</a>
    </div>
  `;
  document.getElementById('projectModal').classList.add('open');
}

function openResumeModal(e) {
  if (e) e.preventDefault();
  document.getElementById('resumeModal').classList.add('open');
}

function closeModal(id) {
  document.getElementById(id).classList.remove('open');
}

// Close Modals on Backdrop Click or ESC Key
document.querySelectorAll('.modal-backdrop').forEach(backdrop => {
  backdrop.addEventListener('click', e => {
    if (e.target === backdrop) backdrop.classList.remove('open');
  });
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-backdrop.open').forEach(m => m.classList.remove('open'));
  }
});

// Validated Contact Form with Mailto Dispatch
function handleFormSubmit(e) {
  e.preventDefault();
  const name = document.getElementById('senderName').value.trim();
  const email = document.getElementById('senderEmail').value.trim();
  const message = document.getElementById('senderMessage').value.trim();
  const note = document.getElementById('form-note');

  if (!name || !email || !message) {
    note.style.color = '#f87171';
    note.textContent = '// Please fill out all fields before sending.';
    return;
  }

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!emailValid) {
    note.style.color = '#f87171';
    note.textContent = '// Please enter a valid email address.';
    return;
  }

  const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
  window.location.href = `mailto:dave.fontelar01@gmail.com?subject=${subject}&body=${body}`;

  note.style.color = '#3b82f6';
  note.textContent = '// Opening your email client to send message to Dave...';
  document.getElementById('contactForm').reset();
  setTimeout(() => { note.textContent = ''; }, 6000);
}