"use client";

import React, { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const res = await signIn("credentials", {
      redirect: false,
      email,
      password,
    });

    if (res?.error) {
      setError(res.error);
      setLoading(false);
    } else {
      router.push("/");
      router.refresh(); // Cập nhật Session
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-20 px-4 bg-[url('/images/hero.png')] bg-cover bg-center relative">
      {/* Lớp phủ màn hơi tối */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-[#fdfcf0] w-full max-w-md p-8 md:p-10 rounded-2xl shadow-2xl relative z-10 border border-gray-200"
      >
        <div className="text-center mb-8">
          <h1 className="font-hand text-4xl text-saigon-red font-bold mb-2">Đăng Nhập</h1>
          <p className="text-gray-600 font-medium">Khách quen vô đây, trà đá em mời!</p>
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm mb-6 border border-red-200 text-center font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-gray-700 font-bold mb-2 text-sm">Email của bạn</label>
            <input
              type="email"
              required
              placeholder="anhba@saigon.com"
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-saigon-red focus:border-transparent outline-none transition-all bg-white"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-gray-700 font-bold mb-2 text-sm">Mật khẩu</label>
            <input
              type="password"
              required
              placeholder="••••••••"
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-saigon-red focus:border-transparent outline-none transition-all bg-white"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-saigon-dark hover:bg-black text-white font-bold py-3.5 rounded-xl transition-all shadow-md transform hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {loading ? "Đang vô quán..." : "Dzô Quán!"}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-gray-200 text-center">
          <p className="text-gray-600 mb-4 text-sm font-medium">Bạn mới tới Sài Gòn Xưa & Nay lần đầu?</p>
          <Link href="/register" className="inline-block text-saigon-red font-bold hover:underline transition-all">
            Đăng ký làm Khách Quen ngay
          </Link>
        </div>
        
        <div className="mt-4 text-center">
             <Link href="/" className="text-sm text-gray-500 hover:text-saigon-dark underline">
              Quay về Trang Chủ
            </Link>
        </div>
      </motion.div>
    </div>
  );
}
