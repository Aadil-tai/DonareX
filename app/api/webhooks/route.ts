import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";

const RAZORPAY_SECRET = process.env.RAZORPAY_SECRET_WEBHOOK!;

export async function POST(request: NextRequest) {
  const signature = request.headers.get("x-razorpay-signature");
  const rawBody = await request.text();

  const expectedSignature = crypto
    .createHmac("sha256", RAZORPAY_SECRET)
    .update(rawBody)
    .digest("hex");

  if (expectedSignature !== signature) {
    console.warn("Invalid webhook signature");
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  const event = JSON.parse(rawBody);
  console.log("Verified webhook event:", event.event);

  switch (event.event) {
    case "payment.captured": {
      const payment = event.payload.payment.entity;
      console.log("Payment captured:", payment.id, payment.email, payment.amount);
      break;
    }
    case "payment.failed": {
      console.log("Payment failed:", event.payload.payment.entity.id);
      break;
    }
    default:
      console.log("Unhandled event:", event.event);
  }

  return NextResponse.json({ received: true });
}
