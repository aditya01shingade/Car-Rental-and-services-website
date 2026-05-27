// ===== Mobile Nav =====
const navToggle = document.getElementById('navToggle');
const mainNav = document.getElementById('mainNav');
const siteHeader = document.querySelector('.site-header');

if (navToggle && mainNav) {
  navToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', isOpen);
  });
}

// ===== Footer Year =====
const yr = document.getElementById('yr');
if (yr) yr.textContent = new Date().getFullYear();

// ===== Modal Handling =====
function openModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.style.display = 'block';
  document.body.style.overflow = 'hidden';
}
function closeModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.style.display = 'none';
  document.body.style.overflow = '';
}

// Make functions global for inline onclick
window.openModal = openModal;
window.closeModal = closeModal;

// Close modal on click outside
window.addEventListener('click', (e) => {
  if (e.target.classList.contains('modal')) {
    e.target.style.display = 'none';
    document.body.style.overflow = '';
  }
});

// Close modal with ESC
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal').forEach(m => (m.style.display = 'none'));
    document.body.style.overflow = '';
  }
});
