'use client'

import React from 'react';
import { useCart } from '@/components/context/CartContext';

const CartPage = () => {
  const { cart, removeFromCart, clearCart, total } = useCart();

  return (
    <section className="py-10 px-4 sm:px-6 md:px-12 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold text-center mb-8 mt-[3rem]">კალათა</h1>

      {cart.length === 0 ? (
        <p className="text-center text-gray-600 text-lg mt-10">თქვენი კალათა ცარიელია</p>
      ) : (
        <div className="max-w-4xl mx-auto bg-white p-6 rounded-2xl shadow-md">
          <ul>
            {cart.map((item) => (
              <li
                key={item.id}
                className="flex justify-between items-center py-4 border-b last:border-b-0"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={item.img}
                    alt={item.name}
                    className="w-20 h-20 object-cover rounded-lg"
                  />
                  <div>
                    <h2 className="text-lg font-semibold">{item.name}</h2>
                    <p className="text-gray-600">
                      რაოდენობა: {item.quantity ?? 1} {/* ✅ fix for possible undefined */}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-medium">
                    {(item.price * (item.quantity ?? 1)).toFixed(2)}ლ {/* ✅ fix */}
                  </span>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-600 hover:text-red-800 transition"
                  >
                    წაშლა
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex justify-between items-center">
            <span className="text-xl font-bold">
              ჯამი: {total.toFixed(2)}ლ
            </span>
            <button
              onClick={clearCart}
              className="bg-red-600 text-white py-2 px-4 rounded hover:bg-red-700 transition"
            >
              კალათის გასუფთავება
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default CartPage;
