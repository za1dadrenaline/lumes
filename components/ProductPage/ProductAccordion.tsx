"use client";

import { useState } from "react";
import { IconChevronDown } from "@tabler/icons-react";
import type { AccordionItem } from "./product-details";

export function ProductAccordion({ items }: { items: AccordionItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(
    items.findIndex((i) => i.defaultOpen) ?? null
  );

  return (
    <div className="divide-y" style={{ borderColor: "#D9D2C5" }}>
      {items.map((item, i) => {
        const isOpen = openIndex === i;
        return (
          <div key={item.title} className="py-4">
            <button
              onClick={() => setOpenIndex(isOpen ? null : i)}
              className="w-full flex justify-between items-center text-left"
            >
              <span
                className="text-xs tracking-[0.15em] uppercase font-sans"
                style={{ color: "#2C2A29" }}
              >
                {item.title}
              </span>
              <IconChevronDown
                size={18}
                className="transition-transform duration-300"
                style={{
                  color: "#2C2A29",
                  transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                }}
              />
            </button>
            <div
              className="grid transition-all duration-300 ease-in-out"
              style={{
                gridTemplateRows: isOpen ? "1fr" : "0fr",
              }}
            >
              <div className="overflow-hidden">
                <p
                  className="pt-4 text-sm leading-relaxed font-sans"
                  style={{ color: "#4D4541" }}
                >
                  {item.content}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
