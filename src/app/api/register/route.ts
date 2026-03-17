import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import dbConnect from "@/lib/db";
import User from "@/models/User";

export async function POST(req: Request) {
  try {
    const { name, email, password, phone, address } = await req.json();

    if (!name || !email || !password) {
      return NextResponse.json({ message: "Vui lòng nhập đủ thông tin (Tên, Email, Mật khẩu)." }, { status: 400 });
    }

    await dbConnect();

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return NextResponse.json({ message: "Email này đã được đăng ký rồi bạn hiền!" }, { status: 400 });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await User.create({
      name,
      email,
      password: hashedPassword,
      phone,
      address
    });

    return NextResponse.json({ message: "Đăng ký thành công! Bạn có thể đăng nhập ngay." }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ message: "Có lỗi xảy ra: " + error.message }, { status: 500 });
  }
}
