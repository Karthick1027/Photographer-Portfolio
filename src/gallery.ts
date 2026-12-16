import { categories, portfolio } from './config';
import { escapeHtml as h, photo, photoUrl } from './ui';

export function mountGallery(root: HTMLElement) {
  root.innerHTML = `
    <div class="filters" role="group" aria-label="Filter portfolio">
      <button type="button" data-filter="all" aria-pressed="true">All Work</button>
      ${categories.map(({ id, label }) => `<button type="button" data-filter="${id}" aria-pressed="false">${h(label)}</button>`).join('')}
    </div>
    <p class="sr-only" aria-live="polite" id="gallery-count"></p>
    <div class="gallery-grid"></div>
    <dialog class="lightbox" aria-labelledby="lightbox-title">
      <div class="lightbox-inner">
        <button class="lightbox-close" type="button" aria-label="Close gallery" autofocus>×</button>
        <button class="lightbox-prev" type="button" aria-label="Previous image">←</button>
        <figure>
          <img alt="" draggable="false">
          <figcaption><span id="lightbox-title"></span><span class="lightbox-count" aria-live="polite"></span></figcaption>
        </figure>
        <button class="lightbox-next" type="button" aria-label="Next image">→</button>
      </div>
    </dialog>
  `;
  const grid = root.querySelector<HTMLElement>('.gallery-grid')!;
  const dialog = root.querySelector<HTMLDialogElement>('dialog')!;
  const viewer = dialog.querySelector('img')!;
  const title = dialog.querySelector('#lightbox-title')!;
  const count = dialog.querySelector('.lightbox-count')!;
  const previous = dialog.querySelector<HTMLButtonElement>('.lightbox-prev')!;
  const next = dialog.querySelector<HTMLButtonElement>('.lightbox-next')!;
  let visible = portfolio;
  let active = 0;
  let opener: HTMLButtonElement | null = null;
  let touchStart: { x: number; y: number } | null = null;

  function renderGrid(filter = 'all') {
    grid.classList.toggle('is-masonry', filter === 'all');
    visible = filter === 'all' ? portfolio : portfolio.filter((image) => image.category === filter);
    grid.innerHTML = visible.map((image, index) => {
      const category = categories.find(({ id }) => id === image.category)?.label ?? '';
      return `<button type="button" class="gallery-item" data-image="${index}" aria-label="View ${h(image.title)}">
        <span class="img-frame">${photo(image, '(max-width: 600px) 47vw, (max-width: 850px) 45vw, 31vw')}</span>
        <span class="gallery-caption"><span><span class="eyebrow">${h(category)}</span><strong>${h(image.title)}</strong></span><span class="gallery-arrow" aria-hidden="true">↗</span></span>
      </button>`;
    }).join('');
    root.querySelector('#gallery-count')!.textContent = `${visible.length} ${visible.length === 1 ? 'photograph' : 'photographs'}`;
  }

  function showImage(index: number) {
    active = (index + visible.length) % visible.length;
    const image = visible[active];
    viewer.src = photoUrl(image.file, 512);
    viewer.alt = image.alt;
    title.textContent = image.title;
    count.textContent = `${active + 1} / ${visible.length}`;
    previous.hidden = next.hidden = visible.length <= 1;
  }

  root.querySelectorAll<HTMLButtonElement>('[data-filter]').forEach((button, _, buttons) => {
    button.addEventListener('click', () => {
      buttons.forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
      renderGrid(button.dataset.filter);
    });
  });
  grid.addEventListener('click', (event) => {
    const button = (event.target as Element).closest<HTMLButtonElement>('[data-image]');
    if (!button) return;
    opener = button;
    showImage(Number(button.dataset.image));
    dialog.showModal();
    document.body.classList.add('modal-open');
  });
  dialog.querySelector('.lightbox-close')!.addEventListener('click', () => dialog.close());
  previous.addEventListener('click', () => showImage(active - 1));
  next.addEventListener('click', () => showImage(active + 1));
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog || (event.target as HTMLElement).classList.contains('lightbox-inner')) dialog.close();
  });
  dialog.addEventListener('close', () => {
    document.body.classList.remove('modal-open');
    touchStart = null;
    opener?.focus({ preventScroll: true });
  });
  dialog.addEventListener('keydown', (event) => {
    if (visible.length <= 1) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      showImage(active + (event.key === 'ArrowLeft' ? -1 : 1));
    }
  });
  viewer.addEventListener('touchstart', (event) => {
    const touch = event.changedTouches[0];
    touchStart = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
  }, { passive: true });
  viewer.addEventListener('touchcancel', () => { touchStart = null; });
  viewer.addEventListener('touchend', (event) => {
    if (!touchStart || visible.length <= 1) return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - touchStart.x;
    const dy = touch.clientY - touchStart.y;
    touchStart = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) showImage(active + (dx > 0 ? -1 : 1));
  }, { passive: true });

  renderGrid();
}
