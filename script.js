/* Общие функции для всех пяти страниц. */
(() => {
  const root = document.documentElement;
  const key = 'portfolio-theme';
  let saved;
  try { saved = localStorage.getItem(key); } catch (_) {}
  const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initial = saved === 'dark' || saved === 'light' ? saved : systemDark ? 'dark' : 'light';
  root.dataset.theme = initial;

  document.addEventListener('DOMContentLoaded', () => {
    const themeButton = document.querySelector('.theme-toggle');
    const syncThemeButton = () => {
      const label = root.dataset.theme === 'dark' ? 'Включить светлую тему' : 'Включить тёмную тему';
      if (themeButton) {
        themeButton.setAttribute('aria-label', label);
        themeButton.title = label;
      }
    };
    syncThemeButton();
    themeButton?.addEventListener('click', () => {
      root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem(key, root.dataset.theme); } catch (_) {}
      syncThemeButton();
    });

    // Просмотр фото и сертификатов без внешних библиотек.
    const items = [...document.querySelectorAll('.view-image')];
    const dialog = document.querySelector('#lightbox');
    if (!dialog || !items.length || typeof dialog.showModal !== 'function') return;
    const image = dialog.querySelector('#lightboxImage');
    const counter = dialog.querySelector('#photoCounter');
    let index = 0;
    let opener = null;
    function showPhoto(next) {
      index = (next + items.length) % items.length;
      image.src = items[index].href;
      image.alt = items[index].querySelector('img')?.alt || 'Изображение';
      counter.textContent = (index + 1) + ' / ' + items.length + ' · ' + image.alt;
    }
    items.forEach((item, i) => item.addEventListener('click', e => {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      opener = item;
      showPhoto(i);
      dialog.showModal();
    }));
    dialog.querySelector('.lb-close').addEventListener('click', () => dialog.close());
    dialog.querySelector('.lb-prev').addEventListener('click', () => showPhoto(index - 1));
    dialog.querySelector('.lb-next').addEventListener('click', () => showPhoto(index + 1));
    dialog.addEventListener('click', e => {
      if (e.target === dialog) dialog.close();
    });
    dialog.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault();
        showPhoto(index + (e.key === 'ArrowLeft' ? -1 : 1));
      }
    });
    // Esc закрывает стандартный HTML dialog автоматически.
    dialog.addEventListener('close', () => opener?.focus());
  });
})();
