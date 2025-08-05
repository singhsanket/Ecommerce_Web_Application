"use client";
import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { useDispatch } from "react-redux";
import { addToCart } from "@/store/cartSlice";
import Link from "next/link";
  import { LoadRazorpayScript } from "@/utils/razorpay";
import { useRouter } from "next/navigation";
import { resetCart } from "@/store/cartSlice";

declare let window:any;

interface RazorpayResponse {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
}

const Product = () => {
  const params = useParams();
  const id = params?.id;
  const [product, setProducts] = useState(null);
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const router=useRouter();
 

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, [id]);
  if (!product) {
    return <p>Loading......</p>;
  }

  const handlePayment = async () => {
       const loaded = await LoadRazorpayScript();
        if (!loaded) return alert("Failed to load Razorpay SDK");
    if (!window.Razorpay){
         alert("payment flow not implemented yet");
         return
    }
    

    const res = await fetch("/api/razorpay", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        amount: product.price * 100,
        currency: "INR",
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
      handler: function (res:RazorpayResponse) {
        alert("Payment successful!");
        router.push("/thankyou");
        dispatch(resetCart()); // clear cart after success
      },
      prefill: {
        name: "Sanket Singh",
        email: "sanket@example.com",
      },
      theme: {
        color: "#007e90",
      },
    };

    const paymentObj = new window.Razorpay(options);
    paymentObj.open();
  };

  const handleAddToCart = () => {
    setLoading(true);
    dispatch(addToCart(product));
    setTimeout(() => {
      setLoading(false);
    }, 2000);
  };

  return (<>   
    <div className="p-6 max-w-md mx-auto bg-white border-1 rounded-xl shadow-md space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 text-center">
        {product.title}
      </h1>

      <img
        src={product.image}
        alt={product.title}
        className="w-full h-80 object-contain border-2 p-1 rounded-md transition-transform duration-300 hover:scale-105"
      />

      <p className="text-gray-600 text-sm text-justify">
        {product.description}
      </p>

      <p className="text-xl font-semibold text-black">₹{product.price}</p>

      <div className="flex flex-col sm:flex-row gap-4 pt-2">
        <button
          onClick={handlePayment}
          className="w-full bg-green-600 hover:bg-green-800 text-white font-medium py-2 rounded-md transition-transform transform hover:scale-105"
        >
          Buy Now
        </button>

        <button
          onClick={handleAddToCart}
          disabled={loading}
          className={`w-full text-white font-medium py-2 rounded-md transition ${
            loading
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {loading ? "Adding To Cart..." : "Add To Cart"}
        </button>

        <Link
          href="/"
          className="w-full bg-black text-white text-center py-2 rounded-md hover:bg-gray-800 transition-transform transform hover:scale-105"
        >
          Browse Products
        </Link>
      </div>
       <div className="  mb-6">
          <Link
            href="/cart"
            className="w-full  inline-block bg-pink-300 text-black font-semibold px-6 py-2 rounded-md hover:bg-gray-700 transition transform hover:scale-105"
          ><button className="w-full flex items-center justify-center"> 
            Cart Items
            </button>
          </Link>
        </div> 
    </div>
    </>
  );
};
export default Product;
