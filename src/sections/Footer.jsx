import { motion } from "framer-motion";
import {
  fadeUp,
  staggerContainer,
  staggerItem,
  viewportOnce,
} from "../utils/motion";

const footerLinks = [
  { href: "#about", label: "About" },
  { href: "#dates", label: "Important Dates" },
  { href: "#tracks", label: "Research Areas" },
  { href: "#speakers", label: "Speakers" },
  { href: "#registration", label: "Registration" },
];

const footerDates = [
  { label: "Abstract Submission", date: "30 July 2026" },
  { label: "Acceptance Notification", date: "15 August 2026" },
  { label: "Full Paper Submission", date: "30 September 2026" },
  { label: "Conference Dates", date: "15–17 October 2026" },
];

export default function Footer() {
  return (
    <footer className="hue-pink bg-[#050202] border-t border-[var(--accent-line)] relative overflow-hidden">
      <div
        className="footer-gold-sweep absolute inset-x-0 top-0 h-px pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[rgba(56,189,248,0.08)] to-transparent pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-12">
        <motion.div
          className="grid lg:grid-cols-4 gap-8 sm:gap-10"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <motion.div variants={staggerItem}>
            <p className="text-[var(--accent)] uppercase tracking-[3px] mb-3">
              ICNGM 2026
            </p>

            <h3 className="text-2xl font-bold text-white mb-4">
              International Conference on Next-Generation Materials
            </h3>

            <p className="text-gray-400 leading-7">
              Hosted by the Department of Chemical Engineering,
              National Institute of Technology Tiruchirappalli.
            </p>
          </motion.div>

          <motion.div variants={staggerItem}>
            <h4 className="text-white font-semibold text-lg mb-5">
              Quick Links
            </h4>

            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-[var(--accent)] transition"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={staggerItem}>
            <h4 className="text-white font-semibold text-lg mb-5">
              Important Dates
            </h4>

            <div className="space-y-4">
              {footerDates.map((item) => (
                <div key={item.label}>
                  <p className="text-white text-sm">{item.label}</p>
                  <p className="text-[var(--accent)]">{item.date}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div variants={staggerItem}>
            <h4 className="text-white font-semibold text-lg mb-5">
              Contact
            </h4>

            <div className="space-y-4">
              <a
                href="mailto:icngmnit@gmail.com"
                className="block text-gray-400 hover:text-[var(--accent)] transition"
              >
                📧 icngmnit@gmail.com
              </a>

              <a
                href="tel:+919524224802"
                className="block text-gray-400 hover:text-[var(--accent)] transition"
              >
                📞 +91 95242 24802
              </a>

              <a
                href="tel:+918939126151"
                className="block text-gray-400 hover:text-[var(--accent)] transition"
              >
                ☎ +91 89391 26151
              </a>

              <p className="text-gray-400 leading-7 pt-2">
                Department of Chemical Engineering
                <br />
                NIT Tiruchirappalli
                <br />
                Tamil Nadu, India
              </p>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className="border-t border-white/10 mt-10 pt-6"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-500 text-sm text-center md:text-left">
              © 2026 ICNGM. All Rights Reserved.
            </p>

            <p className="text-gray-500 text-sm text-center md:text-right">
              Designed & Developed by Department of Chemical Engineering,
              NIT Tiruchirappalli
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
