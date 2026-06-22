import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  CalendarDays,
  MapPin,
  Mic2,
  Globe2,
  ScrollText,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import ImportantDatesSummary from "../components/ImportantDatesSummary";
import SectionHeader from "../components/SectionHeader";
import {
  cardReveal,
  fadeUp,
  scaleIn,
  staggerContainer,
  staggerItem,
  viewportOnce,
} from "../utils/motion";

const domesticFees = [
  { category: "Faculty & Researchers", fee: "₹4,500" },
  { category: "Industry Delegates", fee: "₹5,500" },
  { category: "Research Scholars", fee: "₹3,500" },
  { category: "PG Students", fee: "₹2,500" },
  { category: "Attendees & Accompanying Person", fee: "₹2,000" },
];

const internationalFees = [
  { category: "Faculty & Researchers", fee: "$300" },
  { category: "Industry Delegates", fee: "$350" },
  { category: "Research Scholars", fee: "$150" },
  { category: "PG Students", fee: "$100" },
  { category: "Attendees & Accompanying Person", fee: "$100" },
];

const registrationBenefits = [
  { icon: CalendarDays, text: "15–17 October 2026" },
  { icon: MapPin, text: "NIT Tiruchirappalli" },
  { icon: Mic2, text: "Keynote Sessions" },
  { icon: Globe2, text: "International Speakers" },
  { icon: ScrollText, text: "Presentation Certificate" },
];

const REGISTRATION_URL = "https://forms.gle/NYrZctTNWvL9aQoV6";

function PricingCards({ title, fees }) {
  return (
    <div className="mb-6 last:mb-0">
      <h4 className="reg-pricing-group-title">{title}</h4>
      <motion.div
        className="reg-pricing-grid"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
      >
        {fees.map((item, index) => (
          <motion.div key={index} variants={staggerItem} className="reg-pricing-card">
            <span className="reg-pricing-category">{item.category}</span>
            <span className="reg-pricing-fee">{item.fee}</span>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

export default function Registration() {
  const qrRef = useRef(null);
  const qrInView = useInView(qrRef, { once: true, amount: 0.5 });

  return (
    <section
      id="registration"
      className="showcase-section px-4 sm:px-6 bg-section-white hue-purple"
    >
      <div
        className="about-intro-ambient about-intro-ambient--gold -top-16 -left-20 h-72 w-72"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="Registration Open"
          title="Join ICNGM 2026"
          subtitle="Present your research, engage with global experts, and contribute to discussions on sustainable technologies, membrane science, and advanced chemical engineering."
        />

        <div className="mb-6 lg:mb-8">
          <ImportantDatesSummary />
        </div>

        <motion.div
          className="reg-showcase-shell p-5 sm:p-6 lg:p-8"
          variants={cardReveal}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-start">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
            >
              <span className="reg-open-badge">
                <Sparkles size={14} strokeWidth={2} />
                Registration Open
              </span>

              <h3 className="reg-benefits-title mt-5 mb-2">
                Secure Your Participation
              </h3>

              <p className="text-sm text-slate-500 mb-4 font-medium">
                Registration Benefits
              </p>

              <motion.div
                className="space-y-1"
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
              >
                {registrationBenefits.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <motion.div key={index} variants={staggerItem} className="reg-benefit-item">
                      <span className="reg-benefit-icon">
                        <Icon size={16} strokeWidth={1.75} />
                      </span>
                      <span>{item.text}</span>
                    </motion.div>
                  );
                })}
              </motion.div>
            </motion.div>

            <motion.div
              className="reg-cta-zone lg:order-none"
              variants={scaleIn}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
            >
              <div className="reg-qr-frame" ref={qrRef}>
                <img
                  src="/speakers/qr-code.jpeg"
                  alt="Registration QR"
                  className="w-56 h-56 sm:w-64 sm:h-64 object-contain"
                />
                {qrInView ? (
                  <span className="qr-scanline" aria-hidden="true" />
                ) : null}
              </div>

              <p className="reg-cta-sub">Scan To Register (or)</p>

              <a
                href={REGISTRATION_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="reg-cta-btn"
              >
                Register Now
                <ArrowRight size={18} strokeWidth={2.25} />
              </a>
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
            >
              <PricingCards title="Domestic Participants" fees={domesticFees} />
              <PricingCards title="International Participants" fees={internationalFees} />
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          className="reg-footer-note max-w-3xl mx-auto"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          Registration provides access to all technical sessions,
          keynote lectures, conference materials, networking
          opportunities, and participation certificate.
        </motion.div>
      </div>

    </section>
  );
}
