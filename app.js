const clockEl = document.getElementById("clock");
const dateEl  = document.getElementById("date");

function updateClock() {
  const now = new Date();

  clockEl.textContent = now.toLocaleTimeString("es-MX", {
    hour:   "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });

  dateEl.textContent = now.toLocaleDateString("es-MX", {
    weekday: "long",
    year:    "numeric",
    month:   "long",
    day:     "numeric",
  });
}

updateClock();
setInterval(updateClock, 1000);

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("sw.js")
      .catch((err) => console.error("Service Worker error:", err));
  });
}
