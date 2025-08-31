export function showMessage(where, message) {
  const el = document.getElementById(where);
  el.textContent = message;
  setTimeout(() => {
    el.textContent = "";
  }, 2500);
}

export function updateClock() {
  const now = new Date();
  document.getElementById("full-day").textContent = now.toLocaleDateString();
  document.getElementById("hour").textContent = String(now.getHours()).padStart(2, "0");
  document.getElementById("minute").textContent = String(now.getMinutes()).padStart(2, "0");
  document.getElementById("second").textContent = String(now.getSeconds()).padStart(2, "0");
}
