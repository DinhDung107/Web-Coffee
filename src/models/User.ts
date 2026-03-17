import mongoose, { Schema, Document } from 'mongoose';

export interface IUser extends Document {
  name: string;
  email: string;
  password?: string; // Tùy chọn vì nếu login bằng Google/FB thì không cần password
  phone?: string;
  address?: string;
  role: 'user' | 'admin';
  createdAt: Date;
  updatedAt: Date;
}

// Thiết kế Schema User "chuẩn bài" cho dân Sài Gòn
const UserSchema: Schema = new Schema(
  {
    name: { 
      type: String, 
      required: [true, 'Tên gì xưng hô cho dễ bạn hiền?'] 
    },
    email: { 
      type: String, 
      required: [true, 'Cho xin email để gửi bill nhé!'], 
      unique: true, 
      lowercase: true,
      match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Email này coi bộ không đúng format rồi!']
    },
    password: { 
      type: String, 
      // Không bắt buộc để mở đường cho NextAuth Google/Facebook Login tiện lợi về sau
    },
    phone: { 
      type: String, 
      // SĐT để shipper gọi khi tới đầu hẻm
    },
    address: { 
      type: String, 
      // Địa chỉ ruột để giao cà phê cho lẹ
    },
    role: {
      type: String,
      enum: ['user', 'admin'],
      default: 'user', // Phân quyền cơ bản, dự phòng khách và chủ quán
    }
  },
  {
    timestamps: true, // Tự động chèn ngày tạo và cập nhật
  }
);

export default mongoose.models.User || mongoose.model<IUser>('User', UserSchema);
