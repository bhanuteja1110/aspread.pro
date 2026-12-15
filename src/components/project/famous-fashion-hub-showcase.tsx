"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Check } from "@phosphor-icons/react";
import { siteConfig } from "@/data/site";
import { Button } from "@/components/ui/button";

export function FamousFashionHubFeature() {
  const primaryImage = siteConfig.project.images[0];

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-3">
            <span className="caption-3 text-[#8B9BCB]">
              {siteConfig.project.eyebrow}
            </span>
            <span className="caption-4 rounded-lg border border-[#313131] bg-[#1F1F1F] px-3 py-1 font-mono text-[#F2F2F0]">
              {siteConfig.project.deliveryTime}
            </span>
          </div>
          <h2 className="heading-2 text-[#F2F2F0]">
            {siteConfig.project.displayName}
          </h2>
          <p className="body-3 max-w-2xl text-[#B0B0B0]">
            {siteConfig.project.summary}
          </p>
        </div>

        <a
          href={siteConfig.project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="title-4 inline-flex w-fit items-center gap-2 rounded-lg border border-[#313131] bg-[#181818] px-3 py-2 font-mono text-[#8B9BCB] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#5268B8] hover:text-[#FFFFFF]"
        >
          <span>{siteConfig.project.domain}</span>
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <Link
          href="/work"
          aria-label={`Explore ${siteConfig.project.displayName} case study`}
          className="group block overflow-hidden rounded-2xl border border-[#313131] bg-[#181818] p-2 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#5268B8] lg:col-span-8"
        >
          <div className="relative aspect-[1422/748] w-full overflow-hidden rounded-lg border border-[#313131] bg-[#000000]">
            <Image
              src={primaryImage.src}
              alt={primaryImage.alt}
              width={primaryImage.width}
              height={primaryImage.height}
              loading="lazy"
              sizes="(max-width: 1024px) 100vw, 760px"
              className="h-full w-full object-contain transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 px-2 py-3">
            <span className="caption-4 font-mono text-[#9B9B9B]">
              Storefront view · {siteConfig.project.domain}
            </span>
            <span className="button-sm inline-flex items-center gap-2 text-[#F2F2F0] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:text-[#8B9BCB]">
              <span>View Case Study</span>
              <ArrowRight size={14} weight="bold" aria-hidden="true" />
            </span>
          </div>
        </Link>

        <div className="flex flex-col justify-between gap-6 rounded-2xl border border-[#313131] bg-[#181818] p-6 lg:col-span-4">
          <div className="space-y-4">
            <p className="caption-3 text-[#8B9BCB]">Verified Deliverables</p>
            <h3 className="heading-5 text-[#F2F2F0]">
              Built and launched for production commerce
            </h3>
            <ul className="space-y-3">
              {siteConfig.project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-1 inline-flex shrink-0 rounded-sm bg-[#272727] p-1 text-[#8B9BCB]">
                    <Check size={12} weight="bold" aria-hidden="true" />
                  </span>
                  <span className="body-6 text-[#B0B0B0]">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button
              href="/work"
              variant="primary"
              size="md"
              icon={<ArrowRight size={16} weight="bold" />}
            >
              Case Study
            </Button>
            <Button
              href={siteConfig.project.url}
              external
              variant="secondary"
              size="md"
              icon={<ArrowUpRight size={16} />}
            >
              Visit Live Site
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function WorkExhibitionPlate({
  src,
  alt,
  caption,
  width = 1422,
  height = 748,
  priority = false,
}: {
  src: string;
  alt: string;
  caption: string;
  width?: number;
  height?: number;
  priority?: boolean;
}) {
  return (
    <figure className="overflow-hidden rounded-2xl border border-[#313131] bg-[#181818] p-2 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#5268B8]">
      <div className="relative aspect-[1422/748] w-full overflow-hidden rounded-lg border border-[#313131] bg-[#000000]">
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          priority={priority}
          loading={priority ? undefined : "lazy"}
          sizes="(max-width: 1152px) 100vw, 1152px"
          className="h-full w-full object-contain"
        />
      </div>
      <figcaption className="flex items-center justify-between px-2 py-3">
        <span className="caption-4 font-mono text-[#F2F2F0]">{caption}</span>
        <span className="caption-4 font-mono text-[#8B9BCB]">
          {siteConfig.project.domain}
        </span>
      </figcaption>
    </figure>
  );
}
