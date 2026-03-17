"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

export default function Story() {
  const { t } = useLanguage();
  return (
    <section className="py-24 bg-[#f4ebd0] relative overflow-hidden border-y-4 border-dashed border-gray-300">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="flex flex-col md:flex-row items-center gap-12">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full md:w-1/2 relative"
          >
            {/* Vintage styling overlay on image */}
            <div className="relative aspect-square md:aspect-[4/5] rounded-sm overflow-hidden shadow-2xl sepia-[.3] contrast-125">
              <Image 
                src="/images/story.png" 
                alt="Câu chuyện cà phê vợt Sài Gòn" 
                fill 
                className="object-cover"
              />
              <div className="absolute inset-0 border-[16px] border-white/10 mix-blend-overlay rounded-sm"></div>
            </div>
            
            {/* Decorative text */}
            <div className="absolute -bottom-6 -right-6 md:-right-12 bg-white p-4 pb-8 transform rotate-6 shadow-xl w-48 border border-gray-200 hidden sm:block">
              <span className="font-hand text-2xl text-saigon-dark block text-center border-b border-gray-300 pb-2 mb-2">{t('story.decoration1')}</span>
              <p className="text-xs text-gray-500 font-sans leading-relaxed">{t('story.decoration2')}</p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full md:w-1/2 space-y-6"
          >
            <h2 className="text-sm font-bold tracking-widest text-saigon-red uppercase">{t('story.badge')}</h2>
            <h3 className="text-4xl md:text-5xl font-hand font-bold text-saigon-dark leading-tight">
              {t('story.titleLine1')} <br/> {t('story.titleLine2')}
            </h3>
            
            <div className="space-y-4 text-gray-700 text-lg leading-relaxed relative">
              {/* Decorative quote mark */}
              <span className="absolute -top-8 -left-8 text-8xl text-saigon-yellow/30 font-hand">"</span>
              
              <p>
                {t('story.p1')}
              </p>
              <p>
                {t('story.p2')}
              </p>
              <p>
                {t('story.p3')}
              </p>
            </div>
            
            <div className="pt-4">
              <span className="inline-block border-b-2 border-saigon-red pb-1 font-bold text-saigon-dark hover:text-saigon-red transition-colors cursor-pointer">
                {t('story.readMore')}
              </span>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
