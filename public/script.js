// script.js - improved nav behavior: scrolled class, mobile menu toggle, link close

const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('nav-toggle');
const navLinks = document.getElementById('primary-navigation');

function onScroll(){
  if (!navbar) return;
  if (window.scrollY > 60) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');
}

window.addEventListener('scroll', onScroll, { passive: true });

// Mobile menu toggle
if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(open));
  });

  // close menu on link click
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      if (navLinks.classList.contains('open')){
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  });
}

// Set current page attribute (simple heuristic)
document.querySelectorAll('.nav-link').forEach(a => {
  try{
    if (a.getAttribute('href') === location.pathname || (a.getAttribute('href') === '/' && location.pathname === '/')){
      a.setAttribute('aria-current','page');
    }
  }catch(e){ }
});

// initialize
onScroll();

// Contact form handling (client-side simulation)
const contactForm = document.getElementById('contact-form');
if (contactForm){
  const statusEl = document.getElementById('form-status');
  contactForm.addEventListener('submit', (ev) => {
    ev.preventDefault();
    // Basic validation
    const name = (document.getElementById('name') || {}).value || '';
    const email = (document.getElementById('email') || {}).value || '';
    const message = (document.getElementById('message') || {}).value || '';

    if (!name.trim() || !email.trim() || !message.trim()){
      if (statusEl) { statusEl.style.color = 'crimson'; statusEl.textContent = 'Please complete all required fields.' }
      return;
    }

    // Simulate sending (no backend) and show confirmation
    if (statusEl) { statusEl.style.color = 'green'; statusEl.textContent = 'Sending message…' }
    setTimeout(()=>{
      if (statusEl) statusEl.textContent = 'Thanks — your message was received (simulation). We will get back to you soon.';
      contactForm.reset();
    }, 700);
  });
}
