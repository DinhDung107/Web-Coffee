import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import dbConnect from "@/lib/db";
import Order from "@/models/Order";

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    await dbConnect();
    
    const body = await req.json();
    const { customerName, phone, address, items, totalPrice, note } = body;

    // Basic Validation
    if (!customerName || !phone || !address || !items || !items.length || !totalPrice) {
      return NextResponse.json(
        { message: "Vui lòng điền đầy đủ thông tin bắt buộc!" },
        { status: 400 }
      );
    }

    // Phone format validation (simple VN validation)
    const phoneRegex = /(84|0[3|5|7|8|9])+([0-9]{8})\b/g;
    if (!phoneRegex.test(phone)) {
      return NextResponse.json(
        { message: "Số điện thoại không hợp lệ, vui lòng kiểm tra lại." },
        { status: 400 }
      );
    }

    // Create Order with userId if logged in
    const newOrder = new Order({
      userId: (session?.user as any)?.id || null,
      customerName,
      phone,
      address,
      items,
      totalPrice,
      note,
    });

    await newOrder.save();

    return NextResponse.json(
      { message: "Đơn hàng của bạn đã chốt! Vui lòng đợi shipper gọi nghen.", orderId: newOrder._id },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("Order API Error:", error);
    return NextResponse.json(
      { message: "Internal server error", error: error.message },
      { status: 500 }
    );
  }
}
