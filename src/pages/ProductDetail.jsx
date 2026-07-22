import { Suspense, useMemo, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { Helmet } from "react-helmet-async";
import RingPreview from "../components/three/RingPreview";
import MagneticButton from "../components/ui/MagneticButton";
import { FEATURED } from "../data/collections";
import { getDeviceTier, TIER_SETTINGS } from "../utils/deviceCapability";
import "./product-detail.css";

const METALS = ["Yellow Gold", "Rose Gold", "White Gold", "Platinum"];

export default function ProductDetail() {
  const { id } = useParams();
  const product = useMemo(
    () => FEATURED.find((p) => p.id === id) || FEATURED[0],
    [id]
  );
  const [metal, setMetal] = useState(METALS[0]);
  const tier = getDeviceTier();
  const settings = TIER_SETTINGS[tier];

  return (
    <>
      <Helmet>
        <title>{product.name} - LUXORA</title>
      </Helmet>

      <div className="pdp">
        <div className="pdp__gallery">
          <div className="pdp__viewer">
            <Canvas
              dpr={settings.dpr}
              camera={{ position: [0, 0.4, 3.4], fov: 38 }}
              gl={{ antialias: false, powerPreference: "high-performance" }}
            >
              <Suspense fallback={null}>
                <RingPreview metal={metal} shape="Round" tier={tier} />
              </Suspense>
              <OrbitControls
                enablePan={false}
                enableZoom
                minDistance={2.2}
                maxDistance={5}
                autoRotate
                autoRotateSpeed={0.6}
              />
            </Canvas>
            <p className="pdp__viewer-hint">Drag to rotate - scroll to zoom</p>
          </div>

          <img className="pdp__photo" src={product.image} alt={product.name} />
        </div>

        <div className="pdp__info">
          <Link to="/collections" className="pdp__back" data-cursor="link">
            &lt;- Back to collections
          </Link>
          <p className="eyebrow">{product.category}</p>
          <h1 className="pdp__name">{product.name}</h1>
          <p className="pdp__price">{product.price}</p>

          <div className="pdp__section">
            <p className="pdp__label">Metal</p>
            <div className="pdp__options">
              {METALS.map((m) => (
                <button
                  key={m}
                  className={metal === m ? "is-active" : ""}
                  onClick={() => setMetal(m)}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          <div className="pdp__meta">
            <div>
              <span>Purity</span>
              <strong>18k</strong>
            </div>
            <div>
              <span>Weight</span>
              <strong>3.2g</strong>
            </div>
            <div>
              <span>Certification</span>
              <strong>GIA</strong>
            </div>
          </div>

          <div className="pdp__actions">
            <MagneticButton variant="solid">Add to Cart</MagneticButton>
            <MagneticButton variant="outline">Wishlist</MagneticButton>
          </div>

          <p className="pdp__note">
            Free insured delivery. Fits within our 30-day resize guarantee.
          </p>
        </div>
      </div>
    </>
  );
}
