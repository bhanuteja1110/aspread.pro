import React from "react";
import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/data/site";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#202530] bg-[#08090C]/90">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
        <div className="space-y-2.5">
          <Image
            src="/images/aspread-logo.png"
            alt={siteConfig.company}
            width={138}
            height={23}
            className="h-3.5 w-auto object-contain"
          />
          <p className="font-mono text-[11px] tracking-[0.08em] text-[#9095A1]">
            © {year} {siteConfig.company}
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-2 text-xs sm:gap-4">
          {siteConfig.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="inline-flex min-h-[44px] items-center px-2 text-[#9095A1] transition-colors duration-200 hover:text-[#F2F2F0]"
            >
              {item.label}
            </Link>
          ))}
          <a
            href={siteConfig.companyUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-[44px] items-center px-2 font-mono text-[11px] text-[#8B9BCB] transition-colors duration-200 hover:text-[#F2F2F0]"
          >
            {siteConfig.companyDomain} ↗
          </a>
        </nav>
      </div>
    </footer>
  );
}
