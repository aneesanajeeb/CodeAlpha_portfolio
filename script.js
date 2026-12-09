// 1. Rotating role text in the header
const roles = ['Frontend Developer', 'Full Stack Learner', 'Cybersecurity Aspirant'];
const roleEl = document.getElementById('role');
let r = 0;
setInterval(() => {
  roleEl.style.opacity = 0;
  setTimeout(() => { r = (r + 1) % roles.length; roleEl.textContent = roles[r]; roleEl.style.opacity = 1; }, 400);
}, 2800);

// 2. The 3D girl tilts toward the mouse
const scene = document.getElementById('scene');
const girl = document.getElementById('girl');
scene.addEventListener('mousemove', e => {
  const b = scene.getBoundingClientRect();
  const x = (e.clientX - b.left) / b.width - .5, y = (e.clientY - b.top) / b.height - .5;
  girl.style.transform = `rotateY(${x * 22}deg) rotateX(${-y * 16}deg)`;
});
scene.addEventListener('mouseleave', () => girl.style.transform = '');

// 3. Sections fade in when you scroll to them
const io = new IntersectionObserver(entries => {
  entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('show'); io.unobserve(en.target); } });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));