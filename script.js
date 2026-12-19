const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');

menuBtn.addEventListener('click', () => {
  nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', nav.classList.contains('open'));
});
nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => nav.classList.remove('open'));
});
document.getElementById('year').textContent = new Date().getFullYear();

// Reading progress indicator
const progress = document.getElementById('scrollProgress');
function updateProgress() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const percent = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  progress.style.width = `${percent}%`;
}
window.addEventListener('scroll', updateProgress, { passive: true });
updateProgress();

// Reveal sections as they enter the viewport
const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach(item => observer.observe(item));
} else {
  revealItems.forEach(item => item.classList.add('visible'));
}

// Subtle pointer glow on devices with a fine pointer
const glow = document.getElementById('cursorGlow');
if (glow && window.matchMedia('(pointer: fine)').matches) {
  window.addEventListener('pointermove', event => {
    glow.style.left = `${event.clientX}px`;
    glow.style.top = `${event.clientY}px`;
  }, { passive: true });
}

// Supermarket project screenshot gallery
const galleryImages = [
  { src: 'assets/supermarket-login.webp', title: 'Login screen' },
  { src: 'assets/supermarket-dashboard.webp', title: 'Admin dashboard' },
  { src: 'assets/supermarket-pos.webp', title: 'Billing and POS' },
  { src: 'assets/supermarket-products.webp', title: 'Product management' },
  { src: 'assets/supermarket-customers.webp', title: 'Customer management' },
  { src: 'assets/supermarket-inventory.webp', title: 'Inventory movement history' },
  { src: 'assets/supermarket-billing-history.webp', title: 'Billing history' },
  { src: 'assets/supermarket-reports.webp', title: 'Sales reports' },
  { src: 'assets/supermarket-invoice-thermal.webp', title: 'Thermal invoice' },
  { src: 'assets/supermarket-invoice-a4.webp', title: 'A4 invoice' }
];
const screenModal = document.getElementById('screenModal');
const screenLarge = document.getElementById('screenLarge');
const screenCaption = document.getElementById('screenCaption');
const screenCounter = document.getElementById('screenCounter');
const screenButtons = [...document.querySelectorAll('#screenStrip button')];
let activeScreen = 1;

function showScreen(index) {
  activeScreen = (index + galleryImages.length) % galleryImages.length;
  const item = galleryImages[activeScreen];
  screenLarge.src = item.src;
  screenLarge.alt = `Supermarket application — ${item.title}`;
  screenCaption.textContent = item.title;
  screenCounter.textContent = `${activeScreen + 1} / ${galleryImages.length}`;
  screenButtons.forEach((button, i) => button.classList.toggle('active', i === activeScreen));
}
function openScreens(index = 1) {
  showScreen(index);
  screenModal.classList.add('open');
  screenModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}
function closeScreens() {
  screenModal.classList.remove('open');
  screenModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}
document.querySelectorAll('[data-image]').forEach(button => {
  button.addEventListener('click', () => {
    const index = galleryImages.findIndex(item => item.src === button.dataset.image);
    openScreens(index < 0 ? 1 : index);
  });
});
document.getElementById('openGallery')?.addEventListener('click', () => openScreens(0));
document.getElementById('openGalleryText')?.addEventListener('click', () => openScreens(0));
document.getElementById('closeGallery')?.addEventListener('click', closeScreens);
document.querySelector('[data-close-modal]')?.addEventListener('click', closeScreens);
document.getElementById('prevScreen')?.addEventListener('click', () => showScreen(activeScreen - 1));
document.getElementById('nextScreen')?.addEventListener('click', () => showScreen(activeScreen + 1));
screenButtons.forEach((button, i) => button.addEventListener('click', () => showScreen(i)));
document.addEventListener('keydown', event => {
  if (!screenModal.classList.contains('open')) return;
  if (event.key === 'Escape') closeScreens();
  if (event.key === 'ArrowLeft') showScreen(activeScreen - 1);
  if (event.key === 'ArrowRight') showScreen(activeScreen + 1);
});


// PulmoScan AI screenshot gallery
const lungImages = [
  { src: 'assets/lung-home.webp', title: 'PulmoScan AI home page' },
  { src: 'assets/lung-patient-form-top.webp', title: 'Patient risk analysis form' },
  { src: 'assets/lung-result-high.webp', title: 'Prediction result — high risk example' },
  { src: 'assets/lung-contact.webp', title: 'Contact page' },
  { src: 'assets/lung-patient-form-symptoms.webp', title: 'Medical history and symptoms form' },
  { src: 'assets/lung-result-medium.webp', title: 'Prediction result — medium risk example' }
];
const lungModal = document.getElementById('lungScreenModal');
const lungLarge = document.getElementById('lungScreenLarge');
const lungCaption = document.getElementById('lungScreenCaption');
const lungCounter = document.getElementById('lungScreenCounter');
const lungThumbs = [...document.querySelectorAll('[data-lung-thumb]')];
let activeLungScreen = 0;
function showLungScreen(index) {
  activeLungScreen = (index + lungImages.length) % lungImages.length;
  const item = lungImages[activeLungScreen];
  lungLarge.src = item.src;
  lungLarge.alt = `PulmoScan AI — ${item.title}`;
  lungCaption.textContent = item.title;
  lungCounter.textContent = `${activeLungScreen + 1} / ${lungImages.length}`;
  lungThumbs.forEach((button, i) => button.classList.toggle('active', i === activeLungScreen));
}
function openLungScreens(index = 0) {
  showLungScreen(index);
  lungModal.classList.add('open');
  lungModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}
function closeLungScreens() {
  lungModal.classList.remove('open');
  lungModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}
document.querySelectorAll('[data-lung-index]').forEach(button => button.addEventListener('click', () => openLungScreens(Number(button.dataset.lungIndex))));
document.getElementById('openLungGallery')?.addEventListener('click', () => openLungScreens(0));
document.getElementById('openLungGalleryText')?.addEventListener('click', () => openLungScreens(0));
document.getElementById('closeLungGallery')?.addEventListener('click', closeLungScreens);
document.querySelector('[data-close-lung-modal]')?.addEventListener('click', closeLungScreens);
document.getElementById('prevLungScreen')?.addEventListener('click', () => showLungScreen(activeLungScreen - 1));
document.getElementById('nextLungScreen')?.addEventListener('click', () => showLungScreen(activeLungScreen + 1));
lungThumbs.forEach((button, i) => button.addEventListener('click', () => showLungScreen(i)));
document.addEventListener('keydown', event => {
  if (!lungModal.classList.contains('open')) return;
  if (event.key === 'Escape') closeLungScreens();
  if (event.key === 'ArrowLeft') showLungScreen(activeLungScreen - 1);
  if (event.key === 'ArrowRight') showLungScreen(activeLungScreen + 1);
});


// GovExam project screenshot gallery
const govExamImages = [
  { src: 'assets/govexam-login.webp', title: 'Candidate login' },
  { src: 'assets/govexam-admin-dashboard.webp', title: 'Administrator dashboard' },
  { src: 'assets/govexam-exam-management.webp', title: 'Exam management' },
  { src: 'assets/govexam-candidate-management.webp', title: 'Registered candidate management' },
  { src: 'assets/govexam-candidate-dashboard.webp', title: 'Candidate dashboard' },
  { src: 'assets/govexam-browse-exams.webp', title: 'Browse government exams' }
];
const govExamModal = document.getElementById('govExamScreenModal');
const govExamLarge = document.getElementById('govExamScreenLarge');
const govExamCaption = document.getElementById('govExamScreenCaption');
const govExamCounter = document.getElementById('govExamScreenCounter');
const govExamThumbs = [...document.querySelectorAll('[data-govexam-thumb]')];
let activeGovExamScreen = 1;
function showGovExamScreen(index) {
  activeGovExamScreen = (index + govExamImages.length) % govExamImages.length;
  const item = govExamImages[activeGovExamScreen];
  govExamLarge.src = item.src;
  govExamLarge.alt = `GovExam — ${item.title}`;
  govExamCaption.textContent = item.title;
  govExamCounter.textContent = `${activeGovExamScreen + 1} / ${govExamImages.length}`;
  govExamThumbs.forEach((button, i) => button.classList.toggle('active', i === activeGovExamScreen));
}
function openGovExamScreens(index = 1) {
  showGovExamScreen(index);
  govExamModal.classList.add('open');
  govExamModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}
function closeGovExamScreens() {
  govExamModal.classList.remove('open');
  govExamModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}
document.querySelectorAll('[data-govexam-index]').forEach(button => button.addEventListener('click', () => openGovExamScreens(Number(button.dataset.govexamIndex))));
document.getElementById('openGovExamGallery')?.addEventListener('click', () => openGovExamScreens(0));
document.getElementById('openGovExamGalleryText')?.addEventListener('click', () => openGovExamScreens(0));
document.getElementById('closeGovExamGallery')?.addEventListener('click', closeGovExamScreens);
document.querySelector('[data-close-govexam-modal]')?.addEventListener('click', closeGovExamScreens);
document.getElementById('prevGovExamScreen')?.addEventListener('click', () => showGovExamScreen(activeGovExamScreen - 1));
document.getElementById('nextGovExamScreen')?.addEventListener('click', () => showGovExamScreen(activeGovExamScreen + 1));
govExamThumbs.forEach((button, i) => button.addEventListener('click', () => showGovExamScreen(i)));
document.addEventListener('keydown', event => {
  if (!govExamModal.classList.contains('open')) return;
  if (event.key === 'Escape') closeGovExamScreens();
  if (event.key === 'ArrowLeft') showGovExamScreen(activeGovExamScreen - 1);
  if (event.key === 'ArrowRight') showGovExamScreen(activeGovExamScreen + 1);
});
