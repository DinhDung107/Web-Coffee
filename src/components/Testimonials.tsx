"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

export default function Testimonials() {
  const { t } = useLanguage();

  const testimonials = [
    {
      name: "Hải Yến",
      job: t('testimonials.t1_job'),
      text: t('testimonials.t1_text'),
      image: "/images/polaroid1.png",
      rotation: "-rotate-3",
    },
    {
      name: "Tuấn Vũ",
      job: t('testimonials.t2_job'),
      text: t('testimonials.t2_text'),
      image: "/images/polaroid1.png", // Reusing image temporarily, simulating multiple customers
      rotation: "rotate-2",
    },
    {
      name: "Chị Thảo",
      job: t('testimonials.t3_job'),
      text: t('testimonials.t3_text'),
      image: "/images/polaroid1.png", // Reusing image temporarily
      rotation: "rotate-6",
    }
  ];

  return (
    <section className="py-24 bg-saigon-dark text-white relative">
      <div className="container mx-auto px-4 max-w-6xl">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-hand font-bold text-saigon-yellow mb-4">
            {t('testimonials.title')}
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            {t('testimonials.subtitle')}
          </p>
        </motion.div>

          <div className="grid md:grid-cols-3 gap-8 relative">
            {testimonials.map((t, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 50, rotate: t.rotation }}
                whileInView={{ opacity: 1, y: 0, rotate: t.rotation }}
                viewport={{ once: true, margin: "-50px" }}
                whileHover={{ rotate: 0, scale: 1.05, zIndex: 10, boxShadow: "0px 20px 25px -5px rgba(0, 0, 0, 0.1), 0px 10px 10px -5px rgba(0, 0, 0, 0.04)" }}
                transition={{ duration: 0.6, delay: idx * 0.2, type: "spring", stiffness: 300 }}
                className={`bg-[#fdfcf0] p-4 pb-12 shadow-xl border border-gray-200 relative group cursor-pointer ${
                  idx === 1 ? 'md:-translate-y-8' : ''
                }`}
                style={{
                  transformOrigin: "top center",
                }}
              >
                {/* Tape Mockup */}
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-6 bg-white/40 backdrop-blur-sm shadow-sm opacity-60 z-10" style={{ transform: 'rotate(-2deg)' }}></div>
                
                {/* Image Placeholder mimicking classic polaroid aspect ratio */}
                <div className="aspect-square bg-gray-200 mb-4 overflow-hidden grayscale contrast-125 group-hover:grayscale-0 transition-all duration-500">
                  <Image 
                    src={t.image} 
                    alt={t.name} 
                    width={400} 
                    height={400} 
                    className="w-full h-full object-cover"
                  />
                </div>
                
                {/* Content */}
                <div className="text-center space-y-3 px-2">
                  <p className="font-hand text-xl text-gray-700 leading-snug">
                    "{t.text}"
                  </p>
                  <div>
                    <h4 className="font-bold text-saigon-dark tracking-wider text-sm uppercase">{t.name}</h4>
                    <p className="text-xs text-gray-500">{t.job}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
      </div>
    </section>
  );
}
