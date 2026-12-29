import React, { useEffect } from "react";

// Turns an end time into words like "5h 30m 32s"
function getTimeLeft(expiryDate) {
  const millisLeft = expiryDate - Date.now();
  if (millisLeft <= 0) return "Ended";

  const totalSeconds = Math.floor(millisLeft / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return `${hours}h ${minutes}m ${seconds}s`;
}

const Countdown = ({ expiryDate }) => {
  // Update this clock once every second
  useEffect(() => {
    function updateClock() {
      document
        .querySelectorAll(`[data-expiry="${expiryDate}"]`)
        .forEach((clock) => {
          clock.textContent = getTimeLeft(expiryDate);
        });
    }
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, [expiryDate]);

  return <div className="de_countdown" data-expiry={expiryDate}></div>;
};

export default Countdown;