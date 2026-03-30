'use client'

import React, { useState } from 'react';
import { auth, googleProvider, appleProvider } from '../../firebase';
import { signInWithEmailAndPassword, signInWithPopup } from 'firebase/auth';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
      alert('Logged in successfully!');
    } catch (error: any) {
      alert(error.message);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
      alert('Logged in with Google!');
    } catch (error: any) {
      alert(error.message);
    }
  };

  const handleAppleLogin = async () => {
    try {
      await signInWithPopup(auth, appleProvider);
      alert('Logged in with Apple!');
    } catch (error: any) {
      alert(error.message);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            className="border border-gray-300 px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400"
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            className="border border-gray-300 px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400"
            required
          />
          <button
            type="submit"
            className="bg-cyan-400 text-black px-4 py-2 rounded-xl font-semibold hover:bg-cyan-500 transition cursor-pointer">
            Login
          </button>
        </form>

        <div className="flex items-center justify-center gap-2 mt-4">
          <button
            onClick={handleGoogleLogin}
            className="bg-red-500 text-white w-[120] py-2 flex gap-2 items-center justify-center rounded-xl hover:bg-red-600 transition cursor-pointer">
            <i className="fa-brands fa-google"></i>
            Google
          </button>
          <button
            onClick={handleAppleLogin}
            className="bg-black text-white w-[120] py-2 flex gap-2 items-center justify-center rounded-xl hover:bg-gray-900 transition cursor-pointer">
            <i className="fa-brands fa-apple"></i>
            Apple
          </button>
        </div>

        <p className="text-sm text-center mt-4">
          Don&apos;t have an account? <a href="/signup" className="text-cyan-400 underline">Sign up</a>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
