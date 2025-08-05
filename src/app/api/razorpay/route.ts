import Razorpay from "razorpay";
import { NextResponse } from "next/server";

const razorpay = new Razorpay({
  key_id: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID!,
  key_secret: process.env.RAZORPAY_SECRET_KEY!,
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { amount, productId } = body;

    const options = {
      amount: amount, // already multiplied by 100 in frontend
      currency: "INR",
      receipt: `receipt_order_${Date.now()}_${productId || "default"}`,
    };

    const order = await razorpay.orders.create(options);

    return NextResponse.json(order); // ✅ return raw order object
  } catch (err) {
    console.error("Razorpay error:", err);
    return NextResponse.json(
      { error: err.message || "Internal Server Error" },
      { status: 500 }
    );
  }
}
