"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/components/context/CartContext";
import { motion } from "framer-motion";

const Page = () => {
  const { addToCart } = useCart();
  const router = useRouter();

  const [products, setProducts] = useState([]);

  // Fetch products from API
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("/api/products");
        if (!res.ok) throw new Error("Failed to fetch");

        const data = await res.json();
        setProducts(data);
      } catch (err) {
        console.error("API error:", err);
      }
    };

    fetchProducts();
  }, []);

  const handleAddToCart = (item: any) => {
    addToCart({ ...item });
  };

  // Filter monitors from API results
  const monitors = products.filter(
    (product: any) => product.category?.toLowerCase() === "monitor"
  );

  return (
    <section className="py-10 px-[6rem] sm:px-6 md:px-12 bg-gray-100 min-h-screen">
      <div className="w-full max-w-[1264px] mx-auto">
        <h1 className="text-3xl font-bold text-center mb-8 mt-[3rem]">
          მონიტორები
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 justify-center gap-[1.5rem] py-2">
          {monitors.map((item: any) => (
            <motion.div
              key={item.id}
              whileHover={{ scale: 1.05 }}
              className="bg-white shadow-md rounded-2xl py-2 px-2 cursor-pointer"
              onClick={() => router.push(`/product/${item.id}`)}
            >
              <img
                src={item.img}
                alt={item.name}
                className="w-full h-[21rem] object-cover rounded-xl"
              />

              <div className="flex items-center justify-between mt-2">
                <div className="flex flex-col">
                  <h1 className="font-bold">{item.name}</h1>
                  <p className="text-red-500">{item.price}₾</p>
                </div>

                <motion.button
                  whileTap={{ scale: 1.3 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleAddToCart(item);
                  }}
                  className="text-gray-700"
                >
                  <i className="fa-solid fa-cart-arrow-down text-2xl hover:text-red-500"></i>
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Page;
