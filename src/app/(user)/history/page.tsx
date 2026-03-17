"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { CoffeeLoader } from "@/components/CoffeeLoader";
import { motion } from "framer-motion";

interface OrderItem {
  name: string;
  quantity: number;
  price: number;
  _id: string;
}

interface Order {
  _id: string;
  customerName: string;
  phone: string;
  address: string;
  items: OrderItem[];
  totalPrice: number;
  note?: string;
  status: "Pending" | "Delivered" | "Cancelled";
  createdAt: string;
}

export default function HistoryPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [cancellingId, setCancellingId] = useState<string | null>(null);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    } else if (status === "authenticated") {
      fetchOrders();
    }
  }, [status, router]);

  const fetchOrders = async () => {
    try {
      const res = await fetch("/api/user/orders");
      if (res.ok) {
        const data = await res.json();
        setOrders(data);
      }
    } catch (error) {
      console.error("Lỗi lấy lịch sử đơn:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleCancelOrder = async (orderId: string) => {
    if (!confirm("Bạn có chắc chắn muốn hủy đơn này không?")) return;
    
    setCancellingId(orderId);
    try {
      const res = await fetch(`/api/user/orders/${orderId}`, {
        method: "PATCH",
      });
      const data = await res.json();
      
      if (res.ok) {
        alert("✅ " + data.message);
        // Cập nhật lại list thay vì fetch lại cho mượt
        setOrders(orders.map(o => o._id === orderId ? { ...o, status: "Cancelled" } : o));
      } else {
        alert("❌ " + data.message);
      }
    } catch (error) {
      alert("❌ Lỗi mạng, không hủy được rồi bạn ơi!");
    } finally {
      setCancellingId(null);
    }
  };

  const formatMoney = (amount: number) => amount.toLocaleString("vi-VN") + "đ";

  if (loading || status === "loading") {
    return (
      <div className="min-h-screen pt-24 bg-[#FCF8F2] flex items-center justify-center">
        <CoffeeLoader />
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-28 pb-20 bg-[#FCF8F2] relative overflow-hidden">
      {/* Texture nền giấy cũ */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: "url('/images/paper-texture.png')" }}></div>

      <div className="container mx-auto px-4 max-w-4xl relative z-10">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-hand font-bold text-saigon-red mb-4 tracking-wider">
            Sổ Ghi Ơn Khách
          </h1>
          <p className="text-gray-600 font-medium">
            Phải có khách thương thì quán mới sống lay lắt được tới ngày nay. Dưới đây là những món bạn từng gọi:
          </p>
        </motion.div>

        {orders.length === 0 ? (
          <div className="bg-white rounded-xl shadow-md p-10 text-center border-2 border-dashed border-gray-300">
            <span className="text-4xl mb-4 block">📜</span>
            <p className="text-gray-500 font-medium">Sổ còn trắng tinh. Bạn hiền chưa mua mở hàng ly nào trơn á!</p>
            <button onClick={() => router.push("/#menu")} className="mt-6 bg-saigon-red text-white px-6 py-2 rounded-full font-bold hover:bg-red-700 transition-colors shadow-sm">
              Xem Thực Đơn
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <motion.div 
                key={order._id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className={`bg-white rounded-2xl shadow-sm border p-6 relative overflow-hidden transition-all ${
                  order.status === "Cancelled" ? "border-gray-200 opacity-75" : "border-saigon-yellow/30 hover:shadow-md"
                }`}
              >
                {/* Dấu Stamp Vintage mờ góc phải */}
                <div className="absolute -right-8 -bottom-8 opacity-5 transform rotate-[-15deg] pointer-events-none">
                  <span className="text-9xl font-hand font-bold text-saigon-dark">SG</span>
                </div>

                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4 border-b border-gray-100 pb-4">
                  <div>
                    <h3 className="font-bold text-lg text-saigon-dark">Mã bill: <span className="text-gray-500 font-mono text-sm">#{order._id.slice(-6).toUpperCase()}</span></h3>
                    <p className="text-sm text-gray-500 mt-1">🕒 {new Date(order.createdAt).toLocaleString("vi-VN")}</p>
                  </div>
                  
                  {/* Trạng thái Badge */}
                  <div className="flex items-center gap-3">
                    {order.status === "Pending" && <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide border border-yellow-200">Đang pha chế ⏳</span>}
                    {order.status === "Delivered" && <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide border border-green-200">Đã giao nắp gập ✔️</span>}
                    {order.status === "Cancelled" && <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide border border-gray-200">Bị hủy chê ✖️</span>}
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6 relative z-10">
                  {/* Cột Chi Tiết Món */}
                  <div>
                    <h4 className="text-sm font-bold text-gray-400 mb-2 uppercase tracking-wider">Món Đã Kêu</h4>
                    <ul className="space-y-2">
                      {order.items.map((item, idx) => (
                        <li key={idx} className="flex justify-between items-center text-sm">
                          <span className="font-medium text-gray-800">
                            <span className="text-saigon-red font-bold mr-1">{item.quantity}x</span> {item.name}
                          </span>
                          <span className="text-gray-500">{formatMoney(item.price * item.quantity)}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-4 pt-3 border-t border-dashed border-gray-200 flex justify-between items-center">
                      <span className="font-bold text-gray-700">Tổng thiệt hại:</span>
                      <span className="font-bold text-saigon-red text-lg">{formatMoney(order.totalPrice)}</span>
                    </div>
                  </div>

                  {/* Cột Giao Hàng & Hành động */}
                  <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 flex flex-col justify-between">
                    <div>
                      <h4 className="text-sm font-bold text-gray-400 mb-2 uppercase tracking-wider">Giao Tới</h4>
                      <p className="text-sm font-medium text-gray-800 mb-1">👤 {order.customerName} - 📞 {order.phone}</p>
                      <p className="text-sm text-gray-600 line-clamp-2">📍 {order.address}</p>
                      {order.note && <p className="text-sm text-yellow-700 mt-2 bg-yellow-50 p-2 rounded-lg italic border border-yellow-100">📝 Lời nhắn: {order.note}</p>}
                    </div>

                    {/* Nút Hủy Đơn */}
                    {order.status === "Pending" && (
                      <div className="mt-4 pt-4 border-t border-gray-200 text-right">
                        <button 
                          onClick={() => handleCancelOrder(order._id)}
                          disabled={cancellingId === order._id}
                          className="text-sm text-red-600 hover:text-white border border-red-600 hover:bg-red-600 font-bold py-1.5 px-4 rounded-lg transition-colors disabled:opacity-50"
                        >
                          {cancellingId === order._id ? "Đang hủy..." : "Hủy Đơn Này lẹ!"}
                        </button>
                      </div>
                    )}
                  </div>
                </div>

              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
