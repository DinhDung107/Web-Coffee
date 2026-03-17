/* eslint-disable @typescript-eslint/no-require-imports */
const mongoose = require('mongoose');
const fs = require('fs');
const env = fs.readFileSync('.env.local', 'utf8');
const uri = env.match(/MONGODB_URI=(.*)/)[1].trim();

async function run() {
  await mongoose.connect(uri);
  const db = mongoose.connection.db;
  
  // Update user "hai" to admin
  const result = await db.collection('users').updateOne(
    { name: "hai" },
    { $set: { role: "admin" } }
  );
  
  console.log("Quyền Admin Đã Cấp Cho 'hai':", result.modifiedCount > 0 ? "Thành công" : "Đã là admin hoặc không tìm thấy");
  process.exit(0);
}
run().catch(err => { console.error(err); process.exit(1); });
