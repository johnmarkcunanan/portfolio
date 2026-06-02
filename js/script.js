// --- Mobile nav toggle ---
    const toggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');
    toggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
    // Close nav when a link is clicked
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => navLinks.classList.remove('open'));
    });

    // --- Scroll reveal ---
    const revealEls = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          // stagger siblings slightly
          const siblings = [...entry.target.parentElement.querySelectorAll('.reveal')];
          const idx = siblings.indexOf(entry.target);
          entry.target.style.transitionDelay = `${idx * 0.07}s`;
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(el => observer.observe(el));

    // --- Active nav link on scroll ---
    const sections = document.querySelectorAll('section[id]');
    const navA = document.querySelectorAll('.nav-links a');
    window.addEventListener('scroll', () => {
      let current = '';
      sections.forEach(sec => {
        if (window.scrollY >= sec.offsetTop - 100) current = sec.id;
      });
      navA.forEach(a => {
        a.style.color = a.getAttribute('href') === `#${current}` ? 'var(--text)' : '';
      });
    }, { passive: true });

    // --- Form mock submit ---
    function handleFormSubmit() {
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const msg = document.getElementById('message').value.trim();
      const status = document.getElementById('form-status');
      if (!name || !email || !msg) {
        status.style.color = '#f06b5b';
        status.textContent = '⚠ Please fill in all fields.';
        status.style.display = 'block';
        return;
      }
      status.style.color = 'var(--green)';
      status.textContent = '✓ Message sent! I\'ll get back to you soon.';
      status.style.display = 'block';
      // ✏️ NOTE: Connect to Formspree or EmailJS for real sending
    }