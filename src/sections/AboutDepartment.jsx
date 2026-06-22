import { motion } from "framer-motion";
import deptImage from "../assets/dept_of_ch.png";

const easeOut = [0.22, 1, 0.36, 1];

const panelReveal = {
  hidden: { opacity: 0, x: -48 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.85, ease: easeOut, staggerChildren: 0.1 },
  },
};

const imageReveal = {
  hidden: { opacity: 0, x: 48, scale: 0.94 },
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: { duration: 0.85, ease: easeOut },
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

const statReveal = {
  hidden: { opacity: 0, y: 16, scale: 0.96 },
  visible: (index) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.5,
      delay: 0.45 + index * 0.08,
      ease: easeOut,
    },
  }),
};

const departmentStats = [
  { value: "1967", label: "Established" },
  { value: "Top 7", label: "In India" },
  { value: "UG PG PhD", label: "Programs" },
  { value: "6+", label: "Major Labs" },
];

export default function AboutDepartment() {
  return (
    <section className="about-intro-section px-6 bg-section-warm hue-violet">
      <div
        className="about-intro-ambient about-intro-ambient--gold top-1/4 -left-28 h-72 w-72"
        aria-hidden="true"
      />
      <div
        className="about-intro-ambient about-intro-ambient--slate -bottom-32 right-0 h-80 w-80"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto grid lg:grid-cols-2 gap-8 lg:gap-10 items-stretch">
        <motion.div
          variants={panelReveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="about-glass-panel about-glass-panel--warm pl-7 lg:pl-8">
            <motion.p variants={itemReveal} className="section-eyebrow">
              About Department
            </motion.p>

            <motion.h2 variants={itemReveal} className="about-focal-title mb-8">
              Department of Chemical Engineering
            </motion.h2>

            <motion.p variants={itemReveal} className="about-body-text mb-6">
              Established in 1967, the Department of Chemical
              Engineering at NIT Tiruchirappalli is regarded as one
              of India's premier centres for chemical engineering
              education and research.
            </motion.p>

            <motion.p variants={itemReveal} className="about-body-text mb-6">
              Ranked among the top chemical engineering divisions
              in the country, the department offers undergraduate,
              postgraduate, and doctoral programs across diverse
              specializations.
            </motion.p>

            <motion.p variants={itemReveal} className="about-body-text">
              The department is supported by highly qualified faculty
              members and state-of-the-art laboratories in Fluid
              Mechanics, Heat & Mass Transfer, Mechanical Operations,
              Reaction Engineering, Process Control, and Biotechnology.
            </motion.p>

            <div className="grid grid-cols-2 gap-4 mt-10">
              {departmentStats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  custom={index}
                  variants={statReveal}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.5 }}
                  whileHover={{ y: -4, transition: { duration: 0.25 } }}
                  className="about-stat-card"
                >
                  <h3 className="about-stat-value">{stat.value}</h3>
                  <p className="about-stat-label">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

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
              src={deptImage}
              alt="Department of Chemical Engineering"
              className="w-full object-cover h-[320px] lg:absolute lg:inset-0 lg:h-full"
              initial={{ scale: 1.08 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.1, ease: easeOut }}
            />
          </motion.div>
        </motion.div>
      </div>

    </section>
  );
}
