"use client";

import Image from "next/image";
import Link from "next/link";
import { IconMinus, IconPlus, IconTrash } from "@tabler/icons-react";
import { useCart } from "@/lib/CartContext_1";

export default function CartPage() {
  const { items, removeItem, updateQuantity, totalPrice } = useCart();

  if (items.length === 0) {
    return (
      <main
        style={{ backgroundColor: "#FBF9F6" }}
        className="min-h-screen flex flex-col items-center justify-center px-6 text-center"
      >
        <h1
          className="text-2xl mb-3"
          style={{ fontFamily: "Georgia, serif", color: "#2C2A29" }}
        >
          Your bag is empty
        </h1>
        <p className="text-sm mb-8 font-sans" style={{ color: "#8B8176" }}>
          Explore the collection and find something you can&apos;t stop touching.
        </p>
        <Link
          href="/"
          className="px-8 py-3 rounded-full text-sm uppercase tracking-wider font-sans"
          style={{ backgroundColor: "#2C2A29", color: "#FBF9F6" }}
        >
          Shop the Collection
        </Link>
      </main>
    );
  }

  return (
    <main style={{ backgroundColor: "#FBF9F6" }} className="min-h-screen px-6 md:px-12 py-16">
      <div className="max-w-3xl mx-auto">
        <h1
          className="text-2xl md:text-3xl mb-10"
          style={{ fontFamily: "Georgia, serif", color: "#2C2A29" }}
        >
          Your Bag
        </h1>

        <div className="space-y-6">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-4 pb-6 border-b"
              style={{ borderColor: "#EDE8E0" }}
            >
              <div
                className="relative w-20 h-20 md:w-24 md:h-24 rounded-xl overflow-hidden shrink-0"
                style={{ backgroundColor: "#EDE8E0" }}
              >
                <Image src={item.image} alt={item.name} fill className="object-contain p-3" />
              </div>

              <div className="flex-1 min-w-0">
                <p
                  className="text-sm md:text-base font-serif truncate"
                  style={{ fontFamily: "Georgia, serif", color: "#2C2A29" }}
                >
                  {item.name}
                </p>
                <p className="text-xs font-sans mt-0.5" style={{ color: "#8B8176" }}>
                  {item.size}
                </p>
                <p
                  className="text-sm font-sans mt-1"
                  style={{ color: "#2C2A29" }}
                >
                  ${item.price.toFixed(2)}
                </p>
              </div>

              <div
                className="flex items-center gap-3 rounded-full px-3 py-1.5"
                style={{ backgroundColor: "#F1EDE8" }}
              >
                <button
                  aria-label="Decrease quantity"
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  className="opacity-70 hover:opacity-100 transition-opacity"
                  style={{ color: "#2C2A29" }}
                >
                  <IconMinus size={14} />
                </button>
                <span className="text-sm font-sans w-4 text-center" style={{ color: "#2C2A29" }}>
                  {item.quantity}
                </span>
                <button
                  aria-label="Increase quantity"
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  className="opacity-70 hover:opacity-100 transition-opacity"
                  style={{ color: "#2C2A29" }}
                >
                  <IconPlus size={14} />
                </button>
              </div>

              <button
                aria-label={`Remove ${item.name}`}
                onClick={() => removeItem(item.id)}
                className="opacity-50 hover:opacity-100 transition-opacity"
                style={{ color: "#2C2A29" }}
              >
                <IconTrash size={18} />
              </button>
            </div>
          ))}
        </div>

        <div className="mt-10 flex items-center justify-between">
          <span className="text-sm font-sans" style={{ color: "#8B8176" }}>
            Subtotal
          </span>
          <span
            className="text-lg"
            style={{ fontFamily: "Georgia, serif", color: "#2C2A29" }}
          >
            ${totalPrice.toFixed(2)}
          </span>
        </div>

        <button
          className="w-full mt-6 py-4 rounded-full text-sm uppercase tracking-widest font-sans transition-opacity hover:opacity-90"
          style={{ backgroundColor: "#2C2A29", color: "#FBF9F6" }}
        >
          Checkout
        </button>

        <p className="text-center text-xs mt-4 font-sans" style={{ color: "#8B8176" }}>
          Free shipping on orders over $75
        </p>
      </div>
    </main>
  );
}
