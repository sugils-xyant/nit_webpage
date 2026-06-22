import { motion } from "framer-motion";
import { Leaf, Globe, FlaskConical, Rocket } from "lucide-react";

const easeOut = [0.22, 1, 0.36, 1];

const headerReveal = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: easeOut, staggerChildren: 0.12 },
  },
};

const headerItem = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: easeOut },
  },
};

const cardReveal = {
  hidden: { opacity: 0, y: 32, scale: 0.96 },
  visible: (index) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      delay: index * 0.1,
      ease: easeOut,
    },
  }),
};

const benefits = [
  {
    icon: Leaf,
    title: "Sustainable Technologies",
    description:
      "Explore innovative green technologies for environmental protection and resource recovery.",
  },
  {
    icon: Globe,
    title: "Global Collaboration",
    description:
      "Interact with leading researchers, academicians, and industry experts worldwide.",
  },
  {
    icon: FlaskConical,
    title: "Knowledge Exchange",
    description:
      "Discover advanced research findings, treatment technologies, and industrial applications.",
  },
  {
    icon: Rocket,
    title: "Future Perspectives",
    description:
      "Gain insights into next-generation solutions for sustainability and circular economy.",
  },
];

export default function Benefits() {
  return (
    <section className="about-intro-section px-6 bg-section-gray benefits-section hue-fuchsia">
      <div
        className="benefits-section-glow benefits-section-glow--gold"
        aria-hidden="true"
      />
      <div
        className="benefits-section-glow benefits-section-glow--warm"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto">
        <motion.div
          className="about-benefits-header text-center"
          variants={headerReveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
        >
          <motion.p variants={headerItem} className="section-eyebrow">
            Expected Benefits
          </motion.p>

          <motion.h2 variants={headerItem} className="about-focal-title">
            Why to attend this Conference?
          </motion.h2>
        </motion.div>

        <div className="benefits-glass-panel">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {benefits.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={index}
                custom={index}
                variants={cardReveal}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
                className="about-benefit-card"
              >
                <motion.div
                  className="about-benefit-icon-wrap"
                  initial={{ scale: 0.8, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.45,
                    delay: 0.15 + index * 0.1,
                    ease: easeOut,
                  }}
                  whileHover={{ rotate: 4, scale: 1.06 }}
                >
                  <Icon
                    size={32}
                    className="text-[var(--accent)]"
                    strokeWidth={1.75}
                  />
                </motion.div>

                <h3 className="about-benefit-title">{item.title}</h3>

                <p className="about-benefit-desc">{item.description}</p>
              </motion.div>
            );
          })}
        </div>
        </div>
      </div>
    </section>
  );
}
