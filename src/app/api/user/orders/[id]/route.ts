import mongoose from "mongoose";
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import dbConnect from "@/lib/db";
import Order from "@/models/Order";

// Hủy 1 đơn hàng cụ thể
export async function PATCH(req: Request, { params }: any) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user || !(session.user as any).id) {
      return NextResponse.json({ message: "Vui lòng đăng nhập." }, { status: 401 });
    }

    await dbConnect();
    
    // Khuyến nghị mới nhất của Next 14/15 là phải đợi (await) params
    const resolvedParams = await params;
    const { id } = resolvedParams;

    // Lấy thông tin session an toàn
    const userId = (session.user as any)?.id;
    if (!userId) {
      return NextResponse.json({ message: "Phiên đăng nhập không hợp lệ." }, { status: 401 });
    }

    // Tìm đơn đúng ID và đúng quyền sở hữu của user
    const order = await Order.findOne({ 
      _id: new mongoose.Types.ObjectId(id), 
      userId: userId 
    });

    if (!order) {
      console.error(`Order NotFound: ID=${id}, User=${userId}`);
      return NextResponse.json({ message: "Không tìm thấy đơn hoặc bạn không có quyền xía vô đơn người khác!" }, { status: 404 });
    }

    if (order.status !== "Pending") {
      return NextResponse.json({ message: "Quán đang làm hoặc shipper đã đi giao rồi, không dền trứ (hủy) được nữa bạn ơi!" }, { status: 400 });
    }

    order.status = "Cancelled";
    await order.save();

    return NextResponse.json({ message: "Hủy đơn cái rẹt! Cần gì khác thì lên order lại nhe.", order }, { status: 200 });
  } catch (error: any) {
    console.error("Cancel Order Error:", error);
    return NextResponse.json({ message: "Có lỗi khi hủy đơn." }, { status: 500 });
  }
}
