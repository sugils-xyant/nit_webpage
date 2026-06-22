import { useEffect, useState } from "react";
import { Hourglass, CalendarDays, Clock, Timer } from "lucide-react";

export default function Countdown() {
  const conferenceDate = new Date("2026-10-15T09:00:00");

  const calculateTimeLeft = () => {
    const difference = conferenceDate - new Date();

    return {
      days: Math.max(0, Math.floor(difference / (1000 * 60 * 60 * 24))),
      hours: Math.max(0, Math.floor((difference / (1000 * 60 * 60)) % 24)),
      minutes: Math.max(0, Math.floor((difference / 1000 / 60) % 60)),
      seconds: Math.max(0, Math.floor((difference / 1000) % 60)),
    };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const units = [
    { value: timeLeft.days, label: "Days", Icon: CalendarDays },
    { value: timeLeft.hours, label: "Hours", Icon: Clock },
    { value: timeLeft.minutes, label: "Minutes", Icon: Timer },
    { value: timeLeft.seconds, label: "Seconds", Icon: Hourglass },
  ];

  return (
    <div
      className="metrics-panel"
      aria-live="polite"
      aria-label="Conference countdown"
    >
      <p className="metrics-panel-title">
        <span className="metrics-hourglass" aria-hidden="true">
          <Hourglass size={15} strokeWidth={2} />
        </span>
        Conference Begins In
      </p>

      <div className="mx-grid">
        {units.map((item) => (
          <div className="mx-cell" key={item.label}>
            <item.Icon
              className="mx-cell-icon"
              size={18}
              strokeWidth={2}
              aria-hidden="true"
            />
            <span className="mx-num mx-num--time">
              {String(item.value).padStart(2, "0")}
            </span>
            <span className="mx-lbl">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
