import VelocityComponent from './velocity-component.js';

export default class ProductGallery extends VelocityComponent {
  connectedCallback() {
    super.connectedCallback();
    this.mainImage = this.select('[data-main-image]');
    this.thumbnails = this.selectAll('.thumbnail-button');
    
    this.bindEvents();
  }

  bindEvents() {
    this.thumbnails.forEach(btn => {
      btn.addEventListener('click', (e) => this.setActiveImage(e.currentTarget));
    });
  }

  setActiveImage(targetBtn) {
    const src = targetBtn.dataset.targetSrc;
    if (!src || !this.mainImage) return;

    // Update Main Image
    this.mainImage.src = src;
    
    // Update Active State
    this.thumbnails.forEach(btn => btn.removeAttribute('aria-current'));
    targetBtn.setAttribute('aria-current', 'true');
    targetBtn.classList.add('border-blue-500');
    
    // Reset others
    this.thumbnails.forEach(btn => {
        if(btn !== targetBtn) btn.classList.remove('border-blue-500');
    });
  }
}
