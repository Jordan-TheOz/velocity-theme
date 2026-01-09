import VelocityComponent from './velocity-component.js';

export default class MobileMenu extends VelocityComponent {
  connectedCallback() {
    super.connectedCallback();
    this.trigger = this.select('[data-menu-trigger]');
    this.content = this.select('[data-menu-content]');
    this.iconOpen = this.select('[data-icon-open]');
    this.iconClose = this.select('[data-icon-close]');
    this.isOpen = false;

    if (this.trigger) {
      this.trigger.addEventListener('click', () => this.toggle());
    }
  }

  toggle() {
    this.isOpen = !this.isOpen;
    
    if (this.isOpen) {
      this.content.classList.remove('hidden');
      this.iconOpen.classList.add('hidden');
      this.iconClose.classList.remove('hidden');
    } else {
      this.content.classList.add('hidden');
      this.iconOpen.classList.remove('hidden');
      this.iconClose.classList.add('hidden');
    }
  }
}
