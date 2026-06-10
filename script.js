/* ════════════════════════════════════════════════
   SWASTIK HOMES — script.js
   ════════════════════════════════════════════════ */

/* ── Navbar scroll effect ── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 55);
}, { passive: true });

/* ── Hamburger / Mobile menu ── */
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
  // Animate bars
  const bars = hamburger.querySelectorAll('span');
  if (mobileMenu.classList.contains('open')) {
    bars[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    bars[1].style.opacity   = '0';
    bars[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
  } else {
    bars[0].style.transform = '';
    bars[1].style.opacity   = '';
    bars[2].style.transform = '';
  }
});

function closeMobile() {
  mobileMenu.classList.remove('open');
  const bars = hamburger.querySelectorAll('span');
  bars[0].style.transform = '';
  bars[1].style.opacity   = '';
  bars[2].style.transform = '';
}

/* ── Hero slideshow ── */
let currentSlide = 0;
const slides     = document.querySelectorAll('.slide');
const slideDots  = document.querySelectorAll('.sdot');

function goSlide(index) {
  slides[currentSlide].classList.remove('active');
  slideDots[currentSlide].classList.remove('active');
  currentSlide = index;
  slides[currentSlide].classList.add('active');
  slideDots[currentSlide].classList.add('active');
}

setInterval(() => {
  goSlide((currentSlide + 1) % slides.length);
}, 5000);

/* ── Search tabs ── */
function setTab(btn, label) {
  document.querySelectorAll('.stab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
}

/* ── BHK chip selector ── */
function selectChip(btn) {
  document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
  btn.classList.add('active');
}

/* ── Testimonial switcher ── */
const testiData = [
  {
    text:   "Swastik Homes made our first purchase completely effortless. Mr. Manoj's guidance was genuine and transparent — no pressure, just honest expertise. Couldn't have done it without them.",
    name:   "Rahul Sharma",
    role:   "Homebuyer · Vaishali Nagar",
    initials: "RS"
  },
  {
    text:   "I have closed three investment deals through Swastik Homes. Their knowledge of Jaipur's micro-markets is truly exceptional. Every property has given excellent returns.",
    name:   "Priya Agarwal",
    role:   "Property Investor · Jaipur",
    initials: "PA"
  },
  {
    text:   "As an NRI I was nervous about buying remotely. Swastik Homes managed everything — legal verification, loan, registration — with full transparency. Delivered exactly as promised.",
    name:   "Vikash Joshi",
    role:   "NRI Buyer · Dubai",
    initials: "VJ"
  },
  {
    text:   "We found our dream home within budget thanks to the Swastik team. They were patient, available and never pushy. Felt like working with family.",
    name:   "Sunita Meena",
    role:   "2 BHK Buyer · Mansarovar",
    initials: "SM"
  }
];

let activeTestiIndex = 0;

function setTesti(index) {
  activeTestiIndex = index;

  // Update big quote
  const blockquote   = document.getElementById('testiText');
  const testiName    = document.getElementById('testiName');
  const testiRole    = document.getElementById('testiRole');
  const testiAvatar  = document.getElementById('testiAvatar');

  blockquote.style.opacity  = '0';
  setTimeout(() => {
    blockquote.textContent      = testiData[index].text;
    testiName.textContent       = testiData[index].name;
    testiRole.textContent       = testiData[index].role;
    testiAvatar.textContent     = testiData[index].initials;
    blockquote.style.opacity  = '1';
  }, 200);

  // Update card active state
  document.querySelectorAll('.testi-card').forEach((c, i) => {
    c.classList.toggle('active', i === index);
  });
}

// Auto-cycle testimonials
setInterval(() => {
  setTesti((activeTestiIndex + 1) % testiData.length);
}, 4500);

/* ── EMI Calculator ── */
function formatINR(num) {
  return '₹' + num.toLocaleString('en-IN');
}

function calcEMI() {
  const P   = parseFloat(document.getElementById('loanAmt').value)    || 0;
  const r   = parseFloat(document.getElementById('loanRate').value)   || 0;
  const n   = parseFloat(document.getElementById('loanTenure').value) || 0;

  // Display live values
  document.getElementById('loanDisplay').textContent  = formatINR(P);
  document.getElementById('rateDisplay').textContent  = r.toFixed(1) + '%';
  document.getElementById('tenureDisplay').textContent = n + ' Year' + (n > 1 ? 's' : '');

  if (P > 0 && r > 0 && n > 0) {
    const monthlyRate = r / 100 / 12;
    const months      = n * 12;
    const emi         = (P * monthlyRate * Math.pow(1 + monthlyRate, months))
                       / (Math.pow(1 + monthlyRate, months) - 1);
    const totalAmt    = emi * months;
    const totalInt    = totalAmt - P;

    document.getElementById('emiAmount').textContent   = formatINR(Math.round(emi));
    document.getElementById('emiPrincipal').textContent = formatINR(P);
    document.getElementById('emiInterest').textContent  = formatINR(Math.round(totalInt));
    document.getElementById('emiTotal').textContent     = formatINR(Math.round(totalAmt));
  }
}

// Init EMI on load
calcEMI();

/* ── Contact form ── */
function submitForm(e) {
  e.preventDefault();

  const btn = e.target.querySelector('button[type="submit"]');
  btn.textContent = 'Sending…';
  btn.disabled    = true;

  setTimeout(() => {
    btn.textContent = '✅ Message Sent!';

    // Show toast
    const toast = document.getElementById('toast');
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3500);

    // Reset after 3s
    setTimeout(() => {
      e.target.reset();
      btn.textContent = 'Send Enquiry →';
      btn.disabled    = false;
    }, 3000);
  }, 1200);
}

/* ── Scroll reveal ── */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

// Add reveal class to key elements
document.querySelectorAll(
  '.prop-card, .svc-card, .achieve-item, .cat-card, .testi-card, .ci-card, .stat-item'
).forEach((el, i) => {
  el.classList.add('reveal');
  el.style.transitionDelay = (i % 4) * 0.08 + 's';
  revealObserver.observe(el);
});

/* ── Smooth anchor offset (fixed navbar) ── */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = navbar.offsetHeight + 16;
    window.scrollTo({
      top: target.getBoundingClientRect().top + window.scrollY - offset,
      behavior: 'smooth'
    });
    closeMobile();
  });
});

/* ── Number counter animation on stats ── */
function animateCounter(el, target, suffix) {
  let start = 0;
  const duration = 1800;
  const step = (timestamp) => {
    if (!start) start = timestamp;
    const progress = Math.min((timestamp - start) / duration, 1);
    const eased    = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target).toLocaleString('en-IN') + suffix;
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const statsData = [
      { val: document.querySelector('.stat-item:nth-child(1) .stat-val'), target: 15,   suffix: '+' },
      { val: document.querySelector('.stat-item:nth-child(2) .stat-val'), target: 2400, suffix: '+' },
    ];
    statsData.forEach(({ val, target, suffix }) => {
      if (val) animateCounter(val, target, suffix);
    });
    statsObserver.disconnect();
  });
}, { threshold: 0.5 });

const statsStrip = document.querySelector('.stats-strip');
if (statsStrip) statsObserver.observe(statsStrip);
