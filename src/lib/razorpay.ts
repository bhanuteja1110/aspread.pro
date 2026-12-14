import crypto from "crypto";
import Razorpay from "razorpay";

export class RazorpayAuthError extends Error {
  constructor(message = "Razorpay credentials are missing or invalid.") {
    super(message);
    this.name = "RazorpayAuthError";
  }
}

export function getRazorpayCredentials(): {
  keyId: string;
  keySecret: string;
} {
  const keyId = process.env.RAZORPAY_KEY_ID?.trim();
  const keySecret = process.env.RAZORPAY_KEY_SECRET?.trim();

  if (!keyId || !keySecret) {
    throw new RazorpayAuthError(
      "RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET must be configured."
    );
  }

  return { keyId, keySecret };
}

export function createRazorpayClient(): Razorpay {
  const { keyId, keySecret } = getRazorpayCredentials();
  return new Razorpay({
    key_id: keyId,
    key_secret: keySecret,
  });
}

/**
 * Verifies Razorpay Checkout signature using HMAC-SHA256(order_id + "|" + payment_id, key_secret).
 */
export function verifyRazorpaySignature({
  orderId,
  paymentId,
  signature,
}: {
  orderId: string;
  paymentId: string;
  signature: string;
}): boolean {
  const { keySecret } = getRazorpayCredentials();

  const expectedSignature = crypto
    .createHmac("sha256", keySecret)
    .update(`${orderId}|${paymentId}`)
    .digest("hex");

  const expectedBuffer = Buffer.from(expectedSignature, "utf8");
  const receivedBuffer = Buffer.from(signature, "utf8");

  if (expectedBuffer.length !== receivedBuffer.length) {
    return false;
  }

  return crypto.timingSafeEqual(expectedBuffer, receivedBuffer);
}

export function isRazorpayApiAuthError(error: unknown): boolean {
  if (error instanceof RazorpayAuthError) {
    return true;
  }

  if (typeof error === "object" && error !== null) {
    const maybeErr = error as {
      statusCode?: number | string;
      error?: { code?: string; description?: string };
    };
    if (Number(maybeErr.statusCode) === 401) {
      return true;
    }
    const desc = maybeErr.error?.description?.toLowerCase() ?? "";
    if (desc.includes("authentication failed")) {
      return true;
    }
  }

  return false;
}

export function extractRazorpayErrorMessage(
  error: unknown,
  fallback: string
): string {
  if (error instanceof Error && error.message) {
    return error.message;
  }

  if (typeof error === "object" && error !== null) {
    const maybeErr = error as {
      error?: { description?: string; reason?: string };
      message?: string;
    };
    if (maybeErr.error?.description) {
      return maybeErr.error.description;
    }
    if (maybeErr.message) {
      return maybeErr.message;
    }
  }

  return fallback;
}
