import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import dbConnect from "@/lib/db";
import Order from "@/models/Order";

// Xem toàn bộ lịch sử đơn
export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user || !(session.user as any).id) {
      return NextResponse.json({ message: "Vui lòng đăng nhập để xem lịch sử." }, { status: 401 });
    }

    await dbConnect();

    const orders = await Order.find({ userId: (session.user as any).id }).sort({ createdAt: -1 });
    return NextResponse.json(orders, { status: 200 });
  } catch (error: any) {
    console.error("Fetch Orders Error:", error);
    return NextResponse.json({ message: "Lỗi máy chủ." }, { status: 500 });
  }
}
