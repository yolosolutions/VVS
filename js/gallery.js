const box = document.getElementById('lightbox');
const preview = box?.querySelector('img');
const captionEl = document.getElementById('lightboxCaption');
const closeBtn = box?.querySelector('button');
let lastTrigger = null;

function openLightbox(item) {
  const img = item.querySelector('img');
  const tag = item.querySelector('span')?.textContent || '';
  if (!box || !preview || !img) return;
  lastTrigger = item;
  preview.src = img.src;
  preview.alt = img.alt;
  if (captionEl) {
    captionEl.innerHTML = `<strong>${tag}</strong>${img.alt}`;
  }
  box.classList.add('open');
  box.setAttribute('aria-hidden', 'false');
  closeBtn?.focus();
}

function closeLightbox() {
  if (!box) return;
  box.classList.remove('open');
  box.setAttribute('aria-hidden', 'true');
  lastTrigger?.focus();
}

document.querySelectorAll('.gallery-item').forEach(item => {
  item.setAttribute('tabindex', '0');
  item.setAttribute('role', 'button');
  item.addEventListener('click', () => openLightbox(item));
  item.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openLightbox(item);
    }
  });
});

closeBtn?.addEventListener('click', closeLightbox);
box?.addEventListener('click', e => { if (e.target === box) closeLightbox(); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && box?.classList.contains('open')) closeLightbox();
});

const galleryGrid = document.getElementById('galleryGrid');
document.querySelectorAll('.gallery-filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.gallery-filter-btn').forEach(x => x.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    galleryGrid?.querySelectorAll('.gallery-item').forEach(item => {
      item.classList.toggle('hidden', filter !== 'all' && item.dataset.category !== filter);
    });
  });
});
