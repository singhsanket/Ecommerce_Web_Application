"use client";
import { addToCart } from "@/store/cartSlice";
import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";

import Link from "next/link";

interface productsList {
  id: number;
  title: string;
  name: string;
  price: string;
  image: "http://example.com";
  category: string;
}
export default function Home() {
  const [products, setProducts] = useState<productsList[]>([]);
  const dispatch = useDispatch();

  //call the api here
  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error("failed to load the products", err));
  }, []);

  return (
    <>
      <div className="px-4 md:px-24 py-8">
        <h1 className="text-center font-extrabold text-gray-900 text-2xl md:text-3xl uppercase mb-8">
          Welcome to My Ecommerce Web Application
        </h1>

        <div className="flex justify-end mb-6">
          <Link
            href="/cart"
            className="inline-block bg-pink-300 text-black font-semibold px-6 py-2 rounded-md hover:bg-gray-700 transition transform hover:scale-105"
          >
            Cart Items
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((item) => (
            <div
              key={item.id}
              className="flex flex-col items-center border-2 border-gray-300 rounded-lg p-4 shadow-md hover:shadow-xl transition"
            >
              <h2 className="text-center text-[16px] font-semibold text-gray-800 line-clamp-2">
                {item.title}
              </h2>

              <img
                src={item.image}
                alt="product image"
                width={150}
                height={100}
                className="border border-gray-200 rounded-md mt-2 hover:scale-110 transition-transform duration-300"
              />

              <h3 className="text-gray-600 mt-2 text-sm">{item.name}</h3>
              <p className="font-bold text-lg text-black mt-1">₹{item.price}</p>

              <div className="flex gap-2 mt-4 ">
                <Link
                  href={`/product/${item.id}`}
                  className="bg-yellow-400 hover:bg-yellow-500 text-black font-medium px-4 py-1 rounded-md transition"
                >
                  View
                </Link>
                <button
                  className="bg-gray-300 hover:bg-gray-700 hover:text-white text-black font-medium px-4 py-1 rounded-md transition"
                  onClick={() => dispatch(addToCart(item))}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
