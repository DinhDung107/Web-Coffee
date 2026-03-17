"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

// Cấu trúc một món trong giỏ (Cart Item)
export interface ICartItem {
  id: string; // Tên món hoặc ID dùng để phân biệt
  name: string;
  price: number;
  quantity: number;
}

// Cấu trúc Data của cái "Giỏ" (Cart Context State)
interface CartContextType {
  cart: ICartItem[];
  addToCart: (item: ICartItem) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, delta: number) => void;
  clearCart: () => void;
  totalItems: number; // Tổng số ly nước/ổ bánh mì trong giỏ
  totalPrice: number; // Tổng lúa phải trả
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cart, setCart] = useState<ICartItem[]>([]);
  const [isInitialized, setIsInitialized] = useState(false);

  // Hook 1: Vừa vô quán (mở web) là mò kiếm cái giỏ cũ trong túi quần (localStorage)
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem('saigon-coffee-cart');
      if (savedCart) {
        setCart(JSON.parse(savedCart));
      }
    } catch (error) {
      console.error("Lỗi đọc giỏ hàng cũ:", error);
    }
    setIsInitialized(true);
  }, []);

  // Hook 2: Hễ bỏ thêm/bớt đồ trong giỏ là lập tức cất vô túi (save to localStorage)
  useEffect(() => {
    if (isInitialized) {
      localStorage.setItem('saigon-coffee-cart', JSON.stringify(cart));
    }
  }, [cart, isInitialized]);

  // Thêm 1 ly/1 món vô giỏ
  const addToCart = (newItem: ICartItem) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === newItem.id);
      if (existingItem) {
        // Đã mua rồi thì tăng số lượng lên (như: Cho anh 1 ly nữa!)
        return prevCart.map((item) =>
          item.id === newItem.id
            ? { ...item, quantity: item.quantity + newItem.quantity }
            : item
        );
      }
      // Khách mới kêu món lần đầu
      return [...prevCart, newItem];
    });
  };

  // Tăng hoặc giảm số lượng món (bấm nút +/-)
  const updateQuantity = (id: string, delta: number) => {
    setCart((prevCart) => {
      return prevCart.map((item) => {
        if (item.id === id) {
          const newQty = item.quantity + delta;
          // Nếu giảm xuống dưới 1 (tức là = 0) thì báo xoá, phần xoá sẽ handle riêng hoặc ở đây
          return { ...item, quantity: Math.max(1, newQty) }; 
        }
        return item;
      });
    });
  };

  // Khách búng tay bảo "Dẹp món này đi em ơi!"
  const removeFromCart = (id: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  // Tính tiền xong, dọn bàn sạch sẽ
  const clearCart = () => {
    setCart([]);
  };

  // Tính nhẩm sương sương giỏ hàng
  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
  const totalPrice = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

// Hook xịn để lấy xài giỏ hàng ở bất cứ đâu (Component nào muốn xài cứ réo tên nó)
export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('Ê bồ, xài useCart mà chưa bọc CartProvider rồi kìa! Coi lại file layout.tsx nha.');
  }
  return context;
};
