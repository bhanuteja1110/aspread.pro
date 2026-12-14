"use client";

import React, { useRef, useState } from "react";
import Script from "next/script";
import { motion } from "framer-motion";
import { servicePackages, type ServicePackage } from "@/data/products";
import { siteConfig } from "@/data/site";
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
                "Unable to open the payment window. Please refresh and try again."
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
              "Unable to reach payment provider. Please check your connection and try again."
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
            "Unable to open the payment window. Please refresh and try again."
          )
        );
      }
    };
    script.onerror = () => {
      reject(
        new Error(
          "Unable to reach payment provider. Please check your connection and try again."
        )
      );
    };
    document.body.appendChild(script);
  });
}

export function RazorpayCheckout({
  title = "Select a Website Package",
  subtitle = "Choose a package below and complete your booking securely with Razorpay.",
  headingLevel = "h3",
}: {
  title?: string;
  subtitle?: string;
  headingLevel?: "h2" | "h3";
}) {
  const SectionHeading = headingLevel;
  const OptionHeading = headingLevel === "h2" ? "h3" : "h4";
  const [selectedId, setSelectedId] = useState<ServicePackage["id"]>(
    servicePackages[0].id
  );
  const [status, setStatus] = useState<CheckoutStatus>({ type: "idle" });
  const modalSettledRef = useRef<boolean>(false);

  const selectedPackage =
    servicePackages.find((pkg) => pkg.id === selectedId) ?? servicePackages[0];
  const isBusy = status.type === "loading";
  const buttonState: ButtonInteractiveState =
    status.type === "loading"
      ? "loading"
      : status.type === "success"
        ? "success"
        : "idle";

  async function handleCheckout(pkg: ServicePackage) {
    if (pkg.amountPaise < 100) {
      setStatus({
        type: "error",
        message: "Minimum payment amount is ₹1.00.",
      });
      return;
    }

    setStatus({
      type: "loading",
      message: `Preparing checkout for ${pkg.name} (${pkg.priceLabel})...`,
    });
    modalSettledRef.current = false;

    try {
      const RazorpaySdk = await ensureRazorpayLoaded();

      const orderRes = await fetch("/api/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productId: pkg.id,
          amount: pkg.amountPaise,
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
            ? "Online checkout is temporarily unavailable. Please contact support@aspread.pro."
            : orderData.error ||
              "Unable to start checkout right now. Please try again.";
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
            "Online payments are temporarily unavailable. Please contact support@aspread.pro.",
        });
        return;
      }

      setStatus({ type: "loading", message: "Opening payment window..." });

      const rzp = new RazorpaySdk({
        key: checkoutKey,
        amount: orderData.amount,
        currency: orderData.currency,
        name: siteConfig.company,
        description: `${pkg.name} — ${pkg.priceLabel}`,
        order_id: orderData.order_id,
        notes: {
          package_id: pkg.id,
          package_name: pkg.name,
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
                  "We could not confirm this payment. Please contact support@aspread.pro.",
              });
              return;
            }

            setStatus({
              type: "success",
              message:
                verifyData.message ||
                "Payment confirmed. We will reach out shortly to begin your build.",
              orderId: response.razorpay_order_id,
              paymentId: response.razorpay_payment_id,
              packageName: pkg.name,
            });
          } catch {
            setStatus({
              type: "error",
              message:
                "Connection interrupted while confirming payment. Please contact support@aspread.pro.",
            });
          }
        },
      });

      rzp.on("payment.failed", (failure: RazorpayFailureResponse) => {
        modalSettledRef.current = true;
        const reason =
          failure.error?.description ||
          failure.error?.reason ||
          "Payment could not be completed. Please try again.";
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
          : "Unable to open the payment window. Please try again.";
      setStatus({ type: "error", message });
    }
  }

  return (
    <div className="rounded-[4px] border border-[#202530] bg-[#0D1016] p-6 sm:p-8">
      <Script
        src={RAZORPAY_CHECKOUT_SCRIPT}
        strategy="afterInteractive"
        onError={() =>
          setStatus({
            type: "error",
            message:
              "Unable to reach payment provider. Please check your connection and try again.",
          })
        }
      />

      <div className="space-y-2">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8B9BCB]">
          Book Your Website
        </p>
        <SectionHeading className="text-xl font-medium tracking-[-0.02em] text-[#F2F2F0] sm:text-2xl">
          {title}
        </SectionHeading>
        <p className="max-w-2xl text-sm text-[#9095A1]">{subtitle}</p>
      </div>

      <div
        role="radiogroup"
        aria-label="Website packages and support options"
        className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3"
      >
        {servicePackages.map((pkg) => {
          const isSelected = pkg.id === selectedPackage.id;
          return (
            <motion.button
              key={pkg.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              disabled={isBusy}
              whileTap={isBusy ? undefined : { scale: 0.985 }}
              transition={{ type: "spring", stiffness: 460, damping: 30 }}
              onClick={() => {
                setSelectedId(pkg.id);
                if (status.type !== "idle") {
                  setStatus({ type: "idle" });
                }
              }}
              className={`group flex min-h-[44px] flex-col justify-between rounded-[4px] border p-5 text-left transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60 ${
                isSelected
                  ? "border-[#5268B8] bg-[#141821]"
                  : "border-[#202530] bg-[#08090C] hover:border-[#5268B8]/60 hover:bg-[#141821]/60"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8B9BCB]">
                    Option {pkg.index}
                  </span>
                  <span
                    className={`font-mono text-[11px] uppercase tracking-[0.14em] ${
                      isSelected ? "text-[#F2F2F0]" : "text-[#9095A1]"
                    }`}
                  >
                    {isSelected ? "Selected" : pkg.shortLabel}
                  </span>
                </div>

                <OptionHeading className="mt-3 text-lg font-medium tracking-[-0.02em] text-[#F2F2F0]">
                  {pkg.name}
                </OptionHeading>
                <p className="mt-2 text-sm leading-relaxed text-[#9095A1]">
                  {pkg.description}
                </p>
              </div>

              <div className="mt-5 flex items-baseline justify-between border-t border-[#202530] pt-4">
                <span className="text-2xl font-medium tracking-[-0.03em] text-[#F2F2F0]">
                  {pkg.priceLabel}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9095A1]">
                  One-time · INR
                </span>
              </div>
            </motion.button>
          );
        })}
      </div>

      <div className="mt-6 flex flex-col justify-between gap-4 border-t border-[#202530] pt-5 sm:flex-row sm:items-center">
        <div className="space-y-1">
          <p className="font-mono text-xs text-[#F2F2F0]">
            {selectedPackage.name} — {selectedPackage.priceLabel}
          </p>
          <p className="font-mono text-[11px] text-[#9095A1]">
            Secured by Razorpay · UPI, Cards & NetBanking
          </p>
        </div>

        <Button
          type="button"
          variant="primary"
          size="lg"
          state={buttonState}
          loadingText="Processing..."
          successText="Payment Confirmed"
          icon="→"
          onClick={() => handleCheckout(selectedPackage)}
          className="w-full sm:w-auto"
        >
          Pay {selectedPackage.priceLabel}
        </Button>
      </div>

      {status.type !== "idle" && (
        <div
          role="status"
          aria-live="polite"
          className={`mt-4 border px-4 py-3 font-mono text-xs ${
            status.type === "success"
              ? "border-emerald-500/40 bg-emerald-950/30 text-emerald-200"
              : status.type === "error"
                ? "border-rose-500/40 bg-rose-950/30 text-rose-200"
                : status.type === "cancelled"
                  ? "border-amber-500/40 bg-amber-950/25 text-amber-200"
                  : "border-[#5268B8]/40 bg-[#141821] text-[#8B9BCB]"
          }`}
        >
          <p>{status.message}</p>
          {status.type === "success" && (
            <p className="mt-1 text-[11px] text-emerald-300/80">
              {status.packageName} · Order: {status.orderId} · Reference:{" "}
              {status.paymentId}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
