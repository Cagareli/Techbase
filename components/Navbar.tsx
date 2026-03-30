'use client'

import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../AuthContext';
import { signOut } from 'firebase/auth';
import { auth } from '../firebase';
import { useCart } from './context/CartContext';
import { useRouter } from 'next/navigation';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const { user } = useAuth();
  const { cart } = useCart();
  const [cartCount, setCartCount] = useState(0);
  const router = useRouter();
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Cart count
  useEffect(() => {
    setCartCount(cart.reduce((acc, item) => acc + (item.quantity || 1), 0));
  }, [cart]);

  // Fetch products once
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch('/api/products');
        const data = await res.json();
        setProducts(data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchProducts();
  }, []);

  // Filter products as user types
  useEffect(() => {
    if (searchQuery.trim() === '') {
      setFiltered([]);
      return;
    }
    const f = products.filter((p: any) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setFiltered(f.slice(0, 5)); // top 5 suggestions
  }, [searchQuery, products]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setFiltered([]);
        setIsSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleMenu = () => {
    setIsMenuOpen((prev) => !prev);
    setIsSearchOpen(false);
  };

  const handleSearchToggle = () => {
    setIsSearchOpen((prev) => !prev);
    setIsMenuOpen(false);
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      alert('Logged out successfully!');
      setIsMenuOpen(false);
    } catch (error: any) {
      alert(error.message);
    }
  };

  const handleSelectProduct = (id: number) => {
    setSearchQuery('');
    setFiltered([]);
    router.push(`/product/${id}`);
    setIsSearchOpen(false);
  };

  return (
    <nav className="bg-gradient-to-bl from-[#4f46e5] via-[#4338ca] to-[#831843] text-white fixed w-full top-0 z-50">
      <div className="flex items-center justify-between px-6 py-2 md:px-12 relative">
        {/* Logo */}
        <a href="/"><h1 className="font-bold text-2xl">TechHome</h1></a>

        {/* Desktop search */}
        <div className="hidden md:block relative" ref={dropdownRef}>
          <input
            type="text"
            placeholder="რას ეძებთ?"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-[550px] px-4 py-1.5 rounded-xl bg-white/20 placeholder-white/70 text-white 
            backdrop-blur-sm border border-white/30 focus:outline-none focus:ring-2 focus:ring-white/60 transition"
          />
          {filtered.length > 0 && (
            <div className="absolute z-50 mt-1 w-full bg-white text-black rounded-lg shadow-lg overflow-hidden">
              {filtered.map((item: any) => (
                <div
                  key={item.id}
                  className="px-4 py-2 cursor-pointer hover:bg-gray-200"
                  onClick={() => handleSelectProduct(item.id)}
                >
                  {item.name}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Desktop links */}
        <div className="hidden md:flex gap-2 items-center">
          <a href="/cart" className="relative">
            <button className="bg-white text-black px-2 py-1 rounded-xl text-xl cursor-pointer">
              <i className="fa-solid fa-cart-arrow-down"></i>
            </button>
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
                {cartCount}
              </span>
            )}
          </a>

          <a href="tel:597760134">
            <button className="bg-cyan-400 text-black px-2 py-1 rounded-xl text-xl cursor-pointer">
              <i className="fa-solid fa-phone"></i>
            </button>
          </a>
        </div>

        {/* Mobile menu icons */}
        <div className="md:hidden flex items-center gap-4 relative">
          <button onClick={handleSearchToggle}>
            <i className="fa-solid fa-magnifying-glass text-xl"></i>
          </button>
          <button onClick={handleMenu}>
            <i className="fa-solid fa-bars text-2xl"></i>
          </button>
        </div>

        {/* Mobile search */}
        {isSearchOpen && (
          <div className="absolute top-full left-0 w-full bg-white z-50 p-4 shadow-lg" ref={dropdownRef}>
            <input
              type="text"
              placeholder="რას ეძებთ?"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2 rounded-xl bg-white text-black placeholder-gray-400 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              autoFocus
            />
            {filtered.length > 0 && (
              <div className="mt-2 w-full bg-white text-black rounded-lg shadow-lg overflow-hidden">
                {filtered.map((item: any) => (
                  <div
                    key={item.id}
                    className="px-4 py-2 cursor-pointer hover:bg-gray-200"
                    onClick={() => handleSelectProduct(item.id)}
                  >
                    {item.name}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}


        {/* Mobile menu dropdown */}
        {isMenuOpen && (
          <div className="absolute top-full right-0 w-48 bg-white text-black rounded-lg shadow-lg py-2 z-50">
            {user ? (
              <>
                <div className="px-4 py-2 cursor-pointer hover:bg-gray-200">{user.email}</div>
                <div
                  onClick={handleLogout}
                  className="px-4 py-2 cursor-pointer hover:bg-gray-200"
                >
                  Logout
                </div>
              </>
            ) : (
              <a href="/login">
                <div className="px-4 py-2 cursor-pointer hover:bg-gray-200">Login</div>
              </a>
            )}
            <a href="/cart">
              <div className="px-4 py-2 cursor-pointer hover:bg-gray-200">Cart ({cartCount})</div>
            </a>
            <a href="tel:597760134">
              <div className="px-4 py-2 cursor-pointer hover:bg-gray-200">Call</div>
            </a>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
