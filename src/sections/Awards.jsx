import {
  Trophy,
  GraduationCap,
  Presentation,
  Sparkles,
  BookOpen,
  Award,
} from "lucide-react";
import { motion } from "framer-motion";

const easeOut = [0.22, 1, 0.36, 1];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay, ease: easeOut },
  }),
};

const awards = [
  {
    title: "Best Paper Award",
    icon: Trophy,
  },
  {
    title: "Best Student Paper Award",
    icon: GraduationCap,
  },
  {
    title: "Best Poster Award",
    icon: Presentation,
  },
  {
    title: "Young Scientist Award",
    icon: Sparkles,
  },
];

const journals = [
  {
    name: "Journal of Environmental Management",
    image: "/speakers/env.jpg",
    alt: "Journal of Environmental Management",
  },
  {
    name: "Separation and Purification Technology",
    image: "/speakers/seper.png",
    alt: "Separation and Purification Technology",
  },
  {
    name: "Chemical Engineering Journal",
    image: "/speakers/CEJ.jpg",
    alt: "Chemical Engineering Journal",
  },
];

export default function Awards() {
  return (
    <section
      id="awards"
      className="showcase-section px-4 sm:px-6 bg-section-warm hue-gold"
    >
      <div
        className="about-intro-ambient about-intro-ambient--gold -top-20 left-1/2 -translate-x-1/2 h-72 w-[30rem]"
        aria-hidden="true"
      />
      <div
        className="about-intro-ambient about-intro-ambient--slate -bottom-24 -right-16 h-64 w-64"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto">
        <motion.div
          className="showcase-header text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          variants={fadeUp}
          custom={0}
        >
          <p className="section-eyebrow mb-3">Awards & Publications</p>

          <h2 className="about-focal-title mb-4">Awards and Recognition</h2>

          <p className="showcase-body-text text-sm max-w-2xl mx-auto">
            Outstanding contributions will be recognized during
            the conference and selected works will be considered
            for publication in reputed journals.
          </p>
        </motion.div>

        <motion.div
          className="awards-unified-shell awards-premium-shell"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={fadeUp}
          custom={0.1}
        >
          <div className="awards-premium-glow" aria-hidden="true" />
          <div className="awards-premium-corner awards-premium-corner--tl" aria-hidden="true" />
          <div className="awards-premium-corner awards-premium-corner--br" aria-hidden="true" />

          <div className="awards-layout-grid">
            {/* Recognition column */}
            <div className="awards-layout-col awards-layout-col--recognition">
              <div className="awards-block-head">
                <div className="awards-block-icon">
                  <Trophy size={22} strokeWidth={1.75} />
                </div>
                <div>
                  <h3 className="awards-block-title">Awards & Recognition</h3>
                  <p className="awards-block-sub">
                    Outstanding contributions will be recognized through:
                  </p>
                </div>
              </div>

              <div className="awards-card-grid awards-card-grid--recognition">
                {awards.map((award, index) => {
                  const Icon = award.icon;
                  return (
                    <motion.div
                      key={award.title}
                      className="award-prestige-card"
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true, amount: 0.3 }}
                      variants={fadeUp}
                      custom={0.08 + index * 0.06}
                    >
                      <div className="award-prestige-icon">
                        <Icon size={20} strokeWidth={1.75} />
                      </div>
                      <p className="award-prestige-name">{award.title}</p>
                    </motion.div>
                  );
                })}
              </div>

              <div className="awards-ceremony-note">
                <span className="awards-ceremony-icon" aria-hidden="true">
                  <Award size={18} strokeWidth={1.75} />
                </span>
                <span>
                  Selected awardees will receive certificates and
                  mementos during the valedictory ceremony.
                </span>
              </div>
            </div>

            <div className="awards-layout-divider" aria-hidden="true">
              <span className="awards-layout-divider-gem" />
            </div>

            {/* Publications column */}
            <div className="awards-layout-col awards-layout-col--publications">
              <div className="awards-block-head">
                <div className="awards-block-icon awards-block-icon--publications">
                  <BookOpen size={22} strokeWidth={1.75} />
                </div>
                <div>
                  <h3 className="awards-block-title">Special Issue Publications</h3>
                  <p className="awards-pub-intro">
                    Accepted abstracts and presented works will be
                    considered for publication in reputed peer-reviewed
                    journals from Elsevier.
                  </p>
                </div>
              </div>

              <div className="awards-partners-panel awards-partners-panel--compact">
                <span className="awards-partners-label">
                  Publisher & Indexing Partners
                </span>
                <div className="awards-partners-strip">
                  <div className="awards-partner-frame">
                    <img
                      src="/speakers/elsevier.jpg"
                      alt="Elsevier"
                      className="awards-partner-logo"
                    />
                  </div>
                </div>
              </div>

              <div className="awards-journal-grid awards-journal-grid--stacked">
                {journals.map((journal, index) => (
                  <motion.div
                    key={journal.name}
                    className="awards-journal-card awards-journal-card--row"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                    variants={fadeUp}
                    custom={0.12 + index * 0.08}
                  >
                    <div className="awards-journal-cover-wrap">
                      <img
                        src={journal.image}
                        alt={journal.alt}
                        className="awards-journal-cover"
                      />
                    </div>
                    <h4 className="awards-journal-name">{journal.name}</h4>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>

    </section>
  );
}
