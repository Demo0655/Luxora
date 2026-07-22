import { Helmet } from "react-helmet-async";
import PageIntro from "../components/ui/PageIntro";
import BrandStory from "../components/home/BrandStory";
import "./about.css";

const TIMELINE = [
  {
    year: "2019",
    text: "Founded by three goldsmiths who trained under the same master in Antwerp.",
    image: "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=640&q=82",
  },
  {
    year: "2021",
    text: "Opened the private atelier - appointment only, no walk-in showroom.",
    image: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=640&q=82",
  },
  {
    year: "2023",
    text: "Introduced full 3D previewing so every client sees their piece before it's cast.",
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=640&q=82",
  },
  {
    year: "2026",
    text: "Launched the digital maison - the same atelier, viewed from anywhere.",
    image: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=640&q=82",
  },
];

export default function About() {
  return (
    <>
      <Helmet>
        <title>Maison - LUXORA</title>
      </Helmet>
      <PageIntro
        eyebrow="The Maison"
        title="Small enough to know every stone by name."
        lead="Luxora is not a factory. It is three benches, a handful of artisans, and a refusal to ship anything nobody on the team would wear themselves."
        image="https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=1200&q=82"
        imageAlt="Jewellery artisan working at a bright atelier bench"
      />

      <section className="about__timeline">
        {TIMELINE.map((item) => (
          <div className="about__timeline-row" key={item.year}>
            <img src={item.image} alt="" loading="lazy" />
            <span className="about__year">{item.year}</span>
            <p>{item.text}</p>
          </div>
        ))}
      </section>

      <BrandStory />
    </>
  );
}
