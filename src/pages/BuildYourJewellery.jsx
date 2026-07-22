import { Suspense, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Helmet } from "react-helmet-async";
import PageIntro from "../components/ui/PageIntro";
import MagneticButton from "../components/ui/MagneticButton";
import RingPreview from "../components/three/RingPreview";
import { getDeviceTier, TIER_SETTINGS } from "../utils/deviceCapability";
import "./build.css";

const METALS = ["Yellow Gold", "Rose Gold", "White Gold", "Platinum"];
const SHAPES = ["Round", "Oval", "Emerald"];
const SIZES = ["5", "5.5", "6", "6.5", "7", "7.5"];

export default function BuildYourJewellery() {
  const [metal, setMetal] = useState("Yellow Gold");
  const [shape, setShape] = useState("Round");
  const [size, setSize] = useState("6");
  const tier = getDeviceTier();
  const settings = TIER_SETTINGS[tier];

  return (
    <>
      <Helmet>
        <title>Atelier - Build Your Jewellery - LUXORA</title>
      </Helmet>
      <PageIntro
        eyebrow="The Atelier"
        title="Build your own, and watch it update instantly."
        lead="Choose a metal, a stone shape, and a size. The preview updates in real time - this is the same model our artisans work from."
        image="https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1200&q=82"
        imageAlt="Diamond ring customization inspiration"
      />

      <div className="build__layout">
        <div className="build__preview">
          <Canvas
            dpr={settings.dpr}
            camera={{ position: [0, 0.4, 3.2], fov: 40 }}
            gl={{ antialias: false, powerPreference: "high-performance" }}
          >
            <Suspense fallback={null}>
              <RingPreview metal={metal} shape={shape} tier={tier} />
            </Suspense>
          </Canvas>
        </div>

        <div className="build__controls">
          <img
            className="build__inspiration"
            src="https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?auto=format&fit=crop&w=900&q=82"
            alt="Loose diamonds used for custom jewellery"
            loading="lazy"
          />

          <fieldset>
            <legend>Metal</legend>
            <div className="build__options">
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
          </fieldset>

          <fieldset>
            <legend>Diamond Shape</legend>
            <div className="build__options">
              {SHAPES.map((s) => (
                <button
                  key={s}
                  className={shape === s ? "is-active" : ""}
                  onClick={() => setShape(s)}
                >
                  {s}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend>Ring Size (US)</legend>
            <div className="build__options">
              {SIZES.map((s) => (
                <button
                  key={s}
                  className={size === s ? "is-active" : ""}
                  onClick={() => setSize(s)}
                >
                  {s}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="build__summary">
            <p>
              {shape} cut diamond, set in {metal.toLowerCase()}, size {size}.
            </p>
            <span className="build__price">$6,200</span>
          </div>

          <MagneticButton variant="solid">Add to Cart</MagneticButton>
        </div>
      </div>
    </>
  );
}
