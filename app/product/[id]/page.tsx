'use client';

import React from "react";
import { useParams } from "next/navigation";
import products from "@/data/product/products.json";
import { useCart } from "@/components/context/CartContext";

const ProductPage = () => {
  const params = useParams();
  const productId = Number(params.id);
  const product = products.find((p) => p.id === productId);

  const { addToCart } = useCart();

  if (!product)
    return (
      <div className="flex items-center justify-center h-[60vh] text-gray-500 text-lg sm:text-xl">
        Product not found.
      </div>
    );

  return (
    <section className="mt-[6rem] px-4 sm:px-6 lg:px-12 bg-gray-50">
      <div className="max-w-[1400px] mx-auto flex flex-col lg:flex-row gap-6 sm:gap-10 lg:gap-16 py-8 sm:py-12">
        
        {/* Image */}
        <div className="flex-1 flex justify-center lg:justify-start">
          <img
            src={product.img}
            alt={product.name}
            className="rounded-2xl shadow-lg w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-full h-auto object-cover"
          />
        </div>

        {/* Product Info */}
        <div className="flex-1 bg-white p-4 sm:p-6 md:p-10 lg:p-16 rounded-2xl shadow-lg flex flex-col gap-4 sm:gap-6">
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800">{product.name}</h1>
          
          <div className="text-gray-600 space-y-2 text-sm sm:text-base">
            <p>
              <span className="font-semibold">კატეგორია:</span> {product.category}
            </p>
            <p>
              <span className="font-semibold">პროდუქტის ID:</span> {product.id}
            </p>
            <p>☛ სურვილისამებრ შესაძლებელია ყველა კომპონენტის შეცვლა.</p>
            <p>
              <span className="font-semibold">მისამართი:</span> დიდი დიღომი - მირიან მეფის #20
            </p>
            <p>
              <span className="font-semibold">გარანტია:</span> 1 წელი
            </p>
            <p>
              <span className="font-semibold">სამუშაო საათები:</span> 10:00 - 19:00
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mt-4">
            <button
              className="bg-blue-600 hover:bg-blue-700 px-4 sm:px-6 py-2 rounded-lg shadow-md transition text-white cursor-pointer"
              onClick={() => addToCart(product)}
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductPage;
