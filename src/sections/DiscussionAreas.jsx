import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay, EffectFade } from "swiper/modules";
import SectionHeader from "../components/SectionHeader";
import { motion } from "framer-motion";
import { cardReveal, viewportOnce } from "../utils/motion";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

const discussionAreas = [
  {
    title: "Membrane Separation Technology for Sustainable Environment",
    description:
      "Advanced membrane systems play a vital role in sustainable water treatment, industrial separation and environmental protection.",
    image: "/discussion/membrane.jpg",
  },
  {
    title: "Energy-Efficient Seawater Desalination & Gas Separation",
    description:
      "Novel membrane technologies reduce energy consumption while improving freshwater production and gas purification.",
    image: "/discussion/desalination.jpg",
  },
  {
    title:
      "Global Water Shortages: Membrane Nanotechnology for Water Resource Development",
    description:
      "Emerging nanotechnology-driven membrane systems provide sustainable solutions for global water security.",
    image: "/discussion/water.jpg",
  },
  {
    title: "Advanced Oxidation Processes for Wastewater Treatment",
    description:
      "Innovative oxidation techniques enable effective degradation of complex pollutants in industrial wastewater.",
    image: "/discussion/oxidation.jpg",
  },
  {
    title: "Physical-Chemical Processes for Water Quality Control",
    description:
      "Advanced treatment technologies ensure safer and cleaner water resources for communities and industries.",
    image: "/discussion/water-quality.jpg",
  },
  {
    title: "Crude Oil Processing Using Novel Green Technologies",
    description:
      "Sustainable refining methods focus on improving efficiency while minimizing environmental impact.",
    image: "/discussion/refinery.jpg",
  },
  {
    title: "Feedstock Utilization for Biofuel Production",
    description:
      "Exploring renewable feedstocks and advanced conversion technologies for sustainable bioenergy production.",
    image: "/discussion/biofuel.jpg",
  },
];

export default function DiscussionAreas() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="discussion" className="showcase-section px-4 sm:px-6 bg-section-gray hue-emerald">
      <div className="relative max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="Wide Areas of Discussion"
          title="Key Discussion Themes"
          titleClassName="about-focal-title mb-3"
          subtitle="Addressing global challenges through advanced membrane technologies, sustainable energy systems, environmental protection and resource recovery solutions."
          subtitleClassName="text-slate-600 max-w-3xl mx-auto"
        />

        <motion.div
          className="discussion-swiper-wrap"
          variants={cardReveal}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <div className="discussion-swiper-meta">
            <span className="discussion-swiper-label">Theme</span>
            <span className="discussion-swiper-fraction">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(discussionAreas.length).padStart(2, "0")}
            </span>
          </div>

          <Swiper
            modules={[Navigation, Pagination, Autoplay, EffectFade]}
            effect="fade"
            fadeEffect={{ crossFade: true }}
            navigation
            pagination={{ clickable: true }}
            autoplay={{ delay: 2000, disableOnInteraction: false, pauseOnMouseEnter: true }}
            loop
            speed={700}
            onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
            className="discussion-swiper"
          >
            {discussionAreas.map((item, index) => (
              <SwiperSlide key={index}>
                <div className="grid lg:grid-cols-2 overflow-hidden rounded-[40px] conference-card-static discussion-theme-card">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-[280px] lg:h-[420px] object-cover"
                  />

                  <div className="p-10 lg:p-14 flex flex-col justify-center">
                    <div className="text-[var(--accent)] text-sm mb-4">
                      Theme {index + 1}
                    </div>

                    <h3 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-6">
                      {item.title}
                    </h3>

                    <p className="text-slate-600 leading-8 text-lg">
                      {item.description}
                    </p>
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
