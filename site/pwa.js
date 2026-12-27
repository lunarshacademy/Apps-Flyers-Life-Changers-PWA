"use strict";
if ("serviceWorker" in navigator && window.isSecureContext) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(err => console.warn("Mode hors ligne indisponible", err));
  });
}
const installButton = document.getElementById("install-app");
let installPrompt;
const standalone = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
const ios = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
if (ios && !standalone()) installButton.hidden = false;
window.addEventListener("beforeinstallprompt", event => {
  event.preventDefault();
  installPrompt = event;
  if (!standalone()) installButton.hidden = false;
});
installButton.addEventListener("click", async () => {
  if (installPrompt) {
    await installPrompt.prompt();
    installPrompt = null;
    installButton.hidden = true;
  } else if (ios) {
    alert("Dans le menu Partager de votre navigateur, choisissez « Sur l’écran d’accueil ».");
  }
});
window.addEventListener("appinstalled", () => {installPrompt = null; installButton.hidden = true;});
