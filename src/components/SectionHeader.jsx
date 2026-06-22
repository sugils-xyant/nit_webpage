import { motion } from "framer-motion";
import {
  headerReveal,
  headerItem,
  viewportOnce,
} from "../utils/motion";

export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  className = "",
  subtitleClassName = "showcase-body-text text-sm max-w-2xl mx-auto",
  center = true,
  titleClassName = "about-focal-title mb-4",
}) {
  return (
    <motion.div
      className={`showcase-header ${center ? "text-center" : ""} ${className}`}
      variants={headerReveal}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
    >
      <motion.p variants={headerItem} className="section-eyebrow mb-3">
        {eyebrow}
      </motion.p>
      <motion.h2 variants={headerItem} className={titleClassName}>
        {title}
      </motion.h2>
      {subtitle ? (
        <motion.p variants={headerItem} className={subtitleClassName}>
          {subtitle}
        </motion.p>
      ) : null}
    </motion.div>
  );
}
