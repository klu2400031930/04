import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// PWA installation prompt
// PWA installation prompt

window.addEventListener('beforeinstallprompt', (e) => {
  // Prevent Chrome 67 and earlier from automatically showing the prompt
  e.preventDefault();
  // Stash the event so it can be triggered later
  // deferredPrompt = e;

  // Show install button or notification
  console.log('PWA install prompt ready');
});

// Handle successful installation
window.addEventListener('appinstalled', () => {
  console.log('PWA was installed');
  // deferredPrompt = null;
});
