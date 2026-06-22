import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import logo from "../assets/logo.png";
import { slideFromRight } from "../utils/motion";

const REGISTRATION_URL = "https://forms.gle/NYrZctTNWvL9aQoV6";

const navLinks = [
  { href: "#hero", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#dates", label: "Dates" },
  { href: "#discussion", label: "Themes" },
  { href: "#leadership", label: "Speakers" },
  { href: "#committee", label: "Committee" },
  { href: "#registration", label: "Registration&Fees" },
  { href: "#awards", label: "Awards" },
  { href: "#venue", label: "Venue" },
  { href: "#accommodation", label: "Stay" },
];

const sectionIds = navLinks.map((link) => link.href.slice(1));

const mobileLinkVariants = {
  hidden: { opacity: 0, x: 20 },
  visible: (index) => ({
    opacity: 1,
    x: 0,
    transition: { delay: 0.05 + index * 0.05, duration: 0.4, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > window.innerHeight * 0.65);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const updateActiveSection = () => {
      const scrollProbe = window.scrollY + window.innerHeight * 0.22;
      let current = sectionIds[0];

      for (const id of sectionIds) {
        const section = document.getElementById(id);
        if (section && section.offsetTop <= scrollProbe) {
          current = id;
        }
      }

      setActiveSection(current);
    };

    const onHashChange = () => {
      const hash = window.location.hash.slice(1);
      if (hash && sectionIds.includes(hash)) {
        setActiveSection(hash);
        return;
      }
      updateActiveSection();
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("hashchange", onHashChange);
    window.addEventListener("resize", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("hashchange", onHashChange);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const closeMenu = () => setMenuOpen(false);
    window.addEventListener("hashchange", closeMenu);
    return () => window.removeEventListener("hashchange", closeMenu);
  }, []);

  const navClass = scrolled
    ? "bg-[#15347e]/97 backdrop-blur-md shadow-lg site-navbar--solid"
    : "bg-[#15347e]/85 backdrop-blur-md border-b border-white/10";

  const linkClass = "text-white/85 hover:text-white";

  const titleClass = "text-white";

  const openRegistration = () => {
    window.open(REGISTRATION_URL, "_blank");
  };

  const getLinkClass = (href) => {
    const isActive = activeSection === href.slice(1);
    return `nav-link transition-colors ${linkClass} ${isActive ? "nav-link--active" : ""}`;
  };

  return (
    <>
      <nav
        className={`site-navbar fixed top-0 left-0 w-full z-50 transition-all duration-300 ${navClass}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-3">
          <a href="#hero" className="flex items-center gap-2 sm:gap-3 min-w-0">
            <img
              src={logo}
              alt="NIT Tiruchirappalli"
              className="h-10 sm:h-12 w-auto shrink-0"
            />
          </a>

          <div
            className={`hidden lg:flex gap-6 xl:gap-8 text-sm transition-colors duration-300 ${linkClass}`}
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`${getLinkClass(link.href)} relative`}
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={openRegistration}
              className="hidden sm:inline-flex btn-brand register-btn-shine relative overflow-hidden px-5 lg:px-7 py-2.5 lg:py-3 rounded-full text-sm font-semibold hover:scale-105 transition-all duration-300"
            >
              Register Now
            </button>

            <button
              type="button"
              onClick={openRegistration}
              className="sm:hidden btn-brand px-4 py-2 rounded-full text-xs font-bold shadow-md"
            >
              Register
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              className="mobile-menu-toggle lg:hidden flex items-center justify-center w-10 h-10 rounded-xl border border-white/20 text-white hover:bg-white/10 transition-colors"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            className="mobile-nav-overlay lg:hidden mobile-nav-overlay--open"
            onClick={() => setMenuOpen(false)}
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          />
        ) : null}
      </AnimatePresence>

      <div
        className={`mobile-nav-drawer lg:hidden ${menuOpen ? "mobile-nav-drawer--open" : ""}`}
        aria-hidden={!menuOpen}
      >
        <div className="mobile-nav-drawer-head">
          <p className="mobile-nav-drawer-title">ICNGM 2026</p>
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            className="mobile-nav-close"
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="mobile-nav-links">
          {navLinks.map((link, index) => (
            <motion.a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={`mobile-nav-link ${activeSection === link.href.slice(1) ? "mobile-nav-link--active" : ""}`}
              custom={index}
              variants={mobileLinkVariants}
              initial="hidden"
              animate={menuOpen ? "visible" : "hidden"}
            >
              {link.label}
            </motion.a>
          ))}
        </nav>

        <motion.button
          type="button"
          onClick={() => {
            setMenuOpen(false);
            openRegistration();
          }}
          className="mobile-nav-register"
          variants={slideFromRight}
          initial="hidden"
          animate={menuOpen ? "visible" : "hidden"}
          transition={{ delay: 0.35, duration: 0.4 }}
        >
          Register Now
        </motion.button>
      </div>
    </>
  );
}
