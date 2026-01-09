import VelocityComponent from './components/velocity-component.js';
import CartDrawer from './components/cart-drawer.js';
import ProductGallery from './components/product-gallery.js';
import MobileMenu from './components/mobile-menu.js';

window.Velocity = {
  // ...
  Component: VelocityComponent
};

customElements.define('velocity-cart-drawer', CartDrawer);
customElements.define('velocity-product-gallery', ProductGallery);
customElements.define('velocity-mobile-menu', MobileMenu);

console.log('Velocity Shell: Loaded', window.Velocity);

// Import other modules here
// import './components/example.js';
