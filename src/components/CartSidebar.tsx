"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "@/context/CartContext";
import Link from "next/link";

export default function CartSidebar({
  isOpen,
  onClose
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const { cart, updateQuantity, removeFromCart, totalPrice, totalItems } = useCart();

  const formatMoney = (amount: number) => amount.toLocaleString("vi-VN") + "đ";

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-[100] backdrop-blur-sm"
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", bounce: 0, duration: 0.4 }}
            className="fixed inset-y-0 right-0 w-full max-w-sm bg-[#fdfcf0] shadow-2xl z-[101] flex flex-col border-l border-gray-200"
          >
            <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-white">
              <h2 className="font-hand text-2xl font-bold text-saigon-red flex items-center gap-2">
                <ShoppingBag />
                Trạm Chốt Đơn
              </h2>
              <button 
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500 hover:text-saigon-dark"
              >
                <X size={24} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center opacity-70">
                  <div className="text-6xl mb-4">🛒</div>
                  <p className="font-hand text-xl text-gray-600">Giỏ hàng trống trơn...</p>
                  <p className="text-sm text-gray-400">Ra Menu lựa thử ly Bạc Xỉu nha!</p>
                  <button onClick={onClose} className="mt-6 text-saigon-red hover:underline font-medium">Bấm vô xem Menu</button>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={item.id} className="bg-white p-3 rounded-xl shadow-sm border border-gray-100 flex gap-3 relative group">
                    <div className="flex-1">
                      <h4 className="font-bold text-saigon-dark leading-tight">{item.name}</h4>
                      <div className="text-saigon-red font-medium text-sm mt-1">{formatMoney(item.price)}</div>
                    </div>
                    
                    <div className="flex flex-col justify-between items-end">
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="text-gray-400 hover:text-red-500 transition-colors p-1"
                        title="Bỏ món này"
                      >
                        <Trash2 size={16} />
                      </button>
                      <div className="flex items-center bg-gray-50 rounded-lg p-1 border border-gray-100">
                        <button 
                          onClick={() => updateQuantity(item.id, -1)}
                          className="w-6 h-6 flex items-center justify-center rounded bg-white hover:bg-gray-200 shadow-sm text-saigon-dark font-bold"
                        >-</button>
                        <span className="w-8 text-center text-sm font-bold text-gray-800">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, 1)}
                          className="w-6 h-6 flex items-center justify-center rounded bg-saigon-red hover:bg-red-700 text-white shadow-sm font-bold"
                        >+</button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-4 bg-white border-t border-gray-200 shadow-[0_-10px_15px_-3px_rgba(0,0,0,0.05)]">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-gray-600 font-medium">Tổng ({totalItems} món)</span>
                  <span className="font-bold text-2xl text-saigon-red">{formatMoney(totalPrice)}</span>
                </div>
                <Link href="#dat-hang" onClick={onClose} className="w-full block text-center bg-saigon-red hover:bg-red-600 text-white font-bold py-4 rounded-xl shadow-md transition-all transform hover:-translate-y-0.5">
                  Thanh Toán Ngay!
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
