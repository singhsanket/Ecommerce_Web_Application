"use client";
// Add this line before your function
declare let window:any;

interface RazorpayResponse {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
}

 

import { useDispatch, useSelector } from "react-redux";
import { LoadRazorpayScript } from "@/utils/razorpay";

import {
  removeCartItems,
  increaseQty,
  decrementQty,
  resetCart,
} from "@/store/cartSlice";
import Link from "next/link";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Cartpage() {
  const { cartItems, totalPrice } = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  const [userData, setUserData] = useState({ name: "", email: "" });
  const router = useRouter();

  const handleCheckout = async () => {
    const loaded = await LoadRazorpayScript();
    if (!loaded) return alert("Failed to load Razorpay SDK");

    if (!window.Razorpay) {
      alert("Razorpay not loaded yet");
    }
    const res = await fetch("/api/razorpay", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        amount: totalPrice * 100,
        currency: "INR",
         productId: "cart-checkout",
      }),
    });

    const data = await res.json();

    const options = {
      key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID, // from your .env.local
      amount: data.amount,
      currency: data.currency,
      name: "MyMirro",
      description: "Fashion Checkout",
      order_id: data.id, // order_id from Razorpay backend
      handler: function (res: RazorpayResponse) {
        console.log("Payment ID:", res.razorpay_payment_id);
        console.log("Order ID:", res.razorpay_order_id);
        console.log("Signature:", res.razorpay_signature);
        alert("Payment successful!");
        router.push("/thankyou");
        dispatch(resetCart()); // clear cart after success
      },
      prefill: {
        name: userData.name || "Sanket Singh",
        email: userData.email || "sanket@example.com",
      },
      theme: {
        color: "#007e90",
      },
    };

    const paymentObj = new window.Razorpay(options);
    paymentObj.open();
  };

  return (
    <>
      <div className="min-h-screen px-4 md:px-16 py-10 bg-gray-100">
        {cartItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center text-center gap-6 mt-20">
            <h1 className="text-2xl font-bold text-gray-700">
              No product in the cart
            </h1>
            <Link
              href="/"
              className="bg-black text-white px-6 py-3 rounded-md hover:bg-green-800 hover:scale-105 transition-transform duration-300"
            >
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {cartItems.map((item:any) => (
              <div
                key={item.id}
                className="bg-white rounded-xl shadow-md p-6 flex flex-col items-center border border-gray-200 hover:shadow-lg transition-shadow"
              >
                <img
                  src={item.image}
                  alt="cart item"
                  className="w-32 h-32 object-contain mb-4"
                />
                <h2 className="text-center text-lg font-semibold text-gray-800 line-clamp-2">
                  {item.title}
                </h2>
                <p className="text-red-600 font-bold text-lg mt-2 mb-3">
                  ₹{item.price}
                </p>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => dispatch(decrementQty(item.id))}
                    className="bg-gray-200 border border-black px-3 py-1 rounded-md hover:bg-gray-300 text-xl"
                  >
                    −
                  </button>
                  <span className="font-semibold text-lg">{item.quantity}</span>
                  <button
                    onClick={() => dispatch(increaseQty(item.id))}
                    className="bg-gray-200 border border-black px-3 py-1 rounded-md hover:bg-gray-300 text-xl"
                  >
                    +
                  </button>
                </div>

                <button
                  onClick={() => dispatch(removeCartItems(item.id))}
                  className="mt-4 bg-red-600 hover:bg-red-700 text-white font-semibold px-4 py-1 rounded-md transition"
                >
                  Remove
                </button>
              </div>
            ))}

            <div className="bg-white p-6 rounded-xl shadow-md border border-gray-300 flex flex-col justify-between">
              <h2 className="text-xl font-bold text-center text-gray-800 mb-4">
                Bill Summary
              </h2>
              <div className="flex justify-between text-lg mb-4">
                <span>Total:</span>
                <span className="font-bold text-black">
                  ₹{totalPrice.toFixed(2)}
                </span>
              </div>
              <button
                className="w-full bg-yellow-400 hover:bg-green-500 text-black font-semibold py-2 px-4 rounded-md transition"
                onClick={handleCheckout}
              >
                Buy Now
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
