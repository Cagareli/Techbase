'use client'

import React, { useEffect, useState } from 'react'
import { useCart } from '@/components/context/CartContext';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';

const Page = () => {
  const { addToCart } = useCart();
  const [products, setProducts] = useState([]);
  const router = useRouter();

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch("/api/products", { cache: "no-store" });
        const data = await res.json();
        setProducts(data);
      } catch (err) {
        console.error("Failed to load products", err);
      }
    };
    load();
  }, []);

  const filterPC = products.filter((p: any) => p.category === "pc");

  const handleAddToCart = (item: any) => {
    addToCart(item);
  };

  return (
    <section className="py-6 px-4 sm:px-6 bg-gray-100 min-h-screen">
      <div className="max-w-[1264px] mx-auto">
        <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-center mb-6 sm:mb-8 mt-[2rem]">
          პერსონალური კომპიუტერები
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {filterPC.map((item: any) => (
            <div
              key={item.id}
              className="bg-white shadow-md rounded-2xl overflow-hidden flex flex-col cursor-pointer transition hover:scale-105"
              onClick={() => router.push(`/product/${item.id}`)}
            >
              <img
                src={item.img}
                alt={item.name}
                className="w-full h-48 sm:h-56 md:h-60 lg:h-64 object-cover"
              />
              <div className="flex flex-col justify-between flex-1 p-3 sm:p-4">
                <h1 className="font-semibold text-sm sm:text-base truncate">{item.name}</h1>
                <div className="flex items-center justify-between mt-2">
                  <p className="text-red-500 font-bold text-sm sm:text-base">{item.price}₾</p>
                  <motion.button
                    whileTap={{ scale: 1.2 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleAddToCart(item);
                    }}
                    className="text-gray-700 cursor-pointer"
                  >
                    <i className="fa-solid fa-cart-arrow-down text-lg sm:text-xl hover:text-red-500"></i>
                  </motion.button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filterPC.length === 0 && (
          <p className="text-center text-gray-500 mt-6">No products found.</p>
        )}
      </div>
    </section>
  );
};

export default Page;
