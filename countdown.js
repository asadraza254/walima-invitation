const gathering = Date.parse(document.getElementById("gathering-time").dateTime);
const digits = document.querySelectorAll(".clock b");

function updateCountdown() {
  const remaining = gathering - Date.now();
  if (remaining <= 0) {
    document.getElementById("remaining").hidden = true;
    document.getElementById("welcome").hidden = false;
    return;
  }

  const seconds = Math.ceil(remaining / 1000);
  const values = [
    Math.floor(seconds / 86400),
    Math.floor(seconds / 3600) % 24,
    Math.floor(seconds / 60) % 60,
    seconds % 60
  ];
  digits.forEach((digit, i) => {
    digit.textContent = String(values[i]).padStart(2, "0");
  });
  // Align to the next second, even after a background tab has been paused.
  setTimeout(updateCountdown, remaining % 1000 || 1000);
}

updateCountdown();
document.querySelector(".countdown").hidden = false;
