/**
 * Global Event Bus using CustomEvent
 * Provides a lightweight pub/sub mechanism for component communication.
 */

export const subscribe = (eventName, callback) => {
  document.addEventListener(eventName, (event) => {
    callback(event.detail);
  });
};

export const publish = (eventName, payload = {}) => {
  const event = new CustomEvent(eventName, {
    detail: payload,
    bubbles: true,
    cancelable: true
  });
  document.dispatchEvent(event);
};

export default {
  subscribe,
  publish
};
