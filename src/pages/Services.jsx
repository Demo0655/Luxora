import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import PageIntro from "../components/ui/PageIntro";
import "./services.css";

const SERVICES = [
  {
    title: "Repair",
    body: "Prong retipping, shank resizing, and stone resetting by the artisan who can see the original file.",
    image: "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=700&q=82",
  },
  {
    title: "Cleaning",
    body: "Ultrasonic and steam cleaning for any piece, Luxora or not, complimentary for maison clients.",
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=700&q=82",
  },
  {
    title: "Customization",
    body: "Bring a sketch, a stone, or a reference - we model it in 3D before a single tool touches metal.",
    image: "https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?auto=format&fit=crop&w=700&q=82",
  },
  {
    title: "Certification",
    body: "Independent GIA or IGI grading arranged for any diamond over 0.5 carats.",
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=700&q=82",
  },
  {
    title: "Gift Packaging",
    body: "Hand-finished boxes in matte black or ivory, with a wax-sealed note if you'd like one.",
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=700&q=82",
  },
  {
    title: "Home Delivery",
    body: "Insured, signature-required delivery, tracked door to door in a discreet courier box.",
    image: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=700&q=82",
  },
];

export default function Services() {
  return (
    <>
      <Helmet>
        <title>Services - LUXORA</title>
      </Helmet>
      <PageIntro
        eyebrow="Services"
        title="Care that outlasts the sale."
        lead="A piece from Luxora is serviced for as long as you own it. These are the services we offer, in the atelier or by post."
        image="https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=1200&q=82"
        imageAlt="Luxury jewellery service tools and finished pieces"
      />

      <div className="services__grid">
        {SERVICES.map((s) => (
          <div className="services__card" key={s.title}>
            <img src={s.image} alt="" loading="lazy" />
            <h3>{s.title}</h3>
            <p>{s.body}</p>
          </div>
        ))}
      </div>

      <div className="services__cta">
        <img
          src="https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=900&q=82"
          alt=""
          loading="lazy"
        />
        <div>
          <p>Ready to book a service?</p>
          <Link to="/contact" data-cursor="link">Book an appointment -&gt;</Link>
        </div>
      </div>
    </>
  );
}
