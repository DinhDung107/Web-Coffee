"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";

export default function RegisterPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    address: ""
  });
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error', message: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setFeedback(null);

    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Đăng ký không thành công!");
      }

      setFeedback({ type: 'success', message: data.message });
      // Đợi 2 giây rồi nhảy qua trang Login
      setTimeout(() => {
        router.push("/login");
      }, 2000);
      
    } catch (err: any) {
      setFeedback({ type: 'error', message: err.message });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-20 px-4 bg-[url('/images/hero.png')] bg-cover bg-center relative">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-[#fdfcf0] w-full max-w-lg p-8 md:p-10 rounded-2xl shadow-2xl relative z-10 border border-gray-200"
      >
        <div className="text-center mb-8">
          <h1 className="font-hand text-4xl text-saigon-red font-bold mb-2">Đăng Ký Khách Quen</h1>
          <p className="text-gray-600 font-medium">Để lại chút thông tin để shipper nhớ mặt xưng tên nha!</p>
        </div>

        {feedback && (
          <div className={`p-3 rounded-lg text-sm mb-6 border text-center font-medium ${feedback.type === 'error' ? 'bg-red-50 text-red-600 border-red-200' : 'bg-green-50 text-green-700 border-green-200'}`}>
            {feedback.message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
             <label className="block text-gray-700 font-bold mb-2 text-sm">Tên xưng hô</label>
             <input name="name" type="text" required placeholder="Anh Ba, Chị Bảy..." className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-saigon-red focus:border-transparent outline-none bg-white transition-all" onChange={handleChange} />
          </div>

          <div className="grid md:grid-cols-2 gap-4">
             <div>
               <label className="block text-gray-700 font-bold mb-2 text-sm">Số điện thoại</label>
               <input name="phone" type="tel" placeholder="090..." className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-saigon-red focus:border-transparent outline-none bg-white transition-all" onChange={handleChange} />
             </div>
             <div>
               <label className="block text-gray-700 font-bold mb-2 text-sm">Email</label>
               <input name="email" type="email" required placeholder="Gửi bill lẹ lẹ" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-saigon-red focus:border-transparent outline-none bg-white transition-all" onChange={handleChange} />
             </div>
          </div>

          <div>
             <label className="block text-gray-700 font-bold mb-2 text-sm">Mật khẩu</label>
             <input name="password" type="password" required placeholder="Nên đặt pass khó xíu" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-saigon-red focus:border-transparent outline-none bg-white transition-all" onChange={handleChange} />
          </div>

          <div>
             <label className="block text-gray-700 font-bold mb-2 text-sm">Địa chỉ tu tập (Giao hàng)</label>
             <input name="address" type="text" placeholder="Nhập tên đường, số nhà ruột..." className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-saigon-red focus:border-transparent outline-none bg-white transition-all" onChange={handleChange} />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-saigon-red hover:bg-red-700 mt-6 text-white font-bold py-3.5 rounded-xl transition-all shadow-md transform hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {loading ? "Đang lưu sổ..." : "Trở Thành Khách Quen!"}
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-gray-600 text-sm font-medium">Đã từng ủng hộ quán rồi hả?</p>
          <Link href="/login" className="inline-block text-saigon-dark font-bold hover:underline transition-all mt-1">
            Đăng nhập liền tay
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
