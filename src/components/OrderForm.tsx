"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/context/CartContext";
import { useSession } from "next-auth/react";
import { CoffeeLoader } from "../components/CoffeeLoader";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

export default function OrderForm() {
  const { cart, totalPrice, clearCart } = useCart();
  const { data: session } = useSession();
  const { t } = useLanguage();
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error', message: string } | null>(null);
  const [vibeKey, setVibeKey] = useState("order.vibeDefault");

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour >= 7 && hour <= 9) {
      setVibeKey("order.vibeMorning");
    } else if (hour >= 11 && hour <= 13) {
      setVibeKey("order.vibeNoon");
    } else if (hour >= 15 && hour <= 17) {
      setVibeKey("order.vibeAfternoon");
    } else if (hour >= 20 && hour <= 23) {
      setVibeKey("order.vibeNight");
    } else {
      setVibeKey("order.vibeDefault");
    }
  }, []);

  const formatMoney = (amount: number) => {
    return amount.toLocaleString('vi-VN') + 'đ';
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFeedback(null);
    if (cart.length === 0) {
      setFeedback({ type: 'error', message: t('order.emptyCartErr') });
      return;
    }

    setIsSubmitting(true);
    const formData = new FormData(e.currentTarget);
    const orderData = {
      customerName: formData.get("customerName"),
      phone: formData.get("phone"),
      address: formData.get("address"),
      note: formData.get("note"),
      items: cart,
      totalPrice
    };

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderData)
      });
      
      const data = await res.json();
      
      if (!res.ok) {
        throw new Error(data.message || t('order.errorGeneric'));
      }

      setFeedback({ type: 'success', message: data.message });
      clearCart();
      (e.target as HTMLFormElement).reset();
    } catch (err: any) {
      setFeedback({ type: 'error', message: err.message });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="dat-hang" className="py-20 bg-gray-50 border-t border-gray-100 relative">
      <div className="container mx-auto px-4 max-w-6xl">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-hand font-bold text-saigon-dark mb-4">
            {t('order.title')}
          </h2>
          <p className="text-gray-600 text-lg mb-4">
            {t('order.subtitle')}
          </p>

          <AnimatePresence>
            {vibeKey && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-block max-w-2xl bg-yellow-50 border border-yellow-200 text-yellow-800 rounded-xl px-6 py-3 shadow-sm font-medium"
              >
                {t(vibeKey)}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-8">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-2/3 bg-white rounded-3xl shadow-xl p-8 border border-gray-100 relative"
          >
            {isSubmitting && (
               <div className="absolute inset-0 bg-white/80 backdrop-blur-sm z-50 flex items-center justify-center rounded-3xl">
                 <CoffeeLoader />
               </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">{t('order.formName')}</label>
                  <input name="customerName" defaultValue={session?.user?.name || ""} required type="text" placeholder={t('order.formNamePl')} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-saigon-red focus:border-transparent outline-none transition-all" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">{t('order.formPhone')}</label>
                  <input name="phone" defaultValue={(session?.user as any)?.phone || ""} required type="tel" placeholder={t('order.formPhonePl')} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-saigon-red focus:border-transparent outline-none transition-all" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">{t('order.formAddress')}</label>
                <input name="address" defaultValue={(session?.user as any)?.address || ""} required list="hcmc-streets" placeholder={t('order.formAddressPl')} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-saigon-red focus:border-transparent outline-none transition-all" />
                <datalist id="hcmc-streets">
                  <option value="Đồng Khởi, Quận 1" />
                  <option value="Nguyễn Huệ, Quận 1" />
                  <option value="Lê Lợi, Quận 1" />
                  <option value="Xóm Chiếu, Quận 4" />
                  <option value="Tôn Đản, Quận 4" />
                  <option value="Nguyễn Trãi, Quận 5" />
                  <option value="Trần Hưng Đạo, Quận 5" />
                  <option value="Sư Vạn Hạnh, Quận 10" />
                </datalist>
              </div>

              {/* Tóm tắt giỏ hàng */}
              <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
                <label className="block text-sm font-bold text-gray-700 mb-3 flex justify-between items-center border-b pb-2">
                  <span>{t('order.cartSummary')}</span>
                  {totalPrice > 0 && <span className="text-saigon-red bg-red-100 px-3 py-1 rounded-full">{t('order.itemsCount', { count: cart.length.toString() })}</span>}
                </label>
                {cart.length > 0 ? (
                  <div className="space-y-2 mb-3">
                    {cart.map((item, idx) => (
                      <div key={idx} className="flex justify-between items-center text-sm font-medium text-gray-700">
                        <span>{item.quantity}x {item.name}</span>
                        <span>{formatMoney(item.price * item.quantity)}</span>
                      </div>
                    ))}
                    <div className="border-t pt-2 mt-2 flex justify-between items-center font-bold text-saigon-red text-lg">
                      <span>{t('order.totalPrice')}</span>
                      <span>{formatMoney(totalPrice)}</span>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-4">
                    <p className="text-gray-500 mb-2 italic">{t('order.emptyCart')}</p>
                    <Link href="#menu" className="text-saigon-red hover:underline font-bold text-sm">{t('order.backToMenu')}</Link>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">{t('order.note')}</label>
                <input name="note" type="text" placeholder={t('order.notePl')} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-saigon-red focus:border-transparent outline-none transition-all" />
              </div>

              {feedback && (
                <div className={`p-4 rounded-xl text-sm font-medium ${feedback.type === 'error' ? 'bg-red-100 text-red-700 border border-red-200' : 'bg-green-100 text-green-800 border border-green-200'}`}>
                  {feedback.type === 'error' ? '❌ ' : '✅ '}{feedback.message}
                </div>
              )}

              <div className="pt-4 text-center">
                <button 
                  type="submit" 
                  disabled={isSubmitting || cart.length === 0}
                  className="bg-saigon-red hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed text-white text-xl font-bold py-4 px-12 rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all w-full md:w-auto flex items-center justify-center gap-2 mx-auto"
                >
                  {isSubmitting ? t('order.wait') : cart.length === 0 ? t('order.noItems') : t('order.submit')}
                </button>
              </div>
            </form>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/3 h-[400px] lg:h-auto rounded-3xl overflow-hidden shadow-xl border-4 border-white relative group min-h-[400px]"
          >
            {/* Generic placeholder map using iframe */}
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15678.077209197!2d106.69741910000002!3d10.771489099999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31752f40a3b49e59%3A0xa1bd14e483a90282!2zQ2jợIELếnIFRow6BuaA!5e0!3m2!1svi!2s!4v1700000000000!5m2!1svi!2s" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={false} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 grayscale contrast-125 group-hover:grayscale-0 transition-all duration-700 w-full h-full"
            ></iframe>
            <div className="absolute top-4 left-4 right-4 bg-white/90 backdrop-blur-sm p-3 rounded-xl shadow-lg border border-gray-200">
              <p className="font-bold text-saigon-dark text-sm flex items-center justify-center gap-2">
                <span className="text-saigon-red animate-bounce">📍</span> {t('order.map').replace('📍 ', '')}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
