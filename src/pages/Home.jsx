import { Helmet } from "react-helmet-async";
import Hero from "../components/hero/Hero";
import FeaturedCollection from "../components/home/FeaturedCollection";
import BrandStory from "../components/home/BrandStory";
import Testimonials from "../components/home/Testimonials";

export default function Home() {
  return (
    <>
      <Helmet>
        <title>LUXORA — Crafted To Shine Forever</title>
        <meta
          name="description"
          content="Fine jewellery viewed in three dimensions. Diamonds, gold and rose gold, set by hand at the Luxora atelier."
        />
      </Helmet>
      <Hero />
      <FeaturedCollection />
      <BrandStory />
      <Testimonials />
    </>
  );
}
