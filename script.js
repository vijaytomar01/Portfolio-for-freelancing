gsap.registerPlugin(ScrollTrigger);

gsap.utils.toArray('.fade-up').forEach((el) => {
  gsap.to(el, {
    opacity: 1,
    y: 0,
    duration: 0.8,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: el,
      start: 'top 88%',
      toggleActions: 'play none none none',
    },
  });
});

gsap.from('#hero h1', {
  opacity: 0,
  y: 40,
  duration: 1,
  delay: 0.2,
});

gsap.from('.hero-badge', {
  opacity: 0,
  y: 20,
  duration: 0.8,
  delay: 0.1,
});

gsap.from('.hero-tagline', {
  opacity: 0,
  y: 30,
  duration: 0.8,
  delay: 0.4,
});

gsap.from('.hero-btns', {
  opacity: 0,
  y: 20,
  duration: 0.8,
  delay: 0.6,
});

gsap.from('.hero-stats .stat', {
  opacity: 0,
  y: 20,
  duration: 0.6,
  stagger: 0.15,
  delay: 0.8,
});

function handleSubmit() {
  const n = document.getElementById('fname').value.trim();
  const e = document.getElementById('femail').value.trim();
  const m = document.getElementById('fmsg').value.trim();

  if (!n || !e || !m) {
    alert('Please fill in your name, email, and message.');
    return;
  }

  document.getElementById('formMsg').style.display = 'block';
  document.getElementById('fname').value = '';
  document.getElementById('femail').value = '';
  document.getElementById('ftype').value = '';
  document.getElementById('fmsg').value = '';
}

const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
let open = false;

hamburger.addEventListener('click', () => {
  open = !open;
  navLinks.classList.toggle('nav-open', open);
});

navLinks.querySelectorAll('a').forEach((a) =>
  a.addEventListener('click', () => {
    open = false;
    navLinks.classList.remove('nav-open');
  })
);
