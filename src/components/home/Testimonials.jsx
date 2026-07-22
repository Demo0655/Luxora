import "./testimonials.css";

const QUOTES = [
  {
    quote:
      "The ring arrived exactly as it looked in the 3D preview - down to how the light catches the pave.",
    name: "R. Whitfield",
    context: "Engagement Ring, 2026",
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=700&q=82",
  },
  {
    quote:
      "I could rotate the piece on my phone before ordering. That alone justified the price for me.",
    name: "A. Demir",
    context: "Atlas Timepiece",
    image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=700&q=82",
  },
  {
    quote: "Concierge booking was effortless, and the packaging felt like part of the gift.",
    name: "S. Okafor",
    context: "Meridian Necklace",
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=700&q=82",
  },
];

export default function Testimonials() {
  return (
    <section className="testimonials">
      <p className="eyebrow" style={{ textAlign: "center" }}>
        In Their Words
      </p>
      <div className="testimonials__row">
        {QUOTES.map((t) => (
          <figure className="testimonials__item" key={t.name}>
            <img src={t.image} alt={t.context} loading="lazy" />
            <blockquote>&ldquo;{t.quote}&rdquo;</blockquote>
            <figcaption>
              {t.name} <span>- {t.context}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
