import { motion } from "framer-motion";
import { Users, Globe2, Landmark } from "lucide-react";

const easeOut = [0.22, 1, 0.36, 1];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay, ease: easeOut },
  }),
};

const internalMembers = [
  "Dr. M. Matheswaran",
  "Dr. V. Nagajyothi",
  "Dr. K. Sankar",
  "Dr. Jyoti Sahu",
  "Dr. Kartikeya Shukla",
  "Dr. Rupam Sinha",
  "Dr. Nandal Pingua",
];

const nationalExperts = [
  {
    name: "Prof. C. T. Aravindakumar",
    institution: "Mahatma Gandhi University, Kottayam",
    country: "India",
  },
  {
    name: "Dr. N. Venkatesh",
    institution: "CECRI, Karaikudi",
    country: "India",
  },
];

const internationalExperts = [
  {
    name: "Dr. Ahmad Fauzi Ismail",
    institution: "Universiti Teknologi Malaysia",
    country: "Malaysia",
  },
  {
    name: "Dr. Wirach Taweepreda",
    institution: "Prince of Songkla University",
    country: "Thailand",
  },
  {
    name: "Dr. Tatiana Plisko",
    institution: "National Academy of Sciences",
    country: "Belarus",
  },
  {
    name: "Dr. Jakub Čespiva",
    institution: "VSB – Technical University of Ostrava",
    country: "Czech Republic",
  },
  {
    name: "Dr. Muzafar Zulkifli",
    institution: "UniKL MICET",
    country: "Malaysia",
  },
  {
    name: "Dr. Zsuzsanna László",
    institution: "University of Szeged",
    country: "Hungary",
  },
  {
    name: "Dr. Sudip Chakraborty",
    institution: "University of Calabria",
    country: "Italy",
  },
];

function InternalMemberCard({ name, index }) {
  return (
    <motion.div
      className="committee-internal-card"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={fadeUp}
      custom={0.04 + index * 0.04}
    >
      <span className="committee-internal-marker" aria-hidden="true" />
      <p className="committee-internal-name">{name}</p>
    </motion.div>
  );
}

function ExpertCard({ member, keyMember = false, index = 0 }) {
  return (
    <motion.div
      className={`committee-profile-card ${
        keyMember ? "committee-profile-card--key" : ""
      }`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={fadeUp}
      custom={0.06 + index * 0.05}
    >
      <span className="committee-profile-country">{member.country}</span>
      <h4 className="committee-profile-name">{member.name}</h4>
      <p className="committee-profile-inst">{member.institution}</p>
    </motion.div>
  );
}

function ZoneHead({ icon: Icon, title, count, label }) {
  return (
    <div className="committee-zone-head">
      <div className="committee-zone-icon">
        <Icon size={20} strokeWidth={1.75} />
      </div>
      <div className="committee-zone-head-text">
        <div className="committee-zone-head-row">
          <h3 className="committee-zone-title">{title}</h3>
          <span className="committee-count-badge">{count}</span>
        </div>
        {label ? <p className="committee-zone-label">{label}</p> : null}
      </div>
    </div>
  );
}

export default function Committee() {
  return (
    <section id="committee" className="showcase-section px-4 sm:px-6 bg-section-gray hue-cyan">
      <div
        className="about-intro-ambient about-intro-ambient--gold -top-16 right-0 h-64 w-64"
        aria-hidden="true"
      />
      <div
        className="about-intro-ambient about-intro-ambient--slate -bottom-20 -left-12 h-72 w-72"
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
          <p className="section-eyebrow mb-3">Organizing Committee</p>

          <h2 className="about-focal-title mb-4">
            Scientific & Advisory Committee
          </h2>

          <p className="showcase-body-text text-sm max-w-2xl mx-auto">
            A distinguished panel of researchers, academicians,
            and international experts guiding the conference's
            scientific vision and global collaboration.
          </p>
        </motion.div>

        <motion.div
          className="committee-premium-shell"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          variants={fadeUp}
          custom={0.08}
        >
          <div className="committee-premium-glow" aria-hidden="true" />

          <div className="committee-layout">
            <div className="committee-zone committee-zone--internal">
              <ZoneHead
                icon={Users}
                title="Internal Organizing Committee"
                count={`${internalMembers.length} Members`}
              />

              <div className="committee-dept-panel">
                <p className="committee-key-label">Organizing Unit</p>
                <h4 className="committee-dept-title">
                  Department of Chemical Engineering
                </h4>
                <p className="committee-dept-sub">
                  National Institute of Technology Tiruchirappalli,
                  Tamil Nadu, India
                </p>
              </div>

              <div className="committee-internal-grid">
                {internalMembers.map((member, index) => (
                  <InternalMemberCard key={member} name={member} index={index} />
                ))}
              </div>
            </div>

            <div className="committee-layout-divider" aria-hidden="true">
              <span className="committee-layout-divider-gem" />
            </div>

            <div className="committee-zone committee-zone--advisory">
              <div className="committee-advisory-block committee-advisory-block--national">
                <ZoneHead
                  icon={Landmark}
                  title="National Advisory Members"
                  count={`${nationalExperts.length} Experts`}
                  label="Key Committee Members"
                />

                <div className="committee-profile-grid committee-profile-grid--national">
                  {nationalExperts.map((member, index) => (
                    <ExpertCard
                      key={member.name}
                      member={member}
                      keyMember
                      index={index}
                    />
                  ))}
                </div>
              </div>

              <div className="committee-advisory-block">
                <ZoneHead
                  icon={Globe2}
                  title="International Advisory Members"
                  count={`${internationalExperts.length} Experts`}
                />

                <div className="committee-profile-grid committee-profile-grid--international">
                  {internationalExperts.map((member, index) => (
                    <ExpertCard key={member.name} member={member} index={index} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

    </section>
  );
}
