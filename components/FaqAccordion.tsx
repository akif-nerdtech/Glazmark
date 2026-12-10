"use client";

import { PlusIcon } from "lucide-react";
import { useState } from "react";
import type { AccordionItem } from "@/data/fenestration";

interface FaqAccordionProps {
  items: AccordionItem[];
  idPrefix: string;
}

export default function FaqAccordion({ items, idPrefix }: FaqAccordionProps) {
  const [expandedId, setExpandedId] = useState<string>(items[0]?.id ?? "");

  const toggle = (id: string) => {
    setExpandedId((prev) => (prev === id ? "" : id));
  };

  return (
    <div className="mt-7 max-w-[680px] mx-auto space-y-2.5">
      {items.map((item) => {
        const isOpen = expandedId === item.id;
        const panelId = `${idPrefix}-${item.id}`;

        return (
          <div
            key={item.id}
            className={`rounded-md border transition-colors ${
              isOpen
                ? "bg-[#EAF8F5] border-[#BFE8DF]"
                : "bg-[#F8FAFC] border-[#E4E7EC] hover:border-[#D0D5DD]"
            }`}
          >
            <button
              type="button"
              onClick={() => toggle(item.id)}
              aria-expanded={isOpen}
              aria-controls={panelId}
              className="w-full px-5 py-3.5 flex items-center justify-between gap-4 text-left cursor-pointer"
            >
              <span className="text-xs sm:text-sm font-semibold text-navy-primary">
                {item.question}
              </span>
              <PlusIcon
                aria-hidden="true"
                className={`h-4 w-4 shrink-0 text-navy-primary motion-safe:transition-transform ${
                  isOpen ? "rotate-45" : ""
                }`}
              />
            </button>
            <div
              id={panelId}
              inert={!isOpen}
              className={`grid motion-safe:transition-[grid-template-rows] motion-safe:duration-300 ${
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div className="overflow-hidden">
                <p className="px-5 pb-4 text-xs leading-relaxed text-[#475467]">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
