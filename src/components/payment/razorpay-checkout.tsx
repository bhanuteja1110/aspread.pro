"use client";

import React, { useRef, useState } from "react";
import Script from "next/script";
import { ArrowRight, Check, ShieldCheck } from "@phosphor-icons/react";
import { servicePackages, type ServicePackage } from "@/data/products";
import { siteConfig } from "@/data/site";
import { HairlineRule } from "@/components/motion/luxury-motion";
import { Button, type ButtonInteractiveState } from "@/components/ui/button";

const RAZORPAY_CHECKOUT_SCRIPT = "https://checkout.razorpay.com/v1/checkout.js";

interface RazorpaySuccessResponse {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
}

interface RazorpayFailureResponse {
  error?: {
    code?: string;
    description?: string;
    source?: string;
    step?: string;
    reason?: string;
    metadata?: {
      order_id?: string;
      payment_id?: string;
    };
  };
}

interface RazorpayOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  order_id: string;
  handler: (response: RazorpaySuccessResponse) => void | Promise<void>;
  prefill?: {
    name?: string;
    email?: string;
    contact?: string;
  };
  notes?: Record<string, string>;
  theme?: {
    color?: string;
  };
  modal?: {
    ondismiss?: () => void;
  };
}

interface RazorpayInstance {
  open: () => void;
  on: (
    event: "payment.failed",
    handler: (response: RazorpayFailureResponse) => void
  ) => void;
}

type RazorpayConstructor = new (options: RazorpayOptions) => RazorpayInstance;

declare global {
  interface Window {
    Razorpay?: RazorpayConstructor;
  }
}

type PaymentMode = "advance" | "full";

type CheckoutStatus =
  | { type: "idle" }
  | { type: "loading"; message: string }
  | { type: "cancelled"; message: string }
  | { type: "error"; message: string }
  | {
      type: "success";
      message: string;
      orderId: string;
      paymentId: string;
      packageName: string;
    };

function formatInr(paise: number): string {
  return `₹${Math.round(paise / 100).toLocaleString("en-IN")}`;
}

function ensureRazorpayLoaded(): Promise<RazorpayConstructor> {
  if (typeof window !== "undefined" && typeof window.Razorpay === "function") {
    return Promise.resolve(window.Razorpay);
  }

  return new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(
      `script[src="${RAZORPAY_CHECKOUT_SCRIPT}"]`
    );

    if (existing) {
      if (typeof window.Razorpay === "function") {
        resolve(window.Razorpay);
        return;
      }
      existing.addEventListener(
        "load",
        () => {
          if (typeof window.Razorpay === "function") {
            resolve(window.Razorpay);
          } else {
            reject(
              new Error(
                "Unable to open the payment window. Refresh and try again."
              )
            );
          }
        },
        { once: true }
      );
      existing.addEventListener(
        "error",
        () =>
          reject(
            new Error(
              "Unable to reach payment provider. Check your connection and try again."
            )
          ),
        { once: true }
      );
      return;
    }

    const script = document.createElement("script");
    script.src = RAZORPAY_CHECKOUT_SCRIPT;
    script.async = true;
    script.onload = () => {
      if (typeof window.Razorpay === "function") {
        resolve(window.Razorpay);
      } else {
        reject(
          new Error(
            "Unable to open the payment window. Refresh and try again."
          )
        );
      }
    };
    script.onerror = () => {
      reject(
        new Error(
          "Unable to reach payment provider. Check your connection and try again."
        )
      );
    };
    document.body.appendChild(script);
  });
}

export function RazorpayCheckout({
  title = "Book an approved project scope",
  subtitle = "Once requirements are discussed and quoted, pay your 50% development advance or full package securely with Razorpay.",
  headingLevel = "h2",
}: {
  title?: string;
  subtitle?: string;
  headingLevel?: "h2" | "h3";
}) {
  const SectionHeading = headingLevel;
  const OptionHeading = headingLevel === "h2" ? "h3" : "h4";
  const [selectedId, setSelectedId] = useState<ServicePackage["id"]>("super");
  const [paymentMode, setPaymentMode] = useState<PaymentMode>("advance");
  const [status, setStatus] = useState<CheckoutStatus>({ type: "idle" });
  const modalSettledRef = useRef<boolean>(false);

  const selectedPackage =
    servicePackages.find((pkg) => pkg.id === selectedId) ?? servicePackages[1];
  const payablePaise =
    paymentMode === "advance"
      ? Math.round(selectedPackage.amountPaise / 2)
      : selectedPackage.amountPaise;
  const payableLabel = formatInr(payablePaise);

  const isBusy = status.type === "loading";
  const buttonState: ButtonInteractiveState =
    status.type === "loading"
      ? "loading"
      : status.type === "success"
        ? "success"
        : "idle";

  async function handleCheckout(pkg: ServicePackage) {
    if (payablePaise < 100) {
      setStatus({
        type: "error",
        message: "Minimum payment amount is ₹1.00.",
      });
      return;
    }

    setStatus({
      type: "loading",
      message: `Preparing checkout for ${pkg.name} (${payableLabel})...`,
    });
    modalSettledRef.current = false;

    try {
      const RazorpaySdk = await ensureRazorpayLoaded();

      const orderRes = await fetch("/api/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productId: pkg.id,
          paymentMode,
          currency: "INR",
          receipt: `aspread_${Date.now()}`,
        }),
      });

      const orderData = (await orderRes.json()) as {
        order_id?: string;
        amount?: number;
        currency?: string;
        key_id?: string;
        error?: string;
      };

      const checkoutKey =
        orderData.key_id?.trim() ||
        process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID?.trim();

      if (
        !orderRes.ok ||
        !orderData.order_id ||
        typeof orderData.amount !== "number" ||
        !orderData.currency
      ) {
        const friendlyError =
          orderRes.status === 401 || orderRes.status >= 500
            ? "Online checkout is temporarily unavailable. Contact support@aspread.pro or message us on WhatsApp."
            : orderData.error ||
              "Unable to start checkout right now. Try again shortly.";
        setStatus({
          type: "error",
          message: friendlyError,
        });
        return;
      }

      if (!checkoutKey) {
        setStatus({
          type: "error",
          message:
            "Online payments are temporarily unavailable. Contact support@aspread.pro or WhatsApp +91 6303934410.",
        });
        return;
      }

      setStatus({ type: "loading", message: "Opening payment window..." });

      const modeLabel =
        paymentMode === "advance" ? "50% Advance" : "Full Package";

      const rzp = new RazorpaySdk({
        key: checkoutKey,
        amount: orderData.amount,
        currency: orderData.currency,
        name: siteConfig.company,
        description: `${pkg.name} (${modeLabel}) · ${payableLabel}`,
        order_id: orderData.order_id,
        notes: {
          package_id: pkg.id,
          package_name: pkg.name,
          payment_mode: paymentMode,
        },
        theme: {
          color: "#5268B8",
        },
        modal: {
          ondismiss: () => {
            if (!modalSettledRef.current) {
              setStatus({
                type: "cancelled",
                message: "Payment cancelled. You can resume whenever ready.",
              });
            }
          },
        },
        handler: async (response: RazorpaySuccessResponse) => {
          modalSettledRef.current = true;
          setStatus({
            type: "loading",
            message: "Confirming your payment...",
          });

          try {
            const verifyRes = await fetch("/api/verify-payment", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
              }),
            });

            const verifyData = (await verifyRes.json()) as {
              verified?: boolean;
              message?: string;
              error?: string;
            };

            if (!verifyRes.ok || !verifyData.verified) {
              setStatus({
                type: "error",
                message:
                  verifyData.error ||
                  "Payment could not be confirmed. Contact support@aspread.pro with your reference.",
              });
              return;
            }

            setStatus({
              type: "success",
              message:
                verifyData.message ||
                "Payment confirmed. ASpread will follow up shortly with next steps.",
              orderId: response.razorpay_order_id,
              paymentId: response.razorpay_payment_id,
              packageName: `${pkg.name} (${modeLabel})`,
            });
          } catch {
            setStatus({
              type: "error",
              message:
                "Connection interrupted while confirming payment. Contact support@aspread.pro.",
            });
          }
        },
      });

      rzp.on("payment.failed", (failure: RazorpayFailureResponse) => {
        modalSettledRef.current = true;
        const reason =
          failure.error?.description ||
          failure.error?.reason ||
          "Payment could not be completed. Try again or contact support@aspread.pro.";
        setStatus({
          type: "error",
          message: reason,
        });
      });

      rzp.open();
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Unable to open the payment window. Try again shortly.";
      setStatus({ type: "error", message });
    }
  }

  return (
    <div className="space-y-6 rounded-2xl border border-[#313131] bg-[#181818] p-6 sm:p-8">
      <Script
        src={RAZORPAY_CHECKOUT_SCRIPT}
        strategy="afterInteractive"
        onError={() =>
          setStatus({
            type: "error",
            message:
              "Unable to reach payment provider. Check your connection and try again.",
          })
        }
      />

      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div className="space-y-2">
          <p className="caption-3 text-[#8B9BCB]">
            Razorpay Milestone Booking
          </p>
          <SectionHeading className="heading-4 text-[#F2F2F0]">
            {title}
          </SectionHeading>
          <p className="body-6 max-w-2xl text-[#B0B0B0]">{subtitle}</p>
        </div>

        <div
          role="group"
          aria-label="Payment schedule mode"
          className="inline-flex w-fit rounded-xl border border-[#313131] bg-[#1F1F1F] p-1"
        >
          <button
            type="button"
            disabled={isBusy}
            aria-pressed={paymentMode === "advance"}
            onClick={() => setPaymentMode("advance")}
            className={`button-sm rounded-lg px-3 py-2 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              paymentMode === "advance"
                ? "bg-[#272727] text-[#FFFFFF]"
                : "text-[#B0B0B0] hover:text-[#F2F2F0]"
            }`}
          >
            50% Advance
          </button>
          <button
            type="button"
            disabled={isBusy}
            aria-pressed={paymentMode === "full"}
            onClick={() => setPaymentMode("full")}
            className={`button-sm rounded-lg px-3 py-2 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              paymentMode === "full"
                ? "bg-[#272727] text-[#FFFFFF]"
                : "text-[#B0B0B0] hover:text-[#F2F2F0]"
            }`}
          >
            Full Package
          </button>
        </div>
      </div>

      <div
        role="radiogroup"
        aria-label="Website packages"
        className="grid grid-cols-1 gap-4 md:grid-cols-3"
      >
        {servicePackages.map((pkg) => {
          const isSelected = pkg.id === selectedPackage.id;
          const cardAmountLabel =
            paymentMode === "advance"
              ? formatInr(Math.round(pkg.amountPaise / 2))
              : pkg.priceLabel;

          return (
            <button
              key={pkg.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              disabled={isBusy}
              onClick={() => {
                setSelectedId(pkg.id);
                if (status.type !== "idle") {
                  setStatus({ type: "idle" });
                }
              }}
              className={`flex flex-col justify-between rounded-xl border p-4 text-left transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] disabled:cursor-not-allowed disabled:opacity-60 sm:p-6 ${
                isSelected
                  ? "border-[#5268B8] bg-[#272727]"
                  : "border-[#313131] bg-[#1F1F1F] hover:border-[#5268B8]"
              }`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="caption-4 font-mono text-[#8B9BCB]">
                    {pkg.index} · {pkg.tierLabel}
                  </span>
                  {isSelected && (
                    <span className="inline-flex rounded-sm bg-[#181818] p-1 text-[#8B9BCB]">
                      <Check size={12} weight="bold" aria-hidden="true" />
                    </span>
                  )}
                </div>

                <OptionHeading className="heading-6 text-[#F2F2F0]">
                  {pkg.name}
                </OptionHeading>
                <p className="body-6 text-[#B0B0B0]">{pkg.audience}</p>
              </div>

              <div className="mt-6 space-y-1">
                <p className="heading-5 font-mono text-[#FFFFFF]">
                  {cardAmountLabel}
                </p>
                <p className="caption-5 text-[#9B9B9B]">
                  {paymentMode === "advance"
                    ? `50% advance (${pkg.priceLabel} total)`
                    : pkg.priceNote}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      <HairlineRule />

      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="space-y-1">
          <p className="title-4 text-[#F2F2F0]">
            {selectedPackage.name} ·{" "}
            {paymentMode === "advance" ? "50% Advance" : "Full Package"} ·{" "}
            <span className="font-mono">{payableLabel}</span>
          </p>
          <p className="caption-2 inline-flex items-center gap-2 text-[#9B9B9B]">
            <ShieldCheck size={14} className="text-[#8B9BCB]" aria-hidden="true" />
            <span>
              Secured by Razorpay · UPI, Cards, and NetBanking · Pro custom
              scopes use agreed quotes
            </span>
          </p>
        </div>

        <Button
          type="button"
          variant="primary"
          size="md"
          state={buttonState}
          loadingText="Preparing Payment"
          successText="Payment Confirmed"
          icon={<ArrowRight size={16} weight="bold" />}
          onClick={() => handleCheckout(selectedPackage)}
          className="w-full sm:w-auto"
        >
          Pay {payableLabel}
        </Button>
      </div>

      {status.type !== "idle" && (
        <div
          role="status"
          aria-live="polite"
          className={`rounded-xl border bg-[#1F1F1F] p-4 ${
            status.type === "success"
              ? "border-emerald-500/40 text-emerald-300"
              : status.type === "error"
                ? "border-rose-500/40 text-rose-300"
                : status.type === "cancelled"
                  ? "border-amber-500/40 text-amber-300"
                  : "border-[#5268B8] text-[#8B9BCB]"
          }`}
        >
          <p className="body-5">{status.message}</p>
          {status.type === "success" && (
            <p className="caption-4 mt-2 font-mono text-[#B0B0B0]">
              {status.packageName} · Order: {status.orderId} · Payment:{" "}
              {status.paymentId}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
