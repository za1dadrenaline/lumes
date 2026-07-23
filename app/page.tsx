"use client";

import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { IconShoppingCart } from "@tabler/icons-react";
import FeaturesSection from "@/components/FeaturesSection";
import { Main } from "next/document";
import Lumes from "@/components/lumes";
import { ProductSlider } from "@/components/ProductSlider";
import Footer from "@/components/Footer";


function ScrollHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });
  const [showLayer1, setShowLayer1] = useState(true);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setShowLayer1(v < 0.16);
  });

  // Layer 1: "TOUCH-FIRST SKINCARE" badge — visible 0% to 15%, fades out by 25%
const layer1Opacity = useTransform(scrollYProgress, [0, 0.08, 0.12, 0.20 ], [1, 1, 0, 0]);

  // Layer 2: "LUMÉ" wordmark — fades in 15-25%, out by 40%
  const layer2Opacity = useTransform(scrollYProgress, [0.20, 0.25, 0.4, 0.5], [0, 1, 1, 0]);

  // Layer 3: Full product photo — fades in 40-50%, out by 65%
  const layer3Opacity = useTransform(scrollYProgress, [0.45, 0.55, 0.65, 0.75], [0, 1, 1, 0]);

  // Layer 4: Headline + product cards — fades in 70-85%, stays
const layer4Opacity = useTransform(
  scrollYProgress,
  [0.65, 0.75, 0.82, 0.88],
  [0, 1, 1, 0]
);
const layer4Y = useTransform(scrollYProgress, [0.65, 0.75], [30, 0]);

const layer5Opacity = useTransform(scrollYProgress, [0.90, 0.95, 1], [0, 1, 1 ]);
const layer5Y = useTransform(
  scrollYProgress,
  [0.90, 0.96],
  [40, 0]
);

  return (
    <main>
    <div ref={containerRef} style={{ height: "700vh" }} className="relative">
      <div className="sticky top-0 h-screen overflow-hidden" style={{ backgroundColor: "#F7F3EE" }}>
        {/* Nav stays fixed on top of every layer */}
        <nav className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-6 md:px-12 py-6 max-w-6xl mx-auto">
          <a href="/" className="text-sm gap-4 opacity-70 hover:opacity-100 transition-opacity" style={{ fontFamily: "Georgia, serif", color: "#2C2A29" }}>
            Home
          </a>
          <span className="absolute left-1/2 -translate-x-1/2 text-xl tracking-widest" style={{ fontFamily: "Georgia, serif", color: "#2C2A29" }}>
            LUMÉ
          </span>
          <div className="flex items-center gap-4">
            <button
              className="text-sm font-medium px-5 py-2.5 rounded-full border transition-all hover:bg-black/5"
              style={{ fontFamily: "Georgia, serif", color: "#2C2A29", borderColor: "#2B2620" }}
            >
              Products
            </button>
            <button aria-label="Cart" className="opacity-70 hover:opacity-100 transition-opacity" style={{ color: "#2C2A29" }}>
              <IconShoppingCart size={20} />
            </button>
          </div>
        </nav>

        {/* Layer 1: Badge */}
        {showLayer1 && (
        <motion.div
          style={{ opacity: layer1Opacity,  }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <span className="text-xs tracking-[0.2em] uppercase "
          style={{ fontFamily: "Georgia, serif", color: "#2C2A29" }}
          >
            Touch-First Skincare
          </span>
        </motion.div>
        )}

        {/* Layer 2: Wordmark */}
        <motion.div
          style={{ opacity: layer2Opacity }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <span
            className="text-6xl md:text-8xl"
            style={{ fontFamily: "Georgia, serif", color: "#2C2A29" }}
          >
            LUMÉ
          </span>
        </motion.div>

        {/* Layer 3: Full product photo */}
        <motion.div style={{ opacity: layer3Opacity }} className="absolute inset-0">
          <img
            src="/lume-hero.png"
            alt="LUMÉ skincare collection"
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Layer 4: Headline + product cards */}
        <motion.div
          style={{ opacity: layer4Opacity, y: layer4Y }}
          className="absolute inset-0 flex flex-col items-center justify-center px-6"
        >
          <h1
            className="text-3xl md:text-4xl text-center mb-10"
            style={{ fontFamily: "Georgia, serif", color: "#2C2A29" }}
          >
            Skin you can't stop touching.
          </h1>
          <div className="grid grid-cols-3 gap-4 max-w-2xl w-full">
            {["/lume-product-1.png", "/lume-product-2.png", "/lume-product-3.png"].map(
              (src, i) => (
                <div key={i} className="aspect-[3/4] rounded-2xl overflow-hidden">
                  <img src={src} alt="" className="w-full h-full object-cover" />
                </div>
              )
            )}
          </div>
        </motion.div>
      <motion.div style={{ opacity: layer5Opacity, y: layer5Y }} 
       className="absolute inset-0 flex items-center justify-center px-8">

         <div className="max-w-6xl w-full"
         >

    {/* Badge */}
    <div className="flex justify-center mb-6">
      <span className="px-6 py-2 border rounded-full text-xs tracking-[0.2em] uppercase"
      style={{ fontFamily: "Georgia, serif", color: "#2C2A29", borderColor: "#2B2620" }}>
        Touch-First Skincare
      </span>
    </div>

    {/* Heading */}
    <h2
      className="text-3xl md:text-4xl text-center mb-10"
      style={{ fontFamily: "Georgia, serif", color: "#2C2A29" }}
    >
      Skin you can't stop touching.
    </h2>

    {/* Content */}
    <div className="grid md:grid-cols-2 items-center gap-16">

      <div className="max-w-xl pl-12 md:pl-20">
        <p className="text-3xl leading-tight mb-10"
        style={{ fontFamily: "Georgia, serif", color: "#2C2A29" }}>
          A weightless serum that melts on contact silk-smooth,
          never sticky, absorbed before you finish applying it.
        </p>

        <div className="border rounded-full px-10 py-4 w-fit"
        style={{ fontFamily: "Parisienne, serif", color: "#2C2A29", borderColor: "#2B2620" }}>
          Feel the Difference
        </div>
      </div>

      <div className="flex justify-center ml-10">
        <img
          src="/serum-model.png"
          alt=""
          className="rounded-[40px] w-[200px]"
        />
      </div>

    </div>

  </div>

        </motion.div>
      </div>
    
    
    </div>
    <Lumes />
    <FeaturesSection />
    <ProductSlider />
    <Footer />
    </main>
  );
}

export default ScrollHero;


