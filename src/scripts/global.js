import { subscribe, publish } from './global-state.js';
import VelocityComponent from './components/velocity-component.js';
import CartDrawer from './components/cart-drawer.js';

window.Velocity = {
  subscribe,
  publish,
  Component: VelocityComponent
};

customElements.define('velocity-cart-drawer', CartDrawer);

console.log('Velocity Shell: Loaded', window.Velocity);

// Import other modules here
// import './components/example.js';
