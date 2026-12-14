import { NextRequest, NextResponse } from "next/server";
import {
  isRazorpayApiAuthError,
  verifyRazorpaySignature,
} from "@/lib/razorpay";

export const runtime = "nodejs";

interface VerifyPaymentBody {
  razorpay_order_id?: unknown;
  razorpay_payment_id?: unknown;
  razorpay_signature?: unknown;
}

export async function POST(request: NextRequest) {
  let body: VerifyPaymentBody;

  try {
    body = (await request.json()) as VerifyPaymentBody;
  } catch {
    return NextResponse.json(
      { verified: false, error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const orderId =
    typeof body.razorpay_order_id === "string"
      ? body.razorpay_order_id.trim()
      : "";
  const paymentId =
    typeof body.razorpay_payment_id === "string"
      ? body.razorpay_payment_id.trim()
      : "";
  const signature =
    typeof body.razorpay_signature === "string"
      ? body.razorpay_signature.trim()
      : "";

  if (!orderId || !paymentId || !signature) {
    return NextResponse.json(
      {
        verified: false,
        error:
          "Missing required fields: razorpay_order_id, razorpay_payment_id, and razorpay_signature are required.",
      },
      { status: 400 }
    );
  }

  try {
    const isValid = verifyRazorpaySignature({
      orderId,
      paymentId,
      signature,
    });

    if (!isValid) {
      return NextResponse.json(
        {
          verified: false,
          error: "Payment signature verification failed.",
        },
        { status: 400 }
      );
    }

    return NextResponse.json({
      verified: true,
      message: "Payment verified successfully.",
      razorpay_order_id: orderId,
      razorpay_payment_id: paymentId,
    });
  } catch (error) {
    if (isRazorpayApiAuthError(error)) {
      return NextResponse.json(
        { verified: false, error: "Razorpay authentication failed." },
        { status: 401 }
      );
    }

    return NextResponse.json(
      { verified: false, error: "Unable to verify payment signature." },
      { status: 500 }
    );
  }
}
