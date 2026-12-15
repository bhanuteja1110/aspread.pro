"use client";

import React from "react";
import { Check, Minus } from "@phosphor-icons/react";
import { packageComparisonRows } from "@/data/products";

function ComparisonCell({
  value,
  highlighted = false,
}: {
  value: boolean | string;
  highlighted?: boolean;
}) {
  if (typeof value === "string") {
    return (
      <span
        className={`caption-3 font-mono ${
          highlighted ? "text-[#FFFFFF]" : "text-[#F2F2F0]"
        }`}
      >
        {value}
      </span>
    );
  }

  if (value) {
    return (
      <span className="inline-flex items-center justify-center rounded-md bg-[#272727] p-1 text-[#8B9BCB]">
        <Check size={14} weight="bold" aria-label="Included" />
      </span>
    );
  }

  return (
    <span className="inline-flex items-center justify-center text-[#9B9B9B]/60">
      <Minus size={14} weight="bold" aria-label="Not included" />
    </span>
  );
}

export function PackageComparisonTable() {
  return (
    <div className="space-y-4">
      <div className="overflow-hidden rounded-2xl border border-[#313131] bg-[#181818]">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] border-collapse text-left">
            <thead>
              <tr className="bg-[#1F1F1F]">
                <th
                  scope="col"
                  className="title-4 sticky left-0 z-10 bg-[#1F1F1F] px-4 py-4 text-[#F2F2F0] sm:px-6"
                >
                  Features
                </th>
                <th
                  scope="col"
                  className="title-4 px-4 py-4 text-center text-[#F2F2F0]"
                >
                  <div>Base</div>
                  <div className="caption-4 mt-1 font-mono text-[#9B9B9B]">
                    ₹5,000
                  </div>
                </th>
                <th
                  scope="col"
                  className="title-4 bg-[#272727] px-4 py-4 text-center text-[#FFFFFF]"
                >
                  <div className="inline-flex items-center gap-2">
                    <span>Super</span>
                    <span className="caption-4 rounded-sm bg-[#181818] px-2 py-0.5 text-[#8B9BCB]">
                      Recommended
                    </span>
                  </div>
                  <div className="caption-4 mt-1 font-mono text-[#8B9BCB]">
                    ₹12,000
                  </div>
                </th>
                <th
                  scope="col"
                  className="title-4 px-4 py-4 text-center text-[#F2F2F0]"
                >
                  <div>Pro</div>
                  <div className="caption-4 mt-1 font-mono text-[#9B9B9B]">
                    Starting ₹20,000
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              {packageComparisonRows.map((row, idx) => {
                const isEven = idx % 2 === 0;
                const rowBg = isEven ? "bg-[#181818]" : "bg-[#1F1F1F]";
                return (
                  <tr key={row.feature} className={rowBg}>
                    <th
                      scope="row"
                      className={`body-5 sticky left-0 z-10 px-4 py-3 text-[#F2F2F0] sm:px-6 ${rowBg}`}
                    >
                      {row.feature}
                    </th>
                    <td className="px-4 py-3 text-center">
                      <ComparisonCell value={row.base} />
                    </td>
                    <td
                      className={`px-4 py-3 text-center ${
                        isEven ? "bg-[#1F1F1F]" : "bg-[#272727]"
                      }`}
                    >
                      <ComparisonCell value={row.super} highlighted />
                    </td>
                    <td className="px-4 py-3 text-center">
                      <ComparisonCell value={row.pro} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <p className="caption-4 text-[#9B9B9B] sm:hidden">
        Swipe horizontally across the table to compare Base, Super, and Pro.
      </p>

      <p className="caption-2 text-[#9B9B9B]">
        Domain renewals, premium hosting, external subscriptions, payment
        gateway transaction charges, and additional requirements are excluded
        unless explicitly mentioned in your written quotation.
      </p>
    </div>
  );
}
