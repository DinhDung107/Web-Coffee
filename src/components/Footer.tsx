"use client";

import React from "react";
import { MapPin, Phone, AlarmClock, Facebook, Instagram } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer id="lien-he" className="bg-saigon-dark text-white pt-16 pb-8">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <span className="font-hand text-4xl font-bold text-saigon-yellow block mb-4">
              Sài Gòn Xưa & Nay
            </span>
            <p className="text-gray-400 mb-6">
              {t('footer.desc')}
            </p>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xl font-bold mb-4 inline-block">{t('footer.contact')}</h3>
            <ul className="space-y-4 text-gray-300">
              <li className="flex items-start">
                <MapPin size={20} className="text-pink-500 mr-3 mt-1 shrink-0" />
                <span dangerouslySetInnerHTML={{ __html: t('footer.address') }}></span>
              </li>
              <li className="flex items-center bg-gray-800/50 p-3 rounded-lg border border-gray-700/50">
                <Phone size={20} className="text-pink-500 mr-3 shrink-0" />
                <span className="font-bold text-white tracking-wider">{t('footer.phone')}</span>
              </li>
              <li className="flex items-center">
                <AlarmClock size={20} className="text-pink-500 mr-3 shrink-0" />
                <span className="font-bold text-green-400">{t('footer.hours')}</span>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-xl font-bold mb-4 inline-block">{t('footer.connect')}</h3>
            <p className="text-gray-400 mb-4">
              {t('footer.connectDesc')}
            </p>
            <div className="flex space-x-4">
              <a href="#" className="bg-gray-800 hover:bg-saigon-yellow hover:text-saigon-dark w-12 h-12 rounded-full flex items-center justify-center transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="bg-gray-800 hover:bg-saigon-yellow hover:text-saigon-dark w-12 h-12 rounded-full flex items-center justify-center transition-colors">
                <Instagram size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Footer Credit */}
        <div className="border-t border-gray-800 pt-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>{t('footer.credit')}</p>
          <p className="mt-2 md:mt-0 text-gray-600 text-right">
            {t('footer.design')}
          </p>
        </div>
      </div>
    </footer>
  );
}
