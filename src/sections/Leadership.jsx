import { motion } from "framer-motion";
import SectionHeader from "../components/SectionHeader";
import { cardReveal, staggerContainer, staggerItem, viewportOnce } from "../utils/motion";

const leaders = [
  {
    key: "patron",
    role: "Chief Patron",
    name: "Dr. G. Aghila",
    title: "Director",
    affiliation: "NIT Tiruchirappalli",
    image: "/speakers/Speaker16.jpg",
    alt: "Dr G Aghila",
    patron: true,
  },
  {
    key: "convener",
    role: "Convener",
    name: "Dr. G. Arthanareeswaran",
    title: " Head of the Department (Department of Chemical Engineering)",
    affiliation: "NIT Tiruchirappalli",
    image: "/speakers/Speaker17.jpg",
    alt: "Dr Arthanareeswaran",
    patron: false,
  },
];

export default function Leadership() {
  return (
    <section id="leadership" className="showcase-section px-4 sm:px-6 bg-section-white leadership-section hue-amber">
      <div
        className="about-intro-ambient about-intro-ambient--gold top-1/4 -right-20 h-96 w-96"
        aria-hidden="true"
      />
      <div
        className="about-intro-ambient about-intro-ambient--amber -bottom-32 -left-20 h-80 w-80"
        aria-hidden="true"
      />

      <div className="relative max-w-5xl mx-auto">
        <SectionHeader
          eyebrow="Conference Leadership"
          title="Patron & Convener"
          titleClassName="about-focal-title"
        />

        <motion.div
          className="leadership-showcase-shell"
          variants={cardReveal}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <motion.div
            className="leadership-showcase-grid"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            {leaders.map((leader) => (
              <motion.div
                key={leader.key}
                variants={staggerItem}
                className={`leadership-showcase-item leadership-portrait-hover ${
                  leader.patron
                    ? "leadership-showcase-item--patron"
                    : "leadership-showcase-item--convener"
                }`}
              >
                <div className="leadership-portrait-frame leadership-portrait-frame--large">
                  <img src={leader.image} alt={leader.alt} />
                </div>

                <span className="leadership-role">{leader.role}</span>

                <h3 className="leadership-name--large">{leader.name}</h3>

                <p className="leadership-title--large">{leader.title}</p>

                <p className="leadership-affiliation--large">{leader.affiliation}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>

    </section>
  );
}
