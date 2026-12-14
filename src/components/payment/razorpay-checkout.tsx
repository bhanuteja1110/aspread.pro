"use client";

import React, { useEffect, useRef, useState } from "react";
import Script from "next/script";
import { servicePackages, type ServicePackage } from "@/data/products";
import { siteConfig } from "@/data/site";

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
            reject(new Error("Razorpay Checkout SDK did not initialize."));
          }
        },
        { once: true }
      );
      existing.addEventListener(
        "error",
        () => reject(new Error("Failed to load Razorpay Checkout script.")),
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
        reject(new Error("Razorpay Checkout SDK did not initialize."));
      }
    };
    script.onerror = () => {
      reject(new Error("Failed to load Razorpay Checkout script."));
    };
    document.body.appendChild(script);
  });
}

export function RazorpayCheckout({
  title = "Select a Website Package",
  subtitle = "Choose an option below and pay securely via Razorpay Standard Checkout.",
}: {
  title?: string;
  subtitle?: string;
}) {
  const [selectedId, setSelectedId] = useState<ServicePackage["id"]>(
    servicePackages[0].id
  );
  const [status, setStatus] = useState<CheckoutStatus>({ type: "idle" });
  const [scriptReady, setScriptReady] = useState<boolean>(false);
  const modalSettledRef = useRef<boolean>(false);

  useEffect(() => {
    if (typeof window !== "undefined" && typeof window.Razorpay === "function") {
      setScriptReady(true);
    }
  }, []);

  const selectedPackage =
    servicePackages.find((pkg) => pkg.id === selectedId) ?? servicePackages[0];
  const isBusy = status.type === "loading";

  async function handleCheckout(pkg: ServicePackage) {
    if (pkg.amountPaise < 100) {
      setStatus({
        type: "error",
        message: "Minimum payment amount is ₹1.00 (100 paise).",
      });
      return;
    }

    setStatus({
      type: "loading",
      message: `Creating order for ${pkg.name} (${pkg.priceLabel})...`,
    });
    modalSettledRef.current = false;

    try {
      const RazorpaySdk = await ensureRazorpayLoaded();
      setScriptReady(true);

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
        setStatus({
          type: "error",
          message: orderData.error || "Could not create Razorpay order.",
        });
        return;
      }

      if (!checkoutKey) {
        setStatus({
          type: "error",
          message:
            "Razorpay public key is not configured (RAZORPAY_KEY_ID / NEXT_PUBLIC_RAZORPAY_KEY_ID).",
        });
        return;
      }

      setStatus({ type: "loading", message: "Opening Razorpay checkout..." });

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
                message: "Checkout dismissed before payment completion.",
              });
            }
          },
        },
        handler: async (response: RazorpaySuccessResponse) => {
          modalSettledRef.current = true;
          setStatus({
            type: "loading",
            message: "Verifying payment signature...",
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
                  verifyData.error || "Payment signature verification failed.",
              });
              return;
            }

            setStatus({
              type: "success",
              message: verifyData.message || "Payment verified successfully.",
              orderId: response.razorpay_order_id,
              paymentId: response.razorpay_payment_id,
              packageName: pkg.name,
            });
          } catch {
            setStatus({
              type: "error",
              message:
                "Network error while verifying payment signature. Please contact support.",
            });
          }
        },
      });

      rzp.on("payment.failed", (failure: RazorpayFailureResponse) => {
        modalSettledRef.current = true;
        const reason =
          failure.error?.description ||
          failure.error?.reason ||
          "Payment failed. Please try again.";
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
          : "Unable to initialize Razorpay checkout.";
      setStatus({ type: "error", message });
    }
  }

  return (
    <div className="rounded-[4px] border border-[#202530] bg-[#0D1016] p-6 sm:p-8">
      <Script
        src={RAZORPAY_CHECKOUT_SCRIPT}
        strategy="afterInteractive"
        onLoad={() => setScriptReady(true)}
        onError={() =>
          setStatus({
            type: "error",
            message: "Failed to load Razorpay Checkout script.",
          })
        }
      />

      <div className="space-y-2">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8B9BCB]">
          Razorpay Checkout
        </p>
        <h3 className="text-xl font-medium tracking-[-0.02em] text-[#F2F2F0] sm:text-2xl">
          {title}
        </h3>
        <p className="max-w-2xl text-sm text-[#9095A1]">{subtitle}</p>
      </div>

      <div
        role="radiogroup"
        aria-label="Website package options"
        className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2"
      >
        {servicePackages.map((pkg) => {
          const isSelected = pkg.id === selectedPackage.id;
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
              className={`group flex flex-col justify-between rounded-[4px] border p-5 text-left transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-60 ${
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

                <h4 className="mt-3 text-lg font-medium tracking-[-0.02em] text-[#F2F2F0]">
                  {pkg.name}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#9095A1]">
                  {pkg.description}
                </p>
              </div>

              <div className="mt-5 flex items-baseline justify-between border-t border-[#202530] pt-4">
                <span className="text-2xl font-medium tracking-[-0.03em] text-[#F2F2F0]">
                  {pkg.priceLabel}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9095A1]">
                  INR ({pkg.shortLabel})
                </span>
              </div>
            </button>
          );
        })}
      </div>

      <div className="mt-6 flex flex-col justify-between gap-4 border-t border-[#202530] pt-5 sm:flex-row sm:items-center">
        <div className="space-y-1">
          <p className="font-mono text-xs text-[#F2F2F0]">
            {selectedPackage.name} — {selectedPackage.priceLabel}
          </p>
          <p className="font-mono text-[11px] text-[#9095A1]">
            {scriptReady
              ? "Razorpay Checkout SDK ready"
              : "Razorpay Standard Checkout · INR"}
          </p>
        </div>

        <button
          type="button"
          onClick={() => handleCheckout(selectedPackage)}
          disabled={isBusy}
          className="inline-flex h-11 items-center justify-center gap-3 border border-[#5268B8] bg-[#141821] px-6 font-mono text-xs uppercase tracking-[0.14em] text-[#F2F2F0] transition-all duration-300 hover:bg-[#5268B8]/25 hover:text-[#FFFFFF] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isBusy ? "Processing..." : `Pay ${selectedPackage.priceLabel}`}
          <span aria-hidden="true">→</span>
        </button>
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
              {status.packageName} · Order: {status.orderId} · Payment:{" "}
              {status.paymentId}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
