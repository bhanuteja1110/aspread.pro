import { NextRequest, NextResponse } from "next/server";
import { findServicePackage } from "@/data/products";
import {
  createRazorpayClient,
  extractRazorpayErrorMessage,
  getRazorpayCredentials,
  isRazorpayApiAuthError,
} from "@/lib/razorpay";

export const runtime = "nodejs";

interface CreateOrderBody {
  productId?: unknown;
  paymentMode?: unknown;
  amount?: unknown;
  currency?: unknown;
  receipt?: unknown;
}

export async function POST(request: NextRequest) {
  let body: CreateOrderBody;

  try {
    body = (await request.json()) as CreateOrderBody;
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  let amountPaise: number | undefined;
  let orderNotes: Record<string, string> | undefined;

  if (body.productId !== undefined) {
    if (typeof body.productId !== "string" || !body.productId.trim()) {
      return NextResponse.json(
        { error: "Invalid package selection." },
        { status: 400 }
      );
    }

    const selectedPackage = findServicePackage(body.productId.trim());
    if (!selectedPackage) {
      return NextResponse.json(
        { error: "Selected package option was not found." },
        { status: 400 }
      );
    }

    const mode =
      body.paymentMode === "advance" || body.paymentMode === "full"
        ? body.paymentMode
        : "full";

    amountPaise =
      mode === "advance"
        ? Math.round(selectedPackage.amountPaise / 2)
        : selectedPackage.amountPaise;

    orderNotes = {
      product_id: selectedPackage.id,
      product_name: selectedPackage.name,
      payment_mode: mode,
    };
  } else {
    const parsedAmount =
      typeof body.amount === "string" ? Number(body.amount) : body.amount;

    if (
      typeof parsedAmount !== "number" ||
      !Number.isFinite(parsedAmount) ||
      !Number.isInteger(parsedAmount) ||
      parsedAmount < 100
    ) {
      return NextResponse.json(
        { error: "Amount must be an integer of at least 100 paise." },
        { status: 400 }
      );
    }

    amountPaise = parsedAmount;
  }

  const currency =
    typeof body.currency === "string" && body.currency.trim()
      ? body.currency.trim().toUpperCase()
      : "INR";

  if (!/^[A-Z]{3}$/.test(currency)) {
    return NextResponse.json(
      { error: "Currency must be a valid 3-letter ISO code." },
      { status: 400 }
    );
  }

  const rawReceipt =
    typeof body.receipt === "string" && body.receipt.trim()
      ? body.receipt.trim()
      : `rcpt_${Date.now()}`;
  const receipt = rawReceipt.slice(0, 40);

  try {
    const { keyId } = getRazorpayCredentials();
    const razorpay = createRazorpayClient();
    const order = await razorpay.orders.create({
      amount: amountPaise,
      currency,
      receipt,
      ...(orderNotes ? { notes: orderNotes } : {}),
    });

    return NextResponse.json({
      order_id: order.id,
      amount: order.amount,
      currency: order.currency,
      key_id: keyId,
    });
  } catch (error) {
    if (isRazorpayApiAuthError(error)) {
      return NextResponse.json(
        { error: "Razorpay authentication failed." },
        { status: 401 }
      );
    }

    return NextResponse.json(
      {
        error: extractRazorpayErrorMessage(
          error,
          "Failed to create Razorpay order."
        ),
      },
      { status: 500 }
    );
  }
}
