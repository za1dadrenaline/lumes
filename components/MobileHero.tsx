"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { IconShoppingCart } from "@tabler/icons-react";
import { useCart } from "@/lib/CartContext_1";


const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0 },
};

export default function MobileHero() {
   const { totalItems } = useCart();
  return (
    <section style={{ backgroundColor: "#F7F3EE" }} className="pb-16">
      {/* Nav — normal flow, not fixed/absolute, so it can never overlap content */}
      <nav className="flex items-center justify-between px-6 py-5">
        <a
          href="/"
          className="text-sm opacity-70"
          style={{ fontFamily: "Georgia, serif", color: "#2C2A29" }}
        >
          Home
        </a>
        <span
          className="text-lg tracking-widest"
          style={{ fontFamily: "Georgia, serif", color: "#2C2A29" }}
        >
          LUMÉ
        </span>
        <div className="flex items-center gap-3">
          <a href="#products"
            className="text-xs px-3 py-1.5 rounded-full border"
            style={{ fontFamily: "Georgia, serif", color: "#2C2A29", borderColor: "#2B2620" }}
          >
            Shop
          </a>
          <Link href="/cart"  aria-label="Cart"  style={{ color: "#2C2A29" }} className="relative inline-flex">
  <IconShoppingCart size={20} />

  {totalItems > 0 && (
    <span
      className="absolute -top-[6px] -right-[6px] w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-medium"
      style={{ backgroundColor: "#2C2A29", color: "#FBF9F6" }}
    >
      {totalItems}
    </span>
  )}
</Link>
        </div>
      </nav>

      {/* Badge */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.5 }}
        className="flex justify-center mt-4 px-6"
      >
        <span
          className="px-5 py-2 border rounded-full text-[10px] tracking-[0.2em] uppercase"
          style={{ fontFamily: "Georgia, serif", color: "#2C2A29", borderColor: "#2B2620" }}
        >
          Touch-First Skincare
        </span>
      </motion.div>

      {/* Headline */}
      <motion.h1
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.5, delay: 0.05 }}
        className="text-2xl text-center mt-4 px-6"
        style={{ fontFamily: "Georgia, serif", color: "#2C2A29" }}
      >
        Skin you can&apos;t stop touching.
      </motion.h1>

      {/* Serum model image */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="flex justify-center mt-6"
      >
        <img
          src="/serum-model.png"
          alt="Applying LUMÉ serum"
          className="rounded-[32px] w-[180px]"
        />
      </motion.div>

      {/* Body copy + CTA */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.5, delay: 0.15 }}
        className="px-8 mt-6 text-center"
      >
        <p
          className="text-base leading-relaxed mb-6"
          style={{ fontFamily: "Georgia, serif", color: "#2C2A29" }}
        >
          A weightless serum that melts on contact — silk-smooth, never
          sticky, absorbed before you finish applying it.
        </p>
        <div
          className="inline-block border rounded-full px-8 py-3"
          style={{ fontFamily: "Parisienne, serif", color: "#2C2A29", borderColor: "#2B2620" }}
        >
          Feel the Difference
        </div>
      </motion.div>

      {/* Product strip */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="grid grid-cols-3 gap-3 px-6 mt-10"
      >
        {["/lume-product-1.png", "/lume-product-2.png", "/lume-product-3.png"].map((src, i) => (
          <div key={i} className="aspect-[3/4] rounded-xl overflow-hidden">
            <img src={src} alt="" className="w-full h-full object-cover" />
          </div>
        ))}
      </motion.div>
    </section>
  );
}
