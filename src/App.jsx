import { lazy, Suspense, useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import MainLayout from "./layouts/MainLayout";
import SplashScreen from "./components/ui/SplashScreen";
import LuxuryCursor from "./components/ui/LuxuryCursor";
import Home from "./pages/Home";
import useLenis from "./hooks/useLenis";

// Route-level code splitting: Home ships in the main bundle (it's the
// landing experience), everything else — including all the Three.js-heavy
// pages — loads on demand so first paint stays light.
const Collections = lazy(() => import("./pages/Collections"));
const ProductDetail = lazy(() => import("./pages/ProductDetail"));
const BuildYourJewellery = lazy(() => import("./pages/BuildYourJewellery"));
const About = lazy(() => import("./pages/About"));
const Services = lazy(() => import("./pages/Services"));
const Contact = lazy(() => import("./pages/Contact"));
const NotFound = lazy(() => import("./pages/NotFound"));

export default function App() {
  const [loading, setLoading] = useState(true);
  const location = useLocation();

  useLenis();

  return (
    <>
      {loading && <SplashScreen onDone={() => setLoading(false)} />}
      <LuxuryCursor />

      <AnimatePresence mode="wait">
        <Suspense fallback={null}>
          <Routes location={location} key={location.pathname}>
            <Route element={<MainLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/collections" element={<Collections />} />
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/build" element={<BuildYourJewellery />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </Suspense>
      </AnimatePresence>
    </>
  );
}
