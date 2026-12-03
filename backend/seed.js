require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const { Permission, Role, User } = require('./models');
const descriptions = { 'users:read':'Xem danh sách và chi tiết người dùng', 'users:create':'Tạo người dùng', 'users:update':'Sửa, khóa hoặc mở khóa người dùng', 'users:delete':'Xóa người dùng', 'roles:read':'Xem vai trò và quyền', 'roles:create':'Tạo vai trò', 'roles:update':'Sửa vai trò và quyền', 'roles:delete':'Xóa vai trò', 'roles:assign':'Gán hoặc gỡ vai trò', 'permissions:read':'Xem danh mục quyền' };
const roles = [
  { code:'super-admin', name:'Quản trị viên tối cao', permissions:Object.keys(descriptions) },
  { code:'user-manager', name:'Quản lý người dùng', permissions:['users:read','users:create','users:update','roles:read','roles:assign','permissions:read'] },
  { code:'auditor', name:'Kiểm toán viên', permissions:['users:read','roles:read','permissions:read'] },
  { code:'member', name:'Thành viên', permissions:[] }
];
// Thay dữ liệu minh họa bằng thông tin thật theo mục 1.11 của đề.
const users = [
  ['admin@sis.hust.edu.vn','Quản trị viên','super-admin'],
  ['manager@sis.hust.edu.vn','Quản lý người dùng','user-manager'],
  ['auditor@sis.hust.edu.vn','Kiểm toán viên','auditor'],
  ['member@sis.hust.edu.vn','Thành viên','member']
];
async function main() {
  if (!process.env.MONGODB_URI) throw new Error('Thiếu MONGODB_URI');
  await mongoose.connect(process.env.MONGODB_URI);
  for (const [code, description] of Object.entries(descriptions)) { const [resource, action] = code.split(':'); await Permission.updateOne({code}, {$set:{resource,action,description}}, {upsert:true}); }
  for (const role of roles) await Role.updateOne({code:role.code}, {$set:{...role,isSystem:true}}, {upsert:true});
  const hash = await bcrypt.hash('Admin@2026', 10);
  for (const [email, fullName, code] of users) { const role = await Role.findOne({code}); await User.updateOne({email}, {$setOnInsert:{email,fullName,passwordHash:hash,roles:[role._id]}}, {upsert:true}); }
  console.log('Seed hoàn tất. Tài khoản mẫu dùng mật khẩu Admin@2026.');
  await mongoose.disconnect();
}
main().catch(async err => { console.error(err.message); await mongoose.disconnect(); process.exitCode = 1; });
