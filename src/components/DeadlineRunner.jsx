import { useEffect, useMemo, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { CalendarClock, ChevronRight } from "lucide-react";
import { importantDates } from "../data/importantDates";
import {
  formatDaysRemaining,
  getUpcomingMilestone,
} from "../utils/deadlines";

const REFRESH_MS = 60_000;

function RunnerSegment({ milestone, daysLabel }) {
  const title = milestone.item.shortTitle || milestone.item.title;

  return (
    <span className="deadline-runner-segment">
      <span className="deadline-runner-badge">Next Deadline</span>
      <span className="deadline-runner-dot" aria-hidden="true" />
      <span className="deadline-runner-title">{title}</span>
      <span className="deadline-runner-dot" aria-hidden="true" />
      <span className="deadline-runner-date">{milestone.item.date}</span>
      <span className="deadline-runner-dot" aria-hidden="true" />
      <span className="deadline-runner-countdown">{daysLabel}</span>
      <span className="deadline-runner-dot deadline-runner-hide-mobile" aria-hidden="true" />
      <span className="deadline-runner-link deadline-runner-hide-mobile">
        View all dates
        <ChevronRight size={14} strokeWidth={2.25} aria-hidden="true" />
      </span>
    </span>
  );
}

export default function DeadlineRunner() {
  const reduceMotion = useReducedMotion();
  const [milestone, setMilestone] = useState(() =>
    getUpcomingMilestone(importantDates)
  );
  const [heroInView, setHeroInView] = useState(true);

  useEffect(() => {
    const refreshMilestone = () => {
      setMilestone(getUpcomingMilestone(importantDates));
    };

    refreshMilestone();
    const intervalId = window.setInterval(refreshMilestone, REFRESH_MS);
    return () => window.clearInterval(intervalId);
  }, []);

  useEffect(() => {
    const hero = document.getElementById("hero");
    if (!hero) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setHeroInView(entry.isIntersecting);
      },
      { threshold: 0 }
    );

    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  const daysLabel = formatDaysRemaining(milestone.daysRemaining);

  const ariaLabel = useMemo(() => {
    const title = milestone.item.shortTitle || milestone.item.title;
    return `Next deadline: ${title}, ${milestone.item.date}. ${daysLabel}. View all important dates.`;
  }, [milestone, daysLabel]);

  const runnerClass = heroInView
    ? "deadline-runner deadline-runner--visible"
    : "deadline-runner deadline-runner--hidden";

  return (
    <a
      href="#dates"
      className={runnerClass}
      aria-label={ariaLabel}
      aria-hidden={!heroInView}
      tabIndex={heroInView ? 0 : -1}
    >
      <span className="deadline-runner-accent" aria-hidden="true" />

      <span className="deadline-runner-icon-wrap" aria-hidden="true">
        <CalendarClock size={15} strokeWidth={2.25} />
      </span>

      <div className="deadline-runner-viewport">
        {reduceMotion ? (
          <span className="deadline-runner-static">
            <RunnerSegment milestone={milestone} daysLabel={daysLabel} />
          </span>
        ) : (
          <div className="deadline-runner-track">
            <RunnerSegment milestone={milestone} daysLabel={daysLabel} />
            <RunnerSegment milestone={milestone} daysLabel={daysLabel} />
          </div>
        )}
      </div>
    </a>
  );
}
