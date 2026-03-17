import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import dbConnect from "@/lib/db";
import Product from "@/models/Product";
import mongoose from "mongoose";

// Cập nhật Sản phẩm (Chỉ dành cho Admin)
export async function PUT(req: Request, { params }: any) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || (session.user as any)?.role !== "admin") {
      return NextResponse.json({ message: "Vô danh tiểu tốt không được phép sửa menu!" }, { status: 403 });
    }

    await dbConnect();
    const resolvedParams = await params;
    const { id } = resolvedParams;

    const body = await req.json();
    
    // Tìm và update trực tiếp
    const updatedProduct = await Product.findByIdAndUpdate(
      new mongoose.Types.ObjectId(id),
      { $set: body },
      { new: true, runValidators: true }
    );

    if (!updatedProduct) {
      return NextResponse.json({ message: "Không tìm thấy món nước này trong Quán!" }, { status: 404 });
    }

    return NextResponse.json({ message: "Sửa menu rẹt rẹt thành công!", product: updatedProduct }, { status: 200 });
  } catch (error: any) {
    console.error("Update Product Error:", error);
    return NextResponse.json({ message: "Lỗi máy chủ khi sửa món." }, { status: 500 });
  }
}

// Xóa Sản phẩm (Chỉ dành cho Admin)
export async function DELETE(req: Request, { params }: any) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || (session.user as any)?.role !== "admin") {
      return NextResponse.json({ message: "Khoan! Bạn không có quyền xóa món khỏi Menu!" }, { status: 403 });
    }

    await dbConnect();
    const resolvedParams = await params;
    const { id } = resolvedParams;

    const deletedProduct = await Product.findByIdAndDelete(new mongoose.Types.ObjectId(id));

    if (!deletedProduct) {
      return NextResponse.json({ message: "Món này đã lặn mất tăm từ trước rồi." }, { status: 404 });
    }

    return NextResponse.json({ message: "Đã gạch tên món này khỏi bảng hiệu!" }, { status: 200 });
  } catch (error: any) {
    console.error("Delete Product Error:", error);
    return NextResponse.json({ message: "Lỗi dọn dẹp Menu." }, { status: 500 });
  }
}
