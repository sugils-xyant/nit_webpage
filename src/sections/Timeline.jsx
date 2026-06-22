import { useRef, useState, useEffect, useCallback } from "react";
import { motion, useInView } from "framer-motion";
import { CalendarDays, Sparkles } from "lucide-react";
import SectionHeader from "../components/SectionHeader";
import { importantDates } from "../data/importantDates";
import { getNextDeadlineIndex } from "../utils/deadlines";

const JOURNEY_DURATION = 10;
const timelineData = importantDates;

export default function Timeline() {
  const sectionRef = useRef(null);
  const journeyRef = useRef(null);
  const nextMilestoneIndex = getNextDeadlineIndex(timelineData);

  const isInView = useInView(sectionRef, {
    once: false,
    amount: 0.25,
  });

  const [journeyActive, setJourneyActive] = useState(false);
  const timerRef = useRef(null);

  const startJourney = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setJourneyActive(false);
    timerRef.current = setTimeout(() => {
      setJourneyActive(true);
      timerRef.current = null;
    }, 60);
  }, []);

  useEffect(() => {
    if (isInView) {
      startJourney();
      return () => {
        if (timerRef.current) clearTimeout(timerRef.current);
      };
    }
    setJourneyActive(false);
  }, [isInView, startJourney]);

  useEffect(() => {
    const handleHashNav = () => {
      if (window.location.hash !== "#dates") return;
      setTimeout(() => {
        if (!sectionRef.current) return;
        const rect = sectionRef.current.getBoundingClientRect();
        const inViewport =
          rect.top < window.innerHeight * 0.85 && rect.bottom > 0;
        if (inViewport) startJourney();
      }, 450);
    };

    window.addEventListener("hashchange", handleHashNav);
    if (window.location.hash === "#dates") handleHashNav();

    return () => window.removeEventListener("hashchange", handleHashNav);
  }, [startJourney]);

  return (
    <section
      id="dates"
      ref={sectionRef}
      className="showcase-section timeline-section px-4 sm:px-6 bg-section-white overflow-hidden hue-sky"
    >
      <div
        className="journey-ambient journey-ambient--gold"
        aria-hidden="true"
      />
      <div
        className="journey-ambient journey-ambient--slate"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="Important Dates"
          title="Your Conference Journey"
          titleClassName="section-title mb-2"
          subtitle="Follow the path from abstract submission to conference day — a guided journey through every milestone of ICNGM 2026."
          subtitleClassName="section-subtitle text-base max-w-2xl mx-auto"
        />

        <div className="journey-glass-shell rounded-2xl sm:rounded-[1.75rem] p-3 sm:p-5 lg:p-6">
          <div className="journey-mobile-labels flex justify-between items-center mb-3 md:hidden px-0.5">
            <span className="journey-track-label">Start</span>
            <span className="journey-track-label journey-track-label--end">
              Conference Day
            </span>
          </div>

          <div
            ref={journeyRef}
            className={`journey-timeline ${journeyActive ? "journey-start" : ""}`}
            style={{ "--journey-duration": `${JOURNEY_DURATION}s` }}
          >
            <div className="journey-zigzag relative mx-auto w-full max-w-4xl lg:max-w-5xl">
              {/* Center / left vertical track */}
              <div
                className="journey-track-block journey-track-block--center absolute top-0 bottom-0 flex flex-col items-center pointer-events-none"
                aria-hidden="true"
              >
                <span className="journey-track-label hidden md:block mb-2 shrink-0">
                  Start
                </span>

                <div className="journey-track flex-1 w-full min-h-[8rem] md:min-h-[10rem]">
                  <div className="journey-rail" />
                  <div className="journey-line-bg" />
                  <div className="journey-line-progress" />

                  <div className="journey-traveler">
                    <div className="journey-traveler-glow" />
                    <div className="journey-traveler-core" />
                  </div>
                </div>

                <span className="journey-track-label journey-track-label--end hidden md:block mt-2 shrink-0">
                  Conference Day
                </span>
              </div>

              <div className="journey-zigzag-rows relative z-10 flex flex-col gap-3 sm:gap-4 md:gap-5 lg:gap-6">
                {timelineData.map((item, index) => {
                  const isLeft = index % 2 === 0;
                  const isFeatured = item.title === "Conference Days";

                  return (
                    <div
                      key={index}
                      className={`journey-zigzag-row ${
                        isLeft
                          ? "journey-zigzag-row--left"
                          : "journey-zigzag-row--right"
                      }`}
                    >
                      <div className="journey-zigzag-node flex justify-center items-center">
                        <div
                          className={`journey-node journey-node-${index + 1}`}
                        >
                          <div className="journey-node-ring" />
                          <div className="journey-node-core" />
                        </div>
                      </div>

                      <motion.div
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.55, delay: index * 0.08 }}
                        viewport={{ once: true, amount: 0.2 }}
                        className={`journey-zigzag-card journey-milestone-card journey-milestone-${index + 1} ${
                          isFeatured ? "journey-milestone-card--featured" : ""
                        } ${index === nextMilestoneIndex ? "journey-milestone-card--next" : ""}`}
                      >
                        <div
                          className="journey-milestone-shine"
                          aria-hidden="true"
                        />

                        <div className="relative z-10">
                          <div className="journey-card-head flex items-center justify-between gap-2 sm:gap-3 mb-3">
                            <span className="journey-step">
                              {String(index + 1).padStart(2, "0")}
                            </span>
                            <span className="journey-date-pill">
                              <CalendarDays size={14} strokeWidth={2.25} />
                              <span>{item.date}</span>
                            </span>
                          </div>

                          <div className="flex items-start gap-2 mb-1.5 sm:mb-2">
                            {isFeatured && (
                              <Sparkles
                                size={17}
                                className="text-[var(--accent)] shrink-0 mt-1"
                                strokeWidth={2}
                              />
                            )}
                            <h3 className="journey-card-title">{item.title}</h3>
                          </div>

                          <p className="journey-card-desc">{item.description}</p>
                        </div>
                      </motion.div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
