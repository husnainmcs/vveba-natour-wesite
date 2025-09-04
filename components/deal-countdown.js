// components/DealCountdown.js
import { useState, useEffect } from 'react';

const DealCountdown = ({ dealEndDate }) => {
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  function calculateTimeLeft() {
    const difference = new Date(dealEndDate) - new Date();
    let timeLeft = {};

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60)
      };
    }
    return timeLeft;
  }

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, [dealEndDate]);

  return (
    <div className="deal-countdown">
      <div className="deal-countdown__container">
        <h3 className="deal-countdown__title">Special Summer Offer Ends In:</h3>
        <div className="deal-countdown__timer">
          <div className="deal-countdown__unit">
            <span className="deal-countdown__number">{String(timeLeft.days || 0).padStart(2, '0')}</span>
            <span className="deal-countdown__label">Days</span>
          </div>
          <div className="deal-countdown__colon">:</div>
          <div className="deal-countdown__unit">
            <span className="deal-countdown__number">{String(timeLeft.hours || 0).padStart(2, '0')}</span>
            <span className="deal-countdown__label">Hours</span>
          </div>
          <div className="deal-countdown__colon">:</div>
          <div className="deal-countdown__unit">
            <span className="deal-countdown__number">{String(timeLeft.minutes || 0).padStart(2, '0')}</span>
            <span className="deal-countdown__label">Minutes</span>
          </div>
          <div className="deal-countdown__colon">:</div>
          <div className="deal-countdown__unit">
            <span className="deal-countdown__number">{String(timeLeft.seconds || 0).padStart(2, '0')}</span>
            <span className="deal-countdown__label">Seconds</span>
          </div>
        </div>
        <button className="deal-countdown__button">Book Now & Save 30%</button>
        <p className="deal-countdown__note">Limited time offer. Prices go up after the timer expires!</p>
      </div>
    </div>
  );
};

export default DealCountdown;