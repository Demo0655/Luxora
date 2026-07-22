import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import "./product-card.css";

export default function ProductCard({ product }) {
  const navigate = useNavigate();
  const ref = useRef();
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);
  const springX = useSpring(x, { stiffness: 200, damping: 20 });
  const springY = useSpring(y, { stiffness: 200, damping: 20 });

  const rotateX = useTransform(springY, [0, 1], [7, -7]);
  const rotateY = useTransform(springX, [0, 1], [-8, 8]);
  const glowX = useTransform(springX, [0, 1], ["10%", "90%"]);
  const glowY = useTransform(springY, [0, 1], ["10%", "90%"]);

  const handleMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width);
    y.set((e.clientY - rect.top) / rect.height);
  };

  const handleLeave = () => {
    x.set(0.5);
    y.set(0.5);
  };

  return (
    <motion.article
      ref={ref}
      className="product-card"
      data-cursor="link"
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={() => navigate(`/product/${product.id}`)}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 220, damping: 22 }}
    >
      <div className={`product-card__art product-card__art--${product.tone}`}>
        {product.image && (
          <img
            className="product-card__image"
            src={product.image}
            alt={product.name}
            loading="lazy"
          />
        )}
        <motion.div
          className="product-card__glow"
          style={{ left: glowX, top: glowY }}
        />
        {!product.image && (
          <svg viewBox="0 0 100 100" className="product-card__glyph" aria-hidden="true">
            <polygon points="50,14 82,40 50,90 18,40" fill="none" stroke="currentColor" strokeWidth="1" />
            <polygon points="18,40 82,40 50,90" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.6" />
          </svg>
        )}
      </div>
      <div className="product-card__body">
        <p className="product-card__category">{product.category}</p>
        <h3 className="product-card__name">{product.name}</h3>
        <p className="product-card__metal">{product.metal}</p>
        <p className="product-card__price">{product.price}</p>
      </div>
    </motion.article>
  );
}
