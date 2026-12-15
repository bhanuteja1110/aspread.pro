import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, EnvelopeSimple, GithubLogo, WhatsappLogo } from "@phosphor-icons/react/dist/ssr";
import { siteConfig } from "@/data/site";
import { HairlineRule } from "@/components/motion/luxury-motion";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#181818]">
      <HairlineRule />
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="space-y-4 md:col-span-5">
            <Link href="/" className="inline-flex items-center gap-2">
              <Image
                src="/images/aspread-mark.png"
                alt=""
                width={20}
                height={20}
                className="h-4 w-4 object-contain"
              />
              <Image
                src="/images/aspread-logo.png"
                alt={siteConfig.company}
                width={138}
                height={23}
                className="h-4 w-auto object-contain"
              />
            </Link>
            <p className="body-6 max-w-sm text-[#B0B0B0]">
              ASpread builds digital experiences, websites and custom solutions
              for businesses.
            </p>
            <div className="flex flex-col gap-2 pt-2">
              <a
                href={siteConfig.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="caption-1 inline-flex w-fit items-center gap-2 text-[#8B9BCB] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-[#FFFFFF]"
              >
                <WhatsappLogo size={16} aria-hidden="true" />
                <span>WhatsApp {siteConfig.whatsappNumber}</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="caption-2 inline-flex w-fit items-center gap-2 text-[#B0B0B0] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-[#FFFFFF]"
              >
                <EnvelopeSimple size={16} aria-hidden="true" />
                <span>{siteConfig.email}</span>
              </a>
              <a
                href={siteConfig.socialProfiles[0]}
                target="_blank"
                rel="noopener noreferrer"
                className="caption-2 inline-flex w-fit items-center gap-2 text-[#B0B0B0] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-[#FFFFFF]"
              >
                <GithubLogo size={16} aria-hidden="true" />
                <span>github.com/bhanuteja1110</span>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 md:col-span-7 sm:grid-cols-2">
            <nav aria-label="Studio navigation" className="space-y-3">
              <p className="title-4 text-[#F2F2F0]">Studio</p>
              <ul className="space-y-2">
                {siteConfig.nav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="body-6 inline-block py-1 text-[#B0B0B0] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-[#FFFFFF]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Legal navigation" className="space-y-3">
              <p className="title-4 text-[#F2F2F0]">Policies & Legal</p>
              <ul className="space-y-2">
                {siteConfig.legalNav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="body-6 inline-block py-1 text-[#B0B0B0] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-[#FFFFFF]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        <HairlineRule className="mt-12 mb-6" />

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <p className="caption-5 text-[#9B9B9B]">
            © {year} {siteConfig.company}. {siteConfig.founderLine}.
          </p>
          <p className="caption-5 text-[#9B9B9B]">
            {siteConfig.companyDomain} · India & International Inquiries
          </p>
        </div>
      </div>
    </footer>
  );
}
