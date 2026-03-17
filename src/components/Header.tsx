"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { ShoppingBag, User, LogOut, History, Settings } from "lucide-react";
import { useSession, signOut } from "next-auth/react";
import { useCart } from "@/context/CartContext";
import { useLanguage } from "@/context/LanguageContext";
import CartSidebar from "./CartSidebar";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { totalItems } = useCart();
  const { data: session } = useSession();
  const { t, language, setLanguage } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header className={`fixed top-0 w-full z-40 transition-all duration-300 ${isScrolled ? 'h-[72px] bg-white shadow-md' : 'h-24 bg-transparent'}`}>
        <div className="container mx-auto px-4 h-full flex items-center justify-between">
          {/* Logo */}
          <div className={`font-hand font-bold transition-all duration-300 ${isScrolled ? 'text-2xl text-saigon-red' : 'text-3xl text-saigon-red drop-shadow-md pb-1'}`}>
            <Link href="/">
              Sài Gòn Xưa & Nay
            </Link>
          </div>
          
          <nav className="hidden md:flex gap-6 items-center">
            <Link href="/" className={`font-bold transition-colors ${isScrolled ? 'text-saigon-dark hover:text-saigon-red' : 'text-white hover:text-saigon-yellow drop-shadow-md'}`}>{t('header.home')}</Link>
            <Link href="#tin-tuc" className={`font-bold transition-colors ${isScrolled ? 'text-saigon-dark hover:text-saigon-red' : 'text-white hover:text-saigon-yellow drop-shadow-md'}`}>{t('header.news')}</Link>
            <Link href="#menu" className={`font-bold transition-colors ${isScrolled ? 'text-saigon-dark hover:text-saigon-red' : 'text-white hover:text-saigon-yellow drop-shadow-md'}`}>{t('header.menu')}</Link>
            <Link href="#dat-hang" className={`font-bold transition-colors ${isScrolled ? 'text-saigon-dark hover:text-saigon-red' : 'text-white hover:text-saigon-yellow drop-shadow-md'}`}>{t('header.order')}</Link>
            <Link href="#lien-he" className={`font-bold transition-colors ${isScrolled ? 'text-saigon-dark hover:text-saigon-red' : 'text-white hover:text-saigon-yellow drop-shadow-md'}`}>{t('header.contact')}</Link>
          </nav>
          
          <div className="flex items-center gap-4">
            {/* Language Switcher */}
            <div className={`flex items-center gap-1.5 text-sm font-bold ${isScrolled ? 'text-gray-400' : 'text-white/60 drop-shadow-md'}`}>
              <button 
                onClick={() => setLanguage('vi')} 
                className={`transition-colors hover:text-saigon-red ${language === 'vi' ? (isScrolled ? 'text-saigon-red' : 'text-saigon-yellow') : ''}`}
              >
                VI
              </button>
              <span>|</span>
              <button 
                onClick={() => setLanguage('en')} 
                className={`transition-colors hover:text-saigon-red ${language === 'en' ? (isScrolled ? 'text-saigon-red' : 'text-saigon-yellow') : ''}`}
              >
                EN
              </button>
            </div>

            {/* User Auth */}
            {session ? (
              <div className="flex items-center gap-2 group relative">
                <div className={`flex items-center gap-2 cursor-pointer rounded-full py-1.5 px-3 border transition-colors ${isScrolled ? 'bg-gray-50 hover:bg-gray-100 border-gray-200 text-saigon-dark' : 'bg-white/20 hover:bg-white/30 border-white/30 text-white backdrop-blur-sm'}`}>
                  <User size={18} />
                  <span className="hidden sm:inline font-bold text-sm max-w-[100px] truncate">{session.user?.name}</span>
                </div>
                
                {/* Dropdown Logout & History */}
                <div className="absolute right-0 top-full pt-2 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
                  <div className="bg-white border border-gray-100 shadow-xl rounded-xl p-2 pointer-events-none group-hover:pointer-events-auto">
                    <div className="px-3 py-2 text-xs font-bold text-gray-400 uppercase tracking-wider mb-1 border-b border-gray-100">
                      { (session.user as any)?.role === 'admin' ? t('header.admin') : t('header.customer') }
                    </div>
                  
                  { (session.user as any)?.role === 'admin' && (
                    <Link 
                      href="/dashboard"
                      className="w-full flex items-center gap-2 text-left px-3 py-2.5 text-sm text-saigon-red hover:bg-yellow-50 rounded-lg font-bold transition-colors mb-1"
                    >
                      <Settings size={16} />
                      {t('header.dashboard')}
                    </Link>
                  )}

                  <Link 
                    href="/history"
                    className="w-full flex items-center gap-2 text-left px-3 py-2.5 text-sm text-saigon-dark hover:bg-yellow-50 hover:text-saigon-red rounded-lg font-medium transition-colors mb-1"
                  >
                    <History size={16} />
                    {t('header.history')}
                  </Link>

                  <button 
                    onClick={() => signOut()}
                    className="w-full flex items-center gap-2 text-left px-3 py-2.5 text-sm text-red-600 hover:bg-red-50 rounded-lg font-medium transition-colors"
                  >
                    <LogOut size={16} />
                    {t('header.logout')}
                  </button>
                  </div>
                </div>
              </div>
            ) : (
              <Link href="/login" className={`flex items-center gap-2 font-bold text-sm transition-colors border rounded-full px-3 py-1.5 ${isScrolled ? 'text-saigon-dark hover:text-saigon-red border-gray-200 hover:bg-gray-50' : 'text-white border-white/30 hover:bg-white/30 backdrop-blur-sm'}`}>
                <User size={18} />
                <span className="hidden sm:inline">{t('header.customer')}</span>
              </Link>
            )}

            {/* Cart Button */}
            <button 
              onClick={() => setIsCartOpen(true)}
              className={`relative p-2 transition-colors rounded-full border ${isScrolled ? 'text-saigon-dark hover:text-saigon-red bg-gray-50 hover:bg-gray-100 border-gray-200' : 'text-white hover:text-white bg-white/20 hover:bg-white/30 border-white/30 backdrop-blur-sm shadow-md'}`}
            >
              <ShoppingBag size={20} />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-saigon-red text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full animate-bounce">
                  {totalItems}
                </span>
              )}
            </button>

            {/* Legacy CALL TO ACTION (optional, hidden on mobile to save space) */}
            <a href="#dat-hang" className="hidden lg:inline-block bg-saigon-red hover:bg-red-700 text-white px-5 py-2 rounded-full font-bold transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5 whitespace-nowrap">
              {t('header.callToAction')}
            </a>
          </div>
        </div>
      </header>

      <CartSidebar isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}
