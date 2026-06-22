import { MousePointer2, CalendarDays, MapPin } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import heroImage from "../assets/image.png";
import logo from "../assets/logo.png";
import { heroContainer, heroItem } from "../utils/motion";

const REGISTRATION_URL = "https://forms.gle/NYrZctTNWvL9aQoV6";

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const motionProps = reduceMotion
    ? {}
    : {
        variants: heroContainer,
        initial: "hidden",
        animate: "visible",
      };

  return (
    <section id="hero" className="hero-section hero-photo">
      <div className="hero-photo-stage">
        <div
          className="hero-photo-bg"
          style={{ backgroundImage: `url(${heroImage})` }}
          aria-hidden="true"
        />
        <div className="hero-photo-overlay" aria-hidden="true" />

        <motion.div className="hero-inner" {...motionProps}>
          <div className="hero-text-col">
            <motion.div
              variants={reduceMotion ? undefined : heroItem}
              className="hero-org"
            >
              <img
                src={logo}
                alt="NIT Tiruchirappalli"
                className="hero-org-logo"
              />
              <div className="hero-org-text">
                <p className="hero-org-name">NIT TIRUCHIRAPPALLI</p>
                <p className="hero-org-sub">National Institute of Technology</p>
              </div>
              <span className="hero-org-divider" aria-hidden="true" />
              <span className="hero-org-parc">
                <img src="/speakers/chem icon.png" alt="SPARC" />
              </span>
            </motion.div>

            <motion.p
              variants={reduceMotion ? undefined : heroItem}
              className="hero-pretitle"
            >
              International Conference on
            </motion.p>

            <motion.h1
              variants={reduceMotion ? undefined : heroItem}
              className="hero-title"
            >
              Next-Generation Materials
            </motion.h1>

            <motion.span
              variants={reduceMotion ? undefined : heroItem}
              className="hero-title-underline"
              aria-hidden="true"
            />

            <motion.p
              variants={reduceMotion ? undefined : heroItem}
              className="hero-subtitle"
            >
              Sustainable Energy &amp; Circular Resource Recovery through
              Membrane Technologies
            </motion.p>

            <motion.div
              variants={reduceMotion ? undefined : heroItem}
              className="hero-date-brush"
            >
              <span className="hero-date-main">
                <CalendarDays size={17} strokeWidth={2.25} />
                15–17 October 2026
              </span>
              <span className="hero-loc">
                <MapPin size={15} strokeWidth={2.25} />
                NIT Tiruchirappalli, India
              </span>
            </motion.div>

            <motion.div
              variants={reduceMotion ? undefined : heroItem}
              className="hero-cta-row"
            >
              <button
                type="button"
                onClick={() => window.open(REGISTRATION_URL, "_blank")}
                className="register-btn btn-brand register-btn-shine inline-flex items-center gap-2 px-8 sm:px-10 py-3.5 rounded-full font-bold transition-all duration-300 text-sm sm:text-base"
              >
                <span className="pointer-icon">
                  <MousePointer2 size={18} />
                </span>
                Register Now
              </button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
