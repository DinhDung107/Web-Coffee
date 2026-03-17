"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { CoffeeLoader } from "@/components/CoffeeLoader";
import { Plus, Trash2, Edit3, X } from "lucide-react";

interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  category: "Cà Phê" | "Trà" | "Bánh Mì" | "Ăn Vặt" | "Khác";
  isAvailable: boolean;
}

export default function AdminDashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();
  
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    imageUrl: "/images/coffee-cup-vintage.png",
    category: "Cà Phê",
    isAvailable: true
  });

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/");
    } else if (status === "authenticated") {
      if ((session.user as any)?.role !== "admin") {
         router.push("/");
      } else {
        fetchProducts();
      }
    }
  }, [status, router, session]);

  const fetchProducts = async () => {
    try {
      const res = await fetch("/api/products");
      if (res.ok) {
        const data = await res.json();
        setProducts(data);
      }
    } catch (error) {
      console.error("Lỗi lấy sản phẩm:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const url = editingId ? `/api/products/${editingId}` : "/api/products";
      const method = editingId ? "PUT" : "POST";
      
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, price: Number(formData.price) })
      });

      if (res.ok) {
        alert(editingId ? "✅ Sửa món thành công!" : "✅ Thêm món mới thành công!");
        setIsModalOpen(false);
        fetchProducts();
      } else {
        const data = await res.json();
        alert("❌ Lỗi: " + data.message);
      }
    } catch (error) {
      alert("❌ Lỗi mạng, không lưu được món!");
    }
  };

  const handleEdit = (product: Product) => {
    setFormData({
      name: product.name,
      description: product.description,
      price: product.price.toString(),
      imageUrl: product.imageUrl,
      category: product.category,
      isAvailable: product.isAvailable
    });
    setEditingId(product._id);
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Bạn có chắc chắn muốn xóa món này khỏi Menu vĩnh viễn không?")) return;
    try {
      const res = await fetch(`/api/products/${id}`, { method: "DELETE" });
      if (res.ok) {
        alert("✅ Xóa món thành công!");
        fetchProducts();
      } else {
        alert("❌ Lỗi xóa món!");
      }
    } catch (error) {
       alert("❌ Lỗi mạng khi xóa món!");
    }
  };

  const resetForm = () => {
    setFormData({
      name: "",
      description: "",
      price: "",
      imageUrl: "/images/coffee-cup-vintage.png",
      category: "Cà Phê",
      isAvailable: true
    });
    setEditingId(null);
  };

  if (loading || status === "loading") {
    return <div className="min-h-screen pt-24 bg-[#FCF8F2] flex items-center justify-center"><CoffeeLoader /></div>;
  }

  return (
    <div className="min-h-screen pt-28 pb-20 bg-[#FCF8F2]">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="flex justify-between items-center mb-8 border-b border-gray-200 pb-4">
          <div>
            <h1 className="text-4xl font-hand text-saigon-dark font-bold">Bàn Tính Quản Lý</h1>
            <p className="text-gray-500 font-medium">Khu vực mật của chủ quán Sài Gòn Xưa & Nay</p>
          </div>
          <button 
            onClick={() => { resetForm(); setIsModalOpen(true); }}
            className="bg-saigon-red hover:bg-red-700 text-white px-5 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-colors shadow-sm shadow-red-200"
          >
            <Plus size={20} />
            Đăng Món Mới
          </button>
        </div>

        {/* Dashboard Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center justify-center">
            <span className="text-4xl font-black text-gray-800">{products.length}</span>
            <span className="text-sm font-bold text-gray-400 uppercase mt-1">Tổng Món</span>
          </div>
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center justify-center">
            <span className="text-4xl font-black text-green-600">{products.filter(p => p.isAvailable).length}</span>
            <span className="text-sm font-bold text-gray-400 uppercase mt-1">Đang Bán</span>
          </div>
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center justify-center">
            <span className="text-4xl font-black text-yellow-500">{products.filter(p => p.category === 'Cà Phê').length}</span>
            <span className="text-sm font-bold text-gray-400 uppercase mt-1">Cà Phê</span>
          </div>
           <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center justify-center">
            <span className="text-4xl font-black text-blue-500">{products.filter(p => p.category === 'Trà' || p.category === 'Khác').length}</span>
            <span className="text-sm font-bold text-gray-400 uppercase mt-1">Nước Khác</span>
          </div>
        </div>

        {/* Product Table */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 text-gray-500 font-bold text-xs uppercase tracking-wider">
                  <th className="p-4 border-b border-gray-200">Hình ảnh</th>
                  <th className="p-4 border-b border-gray-200">Tên Món</th>
                  <th className="p-4 border-b border-gray-200">Danh Mục</th>
                  <th className="p-4 border-b border-gray-200">Giá Tiền</th>
                  <th className="p-4 border-b border-gray-200">Trạng Thái</th>
                  <th className="p-4 border-b border-gray-200 text-right">Thao Tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {products.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="p-8 text-center text-gray-500 italic">Quán chưa có món nào. Bấm Đăng Món Mới để thêm nghen!</td>
                  </tr>
                ) : (
                  products.map(product => (
                    <tr key={product._id} className="hover:bg-gray-50 transition-colors">
                      <td className="p-4">
                        <img src={product.imageUrl} alt={product.name} className="w-12 h-12 object-cover rounded-lg shadow-sm" />
                      </td>
                      <td className="p-4 font-bold text-gray-800">{product.name}</td>
                      <td className="p-4 text-sm text-gray-600">{product.category}</td>
                      <td className="p-4 font-medium text-saigon-red">{product.price.toLocaleString("vi-VN")}đ</td>
                      <td className="p-4">
                        <span className={`px-3 py-1 text-xs font-bold rounded-full ${product.isAvailable ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                          {product.isAvailable ? 'Đang bán' : 'Tạm hết'}
                        </span>
                      </td>
                      <td className="p-4 text-right">
                        <div className="flex justify-end gap-2">
                          <button onClick={() => handleEdit(product)} className="p-2 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors">
                            <Edit3 size={16} />
                          </button>
                          <button onClick={() => handleDelete(product._id)} className="p-2 text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors">
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Modal Thêm/Sửa */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden animate-fade-in-up">
            <div className="bg-saigon-red p-4 flex justify-between items-center">
              <h3 className="text-white font-bold text-lg">{editingId ? 'Chỉnh Sửa Món' : 'Đăng Món Mới'}</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-white/80 hover:text-white"><X size={24} /></button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Tên món</label>
                <input required type="text" name="name" value={formData.name} onChange={handleInputChange} className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-saigon-red outline-none" placeholder="Vd: Bạc xỉu đá..." />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Giá bán (VNĐ)</label>
                  <input required type="number" name="price" value={formData.price} onChange={handleInputChange} min="1000" step="1000" className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-saigon-red outline-none" placeholder="Vd: 25000" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Danh mục</label>
                  <select name="category" value={formData.category} onChange={handleInputChange} className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-saigon-red outline-none">
                    <option value="Cà Phê">Cà Phê</option>
                    <option value="Trà">Trà</option>
                    <option value="Bánh Mì">Bánh Mì</option>
                    <option value="Ăn Vặt">Ăn Vặt</option>
                    <option value="Khác">Nước Giải Khát Khác</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Đường dẫn hình (Link ảnh)</label>
                <input type="text" name="imageUrl" value={formData.imageUrl} onChange={handleInputChange} className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-saigon-red outline-none" placeholder="/images/..." />
                <p className="text-xs text-gray-400 mt-1 italic">Bạn có thể tự up ảnh lên Imgur rồi dán link đuôi .png/.jpg vào đây.</p>
              </div>
              
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Mô tả hấp dẫn (Không bắt buộc)</label>
                <textarea rows={2} name="description" value={formData.description} onChange={handleInputChange} className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-saigon-red outline-none" placeholder="Đậm vị, nguyên chất..."></textarea>
              </div>

              <div className="flex items-center gap-3 bg-green-50 p-3 rounded-xl border border-green-100">
                <input type="checkbox" id="isAvailable" name="isAvailable" checked={formData.isAvailable} onChange={handleInputChange} className="w-5 h-5 accent-green-600 rounded" />
                <label htmlFor="isAvailable" className="font-bold text-green-800 cursor-pointer">Bật tắt: Món Này Đang Có Bán</label>
              </div>

              <div className="pt-4 flex justify-end gap-3 border-t border-gray-100 mt-6">
                 <button type="button" onClick={() => setIsModalOpen(false)} className="px-5 py-2 text-gray-600 font-bold hover:bg-gray-100 rounded-xl transition-colors">Hủy Bỏ</button>
                 <button type="submit" className="px-6 py-2 bg-saigon-dark text-white font-bold hover:bg-black rounded-xl transition-colors shadow-md">
                   {editingId ? "Cập Nhật Món" : "Đăng Lên Menu"}
                 </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
