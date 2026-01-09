document.addEventListener('DOMContentLoaded', () => {
  // Mobile Menu
  const toggle = document.querySelector('.menu-toggle');
  const navUl = document.querySelector('nav ul');
  toggle.addEventListener('click', () => {
    navUl.classList.toggle('active');
  });

  // Smooth Scroll
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      e.preventDefault();
      document.querySelector(anchor.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Modal
  window.openModal = (id) => {
    document.getElementById(id).style.display = 'flex';
  };
  window.closeModal = (id) => {
    document.getElementById(id).style.display = 'none';
  };
  window.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal')) {
      e.target.style.display = 'none';
    }
  });

  // Scroll Animations
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  });
  document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));

  // Form Simulation
  const forms = document.querySelectorAll('form');
  forms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Submitted! (Frontend simulation)');
      form.reset();
    });
  });
});
const scrollElements = document.querySelectorAll(".animate-on-scroll");

const elementInView = (el, offset = 0) => {
  const elementTop = el.getBoundingClientRect().top;
  return elementTop <= (window.innerHeight || document.documentElement.clientHeight) - offset;
};

const displayScrollElement = (element) => {
  element.classList.add("active");
};

const handleScrollAnimation = () => {
  scrollElements.forEach(el => {
    if (elementInView(el, 100)) {
      displayScrollElement(el);
    }
  });
};

window.addEventListener("scroll", () => {
  handleScrollAnimation();
});

document.getElementById('contact-form').addEventListener('submit', function(e) {
  e.preventDefault();
  // Simple feedback
  document.getElementById('form-feedback').style.display = 'block';
  document.getElementById('form-feedback').innerText = 'Thank you! Your message has been sent.';
  this.reset();
});
