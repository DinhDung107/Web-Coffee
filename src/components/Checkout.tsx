"use client";

import React, { useState } from 'react';
import { useCart } from '@/context/CartContext';
import { useSession } from "next-auth/react";
import { CoffeeLoader } from "../components/CoffeeLoader";

type Region = 'noi_thanh' | 'ngoai_thanh' | 'khu_vuc_xa';
type PaymentMethod = 'cod' | 'bank' | 'momo';

const SHIPPING_FEES: Record<Region, number> = {
  noi_thanh: 15000,
  ngoai_thanh: 30000,
  khu_vuc_xa: 50000,
};

const REGION_LABELS: Record<Region, string> = {
  noi_thanh: 'Nội thành (Q1, 3, 5, 10, Phú Nhuận...)',
  ngoai_thanh: 'Ngoại thành (Q7, 12, Bình Tân, Thủ Đức...)',
  khu_vuc_xa: 'Khu vực xa (Hóc Môn, Bình Chánh, Củ Chi...)',
};

export default function Checkout() {
  const { cart, totalPrice, clearCart } = useCart();
  const { data: session } = useSession();
  const [region, setRegion] = useState<Region>('noi_thanh');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cod');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error', message: string } | null>(null);

  // Giá sản phẩm: Từ giỏ hàng
  const itemsPrice = totalPrice;
  const shippingFee = SHIPPING_FEES[region];
  const finalTotal = itemsPrice + shippingFee;

  const handleOrder = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFeedback(null);

    if (cart.length === 0) {
      setFeedback({ type: 'error', message: "Giỏ hàng của bạn đang trống. Hãy chọn món trước khi đặt hàng nhé!" });
      return;
    }

    setIsSubmitting(true);

    const formData = new FormData(e.currentTarget);
    const customerName = formData.get("customerName");
    const phone = formData.get("phone");
    const address = formData.get("address");
    const note = formData.get("note");

    const orderData = {
      customerName,
      phone,
      address,
      note: `${note || ''} (Khu vực: ${REGION_LABELS[region]}, Phương thức: ${paymentMethod})`,
      items: cart,
      totalPrice: finalTotal,
    };

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderData)
      });
      
      const data = await res.json();
      
      if (!res.ok) {
        throw new Error(data.message || "Đã xảy ra lỗi khi đặt hàng.");
      }

      setFeedback({ type: 'success', message: data.message });
      alert(`Xác nhận đặt hàng thành công!\nTổng tiền: ${finalTotal.toLocaleString('vi-VN')}đ\nPhương thức: ${
        paymentMethod === 'cod' ? 'Tiền mặt (COD)' : paymentMethod === 'bank' ? 'Chuyển khoản Ngân hàng' : 'MoMo'
      }`);
      clearCart();
      (e.target as HTMLFormElement).reset();
    } catch (err: any) {
      setFeedback({ type: 'error', message: err.message });
      alert(`Lỗi rùi: ${err.message}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="dat-hang" className="py-20 bg-gray-50 flex justify-center items-center px-4 w-full relative">
      <div className="bg-white w-full max-w-2xl rounded-[2rem] shadow-2xl overflow-hidden border border-gray-100 p-6 md:p-10 relative">
        {isSubmitting && (
           <div className="absolute inset-0 bg-white/80 backdrop-blur-sm z-50 flex items-center justify-center rounded-[2rem]">
             <CoffeeLoader />
           </div>
        )}
        
        {/* Header */}
        <h2 className="text-3xl md:text-4xl font-extrabold text-[#1D3557] mb-8 text-center uppercase tracking-wide">
          Thanh Toán
        </h2>

        <form onSubmit={handleOrder}>
          {/* Thông tin khách hàng */}
          <div className="mb-8 border border-gray-100 rounded-2xl p-5 bg-white shadow-sm">
             <h3 className="text-lg font-bold text-[#1D3557] mb-4 border-b-2 border-gray-100 pb-2 flex items-center gap-2">
              <span>👤</span> 1. Thông tin giao hàng
            </h3>
            <div className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Tên của bạn</label>
                  <input name="customerName" defaultValue={session?.user?.name || ""} required type="text" placeholder="Nguyễn Văn A" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#E63946] focus:border-transparent outline-none transition-all" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Số điện thoại</label>
                  <input name="phone" defaultValue={(session?.user as any)?.phone || ""} required type="tel" placeholder="0909 123 456" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#E63946] focus:border-transparent outline-none transition-all" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Địa chỉ (Hẻm, số nhà, đường)</label>
                <input name="address" defaultValue={(session?.user as any)?.address || ""} required type="text" placeholder="Số 123 Đường Nam Kỳ Khởi Nghĩa..." className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#E63946] focus:border-transparent outline-none transition-all" />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Ghi chú thêm (Không bắt buộc)</label>
                <input name="note" type="text" placeholder="Đá để riêng, ít ngọt..." className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#E63946] focus:border-transparent outline-none transition-all" />
              </div>
            </div>
          </div>

          {/* Order Info */}
          <div className="mb-8">
            <h3 className="text-lg font-bold text-[#1D3557] mb-4 border-b-2 border-gray-100 pb-2 flex items-center gap-2">
              <span>☕</span> 2. Thông tin sản phẩm
            </h3>
            <div className="flex justify-between items-center text-gray-700 bg-gray-50 p-4 rounded-xl border border-gray-100">
              <span className="font-medium">Giá sản phẩm (Tạm tính)</span>
              <span className="font-bold text-lg">{itemsPrice.toLocaleString('vi-VN')}đ</span>
            </div>
          </div>

          {/* Shipping Region */}
          <div className="mb-8">
             <h3 className="text-lg font-bold text-[#1D3557] mb-4 border-b-2 border-gray-100 pb-2 flex items-center gap-2">
              <span>🛵</span> 3. Chọn khu vực giao hàng
            </h3>
            <div className="relative">
              <select 
                className="w-full p-4 pl-5 pr-10 rounded-xl border-2 border-gray-200 focus:outline-none focus:ring-4 focus:ring-[#E63946]/20 focus:border-[#E63946] text-gray-800 bg-white font-medium appearance-none cursor-pointer transition-all"
                value={region}
                onChange={(e) => setRegion(e.target.value as Region)}
              >
                {Object.entries(REGION_LABELS).map(([key, label]) => (
                  <option key={key} value={key} className="font-medium">
                    {label} - Phí: {SHIPPING_FEES[key as Region].toLocaleString('vi-VN')}đ
                  </option>
                ))}
              </select>
              {/* Custom Arrow for select */}
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500">
                <svg className="fill-current h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
              </div>
            </div>
          </div>

          {/* Payment Methods */}
          <div className="mb-8">
             <h3 className="text-lg font-bold text-[#1D3557] mb-4 border-b-2 border-gray-100 pb-2 flex items-center gap-2">
              <span>💳</span> 4. Phương thức thanh toán
            </h3>
            
            {/* Button Group */}
            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <button
                type="button"
                onClick={() => setPaymentMethod('cod')}
                className={`flex-1 py-3 px-4 rounded-xl font-bold transition-all duration-300 border-2 ${
                  paymentMethod === 'cod' 
                    ? 'bg-[#E63946] border-[#E63946] text-white shadow-md scale-[1.02]' 
                    : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
                }`}
              >
                💵 Tiền mặt
              </button>
              <button
                type="button"
                onClick={() => setPaymentMethod('bank')}
                className={`flex-1 py-3 px-4 rounded-xl font-bold transition-all duration-300 border-2 ${
                  paymentMethod === 'bank' 
                    ? 'bg-[#E63946] border-[#E63946] text-white shadow-md scale-[1.02]' 
                    : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
                }`}
              >
                🏦 Ngân hàng
              </button>
              <button
                type="button"
                onClick={() => setPaymentMethod('momo')}
                className={`flex-1 py-3 px-4 rounded-xl font-bold transition-all duration-300 border-2 ${
                  paymentMethod === 'momo' 
                    ? 'bg-[#E63946] border-[#E63946] text-white shadow-md scale-[1.02]' 
                    : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
                }`}
              >
                💗 MoMo
              </button>
            </div>

            {/* Conditional Content */}
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 min-h-[160px] flex items-center justify-center text-center">
              {paymentMethod === 'cod' && (
                <div className="text-[#1D3557] font-medium animate-fadeIn">
                  <span className="text-4xl block mb-3">🚚</span>
                  Vui lòng thanh toán <strong className="text-[#E63946]">{finalTotal.toLocaleString('vi-VN')}đ</strong> cho shipper khi nhận hàng.
                </div>
              )}
              
              {paymentMethod === 'bank' && (
                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 text-center sm:text-left animate-fadeIn">
                  <div className="w-28 h-28 bg-white rounded-xl flex items-center justify-center shrink-0 border-2 border-dashed border-gray-300 shadow-sm relative overflow-hidden">
                    <div className="absolute inset-0 bg-blue-50/50"></div>
                    <span className="text-xs text-[#1D3557] font-extrabold rotate-[-15deg] z-10 opacity-70">QR MẪU</span>
                  </div>
                  <div>
                    <p className="font-bold text-[#1D3557] mb-1">TMCP Ngoại Thương (Vietcombank)</p>
                    <p className="text-gray-700 mb-1">STK: <strong className="text-xl text-[#E63946]">0123456789</strong></p>
                    <p className="text-gray-700 mb-2">Chủ T.Khoản: <strong>NGUYEN VAN A</strong></p>
                    <p className="text-xs text-gray-500 bg-gray-200 inline-block px-3 py-1 rounded-full">Nội dung CK: Tên + SĐT của bạn</p>
                  </div>
                </div>
              )}

              {paymentMethod === 'momo' && (
                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 text-center sm:text-left animate-fadeIn">
                  <div className="w-28 h-28 bg-[#a50064] rounded-xl flex items-center justify-center shrink-0 border-4 border-[#ffbce5] shadow-lg">
                     <span className="text-white font-black text-lg tracking-wider">MoMo</span>
                  </div>
                  <div>
                    <p className="font-bold text-[#a50064] text-lg mb-1">Chuyển tiền qua Ví MoMo</p>
                    <p className="text-gray-700 mb-1">SĐT: <strong className="text-xl text-[#a50064]">0909 123 456</strong></p>
                    <p className="text-gray-700 mb-2">Người nhận: <strong>NGUYEN VAN A</strong></p>
                    <p className="text-xs text-gray-500 bg-gray-200 inline-block px-3 py-1 rounded-full">Ghi chú: Thanh toán Cà phê Sài Gòn</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {feedback && (
            <div className={`mb-6 p-4 rounded-xl text-sm font-medium ${feedback.type === 'error' ? 'bg-red-100 text-red-700 border border-red-200' : 'bg-green-100 text-green-800 border border-green-200'}`}>
              {feedback.type === 'error' ? '❌ ' : '✅ '}{feedback.message}
            </div>
          )}

          {/* Total & Action */}
          <div className="mt-8 pt-6 border-t-2 border-dashed border-gray-200">
             <div className="flex justify-between items-end mb-8">
               <span className="text-xl font-bold text-gray-600 uppercase tracking-widest">Tổng cộng</span>
               <span className="text-4xl font-black text-[#E63946]">{finalTotal.toLocaleString('vi-VN')} đ</span>
             </div>

             <button 
               type="submit"
               disabled={isSubmitting || cart.length === 0}
               className="w-full bg-[#E63946] hover:bg-[#c02d3c] disabled:opacity-50 disabled:cursor-not-allowed text-white text-xl font-bold py-5 rounded-[1.2rem] shadow-xl hover:shadow-2xl transition-all duration-300 active:scale-[0.98] transform flex justify-center items-center gap-3 uppercase tracking-wider relative overflow-hidden group"
             >
               <span>{isSubmitting ? 'Đang xử lý...' : cart.length === 0 ? 'Chưa có món nào' : 'Xác nhận đặt hàng'}</span>
               {!isSubmitting && cart.length > 0 && <svg className="w-6 h-6 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>}
             </button>
          </div>
        </form>

      </div>
    </section>
  );
}
