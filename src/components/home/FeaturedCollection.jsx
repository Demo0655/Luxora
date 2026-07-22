import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ProductCard from "../ui/ProductCard";
import MagneticButton from "../ui/MagneticButton";
import { FEATURED } from "../../data/collections";
import "./featured-collection.css";

gsap.registerPlugin(ScrollTrigger);

export default function FeaturedCollection() {
  const gridRef = useRef();

  useEffect(() => {
    const cards = gridRef.current.querySelectorAll(".product-card");
    const ctx = gsap.context(() => {
      gsap.from(cards, {
        opacity: 0,
        y: 46,
        duration: 1,
        ease: "power3.out",
        stagger: 0.08,
        scrollTrigger: {
          trigger: gridRef.current,
          start: "top 82%",
        },
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section className="featured" id="collections">
      <div className="featured__head">
        <div>
          <p className="eyebrow">The Selection</p>
          <h2 className="featured__heading">Featured pieces, this season.</h2>
        </div>
        <MagneticButton variant="outline">View All Collections</MagneticButton>
      </div>

      <div className="featured__grid" ref={gridRef}>
        {FEATURED.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
