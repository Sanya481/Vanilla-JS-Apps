import './styles/main.scss';
import '@scss/main.scss';

if (document.querySelector('[data-gallery-list]')) {
  const galleryList = document.querySelector('[data-gallery-list]');
  const galleryModal = document.querySelector('[data-gallery-modal]');
  const galleryModalContent = galleryModal.querySelector(
    '[data-gallery-modal-content]',
  );

  // Закрытие по Escape
  const onEscKeyPress = (evt) => {
    if (evt.key === 'Escape') {
      galleryModal.setAttribute('aria-hidden', true);
      document.body.style.overflow = '';
      galleryModal.querySelector('[data-modal-image]').src = '';
    }
  };

  // Закрытие по клику вне контента или на крестик
  const onCloseModalGallery = (evt) => {
    const isCloseBtn = evt.target.closest('[data-gallery-modal-close]');
    const isOutsideClick = !galleryModalContent.contains(evt.target);

    if (isCloseBtn || isOutsideClick) {
      galleryModal.setAttribute('aria-hidden', true);
      document.body.style.overflow = '';
      galleryModal.querySelector('[data-modal-image]').src = '';

      document.removeEventListener('click', onCloseModalGallery);
      document.removeEventListener('keydown', onEscKeyPress);
    }
  };

  // Открытие модалки
  const openModalGallery = (srcPath) => {
    galleryModal.setAttribute('aria-hidden', false);
    document.body.style.overflow = 'hidden';
    galleryModal.querySelector('[data-modal-image]').src = srcPath;

    document.addEventListener('click', onCloseModalGallery);
    document.addEventListener('keydown', onEscKeyPress);
  };

  const onClickPhoto = (evt) => {
    evt.stopPropagation();

    // Ищем саму кнопку .gallery-card__trigger
    const triggerBtn = evt.target.closest('.gallery-card__trigger');

    if (triggerBtn) {
      // Берём картинку внутри этой кнопки
      const img = triggerBtn.querySelector('img');
      if (img) {
        openModalGallery(img.src);
      }
    }
  };

  // Делегируем клик на весь список
  galleryList.addEventListener('click', onClickPhoto);
}
