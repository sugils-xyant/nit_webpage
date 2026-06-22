import { motion } from "framer-motion";
import aboutImage from "../assets/about_section_image.png";

const easeOut = [0.22, 1, 0.36, 1];

const imageReveal = {
  hidden: { opacity: 0, x: -48, scale: 0.94 },
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: { duration: 0.85, ease: easeOut },
  },
};

const panelReveal = {
  hidden: { opacity: 0, x: 48 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.85, ease: easeOut, staggerChildren: 0.12 },
  },
};

const itemReveal = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: easeOut },
  },
};

export default function AboutConference() {
  return (
    <section
      id="about"
      className="about-intro-section px-6 bg-section-white hue-indigo"
    >
      <div
        className="about-intro-ambient about-intro-ambient--gold -top-32 -right-20 h-80 w-80"
        aria-hidden="true"
      />
      <div
        className="about-intro-ambient about-intro-ambient--slate -bottom-40 -left-24 h-96 w-96"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto grid lg:grid-cols-2 gap-8 lg:gap-10 items-stretch">
        <motion.div
          className="lg:h-full"
          variants={imageReveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
        >
          <motion.div
            className="about-image-frame lg:h-full"
            whileHover={{ scale: 1.015 }}
            transition={{ duration: 0.4, ease: easeOut }}
          >
            <motion.img
              src={aboutImage}
              alt="About the conference"
              className="w-full object-cover h-[320px] lg:absolute lg:inset-0 lg:h-full"
              initial={{ scale: 1.08 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.1, ease: easeOut }}
            />
          </motion.div>
        </motion.div>

        <motion.div
          variants={panelReveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
        >
          <div className="about-glass-panel pl-7 lg:pl-8">
            <motion.p variants={itemReveal} className="section-eyebrow">
              About The Conference
            </motion.p>

            <motion.h2 variants={itemReveal} className="about-focal-title mb-8">
              Advancing Sustainable Energy &
              Circular Resource Recovery
            </motion.h2>

            <motion.p variants={itemReveal} className="about-body-text mb-6">
              The conference aims to bring together experts,
              researchers, academicians, and industry professionals
              from India and abroad to promote scientific discussion,
              collaboration, and knowledge transfer in chemical
              engineering, wastewater treatment, membrane separation,
              and industrial applications.
            </motion.p>

            <motion.p variants={itemReveal} className="about-body-text mb-6">
              Keynote speakers from around the world will address
              both fundamental and industrial challenges related to
              environmental pollution control, prevention, waste
              minimization, and sustainable resource utilization.
            </motion.p>

            <motion.p variants={itemReveal} className="about-body-text">
              The conference provides a unique platform for exchanging
              innovative ideas, emerging technologies, and advanced
              research developments that contribute to a sustainable
              future.
            </motion.p>
          </div>
        </motion.div>
      </div>

    </section>
  );
}
