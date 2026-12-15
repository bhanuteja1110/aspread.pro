import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

const VALID_PACKAGE_OPTIONS = new Set([
  "base",
  "super",
  "pro",
  "custom",
]);

interface InquiryRequestBody {
  name?: unknown;
  email?: unknown;
  whatsapp?: unknown;
  businessName?: unknown;
  packageChoice?: unknown;
  contactMethod?: unknown;
  details?: unknown;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: NextRequest) {
  let body: InquiryRequestBody;

  try {
    body = (await request.json()) as InquiryRequestBody;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const whatsapp =
    typeof body.whatsapp === "string" ? body.whatsapp.trim() : "";
  const businessName =
    typeof body.businessName === "string" ? body.businessName.trim() : "";
  const packageChoice =
    typeof body.packageChoice === "string" ? body.packageChoice.trim() : "";
  const contactMethod =
    body.contactMethod === "email" ? "email" : "whatsapp";
  const details = typeof body.details === "string" ? body.details.trim() : "";

  if (name.length < 2 || name.length > 100) {
    return NextResponse.json(
      { ok: false, field: "name", error: "Enter your full name." },
      { status: 400 }
    );
  }

  if (!EMAIL_REGEX.test(email) || email.length > 160) {
    return NextResponse.json(
      { ok: false, field: "email", error: "Enter a valid email address." },
      { status: 400 }
    );
  }

  const digitsOnly = whatsapp.replace(/\D/g, "");
  if (digitsOnly.length < 7 || digitsOnly.length > 15) {
    return NextResponse.json(
      {
        ok: false,
        field: "whatsapp",
        error: "Enter a valid WhatsApp or phone number.",
      },
      { status: 400 }
    );
  }

  if (!VALID_PACKAGE_OPTIONS.has(packageChoice)) {
    return NextResponse.json(
      {
        ok: false,
        field: "packageChoice",
        error: "Select a package or Custom Quotation.",
      },
      { status: 400 }
    );
  }

  if (details.length < 10 || details.length > 2500) {
    return NextResponse.json(
      {
        ok: false,
        field: "details",
        error: "Share at least 10 characters about your project requirements.",
      },
      { status: 400 }
    );
  }

  const referenceId = `ASP-${Date.now().toString(36).toUpperCase()}`;

  return NextResponse.json({
    ok: true,
    referenceId,
    submittedAt: new Date().toISOString(),
    summary: {
      name,
      email,
      whatsapp,
      businessName,
      packageChoice,
      contactMethod,
      details,
    },
  });
}
