import { Link } from "react-router-dom";
import PageIntro from "../components/ui/PageIntro";

export default function NotFound() {
  return (
    <PageIntro
      eyebrow="404"
      title="This piece isn't in the case."
      lead={
        <>
          The page you're looking for has moved or never existed.{" "}
          <Link to="/" data-cursor="link" style={{ color: "var(--gold-bright)" }}>
            Return to the atelier entrance.
          </Link>
        </>
      }
      image="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1200&q=82"
      imageAlt="Jewellery case detail"
    />
  );
}
