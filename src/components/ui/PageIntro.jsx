import { motion } from "framer-motion";
import "./page-intro.css";

export default function PageIntro({ eyebrow, title, lead, image, imageAlt = "" }) {
  return (
    <section className="page-intro">
      <div className="page-intro__copy">
        <motion.p
          className="eyebrow"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {eyebrow}
        </motion.p>
        <motion.h1
          className="page-intro__title"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08 }}
        >
          {title}
        </motion.h1>
        {lead && (
          <motion.p
            className="page-intro__lead"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16 }}
          >
            {lead}
          </motion.p>
        )}
      </div>

      {image && (
        <motion.figure
          className="page-intro__media"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.14 }}
        >
          <img src={image} alt={imageAlt} loading="eager" />
        </motion.figure>
      )}
    </section>
  );
}
