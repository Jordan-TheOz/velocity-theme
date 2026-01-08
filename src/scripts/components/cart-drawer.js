import VelocityComponent from './velocity-component.js';

export default class CartDrawer extends VelocityComponent {
  constructor() {
    super();
    this.isOpen = false;
  }

  connectedCallback() {
    super.connectedCallback();
    this.panel = this.select('[data-drawer-panel]');
    this.overlay = this.select('[data-drawer-overlay]');
    
    // Subscribe to global cart events
    this.subscribe('cart:open', () => this.open());
    this.subscribe('cart:close', () => this.close());
    this.subscribe('cart:toggle', () => this.toggle());
  }

  bindEvents() {
    // Close on overlay click
    if (this.overlay) {
      this.overlay.addEventListener('click', () => this.close());
    }
    
    // Close on escape key
    this.onKeydown = (e) => {
      if (e.key === 'Escape' && this.isOpen) this.close();
    };
    document.addEventListener('keydown', this.onKeydown);
  }

  unbindEvents() {
    document.removeEventListener('keydown', this.onKeydown);
  }

  open() {
    if (this.isOpen) return;
    this.isOpen = true;
    this.setAttribute('aria-hidden', 'false');
    
    // Animation classes
    this.classList.remove('invisible', 'pointer-events-none');
    this.panel.classList.remove('translate-x-full');
    this.overlay.classList.remove('opacity-0');
    
    // Lock body scroll
    document.body.style.overflow = 'hidden';
    
    this.publish('drawer:opened', { id: 'cart' });
  }

  close() {
    if (!this.isOpen) return;
    this.isOpen = false;
    this.setAttribute('aria-hidden', 'true');
    
    // Animation classes
    this.classList.add('pointer-events-none');
    this.panel.classList.add('translate-x-full');
    this.overlay.classList.add('opacity-0');
    
    // Wait for transition to finish before hiding completely
    setTimeout(() => {
        if (!this.isOpen) this.classList.add('invisible');
    }, 300);

    // Unlock body scroll
    document.body.style.overflow = '';
    
    this.publish('drawer:closed', { id: 'cart' });
  }

  toggle() {
    this.isOpen ? this.close() : this.open();
  }
}
