"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/components/context/CartContext";

const Page = () => {
  const { addToCart } = useCart();
  const router = useRouter();

  const [products, setProducts] = useState([]);

  // Fetch products from API
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("/api/products");
        const data = await res.json();
        setProducts(data);
      } catch (err) {
        console.error("API Error:", err);
      }
    };

    fetchProducts();
  }, []);

  const laptops = products.filter(
    (product: any) => product.category?.toLowerCase() === "peripherals"
  );

  return (
    <section className="py-10 px-[6rem] sm:px-6 md:px-12 bg-gray-100 min-h-screen">
      <div className="w-full max-w-[1264px] mx-auto">
        <h1 className="text-3xl font-bold text-center mb-8 mt-[3rem]">
          პერიფერიალები
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 gap-[1.5rem] py-2">
          {laptops.map((item: any) => (
            <div
              key={item.id}
              className="bg-white shadow-md rounded-2xl py-2 px-2 transform hover:scale-105 transition-transform cursor-pointer"
              onClick={() => router.push(`/product/${item.id}`)}
            >
              <img
                src={item.img}
                alt={item.name}
                className="w-full h-84 object-cover rounded-xl"
              />
              <div className="flex items-center justify-between mt-2">
                <div>
                  <h1 className="font-bold">{item.name}</h1>
                  <p className="text-red-500">{item.price}₾</p>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    addToCart({ ...item });
                  }}
                >
                  <i className="fa-solid fa-cart-arrow-down text-2xl hover:text-red-500"></i>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Page;
