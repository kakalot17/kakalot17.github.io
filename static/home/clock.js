let lastTime = "";

function updateClock() {
  const clock = document.getElementById("clock");
  const time = new Date().toLocaleString("en-IE", {
    timeZone: "America/Sao_Paulo",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  if (time !== lastTime) {
    clock.textContent = time;
    lastTime = time;
  }
}

setInterval(updateClock, 1000);