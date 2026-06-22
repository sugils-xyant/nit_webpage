import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import SectionHeader from "../components/SectionHeader";
import { cardReveal, fadeUp, viewportOnce } from "../utils/motion";

import "swiper/css";
import "swiper/css/navigation";

const speakers = [
  {
    name: "Dr. Frank Lipnizki",
    university: "Lund University",
    country: "Sweden",
    image: "/speakers/Speaker1.jpg",
  },
  {
    name: "Dr. A.F. Ismail",
    university: "Universiti Teknologi Malaysia",
    country: "Malaysia",
    image: "/speakers/Speaker2.jpg",
  },
  {
    name: "Dr. Michael Hapsek",
    university: "Technische Universität Wien",
    country: "Austria",
    image: "/speakers/Speaker3.jpg",
  },
  {
    name: "Dr. Ema Yuliwati",
    university: "Universitas Muhammadiyah",
    country: "Indonesia",
    image: "/speakers/Speaker4.png",
  },
  {
    name: "Dr. Wirach Jangveerata",
    university: "Prince of Songkla University",
    country: "Thailand",
    image: "/speakers/Speaker5.jpg",
  },
  {
    name: "Dr. Usha Aravind",
    university: "Cochin University",
    country: "India",
    image: "/speakers/Speaker6.jpg",
  },
  {
    name: "Dr. M.V. Shankar",
    university: "Konkuk University",
    country: "South Korea",
    image: "/speakers/Speaker7.jpg",
  },
  {
    name: "Prof. C.T. Aravindakumar",
    university: "Mahatma Gandhi University",
    country: "India",
    image: "/speakers/Speaker8.jpg",
  },
  {
    name: "Dr. P. Elumalai",
    university: "Pondicherry University",
    country: "India",
    image: "/speakers/Speaker9.jpg",
  },
  {
    name: "Dr. N. Venkatesh",
    university: "CECRI, Karaikudi",
    country: "India",
    image: "/speakers/Speaker10.png",
  },
  {
    name: "Dr. B. Jaffar Ali",
    university: "Pondicherry University",
    country: "India",
    image: "/speakers/Speaker11.jpg",
  },
  {
    name: "Dr. Zsuzsanna László",
    university: "University of Szeged",
    country: "Hungary",
    image: "/speakers/Speaker12.jpg",
  },
  {
    name: "Dr. Khoa Tran",
    university: "VNU-UET",
    country: "Vietnam",
    image: "/speakers/Speaker13.png",
  },
  {
    name: "Dr. Tatiana Plisko",
    university: "National Academy of Sciences",
    country: "Belarus",
    image: "/speakers/Speaker14.jpg",
  },
  {
    name: "Dr. Palanisamy Thanikaivelan",
    university: "CSIR-Central Leather Research Institute (CLRI)",
    country: "India",
    image: "/speakers/Speaker15.jpg",
  },
];

export default function Speakers() {
  return (
    <section id="speakers" className="showcase-section px-4 sm:px-6 bg-section-warm hue-rose">
      <div
        className="about-intro-ambient about-intro-ambient--gold -top-24 right-0 h-80 w-80"
        aria-hidden="true"
      />
      <div
        className="about-intro-ambient about-intro-ambient--slate -bottom-32 -left-20 h-80 w-80"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="Distinguished Speakers"
          title="Learn From Global Experts"
          titleClassName="about-focal-title mb-3"
          subtitle="Renowned researchers and industry leaders from across the globe sharing their expertise in membrane science, sustainable energy, resource recovery and advanced chemical engineering."
          subtitleClassName="showcase-body-text"
        />

        <motion.div
          className="mb-6 lg:mb-8"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <p className="text-center mb-5">
            <span className="showcase-badge">⭐ Expert Lecture</span>
          </p>

          <div className="speaker-expert-simple speaker-expert-hover">
            <img
              src="/speakers/Speaker18.jpg"
              alt="Dr. Nidheesh P. V."
              className="speaker-expert-simple-photo"
            />

            <div>
              <span className="speaker-expert-simple-label">Expert Lecture</span>
              <h3 className="speaker-expert-simple-name">Dr. Nidheesh P. V.</h3>

              <p className="speaker-expert-simple-affiliation">
                CSIR – National Environmental Engineering Research Institute
              </p>

              <p className="speaker-expert-simple-location">
                Nagpur, Maharashtra, India
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="speakers-swiper-wrap relative px-10 sm:px-12"
          variants={cardReveal}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <Swiper
            modules={[Autoplay, Navigation]}
            navigation
            autoplay={{
              delay: 2000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            speed={550}
            loop
            spaceBetween={30}
            breakpoints={{
              320: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1200: { slidesPerView: 3 },
            }}
          >
            {speakers.map((speaker, index) => (
              <SwiperSlide key={index}>
                <div className="speaker-profile-card">
                  <div className="speaker-profile-image">
                    <img src={speaker.image} alt={speaker.name} />
                  </div>

                  <div className="speaker-profile-body">
                    <h3 className="speaker-profile-name">{speaker.name}</h3>
                    <p className="speaker-profile-university">{speaker.university}</p>
                    <div className="speaker-profile-country">{speaker.country}</div>
                    
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      </div>

    </section>
  );
}
