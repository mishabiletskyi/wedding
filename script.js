const countdownRoot = document.querySelector(".countdown");

if (countdownRoot) {
  const targetDate = new Date(countdownRoot.dataset.date);
  const daysNode = countdownRoot.querySelector('[data-unit="days"]');
  const hoursNode = countdownRoot.querySelector('[data-unit="hours"]');
  const minutesNode = countdownRoot.querySelector('[data-unit="minutes"]');
  const secondsNode = countdownRoot.querySelector('[data-unit="seconds"]');

  const updateCountdown = () => {
    const now = new Date();
    const diff = targetDate - now;

    if (diff <= 0) {
      daysNode.textContent = "000";
      hoursNode.textContent = "00";
      minutesNode.textContent = "00";
      secondsNode.textContent = "00";
      return;
    }

    const totalSeconds = Math.floor(diff / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    daysNode.textContent = String(days).padStart(3, "0");
    hoursNode.textContent = String(hours).padStart(2, "0");
    minutesNode.textContent = String(minutes).padStart(2, "0");
    secondsNode.textContent = String(seconds).padStart(2, "0");
  };

  updateCountdown();
  window.setInterval(updateCountdown, 1000);
}
