import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./brand-story.css";

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  {
    title: "The Stone",
    body: "Every diamond is hand-selected under natural light, graded for cut before carat, and traced back to its source.",
    image: "https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?auto=format&fit=crop&w=900&q=82",
  },
  {
    title: "The Setting",
    body: "Metal is cast, filed and polished by one artisan from first sketch to final stone-set, never handed off mid-piece.",
    image: "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=900&q=82",
  },
  {
    title: "The Finish",
    body: "Each piece is viewed in three dimensions, at scale, before it ever leaves the atelier - what you see is what arrives.",
    image: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=900&q=82",
  },
];

export default function BrandStory() {
  const ref = useRef();

  useEffect(() => {
    const rows = ref.current.querySelectorAll(".brand-story__row");
    const ctx = gsap.context(() => {
      rows.forEach((row) => {
        gsap.from(row, {
          opacity: 0,
          y: 32,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: row, start: "top 85%" },
        });
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section className="brand-story" ref={ref}>
      <div className="brand-story__intro">
        <p className="eyebrow">The Maison</p>
        <h2 className="brand-story__heading">
          Three decisions, made by hand, before a piece is ever called finished.
        </h2>
      </div>

      <div className="brand-story__list">
        {STEPS.map((step, i) => (
          <div className="brand-story__row" key={step.title}>
            <img className="brand-story__image" src={step.image} alt={step.title} loading="lazy" />
            <span className="brand-story__index">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="brand-story__title">{step.title}</h3>
            <p className="brand-story__body">{step.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
