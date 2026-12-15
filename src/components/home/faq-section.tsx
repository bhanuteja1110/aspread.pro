"use client";

import React, { useState } from "react";
import { Plus } from "@phosphor-icons/react";
import { faqItems } from "@/data/faq";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {faqItems.map((item, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `faq-panel-${idx}`;
        const buttonId = `faq-button-${idx}`;

        return (
          <div
            key={item.question}
            className="rounded-xl border border-[#313131] bg-[#181818] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#5268B8]"
          >
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left sm:px-6"
              >
                <span className="title-3 text-[#F2F2F0]">{item.question}</span>
                <span
                  aria-hidden="true"
                  className={`inline-flex shrink-0 rounded-lg bg-[#272727] p-2 text-[#8B9BCB] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isOpen ? "rotate-45" : "rotate-0"
                  }`}
                >
                  <Plus size={16} weight="bold" />
                </span>
              </button>
            </h3>

            {isOpen && (
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className="px-4 pb-4 sm:px-6 sm:pb-6"
              >
                <p className="body-6 max-w-3xl text-[#B0B0B0]">{item.answer}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
