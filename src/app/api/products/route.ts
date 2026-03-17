import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import dbConnect from "@/lib/db";
import Product from "@/models/Product";

// Lấy toàn bộ danh sách sản phẩm (Guest cũng xem được)
export async function GET() {
  try {
    await dbConnect();
    const products = await Product.find({}).sort({ createdAt: -1 });
    return NextResponse.json(products, { status: 200 });
  } catch (error: any) {
    console.error("Fetch Products Error:", error);
    return NextResponse.json({ message: "Lỗi máy chủ khi tải Menu." }, { status: 500 });
  }
}

// Thêm sản phẩm mới (Chỉ dành cho Admin)
export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || (session.user as any)?.role !== "admin") {
      return NextResponse.json({ message: "Bạn không có quyền thực hiện thao tác này!" }, { status: 403 });
    }

    await dbConnect();
    const body = await req.json();
    const { name, description, price, imageUrl, category, isAvailable } = body;

    if (!name || !price) {
      return NextResponse.json({ message: "Tên và Giá là bắt buộc!" }, { status: 400 });
    }

    const newProduct = new Product({
      name,
      description,
      price: Number(price),
      imageUrl: imageUrl || "/images/coffee-cup-vintage.png",
      category: category || "Cà Phê",
      isAvailable: isAvailable ?? true
    });

    await newProduct.save();
    return NextResponse.json({ message: "Thêm món thành công!", product: newProduct }, { status: 201 });

  } catch (error: any) {
    console.error("Create Product Error:", error);
    return NextResponse.json({ message: "Lỗi khi thêm sản phẩm." }, { status: 500 });
  }
}
