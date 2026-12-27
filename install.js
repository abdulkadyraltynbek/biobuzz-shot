// Lets people keep the game on their phone or computer and play it offline.

let installPrompt = null;

const isInstalled =
  matchMedia("(display-mode: standalone)").matches || navigator.standalone;
// An iPad calls itself a Mac, but only the iPad has a touch screen.
const isApple =
  /iPhone|iPad|iPod/.test(navigator.userAgent) ||
  (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);

function renderInstall() {
  byId("install").hidden = isInstalled || !location.protocol.startsWith("http");
  byId("install-button").hidden = !installPrompt;
  const steps = isApple
    ? "In Safari press Share, then Add to Home Screen."
    : "In the browser menu ⋮ choose Install app or Add to Home screen.";
  byId("install-steps").textContent =
    text("It opens like an app and works without the internet.") +
    (installPrompt ? "" : ` ${text(steps)}`);
}

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  installPrompt = event;
  renderInstall();
});

window.addEventListener("appinstalled", () => {
  installPrompt = null;
  byId("install").hidden = true;
});

byId("install-button").addEventListener("click", async () => {
  const prompt = installPrompt;
  installPrompt = null;
  await prompt?.prompt();
  renderInstall();
});

if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  navigator.serviceWorker.register("sw.js").catch(() => {
    // The game still works online.
  });
}

renderInstall();
