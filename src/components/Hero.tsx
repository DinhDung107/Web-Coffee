"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Dices } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useLanguage } from "@/context/LanguageContext";

export default function Hero() {
  const [isSpinning, setIsSpinning] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const { t } = useLanguage();
  const [currentDrink, setCurrentDrink] = useState(t('hero.spinning'));
  const { addToCart } = useCart();

  const [products, setProducts] = useState<any[]>([]);
  
  useEffect(() => {
    fetch("/api/products")
      .then(r => r.json())
      .then(data => setProducts(data.filter((p: any) => p.isAvailable)))
      .catch(console.error);
  }, []);

  const handleRandomOrder = () => {
    if (products.length === 0) {
      alert(t('hero.noProducts'));
      return;
    }
    
    setShowModal(true);
    setIsSpinning(true);
    
    let count = 0;
    const interval = setInterval(() => {
      setCurrentDrink(products[Math.floor(Math.random() * products.length)].name);
      count++;
      if (count > 20) {
        clearInterval(interval);
        const finalChoice = products[Math.floor(Math.random() * products.length)];
        setCurrentDrink(finalChoice.name);
        setIsSpinning(false);
        
        setTimeout(() => {
          setShowModal(false);
          addToCart({
            id: finalChoice._id,
            name: finalChoice.name,
            price: finalChoice.price,
            quantity: 1
          });
          
          alert(t('hero.universeChoice', { name: finalChoice.name }));
          const orderSection = document.getElementById("dat-hang");
          if (orderSection) {
            orderSection.scrollIntoView({ behavior: "smooth" });
          }
        }, 800);
      }
    }, 100);
  };

  return (
    <section className="relative w-full h-screen min-h-[700px] flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero.png"
          alt="Cà Phê Sài Gòn"
          fill
          priority
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/50 bg-gradient-to-t from-saigon-dark/80 to-transparent"></div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative z-10 container mx-auto px-4 flex flex-col items-center text-center"
      >
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 drop-shadow-lg font-hand leading-tight tracking-wide">
          {t('hero.titleLine1')} <br className="hidden md:block"/>
          <span className="text-saigon-yellow">{t('hero.titleLine2')}</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-200 mb-10 max-w-2xl font-light drop-shadow-md">
          {t('hero.subtitle')}
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 items-center">
          <Link href="#menu" className="bg-saigon-yellow hover:bg-yellow-500 text-saigon-dark px-8 py-4 rounded-full font-bold text-lg transition-all shadow-xl hover:shadow-2xl transform hover:-translate-y-1 w-full sm:w-auto text-center">
            {t('hero.exploreMenu')}
          </Link>
          <Link href="#dat-hang" className="bg-transparent border-2 border-white hover:bg-white/10 text-white px-8 py-4 rounded-full font-bold text-lg transition-all shadow-xl hover:shadow-2xl transform hover:-translate-y-1 backdrop-blur-sm w-full sm:w-auto text-center">
            {t('hero.orderNow')}
          </Link>
          <button onClick={handleRandomOrder} className="group flex items-center gap-2 bg-saigon-red hover:bg-red-700 text-white px-6 py-4 rounded-full font-bold text-lg transition-all shadow-xl hover:shadow-2xl transform hover:-translate-y-1 w-full sm:w-auto justify-center">
            <Dices className="group-hover:animate-spin" size={20} />
            {t('hero.randomDrink')}
          </button>
        </div>
      </motion.div>
      {/* Slot Machine Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-saigon-dark/80 backdrop-blur-sm px-4"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 50 }}
              className="bg-white rounded-3xl p-8 max-w-sm w-full shadow-2xl text-center border-4 border-saigon-yellow relative overflow-hidden"
            >
              {/* Decorative top tape */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-32 h-6 bg-red-500/10 backdrop-blur-sm -rotate-2"></div>
              
              <h3 className="font-hand text-3xl text-saigon-red font-bold mb-6">{t('hero.universeCalling')}</h3>
              
              <div className="bg-gray-100/50 border-y-2 border-gray-200 py-8 my-6 relative overflow-hidden h-32 flex items-center justify-center shadow-inner">
                <motion.div
                  key={currentDrink}
                  initial={isSpinning ? { y: 20, opacity: 0 } : false}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.1 }}
                  className={`font-bold text-2xl px-2 ${isSpinning ? 'text-gray-400 blur-[1px]' : 'text-saigon-dark scale-110 text-3xl font-hand text-saigon-red'}`}
                >
                  {currentDrink}
                </motion.div>
                
                {/* Visual gradients for slot machine effect */}
                <div className="absolute top-0 inset-x-0 h-4 bg-gradient-to-b from-gray-200 to-transparent"></div>
                <div className="absolute bottom-0 inset-x-0 h-4 bg-gradient-to-t from-gray-200 to-transparent"></div>
              </div>

              <div className="h-8">
                {isSpinning ? (
                  <p className="text-gray-500 animate-pulse text-sm">{t('hero.spinning')}</p>
                ) : (
                  <p className="text-green-600 font-bold animate-bounce">{t('hero.stopSpin')}</p>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
