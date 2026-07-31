"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  IconShoppingCart,
  IconSparkles,
  IconDroplet,
  IconShieldCheck,
} from "@tabler/icons-react";
import type { ProductDetail } from "./product-details";
import { ProductAccordion } from "./ProductAccordion";
import { useCart } from "@/lib/CartContext_1";

const ICONS = {
  sparkle: IconSparkles,
  droplet: IconDroplet,
  shield: IconShieldCheck,
};

export function ProductPageTemplate({ product }: { product: ProductDetail }) {
  const [added, setAdded] = useState(false);
  const { addItem, totalItems } = useCart();

  const handleAddToBag = () => {
    addItem({
      id: product.slug,
      name: product.name,
      price: product.price,
      image: product.heroImage,
      size: product.size,
    });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  };

  return (
    <main style={{ backgroundColor: "#FBF9F6" }} className="pb-28 md:pb-0">
      {/* Nav */}
      <header
        className="sticky top-0 z-40 backdrop-blur-md border-b"
        style={{ backgroundColor: "rgba(251,249,246,0.85)", borderColor: "#EDE8E0" }}
      >
        <div className="flex items-center justify-between px-6 md:px-12 py-5 max-w-6xl mx-auto">
          <Link
            href="/"
            className="text-sm opacity-70 hover:opacity-100 transition-opacity"
            style={{ fontFamily: "Georgia, serif", color: "#2C2A29" }}
          >
            Home
          </Link>
          <Link
            href="/"
            className="text-lg tracking-widest"
            style={{ fontFamily: "Georgia, serif", color: "#2C2A29" }}
          >
            LUMÉ
          </Link>
          <Link
            href="/cart"
            aria-label="Cart"
            style={{ color: "#2C2A29" }}
            className="relative opacity-70 hover:opacity-100 transition-opacity"
          >
            <IconShoppingCart size={20} />
            {totalItems > 0 && (
              <span
                className="absolute -top-2 -right-2 w-4 h-4 rounded-full text-[10px] flex items-center justify-center"
                style={{ backgroundColor: "#2C2A29", color: "#FBF9F6" }}
              >
                {totalItems}
              </span>
            )}
          </Link>
        </div>
      </header>

      {/* Hero: gallery + product identity */}
      <section className="max-w-6xl mx-auto px-6 md:px-12 pt-10 md:pt-16 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
        {/* Gallery */}
        <div className="space-y-4">
          <div
            className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden"
            style={{ backgroundColor: "#EDE8E0" }}
          >
            <Image
              src={product.heroImage}
              alt={product.name}
              fill
              priority
              className="object-contain p-10"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div className="grid grid-cols-3 gap-3">
            {product.galleryImages.map((src, i) => (
              <div
                key={i}
                className="relative aspect-square rounded-xl overflow-hidden"
                style={{ backgroundColor: "#F1EDE8" }}
              >
                <Image src={src} alt="" fill className="object-cover" sizes="(max-width: 768px) 33vw, 200px" />
              </div>
            ))}
          </div>
        </div>

        {/* Identity + CTA */}
        <div className="flex flex-col gap-8">
          <div className="space-y-2">
            <span
              className="text-xs tracking-[0.2em] uppercase font-sans"
              style={{ color: "#8B8176" }}
            >
              {product.eyebrow}
            </span>
            <h1
              className="text-2xl md:text-3xl leading-tight"
              style={{ fontFamily: "Georgia, serif", color: "#2C2A29" }}
            >
              {product.name}
            </h1>
            <div className="flex items-baseline gap-2 pt-1">
              <span className="text-lg" style={{ fontFamily: "Georgia, serif", color: "#2C2A29" }}>
                ${product.price.toFixed(2)}
              </span>
              <span className="text-xs" style={{ color: "#8B8176" }}>
                {product.size}
              </span>
            </div>
          </div>

          <p className="text-sm md:text-base leading-relaxed font-sans" style={{ color: "#4D4541" }}>
            {product.description}
          </p>

          <div className="flex flex-wrap gap-2">
            {product.badges.map((badge) => (
              <span
                key={badge}
                className="px-4 py-1.5 rounded-full text-[10px] tracking-wide font-sans"
                style={{ backgroundColor: "#EDE8E0", color: "#4D4541" }}
              >
                {badge}
              </span>
            ))}
          </div>

          {/* Benefit cards */}
          <div className="grid grid-cols-2 gap-4">
            {product.benefits.map((benefit) => {
              const Icon = ICONS[benefit.icon];
              return (
                <div
                  key={benefit.title}
                  className="p-5 rounded-xl flex flex-col gap-2"
                  style={{ backgroundColor: "#F1EDE8" }}
                >
                  <Icon size={20} style={{ color: "#2C2A29" }} />
                  <p
                    className="text-xs tracking-wide uppercase font-sans"
                    style={{ color: "#2C2A29" }}
                  >
                    {benefit.title}
                  </p>
                  <p className="text-xs font-sans" style={{ color: "#8B8176" }}>
                    {benefit.text}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Desktop CTA — hidden on mobile, sticky bar takes over there */}
          <div className="hidden md:block pt-2">
            <button
              onClick={handleAddToBag}
              className="w-full py-4 rounded-full text-sm uppercase tracking-widest font-sans transition-opacity hover:opacity-90"
              style={{ backgroundColor: "#2C2A29", color: "#FBF9F6" }}
            >
              {added ? "Added to Bag" : "Add to Bag"}
            </button>
            <p className="text-center text-xs mt-3 font-sans" style={{ color: "#8B8176" }}>
              Free shipping on orders over $75
            </p>
          </div>
        </div>
      </section>

      {/* Lifestyle break */}
      <section className="mt-20 md:mt-28 w-full h-[50vh] md:h-[60vh] relative overflow-hidden">
        <Image
          src={product.lifestyle.image}
          alt=""
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
        <div className="absolute inset-0 bg-black/20 flex items-center justify-center text-center px-6">
          <div className="max-w-2xl space-y-3">
            <h2
              className="text-2xl md:text-4xl leading-tight italic"
              style={{ fontFamily: "Georgia, serif", color: "#FBF9F6" }}
            >
              {product.lifestyle.headline}
            </h2>
            <p className="text-sm md:text-base font-sans opacity-90" style={{ color: "#FBF9F6" }}>
              {product.lifestyle.subheadline}
            </p>
          </div>
        </div>
      </section>

      {/* Ingredients / details accordion */}
      <section className="max-w-3xl mx-auto px-6 md:px-12 py-16 md:py-24">
        <h3
          className="text-xl md:text-2xl mb-6"
          style={{ fontFamily: "Georgia, serif", color: "#2C2A29" }}
        >
          Details
        </h3>
        <ProductAccordion items={product.accordion} />
      </section>

      {/* Mobile sticky add-to-bag bar */}
      <div
        className="md:hidden fixed bottom-0 left-0 w-full z-40 backdrop-blur-md border-t px-6 py-4"
        style={{ backgroundColor: "rgba(251,249,246,0.92)", borderColor: "#EDE8E0" }}
      >
        <div className="flex items-center gap-4">
          <div className="flex-1">
            <p className="text-[10px] tracking-wide font-sans" style={{ color: "#8B8176" }}>
              {product.name.toUpperCase()}
            </p>
            <p className="font-sans font-semibold" style={{ color: "#2C2A29" }}>
              ${product.price.toFixed(2)}
            </p>
          </div>
          <button
            onClick={handleAddToBag}
            className="px-8 py-3 rounded-full text-sm uppercase tracking-wider font-sans active:scale-95 transition-transform"
            style={{ backgroundColor: "#2C2A29", color: "#FBF9F6" }}
          >
            {added ? "Added" : "Add to Bag"}
          </button>
        </div>
      </div>
    </main>
  );
}
