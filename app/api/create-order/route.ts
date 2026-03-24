import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { getRazorpay } from "@/lib/razorpay";
import Contribution from "@/models/Contribution";

export async function POST(request: NextRequest) {
  try {
    await connectDB();

    const {
      name,
      email,
      phone,
      amount,
      tip = 0,
      anonymous,
      address,
      currency = "INR",
    } = await request.json();

    if (!name || !email || !phone || !amount || !address) {
      return NextResponse.json(
        { message: "Missing required fields" },
        { status: 400 }
      );
    }

    const tipAmount = Math.round((amount * tip) / 100);
    const totalAmount = amount + tipAmount;

    const displayName = anonymous ? "Anonymous" : name;
    const displayEmail = anonymous ? "anonymous@example.com" : email;

    const options = {
      amount: totalAmount * 100,
      currency: (currency as string).toUpperCase(),
      receipt: `receipt_${Date.now()}`,
      notes: {
        name: displayName,
        email: displayEmail,
        phone,
        address,
      },
    };

    const order = await getRazorpay().orders.create(options);

    await Contribution.create({
      name: displayName,
      email: displayEmail,
      phone,
      address,
      amount,
      tip,
      totalAmount,
      anonymous,
      razorpayOrderId: order.id,
      paymentStatus: "pending",
    });

    return NextResponse.json({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      key: process.env.RAZORPAY_TEST_KEY_ID,
      name: "NGO",
    });
  } catch (error) {
    console.error("Create order error:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}
