import { subscribe, publish } from '../global-state.js';

/**
 * Base Web Component for Velocity Shell
 * Provides automatic global state integration and helper methods.
 */
export default class VelocityComponent extends HTMLElement {
  constructor() {
    super();
    this.subscriptions = [];
  }

  connectedCallback() {
    this.log('Mounted');
    this.bindEvents();
  }

  disconnectedCallback() {
    this.log('Unmounted');
    this.unbindEvents();
  }

  /**
   * Safe logger prefixed with component name
   */
  log(...args) {
    console.log(`[${this.tagName.toLowerCase()}]`, ...args);
  }

  /**
   * Subscribe to global events
   * @param {string} eventName 
   * @param {function} callback 
   */
  subscribe(eventName, callback) {
    subscribe(eventName, callback);
    // TODO: Store subscription for cleanup if we implement a custom unsubscribe mechanism later
    // For CustomEvent on document, it's global, so cleanup is manual if needed.
  }

  /**
   * Publish a global event
   * @param {string} eventName 
   * @param {object} payload 
   */
  publish(eventName, payload) {
    publish(eventName, payload);
  }

  /**
   * Scoped query selector
   * @param {string} selector 
   * @returns {Element}
   */
  select(selector) {
    return this.querySelector(selector);
  }

  /**
   * Scoped query selector all
   * @param {string} selector 
   * @returns {NodeList}
   */
  selectAll(selector) {
    return this.querySelectorAll(selector);
  }

  /**
   * Override to bind DOM events
   */
  bindEvents() {}

  /**
   * Override to unbind DOM events
   */
  unbindEvents() {}
}
