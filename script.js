const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
menuToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));

document.getElementById('year').textContent = new Date().getFullYear();

const filters = document.querySelectorAll('.filter');
const cards = document.querySelectorAll('.project-card');
filters.forEach(filter => filter.addEventListener('click', () => {
  filters.forEach(item => item.classList.remove('active'));
  filter.classList.add('active');
  const selected = filter.dataset.filter;
  cards.forEach(card => {
    card.hidden = selected !== 'all' && card.dataset.type !== selected;
  });
}));

const modal = document.getElementById('mediaModal');
const modalTitle = document.getElementById('modalTitle');
const modalContent = document.getElementById('modalContent');
function openModal(title, content) {
  modalTitle.textContent = title;
  modalContent.replaceChildren(content);
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}
function closeModal() {
  const video = modalContent.querySelector('video');
  if (video) video.pause();
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  modalContent.replaceChildren();
  document.body.style.overflow = '';
}
document.querySelectorAll('.image-open').forEach(button => button.addEventListener('click', () => {
  const img = document.createElement('img');
  img.src = button.dataset.image;
  img.alt = button.dataset.title;
  openModal(button.dataset.title, img);
}));
document.querySelectorAll('.video-preview').forEach(button => button.addEventListener('click', () => {
  const video = document.createElement('video');
  const source = document.createElement('source');
  source.src = button.dataset.video;
  source.type = 'video/mp4';
  video.appendChild(source);
  video.preload = 'metadata';
  video.controls = true;
  video.autoplay = true;
  video.playsInline = true;
  openModal(button.dataset.title, video);
}));
modal.querySelectorAll('[data-close]').forEach(item => item.addEventListener('click', closeModal));
document.addEventListener('keydown', event => { if (event.key === 'Escape' && modal.classList.contains('open')) closeModal(); });