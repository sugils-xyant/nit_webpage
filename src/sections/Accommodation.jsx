import { motion } from "framer-motion";
import {
  BedDouble,
  Building2,
  ArrowRight,
  ExternalLink,
  Info,
} from "lucide-react";
import SectionHeader from "../components/SectionHeader";
import {
  fadeUp,
  staggerContainer,
  staggerItem,
  viewportOnce,
} from "../utils/motion";

const REGISTRATION_URL = "https://forms.gle/NYrZctTNWvL9aQoV6";
const NEARBY_HOTELS_URL =
  "https://www.google.com/maps/search/hotels+near+NIT+Tiruchirappalli,+Thuvakudi,+Tiruchirappalli";

const guestHousePoints = [
  "On-campus stay within NIT Tiruchirappalli",
  "Convenient access to conference venues",
  "Limited rooms — allocated on first-come basis",
];

export default function Accommodation() {
  return (
    <section id="accommodation" className="accom-section showcase-section px-4 sm:px-6 bg-section-white hue-green">
      <div className="accom-section-glow accom-section-glow--gold" aria-hidden="true" />
      <div className="accom-section-glow accom-section-glow--slate" aria-hidden="true" />

      <div className="relative max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="Stay & Comfort"
          title="Accommodation"
          subtitle="Plan your stay in Tiruchirappalli with on-campus guest house options or nearby hotels — all within easy reach of the conference venue."
        />

        <div className="accom-content-shell">
          <motion.div
            className="grid lg:grid-cols-2 gap-5 lg:gap-6"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            <motion.article variants={staggerItem} className="accom-card">
              <div className="accom-card-head">
                <div className="accom-card-icon">
                  <BedDouble size={24} strokeWidth={1.75} />
                </div>
              </div>

              <h3 className="accom-card-title">
                NIT Tiruchirappalli Guest House
              </h3>

              <p className="accom-card-desc">
                Delegates may request accommodation at the NIT Tiruchirappalli
                Guest House, subject to availability. Reserve your room when
                completing the conference registration form.
              </p>

              <ul className="accom-card-list">
                {guestHousePoints.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>

              <div className="accom-availability-note">
                <Info size={15} strokeWidth={2.25} />
                <span>Subject to availability — early registration advised</span>
              </div>

              <a
                href={REGISTRATION_URL}
                target="_blank"
                rel="noreferrer"
                className="accom-cta"
              >
                Reserve During Registration
                <ArrowRight size={18} strokeWidth={2.25} />
              </a>
            </motion.article>

            <motion.article variants={staggerItem} className="accom-card">
              <div className="accom-card-head">
                <div className="accom-card-icon">
                  <Building2 size={24} strokeWidth={1.75} />
                </div>
              </div>

              <h3 className="accom-card-title">Nearby Hotels in Trichy</h3>

              <p className="accom-card-desc">
                Tiruchirappalli offers a wide selection of hotels and lodges
                near the campus — from budget-friendly stays to premium
                accommodations for delegates and accompanying guests.
              </p>

              <div className="accom-hotels-preview" aria-hidden="true">
                <span>Thuvakudi</span>
                <span>Trichy Central</span>
                <span>Srirangam</span>
                <span>Cantonment</span>
              </div>

              <a
                href={NEARBY_HOTELS_URL}
                target="_blank"
                rel="noreferrer"
                className="accom-cta"
              >
                Browse Nearby Hotels
                <ExternalLink size={17} strokeWidth={2.25} />
              </a>
            </motion.article>
          </motion.div>

          <motion.div
            className="accom-footer-note"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            <p>
              For travel queries or accommodation assistance, contact the
              organising committee via the registration desk or conference email.
            </p>
          </motion.div>
        </div>
      </div>

    </section>
  );
}
