"use client";

import Image from "next/image";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/context/CartContext";
import { useLanguage } from "@/context/LanguageContext";
import { Plus, X } from "lucide-react";
import { CoffeeLoader } from "./CoffeeLoader";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0 }
};

const formatMoney = (amount: number) => amount.toLocaleString("vi-VN") + "đ";

export default function Menu() {
  const { addToCart } = useCart();
  const { t } = useLanguage();
  const [menuItems, setMenuItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedItem, setSelectedItem] = useState<any | null>(null);

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const res = await fetch("/api/products");
        if (res.ok) {
          const data = await res.json();
          // Lọc ra các món đang bán
          setMenuItems(data.filter((item: any) => item.isAvailable));
        }
      } catch (error) {
        console.error("Lỗi lấy danh sách menu:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchMenu();
  }, []);

  const drinks = menuItems.filter(item => item.category === "Cà Phê" || item.category === "Trà" || item.category === "Khác");
  const food = menuItems.filter(item => item.category === "Bánh Mì" || item.category === "Ăn Vặt");

  const handleAdd = (item: any) => {
    addToCart({
      id: item._id, // Load từ ID database thật
      name: item.name,
      price: item.price,
      quantity: 1
    });
  };

  return (
    <section id="menu" className="py-20 bg-white relative">
      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-hand font-bold text-saigon-red mb-4">
            {t('menu.title')}
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            {t('menu.subtitle')}
          </p>
        </motion.div>

        {loading ? (
          <div className="flex justify-center py-12">
            <CoffeeLoader />
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-12 items-start">
          <div className="w-full lg:w-2/3 grid md:grid-cols-2 gap-x-8 gap-y-10">
            {/* Thức Uống */}
            <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <h3 className="text-2xl font-bold text-saigon-dark border-b-2 border-saigon-yellow pb-2 mb-6 inline-block">
                {t('menu.drinks')}
              </h3>
              <div className="space-y-4">
                {drinks.map((item, idx) => (
                  <motion.div variants={itemVariants} key={idx} onClick={() => setSelectedItem(item)} className="relative flex justify-between items-center border-b border-gray-100 pb-3 group overflow-hidden p-2 rounded-xl transition-all hover:bg-gray-50 hover:shadow-sm cursor-pointer">
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none bg-[radial-gradient(circle_at_center,_#212529_0%,_transparent_50%)]"></div>
                    <div className="relative z-10 flex-1 pr-4">
                      <h4 className="font-bold text-lg text-saigon-dark group-hover:text-saigon-red transition-colors">{item.name}</h4>
                      {item.description && <p className="text-sm text-gray-500 italic mt-0.5 line-clamp-1">{item.description}</p>}
                    </div>
                    <div className="relative z-10 flex items-center gap-3 shrink-0">
                      <span className="font-bold text-saigon-red bg-red-50 px-2 py-1 rounded">{formatMoney(item.price)}</span>
                      <button 
                        onClick={(e) => { e.stopPropagation(); handleAdd(item); }}
                        className="bg-gray-100 hover:bg-saigon-red hover:text-white text-saigon-dark p-2 rounded-full transition-colors shadow-sm"
                        title={t('menu.addCart')}
                      >
                        <Plus size={18} />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Món Ăn Vặt */}
            <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <h3 className="text-2xl font-bold text-saigon-dark border-b-2 border-saigon-yellow pb-2 mb-6 inline-block">
                {t('menu.food')}
              </h3>
              <div className="space-y-4">
                {food.map((item, idx) => (
                  <motion.div variants={itemVariants} key={idx} onClick={() => setSelectedItem(item)} className="relative flex justify-between items-center border-b border-gray-100 pb-3 group overflow-hidden p-2 rounded-xl transition-all hover:bg-gray-50 hover:shadow-sm cursor-pointer">
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none bg-[radial-gradient(ellipse_at_center,_#E63946_0%,_transparent_70%)]"></div>
                    <div className="relative z-10 flex-1 pr-4">
                      <h4 className="font-bold text-lg text-saigon-dark group-hover:text-saigon-dark transition-colors">{item.name}</h4>
                      {item.description && <p className="text-sm text-gray-500 italic mt-0.5 line-clamp-1">{item.description}</p>}
                    </div>
                    <div className="relative z-10 flex items-center gap-3 shrink-0">
                      <span className="font-bold text-saigon-dark bg-yellow-50 px-2 py-1 rounded">{formatMoney(item.price)}</span>
                       <button 
                        onClick={(e) => { e.stopPropagation(); handleAdd(item); }}
                        className="bg-gray-100 hover:bg-saigon-yellow hover:text-saigon-dark text-saigon-dark p-2 rounded-full transition-colors shadow-sm"
                        title={t('menu.addCart')}
                      >
                        <Plus size={18} />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8, rotate: 10 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 2 }}
            viewport={{ once: true }}
            transition={{ type: "spring", bounce: 0.4 }}
            className="w-full lg:w-1/3 relative h-[400px] lg:h-[600px] rounded-2xl overflow-hidden shadow-2xl hover:rotate-0 transition-all duration-500 border-4 border-white"
          >
            <Image
              src="/images/menu-food.png"
              alt="Món ngon Sài Gòn"
              fill
              className="object-cover"
            />
            <div className="absolute -bottom-4 -right-4 bg-saigon-yellow text-saigon-dark p-4 rounded-full font-hand font-bold text-xl shadow-lg transform -rotate-12 animate-pulse">
              {t('menu.decoration')}
            </div>
          </motion.div>
        </div>
        )}
      </div>

      {/* Product Detail Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
            onClick={() => setSelectedItem(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 30 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl overflow-hidden shadow-2xl max-w-lg w-full"
            >
              <div className="relative w-full bg-gray-50 flex items-center justify-center p-4">
                <img
                  src={selectedItem.imageUrl || "/images/coffee-cup-vintage.png"}
                  alt={selectedItem.name}
                  className="w-full max-h-[50vh] object-contain drop-shadow-md rounded-xl"
                />
                <button
                  onClick={() => setSelectedItem(null)}
                  className="absolute top-4 right-4 bg-white/80 p-2 rounded-full text-gray-800 hover:bg-white transition-colors"
                >
                  <X size={20} />
                </button>
              </div>
              <div className="p-6 md:p-8">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-2xl text-saigon-dark pr-4">{selectedItem.name}</h3>
                  <span className="font-bold text-lg text-saigon-red bg-red-50 px-3 py-1 rounded-lg whitespace-nowrap">
                    {formatMoney(selectedItem.price)}
                  </span>
                </div>
                <p className="text-gray-600 mb-6 min-h-[3rem]">
                  {selectedItem.description || t('menu.defaultDesc')}
                </p>
                <button
                  onClick={() => {
                    handleAdd(selectedItem);
                    setSelectedItem(null);
                  }}
                  className="w-full bg-saigon-red hover:bg-red-700 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow-md hover:shadow-lg"
                >
                  <Plus size={20} /> {t('menu.addCartDetail')}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
