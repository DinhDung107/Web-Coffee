import NextAuth, { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import dbConnect from "@/lib/db";
import User from "@/models/User";

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Tài khoản",
      credentials: {
        email: { label: "Email", type: "email", placeholder: "anhba@saigon.com" },
        password: { label: "Mật khẩu", type: "password" }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error("Vui lòng nhập Email và Mật khẩu.");
        }

        await dbConnect();
        
        const user = await User.findOne({ email: credentials.email });
        if (!user || !user.password) {
          throw new Error("Tài khoản chưa tồn tại hoặc sai thông tin!");
        }

        const isPasswordCorrect = await bcrypt.compare(credentials.password, user.password);
        if (!isPasswordCorrect) {
          throw new Error("Mật khẩu hổng đúng rồi, nhớ kỹ lại xem?");
        }

        return {
          id: user._id.toString(),
          name: user.name,
          email: user.email,
          phone: user.phone,
          address: user.address,
          role: user.role,
        };
      }
    })
  ],
  callbacks: {
    async jwt({ token, user, trigger, session }) {
      // Khi user đăng nhập thì lưu thêm phone, address, và role vào token
      if (user) {
        token.id = user.id;
        token.phone = (user as any).phone;
        token.address = (user as any).address;
        token.role = (user as any).role;
      }
      // Khi client gọi update()
      if (trigger === "update" && session) {
        token = { ...token, ...session };
      }
      return token;
    },
    async session({ session, token }) {
      // Bóc token ra đẩy vào session để Client có thể xài (useSession)
      if (token) {
        session.user = {
          ...session.user,
          id: token.id as string,
          phone: token.phone as string,
          address: token.address as string,
          role: token.role as string,
        } as any;
      }
      return session;
    }
  },
  pages: {
    signIn: "/login", // Route tùy chỉnh giao diện Đăng nhập phong cách vintage
  },
  session: {
    strategy: "jwt",
  },
  secret: process.env.NEXTAUTH_SECRET || "ca-phe-vo-sai-gon-1234",
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
