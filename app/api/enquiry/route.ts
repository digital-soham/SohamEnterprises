import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const name = String(body?.name || "").trim();
    const phone = String(body?.phone || "").trim();
    const productName = String(body?.productName || "").trim();
    const quantity = String(body?.quantity || "").trim();
    const industry = String(body?.industry || "").trim();
    const email = String(body?.email || "").trim();
    const message = String(body?.message || "").trim();

    if (!name || !phone || !productName) {
      return NextResponse.json(
        { ok: false, error: "Missing required enquiry fields" },
        { status: 400 }
      );
    }

    const enquiryId = `ENQ-${Date.now()}`;
    const payload = {
      enquiryId,
      receivedAt: new Date().toISOString(),
      name,
      phone,
      productName,
      quantity,
      industry,
      email: email || null,
      message: message || null,
    };

    console.info("[B2B_ENQUIRY]", JSON.stringify(payload));

    // Optional Resend email handoff when RESEND_API_KEY is configured in Vercel env
    const resendKey = process.env.RESEND_API_KEY;
    if (resendKey) {
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.RESEND_FROM_EMAIL || "enquiries@sohamenterprises.vercel.app",
          to: ["sohamessentialoilsofficial@gmail.com"],
          subject: `New B2B Enquiry (${enquiryId}): ${productName} — ${name}`,
          text: [
            `Enquiry ID: ${enquiryId}`,
            `Name: ${name}`,
            `Phone: ${phone}`,
            `Product: ${productName}`,
            `Quantity: ${quantity}`,
            `Industry: ${industry}`,
            email ? `Email: ${email}` : "",
            message ? `Notes: ${message}` : "",
          ]
            .filter(Boolean)
            .join("\n"),
        }),
      }).catch((err) => console.error("[RESEND_ENQUIRY_ERROR]", err));
    }

    return NextResponse.json({ ok: true, enquiryId });
  } catch (error) {
    console.error("[B2B_ENQUIRY_ERROR]", error);
    return NextResponse.json(
      { ok: false, error: "Failed to process enquiry" },
      { status: 500 }
    );
  }
}
