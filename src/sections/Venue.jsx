import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  MapPin,
  Building2,
  CalendarDays,
  Plane,
  TrainFront,
  Route,
  Map,
  Landmark,
} from "lucide-react";
import SectionHeader from "../components/SectionHeader";
import {
  cardReveal,
  fadeUp,
  staggerContainer,
  staggerItem,
  viewportOnce,
} from "../utils/motion";
import nitCampus from "../assets/nit-campus.jpg";

const travelOptions = [
  {
    icon: Plane,
    label: "Airport",
    distance: "~18 km",
    detail: "Tiruchirappalli International Airport",
  },
  {
    icon: TrainFront,
    label: "Railway Station",
    distance: "~17 km",
    detail: "Tiruchirappalli Junction",
  },
  {
    icon: Route,
    label: "Road Access",
    distance: "NH 67",
    detail: "Trichy - Thanjavur Highway",
  },
];

const MAP_EMBED_URL =
  "https://www.google.com/maps?q=NIT+Tiruchirappalli&output=embed";
const MAP_LINK_URL = "https://maps.google.com/?q=NIT+Tiruchirappalli";

export default function Venue() {
  const campusRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: campusRef,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["-4%", "4%"]);

  return (
    <section
      id="venue"
      className="showcase-section px-4 sm:px-6 bg-section-gray hue-blue"
    >
      <div
        className="about-intro-ambient about-intro-ambient--gold -top-20 right-0 h-80 w-80"
        aria-hidden="true"
      />
      <div
        className="about-intro-ambient about-intro-ambient--slate -bottom-24 -left-16 h-72 w-72"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="Venue & Travel"
          title="Welcome To NIT Tiruchirappalli"
          subtitle="One of India's premier institutions for engineering, technology and scientific research, proudly hosting ICNGM 2026."
        />

        <motion.div
          className="venue-destination-shell mb-6 lg:mb-8"
          variants={cardReveal}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <div className="grid lg:grid-cols-2">
            <div className="venue-campus-frame" ref={campusRef}>
              <motion.img
                src={nitCampus}
                alt="NIT Tiruchirappalli"
                style={{ y: imageY }}
                className="venue-campus-parallax"
              />
              <div className="venue-campus-overlay" aria-hidden="true" />
              <div className="venue-campus-caption">
                <Landmark size={14} className="inline mr-1.5 -mt-0.5" />
                Host Campus · Tiruchirappalli
              </div>
            </div>

            <motion.div
              className="venue-host-panel flex flex-col justify-center"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
            >
              <span className="venue-host-badge">Official Conference Venue</span>

              <h3 className="venue-host-title">
                National Institute of Technology Tiruchirappalli
              </h3>

              <p className="venue-host-desc">
                The conference will be hosted by the Department
                of Chemical Engineering at NIT Tiruchirappalli,
                a premier institute known for excellence in
                engineering education, research and innovation.
              </p>

              <div className="space-y-1">
                <div className="venue-detail-item">
                  <span className="venue-detail-icon">
                    <MapPin size={16} strokeWidth={1.75} />
                  </span>
                  <span>
                    Tanjore Main Road, NH 67
                    <br />
                    Near BHEL Township
                    <br />
                    Thuvakudi
                    <br />
                    Tiruchirappalli - 620015
                    <br />
                    Tamil Nadu, India
                  </span>
                </div>

                <div className="venue-detail-item">
                  <span className="venue-detail-icon">
                    <Building2 size={16} strokeWidth={1.75} />
                  </span>
                  <span>Department of Chemical Engineering</span>
                </div>

                <div className="venue-detail-item">
                  <span className="venue-detail-icon">
                    <CalendarDays size={16} strokeWidth={1.75} />
                  </span>
                  <span>15-17 October 2026</span>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          className="venue-connectivity-shell mb-6 lg:mb-8"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <h3 className="venue-connectivity-title">Connectivity</h3>

          <motion.div
            className="grid md:grid-cols-3 gap-5 md:gap-6"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            {travelOptions.map((option, index) => {
              const Icon = option.icon;
              return (
                <motion.div key={index} variants={staggerItem} className="venue-travel-card">
                  <div className="venue-travel-icon">
                    <Icon size={22} strokeWidth={1.75} />
                  </div>
                  <h4 className="venue-travel-label">{option.label}</h4>
                  <p className="venue-travel-distance">{option.distance}</p>
                  <p className="venue-travel-detail">{option.detail}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>

        <motion.div
          className="venue-map-block"
          variants={cardReveal}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <h3 className="venue-map-title">Locate The Venue</h3>

          <div className="venue-map-shell">
            <iframe
              title="NIT Trichy Map"
              src={MAP_EMBED_URL}
              loading="lazy"
            />
          </div>

          <div className="text-center">
            <a
              href={MAP_LINK_URL}
              target="_blank"
              rel="noreferrer"
              className="venue-map-cta"
            >
              <Map size={18} strokeWidth={2} />
              Open in Google Maps
            </a>
          </div>
        </motion.div>
      </div>

    </section>
  );
}
