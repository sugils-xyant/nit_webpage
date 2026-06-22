import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Atom,
  Cpu,
  Recycle,
  Droplets,
  Zap,
  ChevronDown,
} from "lucide-react";
import SectionHeader from "../components/SectionHeader";
import {
  fadeUp,
  staggerContainer,
  staggerItem,
  viewportOnce,
} from "../utils/motion";

const trackCategories = [
  {
    icon: Atom,
    title: "Materials & Nanotechnology",
    topics: [
      "Novel Materials",
      "Nanomaterials & Nanocomposites",
      "Functional Polymers",
      "Metal-Organic Frameworks (MOFs)",
    ],
  },
  {
    icon: Zap,
    title: "Energy & Sustainability",
    topics: [
      "Hydrogen Production & Purification",
      "Fuel Cells & Electrolyzers",
      "Bioenergy & Renewable Fuels",
      "Next-Generation Energy Technologies",
    ],
  },
  {
    icon: Recycle,
    title: "Membrane Technology",
    topics: [
      "Nanofiltration",
      "Ultrafiltration",
      "Reverse Osmosis",
      "Gas Separation",
      "Hydrogen Purification",
      "Membrane Distillation",
      "Electrodialysis",
      "Bio-Inspired Smart Membranes",
    ],
  },
  {
    icon: Droplets,
    title: "Water & Wastewater Engineering",
    topics: [
      "Industrial Effluent Valorization",
      "Zero Liquid Discharge Systems",
      "Wastewater Resource Recovery",
      "Waste-to-Resource Technologies",
    ],
  },
  {
    icon: Cpu,
    title: "AI & Process Systems",
    topics: [
      "AI-Driven Process Design",
      "Hybrid Separation Systems",
    ],
  },
  {
    icon: Zap,
    title: "Carbon & Climate Solutions",
    topics: [
      "Carbon Capture, Utilization & Storage (CCUS)",
      "Energy-Efficient Separation Processes",
    ],
  },
];

export default function Tracks() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleCard = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="tracks" className="showcase-section px-4 sm:px-6 bg-section-warm hue-teal">
      <div className="relative max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="Research Focus"
          title="Research Tracks"
          subtitle="Explore interdisciplinary research domains driving innovation in chemical engineering, membrane science, sustainable energy and environmental technologies."
        />

        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          {trackCategories.map((category, index) => {
            const Icon = category.icon;
            const isOpen = openIndex === index;

            return (
              <motion.div
                key={index}
                variants={staggerItem}
                className="self-start conference-card-static rounded-3xl overflow-hidden track-card"
              >
                <button
                  type="button"
                  onClick={() => toggleCard(index)}
                  className="w-full p-6 text-left flex items-center justify-between"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`track-icon-wrap w-12 h-12 rounded-xl bg-[var(--accent-soft)] flex items-center justify-center ${
                        isOpen ? "track-icon-wrap--active" : ""
                      }`}
                    >
                      <Icon size={24} className="text-[var(--accent)]" />
                    </div>

                    <div>
                      <h3 className="text-slate-900 font-semibold">
                        {category.title}
                      </h3>
                      <p className="text-slate-600 text-sm mt-1">
                        {category.topics.length} Topics
                      </p>
                    </div>
                  </div>

                  <ChevronDown
                    className={`track-chevron text-[var(--accent)] ${isOpen ? "track-chevron--open" : ""}`}
                    size={20}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 border-t border-slate-200">
                        <motion.div
                          className="pt-5 space-y-3"
                          initial="hidden"
                          animate="visible"
                          variants={{
                            visible: {
                              transition: { staggerChildren: 0.05 },
                            },
                          }}
                        >
                          {category.topics.map((topic, idx) => (
                            <motion.div
                              key={idx}
                              variants={{
                                hidden: { opacity: 0, x: -8 },
                                visible: { opacity: 1, x: 0 },
                              }}
                              className="flex items-start gap-3 text-slate-600 text-sm"
                            >
                              <span className="text-[var(--accent)] mt-[2px]">•</span>
                              <span>{topic}</span>
                            </motion.div>
                          ))}
                        </motion.div>
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.div
          className="mt-14 text-center"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full conference-card-static">
            <span className="text-[var(--accent)]">⚡</span>
            <p className="text-slate-600 text-sm">
              Covering emerging technologies in energy, sustainability,
              membranes, advanced materials, environmental engineering and
              AI-enabled process systems.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
