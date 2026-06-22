import { motion } from "framer-motion";
import { CalendarDays, ArrowRight } from "lucide-react";
import { importantDates } from "../data/importantDates";
import { getNextDeadlineIndex } from "../utils/deadlines";
import { fadeUp, staggerContainer, staggerItem, viewportOnce } from "../utils/motion";

export default function ImportantDatesSummary() {
  const nextIndex = getNextDeadlineIndex(importantDates);

  return (
    <motion.div
      className="dates-summary-shell"
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
    >
      <div className="dates-summary-head">
        <div>
          <p className="dates-summary-eyebrow">Deadlines at a Glance</p>
          <h3 className="dates-summary-title">Important Dates</h3>
        </div>
        <a href="#dates" className="dates-summary-link">
          Full timeline
          <ArrowRight size={14} strokeWidth={2.25} />
        </a>
      </div>

      <motion.div
        className="dates-summary-grid"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
      >
        {importantDates.map((item, index) => (
          <motion.div
            key={item.title}
            variants={staggerItem}
            className={`dates-summary-card ${
              item.featured ? "dates-summary-card--featured" : ""
            } ${index === nextIndex ? "dates-summary-card--next" : ""}`}
          >
            <span className="dates-summary-step">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="dates-summary-date">
              <CalendarDays size={13} strokeWidth={2.25} />
              {item.date}
            </span>
            <p className="dates-summary-label">{item.shortTitle}</p>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}
