/* eslint-disable @typescript-eslint/no-require-imports */
const mongoose = require('mongoose');
const fs = require('fs');
const env = fs.readFileSync('.env.local', 'utf8');
const uri = env.match(/MONGODB_URI=(.*)/)[1].trim();

async function run() {
  await mongoose.connect(uri);
  const db = mongoose.connection.db;
  const logs = await db.collection('orders').find({}).sort({createdAt:-1}).limit(2).toArray();
  console.log("Database Orders Check:");
  console.log(logs.map(l => ({ 
    id: l._id, 
    name: l.customerName, 
    userId: l.userId,
    hasUserId: !!l.userId 
  })));
  process.exit(0);
}
run().catch(err => { console.error(err); process.exit(1); });
