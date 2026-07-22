import { useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import PageIntro from "../components/ui/PageIntro";
import ProductCard from "../components/ui/ProductCard";
import { FEATURED, CATEGORIES } from "../data/collections";
import "./collections.css";

export default function Collections() {
  const [active, setActive] = useState("All");

  const catalogue = useMemo(() => {
    const extended = [...FEATURED, ...FEATURED.map((p) => ({ ...p, id: `${p.id}-ii` }))];
    if (active === "All") return extended;
    return extended.filter((p) => p.category.toLowerCase().includes(active.slice(0, -1).toLowerCase()));
  }, [active]);

  return (
    <>
      <Helmet>
        <title>Collections - LUXORA</title>
      </Helmet>
      <PageIntro
        eyebrow="The Collections"
        title="Every piece, by category."
        lead="Filter by category to narrow the view. Each piece opens into a full 360 degree viewer with metal and stone options."
        image="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1200&q=82"
        imageAlt="Gold and diamond jewellery arranged on a light surface"
      />

      <div className="collections__filters">
        <button
          className={active === "All" ? "is-active" : ""}
          onClick={() => setActive("All")}
        >
          All
        </button>
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            className={active === cat ? "is-active" : ""}
            onClick={() => setActive(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="collections__grid">
        {catalogue.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </>
  );
}
