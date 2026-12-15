"use client";

import React, { useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  EnvelopeSimple,
  WhatsappLogo,
} from "@phosphor-icons/react";
import { buildWhatsAppUrl, siteConfig } from "@/data/site";
import { servicePackages, type PackageId } from "@/data/products";
import { Button } from "@/components/ui/button";

export type InquiryPackageChoice = PackageId | "custom";

const PACKAGE_OPTIONS: {
  id: InquiryPackageChoice;
  label: string;
  priceText: string;
}[] = [
  { id: "base", label: "Base (Starter)", priceText: "₹5,000" },
  { id: "super", label: "Super (Recommended)", priceText: "₹12,000" },
  { id: "pro", label: "Pro (Advanced)", priceText: "Starting ₹20,000" },
  { id: "custom", label: "Custom Quotation", priceText: "Tailored scope" },
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface FieldErrors {
  name?: string;
  email?: string;
  whatsapp?: string;
  details?: string;
  submit?: string;
}

export function ProjectInquiryForm({
  selectedPackage = "super",
  onPackageChange,
}: {
  selectedPackage?: InquiryPackageChoice;
  onPackageChange?: (pkg: InquiryPackageChoice) => void;
}) {
  const [packageChoice, setPackageChoice] =
    useState<InquiryPackageChoice>(selectedPackage);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [contactMethod, setContactMethod] = useState<"whatsapp" | "email">(
    "whatsapp"
  );
  const [details, setDetails] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);
  const [submittedBrief, setSubmittedBrief] = useState<{
    referenceId: string;
    messageText: string;
    whatsappHref: string;
    mailtoHref: string;
  } | null>(null);

  useEffect(() => {
    setPackageChoice(selectedPackage);
  }, [selectedPackage]);

  function selectPackage(pkg: InquiryPackageChoice) {
    setPackageChoice(pkg);
    onPackageChange?.(pkg);
    if (submittedBrief) {
      setSubmittedBrief(null);
    }
  }

  function validate(): FieldErrors {
    const nextErrors: FieldErrors = {};

    if (name.trim().length < 2) {
      nextErrors.name = "Enter your full name.";
    }
    if (!EMAIL_REGEX.test(email.trim())) {
      nextErrors.email = "Enter a valid email address.";
    }
    const digits = whatsapp.replace(/\D/g, "");
    if (digits.length < 7 || digits.length > 15) {
      nextErrors.whatsapp = "Enter a valid WhatsApp or phone number.";
    }
    if (details.trim().length < 10) {
      nextErrors.details =
        "Describe your business goals and needed features (at least 10 characters).";
    }

    return nextErrors;
  }

  function getSelectedPackageLabel(choice: InquiryPackageChoice): string {
    const match = servicePackages.find((pkg) => pkg.id === choice);
    if (match) return `${match.name} (${match.priceLabel})`;
    return "Custom Quotation";
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          whatsapp: whatsapp.trim(),
          businessName: businessName.trim(),
          packageChoice,
          contactMethod,
          details: details.trim(),
        }),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        referenceId?: string;
        field?: keyof FieldErrors;
        error?: string;
      };

      if (!response.ok || !payload.ok || !payload.referenceId) {
        if (payload.field) {
          setErrors({
            [payload.field]: payload.error || "Check this field and try again.",
          });
        } else {
          setErrors({
            submit:
              payload.error ||
              "Unable to prepare your inquiry right now. Message us directly on WhatsApp.",
          });
        }
        return;
      }

      const packageText = getSelectedPackageLabel(packageChoice);
      const briefLines = [
        `Hi ASpread, I would like to start a project.`,
        `Reference: ${payload.referenceId}`,
        `Name: ${name.trim()}`,
        businessName.trim() ? `Business: ${businessName.trim()}` : null,
        `Package: ${packageText}`,
        `Preferred Contact: ${contactMethod === "whatsapp" ? "WhatsApp" : "Email"}`,
        `Email: ${email.trim()}`,
        `WhatsApp / Phone: ${whatsapp.trim()}`,
        `Requirements: ${details.trim()}`,
      ]
        .filter(Boolean)
        .join("\n");

      const whatsappHref = buildWhatsAppUrl(briefLines);
      const mailtoSubject = encodeURIComponent(
        `Project Inquiry (${packageText}) · ${payload.referenceId}`
      );
      const mailtoBody = encodeURIComponent(briefLines);
      const mailtoHref = `mailto:${siteConfig.email}?subject=${mailtoSubject}&body=${mailtoBody}`;

      setSubmittedBrief({
        referenceId: payload.referenceId,
        messageText: briefLines,
        whatsappHref,
        mailtoHref,
      });

      if (contactMethod === "whatsapp") {
        window.open(whatsappHref, "_blank", "noopener,noreferrer");
      }
    } catch {
      setErrors({
        submit:
          "Connection interrupted while preparing your inquiry. Message us directly on WhatsApp or email hello@aspread.pro.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleCopyBrief() {
    if (!submittedBrief) return;
    try {
      await navigator.clipboard.writeText(submittedBrief.messageText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <div className="rounded-2xl border border-[#313131] bg-[#181818] p-6 sm:p-8 lg:col-span-7">
        {submittedBrief ? (
          <div className="space-y-6" role="status" aria-live="polite">
            <div className="space-y-2">
              <span className="caption-3 inline-flex items-center gap-2 rounded-lg border border-[#5268B8] bg-[#1F1F1F] px-3 py-1 text-[#8B9BCB]">
                <Check size={14} weight="bold" aria-hidden="true" />
                <span>Brief Ready · {submittedBrief.referenceId}</span>
              </span>
              <h3 className="heading-5 text-[#F2F2F0]">
                Your project inquiry is formatted and ready to send
              </h3>
              <p className="body-6 text-[#B0B0B0]">
                Continue directly on WhatsApp or send via email so ASpread can
                review your requirements and share a clear written quotation.
              </p>
            </div>

            <div className="rounded-xl border border-[#313131] bg-[#1F1F1F] p-4">
              <pre className="caption-5 break-words whitespace-pre-wrap font-mono text-[#F2F2F0]">
                {submittedBrief.messageText}
              </pre>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Button
                href={submittedBrief.whatsappHref}
                external
                variant="primary"
                size="md"
                icon={<ArrowUpRight size={16} weight="bold" />}
              >
                Send on WhatsApp
              </Button>
              <Button
                href={submittedBrief.mailtoHref}
                variant="secondary"
                size="md"
                icon={<EnvelopeSimple size={16} />}
              >
                Send via Email
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="md"
                onClick={handleCopyBrief}
                icon={copied ? <Check size={16} /> : <Copy size={16} />}
              >
                {copied ? "Copied Brief" : "Copy Brief"}
              </Button>
            </div>

            <div>
              <button
                type="button"
                onClick={() => setSubmittedBrief(null)}
                className="caption-1 text-[#8B9BCB] underline-offset-4 hover:underline"
              >
                Edit project details
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-6">
            <div className="space-y-2">
              <h3 className="heading-5 text-[#F2F2F0]">
                Tell us about your project
              </h3>
              <p className="body-6 text-[#B0B0B0]">
                Share your goals and preferred package. You will receive a
                clear scope review and written quotation before any payment.
              </p>
            </div>

            <fieldset className="space-y-3">
              <legend className="title-4 text-[#F2F2F0]">
                Package or scope
              </legend>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {PACKAGE_OPTIONS.map((option) => {
                  const active = packageChoice === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => selectPackage(option.id)}
                      className={`flex items-center justify-between rounded-lg border px-3 py-2 text-left transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        active
                          ? "border-[#5268B8] bg-[#272727] text-[#FFFFFF]"
                          : "border-[#313131] bg-[#1F1F1F] text-[#B0B0B0] hover:border-[#5268B8]"
                      }`}
                    >
                      <span className="body-5">{option.label}</span>
                      <span className="caption-4 font-mono text-[#8B9BCB]">
                        {option.priceText}
                      </span>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <label htmlFor="inquiry-name" className="title-4 block text-[#F2F2F0]">
                  Full Name
                </label>
                <input
                  id="inquiry-name"
                  name="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  aria-invalid={Boolean(errors.name)}
                  className="body-6 w-full rounded-lg border border-[#313131] bg-[#1F1F1F] px-3 py-2 text-[#F2F2F0] placeholder:text-[#9B9B9B] focus:border-[#8B9BCB] focus:outline-none"
                />
                {errors.name && (
                  <p role="alert" className="caption-4 text-rose-400">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <label htmlFor="inquiry-business" className="title-4 block text-[#F2F2F0]">
                  Business Name (optional)
                </label>
                <input
                  id="inquiry-business"
                  name="businessName"
                  type="text"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder="Company or store name"
                  className="body-6 w-full rounded-lg border border-[#313131] bg-[#1F1F1F] px-3 py-2 text-[#F2F2F0] placeholder:text-[#9B9B9B] focus:border-[#8B9BCB] focus:outline-none"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="inquiry-email" className="title-4 block text-[#F2F2F0]">
                  Email Address
                </label>
                <input
                  id="inquiry-email"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  aria-invalid={Boolean(errors.email)}
                  className="body-6 w-full rounded-lg border border-[#313131] bg-[#1F1F1F] px-3 py-2 text-[#F2F2F0] placeholder:text-[#9B9B9B] focus:border-[#8B9BCB] focus:outline-none"
                />
                {errors.email && (
                  <p role="alert" className="caption-4 text-rose-400">
                    {errors.email}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <label htmlFor="inquiry-whatsapp" className="title-4 block text-[#F2F2F0]">
                  WhatsApp or Phone Number
                </label>
                <input
                  id="inquiry-whatsapp"
                  name="whatsapp"
                  type="tel"
                  required
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  placeholder="+91 98765 43210"
                  aria-invalid={Boolean(errors.whatsapp)}
                  className="body-6 w-full rounded-lg border border-[#313131] bg-[#1F1F1F] px-3 py-2 text-[#F2F2F0] placeholder:text-[#9B9B9B] focus:border-[#8B9BCB] focus:outline-none"
                />
                {errors.whatsapp && (
                  <p role="alert" className="caption-4 text-rose-400">
                    {errors.whatsapp}
                  </p>
                )}
              </div>
            </div>

            <fieldset className="space-y-2">
              <legend className="title-4 text-[#F2F2F0]">
                Preferred reply channel
              </legend>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  aria-pressed={contactMethod === "whatsapp"}
                  onClick={() => setContactMethod("whatsapp")}
                  className={`body-5 inline-flex items-center gap-2 rounded-lg border px-3 py-2 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    contactMethod === "whatsapp"
                      ? "border-[#5268B8] bg-[#272727] text-[#FFFFFF]"
                      : "border-[#313131] bg-[#1F1F1F] text-[#B0B0B0]"
                  }`}
                >
                  <WhatsappLogo size={16} aria-hidden="true" />
                  <span>WhatsApp</span>
                </button>
                <button
                  type="button"
                  aria-pressed={contactMethod === "email"}
                  onClick={() => setContactMethod("email")}
                  className={`body-5 inline-flex items-center gap-2 rounded-lg border px-3 py-2 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    contactMethod === "email"
                      ? "border-[#5268B8] bg-[#272727] text-[#FFFFFF]"
                      : "border-[#313131] bg-[#1F1F1F] text-[#B0B0B0]"
                  }`}
                >
                  <EnvelopeSimple size={16} aria-hidden="true" />
                  <span>Email</span>
                </button>
              </div>
            </fieldset>

            <div className="space-y-2">
              <label htmlFor="inquiry-details" className="title-4 block text-[#F2F2F0]">
                Project requirements
              </label>
              <textarea
                id="inquiry-details"
                name="details"
                rows={4}
                required
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Share your business type, pages or features needed, payment gateway or ecommerce needs, and target timeline."
                aria-invalid={Boolean(errors.details)}
                className="body-6 w-full rounded-lg border border-[#313131] bg-[#1F1F1F] px-3 py-2 text-[#F2F2F0] placeholder:text-[#9B9B9B] focus:border-[#8B9BCB] focus:outline-none"
              />
              {errors.details && (
                <p role="alert" className="caption-4 text-rose-400">
                  {errors.details}
                </p>
              )}
            </div>

            {errors.submit && (
              <div
                role="alert"
                className="caption-2 rounded-lg border border-rose-500/40 bg-[#1F1F1F] px-3 py-2 text-rose-300"
              >
                {errors.submit}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-4">
              <Button
                type="submit"
                variant="primary"
                size="md"
                state={isSubmitting ? "loading" : "idle"}
                loadingText="Preparing Inquiry"
                icon={<ArrowRight size={16} weight="bold" />}
              >
                {contactMethod === "whatsapp"
                  ? "Continue on WhatsApp"
                  : "Prepare Email Inquiry"}
              </Button>
              <p className="caption-4 text-[#9B9B9B]">
                No upfront payment required to discuss scope.
              </p>
            </div>
          </form>
        )}
      </div>

      <aside className="flex flex-col justify-between gap-6 rounded-2xl border border-[#313131] bg-[#181818] p-6 sm:p-8 lg:col-span-5">
        <div className="space-y-6">
          <div className="space-y-2">
            <p className="caption-3 text-[#8B9BCB]">Direct Channels</p>
            <h3 className="heading-5 text-[#F2F2F0]">
              Connect with ASpread directly
            </h3>
            <p className="body-6 text-[#B0B0B0]">
              Prefer starting with a quick message? Reach out on WhatsApp or
              email to discuss requirements, scope, and realistic delivery
              timelines.
            </p>
          </div>

          <div className="space-y-3">
            <a
              href={buildWhatsAppUrl(
                "Hi ASpread, I would like to discuss a website or custom solution project."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-xl border border-[#5268B8] bg-[#272727] p-4 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#8B9BCB] hover:bg-[#313131]"
            >
              <div className="flex items-center gap-3">
                <WhatsappLogo
                  size={22}
                  weight="fill"
                  className="text-[#8B9BCB]"
                  aria-hidden="true"
                />
                <div>
                  <p className="title-4 text-[#FFFFFF]">WhatsApp ASpread</p>
                  <p className="caption-4 font-mono text-[#B0B0B0]">
                    {siteConfig.whatsappNumber}
                  </p>
                </div>
              </div>
              <ArrowUpRight
                size={18}
                className="text-[#8B9BCB]"
                aria-hidden="true"
              />
            </a>

            <a
              href={`mailto:${siteConfig.email}`}
              className="flex items-center justify-between rounded-xl border border-[#313131] bg-[#1F1F1F] p-4 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#5268B8]"
            >
              <div className="flex items-center gap-3">
                <EnvelopeSimple
                  size={20}
                  className="text-[#8B9BCB]"
                  aria-hidden="true"
                />
                <div>
                  <p className="title-4 text-[#F2F2F0]">Email Inquiries</p>
                  <p className="caption-4 font-mono text-[#B0B0B0]">
                    {siteConfig.email}
                  </p>
                </div>
              </div>
              <ArrowUpRight
                size={18}
                className="text-[#9B9B9B]"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        <div className="space-y-3 rounded-xl border border-[#313131] bg-[#1F1F1F] p-4">
          <p className="title-4 text-[#F2F2F0]">How project booking works</p>
          <ul className="space-y-2">
            <li className="caption-2 text-[#B0B0B0]">
              1. Requirement discussion and clear written quotation
            </li>
            <li className="caption-2 text-[#B0B0B0]">
              2. 50% advance before development begins
            </li>
            <li className="caption-2 text-[#B0B0B0]">
              3. 50% prior to final handover and launch
            </li>
          </ul>
          <div className="space-y-2 pt-2">
            <p className="caption-4 text-[#9B9B9B]">Scope already approved?</p>
            <Button
              href="/contact#booking"
              variant="secondary"
              size="sm"
              icon={<ArrowRight size={14} weight="bold" />}
              className="w-full sm:w-auto"
            >
              Book via Razorpay
            </Button>
          </div>
        </div>
      </aside>
    </div>
  );
}
